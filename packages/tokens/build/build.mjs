// GDS token build. Reads the DTCG files in ../tokens, resolves references with Style Dictionary,
// and writes every output the rest of the system consumes:
//
//   dist/variables.css        CSS custom properties. Everything in :root with the default tool (Digital Service);
//                             the values a tool changes again under [data-gds-tool="<id>"]. The deprecated names
//                             of tokens/deprecated.json follow in :root. Prefix --gds- is added here, never in the files.
//   dist/tokens.ts (-> .js)   Resolved values, the per-tool values, the deprecated paths, cssVar('color.surface.default.base').
//   dist/highcharts.ts        Highcharts theme built from chart.* tokens, with the tool's accent.
//   dist/figma.variables.json The five Figma collections (Primitives, Semantic Base, Semantic, Tool Theme, Component)
//                             as the tokens hold them. tools/figma-parity.mjs compares it with figma/variables.snapshot.json.
//   dist/meta.json            What the lint rules and the docs need to know about a CSS name: which are tier 1,
//                             which are deprecated and what replaces them, which the Figma file does not have.
//   dist/fonts.css, fonts/    @font-face rules and the font files for the families named in font.family.*,
//                             so nothing loads from another site.
//
// `node build/build.mjs --dry-run` resolves everything and writes nothing (used as the lint step).

import StyleDictionary from 'style-dictionary';
import { copyFile, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkg = path.resolve(here, '..');
const tokensDir = path.join(pkg, 'tokens');
const dist = path.join(pkg, 'dist');
const dryRun = process.argv.includes('--dry-run');

const PREFIX = 'gds';
const REM_PX = 16;

// The Tool Theme modes, in the order of the Figma collection. The first is what :root carries.
// A new tool is a new file in tokens/semantic/tool/ and a new line here.
const TOOLS = [
  'digital-service',
  'report',
  'inventory',
  'plan',
  'risk-assessment',
  'monitor',
  'knowledge',
];
const DEFAULT_TOOL = TOOLS[0];

// ---------- load and resolve ----------

const toolFiles = (await readdir(path.join(tokensDir, 'semantic/tool')))
  .filter((f) => f.endsWith('.tokens.json'))
  .map((f) => f.replace('.tokens.json', ''));
for (const t of toolFiles)
  if (!TOOLS.includes(t)) throw new Error(`semantic/tool/${t}.tokens.json is not listed in TOOLS`);
for (const t of TOOLS)
  if (!toolFiles.includes(t))
    throw new Error(`TOOLS lists ${t}, which has no file in semantic/tool/`);

const toolNames = Object.fromEntries(
  await Promise.all(
    TOOLS.map(async (t) => {
      const json = JSON.parse(
        await readFile(path.join(tokensDir, `semantic/tool/${t}.tokens.json`), 'utf8'),
      );
      return [t, json.$extensions?.gds?.figmaMode ?? t];
    }),
  ),
);

async function dictionary(tool) {
  const sd = new StyleDictionary({
    usesDtcg: true,
    log: { verbosity: 'silent', warnings: 'error' },
    // File-level $schema, $description and $extensions are valid DTCG but Style Dictionary would merge them
    // as colliding root keys; drop them before the merge. Group descriptions go too: tier 1 and tier 2 both
    // describe `space`, `size` and the like, each for its own file.
    parsers: ['dtcg-file-metadata'],
    hooks: {
      parsers: {
        'dtcg-file-metadata': {
          pattern: /\.tokens\.json$/,
          parser: ({ contents }) => {
            const json = JSON.parse(contents);
            delete json.$schema;
            delete json.$extensions;
            const dropGroupDescriptions = (node) => {
              if (!node || typeof node !== 'object' || '$value' in node) return;
              delete node.$description;
              for (const [k, v] of Object.entries(node))
                if (!k.startsWith('$')) dropGroupDescriptions(v);
            };
            dropGroupDescriptions(json);
            return json;
          },
        },
      },
    },
    source: [
      path.join(tokensDir, 'primitives.tokens.json'),
      path.join(tokensDir, 'semantic/base.tokens.json'),
      path.join(tokensDir, 'semantic/color.light.tokens.json'),
      path.join(tokensDir, `semantic/tool/${tool}.tokens.json`),
      path.join(tokensDir, 'components.tokens.json'),
      path.join(tokensDir, 'components/*.tokens.json'),
    ],
    platforms: { resolved: { transforms: [] } },
  });
  await sd.hasInitialized;
  const { allTokens } = await sd.getPlatformTokens('resolved');
  const tokens = allTokens.map((t) => ({
    path: t.path,
    dotted: t.path.join('.'),
    type: t.$type ?? t.type,
    value: t.$value ?? t.value,
    original: t.original?.$value ?? t.original?.value,
    description: t.$description ?? t.original?.$description,
    gds: t.$extensions?.gds ?? t.original?.$extensions?.gds ?? {},
    ...placeOf(t.filePath),
  }));
  // A type alias (button.type -> type.label-s) is set in the case of the style it points at.
  const byPath = new Map(tokens.map((t) => [t.dotted, t]));
  const caseOf = (t, depth = 0) => {
    if (t.gds.textTransform) return t.gds.textTransform;
    const target =
      typeof t.original === 'string' && byPath.get(t.original.match(/^\{(.+)\}$/)?.[1]);
    return target && depth < 5 ? caseOf(target, depth + 1) : undefined;
  };
  for (const t of tokens.filter((x) => x.type === 'typography')) {
    const textTransform = caseOf(t);
    if (textTransform) t.gds = { ...t.gds, textTransform };
  }
  return tokens;
}

// Where a token lives: its tier and the Figma collection it mirrors.
function placeOf(filePath) {
  const f = filePath.split(path.sep).join('/');
  if (f.endsWith('primitives.tokens.json')) return { tier: 1, collection: 'Primitives' };
  if (f.endsWith('semantic/base.tokens.json')) return { tier: 2, collection: 'Semantic Base' };
  if (f.includes('/semantic/tool/')) return { tier: 2, collection: 'Tool Theme' };
  if (f.includes('/semantic/')) return { tier: 2, collection: 'Semantic' };
  return { tier: 3, collection: 'Component' };
}

// ---------- value serialisation ----------

const dim = (v) => (typeof v === 'object' && v !== null ? `${v.value}${v.unit}` : String(v));
const px = (v) =>
  typeof v === 'object' && v !== null ? (v.unit === 'rem' ? v.value * REM_PX : v.value) : Number(v);
const fontFamily = (v) =>
  (Array.isArray(v) ? v : [v]).map((f) => (/[^a-z0-9-]/i.test(f) ? `"${f}"` : f)).join(', ');
const bezier = (v) => `cubic-bezier(${v.join(', ')})`;
// Letter spacing is a multiple of the font size (TOKENS.md section 1), so it leaves here in em.
const tracking = (v) => (typeof v === 'number' ? `${v}em` : dim(v ?? { value: 0, unit: 'rem' }));
const shadow = (v) =>
  (Array.isArray(v) ? v : [v])
    .map(
      (s) =>
        `${s.inset ? 'inset ' : ''}${dim(s.offsetX)} ${dim(s.offsetY)} ${dim(s.blur)} ${dim(
          s.spread ?? { value: 0, unit: 'px' },
        )} ${s.color}`,
    )
    .join(', ');

// One token can become several CSS declarations (typography) or exactly one.
function cssDeclarations(t) {
  const name = `--${PREFIX}-${t.path.join('-')}`;
  const v = t.value;
  switch (t.type) {
    case 'color':
      return [[name, v]];
    case 'dimension':
      return [[name, dim(v)]];
    case 'duration':
      return [[name, dim(v)]];
    case 'cubicBezier':
      return [[name, bezier(v)]];
    case 'fontFamily':
      return [[name, fontFamily(v)]];
    case 'fontWeight':
    case 'number':
      return [[name, String(v)]];
    case 'shadow':
      return [[name, shadow(v)]];
    case 'typography': {
      const family = fontFamily(v.fontFamily);
      const size = dim(v.fontSize);
      const lh = typeof v.lineHeight === 'object' ? dim(v.lineHeight) : String(v.lineHeight);
      return [
        [name, `${v.fontWeight} ${size}/${lh} ${family}`],
        [`${name}-font-family`, family],
        [`${name}-font-size`, size],
        [`${name}-font-weight`, String(v.fontWeight)],
        [`${name}-line-height`, lh],
        [`${name}-letter-spacing`, tracking(v.letterSpacing)],
        // The `font` shorthand cannot carry case, so every style says its own: none or uppercase.
        [`${name}-text-transform`, t.gds.textTransform ?? 'none'],
      ];
    }
    default:
      throw new Error(`No CSS serialisation for $type "${t.type}" at ${t.dotted}`);
  }
}

// ---------- deprecated paths (TOKENS.md section 7) ----------

// tokens/deprecated.json maps a path published before to the path that replaces it. Each becomes a token with
// the old path and the replacement's value, so the old CSS name keeps working until the release named in the file.
async function deprecatedFor(tokens, file) {
  const byPath = new Map(tokens.map((t) => [t.dotted, t]));
  return Object.entries(file.tokens).map(([old, entry]) => {
    const target = entry.$value.match(/^\{(.+)\}$/)?.[1];
    const t = target && byPath.get(target);
    if (!t) throw new Error(`deprecated ${old} points at ${entry.$value}, which is not a token`);
    if (byPath.has(old)) throw new Error(`deprecated ${old} is also a live token`);
    return {
      ...t,
      path: old.split('.'),
      dotted: old,
      use: target,
      message: entry.$deprecated,
    };
  });
}

// ---------- outputs ----------

const block = (decls, indent = '  ') => decls.map(([k, v]) => `${indent}${k}: ${v};`).join('\n');

function cssFile(byTool, deprecatedByTool, removeIn) {
  const declsOf = (tool) => {
    const live = byTool[tool].flatMap(cssDeclarations);
    const liveMap = new Map(live);
    if (liveMap.size !== live.length) {
      const seen = new Set();
      for (const [k] of live) {
        if (seen.has(k)) throw new Error(`two tokens write ${k}`);
        seen.add(k);
      }
    }
    // A deprecated path may write the name a live token already writes (button.padding-x-sm and
    // button.padding-x.sm). That is fine when both say the same thing, and an error when they do not.
    const old = deprecatedByTool[tool].flatMap(cssDeclarations).filter(([k, v]) => {
      if (!liveMap.has(k)) return true;
      if (liveMap.get(k) !== v)
        throw new Error(`deprecated name ${k} collides with a live token of another value`);
      return false;
    });
    return { live, old };
  };
  const base = declsOf(DEFAULT_TOOL);
  const baseMap = new Map([...base.live, ...base.old]);
  const perTool = Object.fromEntries(
    TOOLS.map((t) => {
      const d = declsOf(t);
      return [t, new Map([...d.live, ...d.old])];
    }),
  );
  // Every name any tool changes. Each tool block writes all of them, the default tool included, so a region
  // marked with one tool inside a page of another gets the whole set.
  const toolNamesChanged = [...baseMap.keys()].filter((k) =>
    TOOLS.some((t) => perTool[t].get(k) !== baseMap.get(k)),
  );
  const toolBlocks = TOOLS.map(
    (t) =>
      `[data-${PREFIX}-tool="${t}"] {\n${block(toolNamesChanged.map((k) => [k, perTool[t].get(k)]))}\n}`,
  ).join('\n\n');

  return `/* Generated by @open-earth-foundation/gds-tokens from tokens/*.tokens.json. Do not edit; change the source and rebuild. */

:root {
${block(base.live)}

  /* Deprecated names, removed in ${removeIn}. Each carries the value of its replacement: see tokens/deprecated.json. */
${block(base.old)}
}

/* Tool themes. Put data-${PREFIX}-tool on <html> or on any region; :root is ${DEFAULT_TOOL}. */
${toolBlocks}
`;
}

function jsValue(t) {
  const v = t.value;
  switch (t.type) {
    case 'color':
    case 'fontWeight':
    case 'number':
      return v;
    case 'dimension':
    case 'duration':
      return dim(v);
    case 'cubicBezier':
      return bezier(v);
    case 'fontFamily':
      return fontFamily(v);
    case 'shadow':
      return shadow(v);
    case 'typography':
      return {
        fontFamily: fontFamily(v.fontFamily),
        fontSize: dim(v.fontSize),
        fontWeight: v.fontWeight,
        lineHeight: typeof v.lineHeight === 'object' ? dim(v.lineHeight) : v.lineHeight,
        letterSpacing: tracking(v.letterSpacing),
        textTransform: t.gds.textTransform ?? 'none',
      };
    default:
      throw new Error(`No JS value for $type "${t.type}" at ${t.dotted}`);
  }
}

function nest(tokens) {
  const out = {};
  for (const t of tokens) {
    let node = out;
    t.path.forEach((seg, i) => {
      if (i === t.path.length - 1) node[seg] = jsValue(t);
      else node = node[seg] ??= {};
    });
  }
  return out;
}

// The tokens whose resolved value is not the same for every tool.
function toolDependent(byTool) {
  const value = (t) => JSON.stringify(jsValue(t));
  const base = byTool[DEFAULT_TOOL];
  const others = TOOLS.map((tool) => new Map(byTool[tool].map((t) => [t.dotted, value(t)])));
  return new Set(
    base.filter((t) => others.some((m) => m.get(t.dotted) !== value(t))).map((t) => t.dotted),
  );
}

function tsFile(byTool, deprecated, removeIn) {
  const base = byTool[DEFAULT_TOOL];
  const paths = base.map((t) => t.dotted);
  const changing = toolDependent(byTool);
  const perTool = Object.fromEntries(
    TOOLS.map((tool) => [tool, nest(byTool[tool].filter((t) => changing.has(t.dotted)))]),
  );
  const old = Object.fromEntries(
    deprecated.map((t) => [t.dotted, { use: t.use, message: t.message }]),
  );
  return `// Generated by @open-earth-foundation/gds-tokens. Do not edit.

export type TokenPath =
${paths.map((p) => `  | '${p}'`).join('\n')};

/** Paths published before 1.0 that still resolve, each to its replacement. Removed in ${removeIn}. */
export type DeprecatedTokenPath =
${deprecated.map((t) => `  | '${t.dotted}'`).join('\n')};

/** The tool themes, in the order of the Figma Tool Theme collection. Set one with data-${PREFIX}-tool. */
export const tools = ${JSON.stringify(TOOLS)} as const;
export type Tool = (typeof tools)[number];
export const defaultTool: Tool = '${DEFAULT_TOOL}';
/** The name of each tool as Figma and the interface write it. */
export const toolNames: Record<Tool, string> = ${JSON.stringify(toolNames, null, 2)};

/** Resolved values, with the default tool (${toolNames[DEFAULT_TOOL]}). */
export const tokens = ${JSON.stringify(nest(base), null, 2)} as const;

/** The values a tool changes, per tool. Same shape for every tool; everything else is in \`tokens\`. */
export const toolTokens = ${JSON.stringify(perTool, null, 2)} as const;

/** What to use instead of each deprecated path. */
export const deprecated: Record<DeprecatedTokenPath, { use: TokenPath; message: string }> = ${JSON.stringify(old, null, 2)};

/** @deprecated There is one colour mode. Use \`tokens\`. */
export const light = tokens;

/** The CSS custom property for a token path: cssVar('color.surface.default.base') === 'var(--${PREFIX}-color-surface-default-base)'. */
export function cssVar(path: TokenPath | DeprecatedTokenPath): string {
  return \`var(--${PREFIX}-\${path.replace(/\\./g, '-')})\`;
}

/** Every token path, in source order. */
export const paths: readonly TokenPath[] = ${JSON.stringify(paths)};
`;
}

function highchartsFile(byTool) {
  const getter = (tokens) => (p) => {
    const t = tokens.find((x) => x.dotted === p);
    if (!t) throw new Error(`Highcharts theme needs token ${p}`);
    return jsValue(t);
  };
  const get = getter(byTool[DEFAULT_TOOL]);
  const label = get('chart.label-type');
  const theme = {
    colors: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => get(`chart.series.${i}`)),
    chart: {
      backgroundColor: get('color.surface.default.base'),
      style: {
        fontFamily: get('type.body-m').fontFamily,
        color: get('color.content.default.primary'),
      },
    },
    title: { style: { color: get('color.content.default.primary') } },
    subtitle: { style: { color: get('color.content.default.secondary') } },
    xAxis: {
      lineColor: get('chart.axis'),
      tickColor: get('chart.axis'),
      gridLineColor: get('chart.grid'),
      labels: { style: { color: get('chart.label'), fontSize: label.fontSize } },
      title: { style: { color: get('color.content.default.secondary') } },
    },
    yAxis: {
      lineColor: get('chart.axis'),
      tickColor: get('chart.axis'),
      gridLineColor: get('chart.grid'),
      labels: { style: { color: get('chart.label'), fontSize: label.fontSize } },
      title: { style: { color: get('color.content.default.secondary') } },
    },
    legend: {
      itemStyle: { color: get('color.content.default.secondary'), fontWeight: 'normal' },
      itemHoverStyle: { color: get('color.content.default.primary') },
      itemHiddenStyle: { color: get('color.interactive.disabled.fg') },
    },
    tooltip: {
      backgroundColor: get('chart.tooltip-bg'),
      borderWidth: 0,
      style: { color: get('chart.tooltip-fg') },
    },
    plotOptions: {
      series: {
        borderColor: get('color.surface.default.base'),
        dataLabels: { style: { color: get('color.content.default.primary') } },
      },
    },
    credits: { enabled: false },
    // Non-Highcharts extras components read from the same object.
    gds: {
      reference: get('chart.reference'),
      estimated: get('chart.estimated'),
      stipple: get('color.data.stipple'),
      sectors: Object.fromEntries(
        ['stationary-energy', 'transportation', 'waste', 'ippu', 'afolu'].map((s) => [
          s,
          { fill: get(`color.data.sector.${s}`), label: get(`color.data.on-sector.${s}`) },
        ]),
      ),
    },
  };
  const accents = Object.fromEntries(TOOLS.map((t) => [t, getter(byTool[t])('color.data.accent')]));
  return `// Generated by @open-earth-foundation/gds-tokens. Do not edit. Pass to Highcharts.setOptions() or merge per chart.

export type HighchartsTool = ${TOOLS.map((t) => `'${t}'`).join(' | ')};

const base = ${JSON.stringify(theme, null, 2)} as const;

/** color.data.accent per tool: the tool's colour in charts (focus mark, line, current bar). */
export const highchartsAccent = ${JSON.stringify(accents, null, 2)} as const;

/** The theme with the default tool's accent. */
export const highcharts = { ...base, gds: { ...base.gds, accent: highchartsAccent['${DEFAULT_TOOL}'] } };

/** The theme for a tool. Only gds.accent differs between tools. */
export function highchartsTheme(tool: HighchartsTool = '${DEFAULT_TOOL}') {
  return { ...base, gds: { ...base.gds, accent: highchartsAccent[tool] as string } };
}

/** @deprecated There is one colour mode. Use \`highcharts\` or highchartsTheme(tool). */
export const highchartsLight = highcharts;
`;
}

function figmaFile(byTool, deprecated) {
  const base = byTool[DEFAULT_TOOL];
  const figmaType = (t) =>
    t.type === 'color'
      ? 'COLOR'
      : ['dimension', 'duration', 'number', 'fontWeight'].includes(t.type)
        ? 'FLOAT'
        : t.type === 'fontFamily'
          ? 'STRING'
          : null;
  const figmaValue = (t) => {
    if (t.type === 'color') return t.value;
    if (t.type === 'dimension') return px(t.value);
    if (t.type === 'duration') return t.value.value;
    if (t.type === 'fontFamily') return (Array.isArray(t.value) ? t.value : [t.value])[0];
    return t.value;
  };
  const slash = (p) => p.join('/');
  const refOf = (original) =>
    typeof original === 'string' ? original.match(/^\{(.+)\}$/)?.[1] : null;
  const byPath = new Map(base.map((t) => [t.dotted, t]));
  const aliasOf = (t) => {
    const r = refOf(t.original);
    const target = r && byPath.get(r);
    return target ? `${target.collection}:${slash(target.path)}` : null;
  };
  const entry = (t, modes, valueIn) => {
    const e = {
      name: slash(t.path),
      type: figmaType(t),
      codeSyntax: { WEB: `var(--${PREFIX}-${t.path.join('-')})` },
    };
    const aliases = Object.fromEntries(modes.map((m) => [m.name, aliasOf(valueIn(m, t))]));
    if (Object.values(aliases).every(Boolean)) e.alias = aliases;
    else e.values = Object.fromEntries(modes.map((m) => [m.name, figmaValue(valueIn(m, t))]));
    if (t.description) e.description = t.description;
    if (t.gds.figma === false) e.gdsOnly = true;
    return e;
  };
  const one = (name) => [{ name }];
  const same = (_, t) => t;
  const collection = (name, modes, valueIn = same) => ({
    name,
    modes: modes.map((m) => m.name),
    variables: base
      // A token that stands for a Figma style (type.*, elevation.*, blur.scrim) is listed under styles.
      .filter((t) => t.collection === name && figmaType(t) && !t.gds.figmaStyle)
      .map((t) => entry(t, modes, valueIn)),
  });
  const toolModes = TOOLS.map((t) => ({ name: toolNames[t], tool: t }));
  const inTool = Object.fromEntries(
    TOOLS.map((t) => [t, new Map(byTool[t].map((x) => [x.dotted, x]))]),
  );

  // Composite tokens are Figma styles, not variables.
  const styles = {
    typography: Object.fromEntries(
      base
        .filter((x) => x.type === 'typography')
        .map((t) => [t.gds.figmaStyle ?? slash(t.path), { token: t.dotted, ...jsValue(t) }]),
    ),
    effect: Object.fromEntries(
      base
        .filter((x) => x.type === 'shadow' || x.gds.figmaStyle?.startsWith('Overlay/'))
        .map((t) => [
          t.gds.figmaStyle ?? slash(t.path),
          { token: t.dotted, value: t.type === 'shadow' ? t.value : figmaValue(t) },
        ]),
    ),
  };

  return JSON.stringify(
    {
      $comment:
        'Generated by @open-earth-foundation/gds-tokens. FLOAT dimensions are in px (rem x 16). Composite tokens are listed under styles. gdsOnly marks what the 1508 Figma file does not have.',
      collections: [
        collection('Primitives', one('Value')),
        collection('Semantic Base', one('Value')),
        collection('Semantic', one('Light')),
        collection('Tool Theme', toolModes, (m, t) => inTool[m.tool].get(t.dotted)),
        collection('Component', one('Value')),
      ],
      styles,
      deprecated: deprecated.map((t) => ({ name: slash(t.path), use: t.use.replace(/\./g, '/') })),
    },
    null,
    2,
  );
}

function metaFile(tokens, deprecated, removeIn) {
  const names = (t) => cssDeclarations(t).map(([k]) => k);
  const byPath = new Map(tokens.map((t) => [t.dotted, t]));
  const replaced = {};
  for (const old of deprecated) {
    const to = names(byPath.get(old.use));
    // An old path can write the very name its replacement writes (button.padding-x-sm, button.padding-x.sm):
    // there is nothing to replace in a stylesheet then.
    names(old).forEach((k, i) => {
      if (k !== to[i]) replaced[k] = to[i];
    });
  }
  return JSON.stringify(
    {
      $comment: 'Generated by @open-earth-foundation/gds-tokens. Do not edit.',
      removeIn,
      tools: TOOLS,
      // Old CSS name -> the name to write instead.
      deprecated: replaced,
      // Every CSS name the build writes, deprecated ones included.
      names: [...new Set([...tokens.flatMap(names), ...deprecated.flatMap(names)])],
      primitives: tokens.filter((t) => t.tier === 1).flatMap(names),
      // Tokens the 1508 Figma file does not have, by path.
      gdsOnly: tokens.filter((t) => t.gds.figma === false).map((t) => t.dotted),
      // What each alias points at, one tier down (with the default tool). Composite tokens are not listed.
      references: Object.fromEntries(
        tokens
          .map((t) => [
            t.dotted,
            typeof t.original === 'string' ? t.original.match(/^\{(.+)\}$/)?.[1] : null,
          ])
          .filter(([, to]) => to),
      ),
      descriptions: Object.fromEntries(
        tokens.filter((t) => t.description).map((t) => [t.dotted, t.description]),
      ),
      tiers: Object.fromEntries(
        [1, 2, 3].map((n) => [n, tokens.filter((t) => t.tier === n).map((t) => t.dotted)]),
      ),
    },
    null,
    2,
  );
}

// The faces ship with the tokens: the files come from the Fontsource packages (SIL OFL 1.1) and the rules are
// their own, renamed to the family the tokens use.
const FONTS = [
  {
    family: 'Instrument Sans',
    pkg: '@fontsource-variable/instrument-sans',
    css: ['wght.css', 'wght-italic.css'],
  },
  {
    family: 'Instrument Serif',
    pkg: '@fontsource/instrument-serif',
    css: ['400.css', '400-italic.css'],
  },
  { family: 'JetBrains Mono', pkg: '@fontsource-variable/jetbrains-mono', css: ['wght.css'] },
];

async function fonts() {
  const require = createRequire(import.meta.url);
  const copies = [];
  const rules = [];
  for (const font of FONTS) {
    const dir = path.dirname(require.resolve(`${font.pkg}/package.json`));
    const files = new Set();
    const css = (await Promise.all(font.css.map((f) => readFile(path.join(dir, f), 'utf8'))))
      .join('\n')
      .replace(/font-family:\s*'[^']+'/g, `font-family: '${font.family}'`)
      .replace(/url\(\.\/files\/([^)]+)\)/g, (_, file) => {
        files.add(file);
        return `url(./fonts/${file})`;
      });
    rules.push(css.trim());
    const slug = font.family.toLowerCase().replace(/\s+/g, '-');
    for (const f of files) copies.push([path.join(dir, 'files', f), path.join('fonts', f)]);
    copies.push([path.join(dir, 'LICENSE'), path.join('fonts', `LICENSE-${slug}`)]);
  }
  return {
    css: `/* Generated by @open-earth-foundation/gds-tokens. ${FONTS.map((f) => f.family).join(', ')}: SIL Open Font License 1.1 (fonts/LICENSE-*). Import once, next to variables.css. */\n\n${rules.join('\n\n')}\n`,
    copies,
  };
}

// ---------- run ----------

const byTool = Object.fromEntries(
  await Promise.all(TOOLS.map(async (t) => [t, await dictionary(t)])),
);

const basePaths = byTool[DEFAULT_TOOL].map((t) => t.dotted).join('\n');
for (const t of TOOLS)
  if (byTool[t].map((x) => x.dotted).join('\n') !== basePaths)
    throw new Error(`tool ${t} does not resolve to the same paths as ${DEFAULT_TOOL}`);

const deprecatedFile = JSON.parse(await readFile(path.join(tokensDir, 'deprecated.json'), 'utf8'));
const deprecatedByTool = Object.fromEntries(
  await Promise.all(TOOLS.map(async (t) => [t, await deprecatedFor(byTool[t], deprecatedFile)])),
);
const removeIn = deprecatedFile.removeIn;

const font = await fonts();
const shipped = new Set(FONTS.map((f) => f.family));
for (const t of byTool[DEFAULT_TOOL].filter((x) => x.type === 'fontFamily'))
  if (!shipped.has((Array.isArray(t.value) ? t.value : [t.value])[0]))
    throw new Error(`${t.dotted} starts with a family the build ships no files for`);

const count = byTool[DEFAULT_TOOL].length;
const outputs = {
  'variables.css': cssFile(byTool, deprecatedByTool, removeIn),
  'fonts.css': font.css,
  'tokens.ts': tsFile(byTool, deprecatedByTool[DEFAULT_TOOL], removeIn),
  'highcharts.ts': highchartsFile(byTool),
  'figma.variables.json': figmaFile(byTool, deprecatedByTool[DEFAULT_TOOL]),
  'meta.json': metaFile(byTool[DEFAULT_TOOL], deprecatedByTool[DEFAULT_TOOL], removeIn),
};

if (dryRun) {
  console.log(
    `ok: ${count} tokens resolve for ${TOOLS.length} tools, ${deprecatedByTool[DEFAULT_TOOL].length} deprecated paths; ${Object.keys(outputs).length} outputs would be written`,
  );
} else {
  // Several builds can run at once (people, agents, a watcher), and tests read dist/ while it is rebuilt.
  // So: one build at a time, every file replaced in one step, and nothing removed before its replacement exists.
  await mkdir(path.join(dist, 'fonts'), { recursive: true });
  const lock = path.join(dist, '.build.lock');
  for (let tries = 0; ; tries += 1) {
    try {
      await writeFile(lock, String(process.pid), { flag: 'wx' });
      break;
    } catch (error) {
      const age = Date.now() - (await stat(lock).catch(() => ({ mtimeMs: 0 }))).mtimeMs;
      if (error.code !== 'EEXIST' || tries > 200) throw error;
      if (age > 60_000) await rm(lock, { force: true });
      else await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  try {
    const put = async (to, write) => {
      const tmp = `${to}.${process.pid}.tmp`;
      await write(tmp);
      await rename(tmp, to);
    };
    for (const [file, content] of Object.entries(outputs))
      await put(path.join(dist, file), (tmp) => writeFile(tmp, content));
    for (const [from, to] of font.copies)
      await put(path.join(dist, to), (tmp) => copyFile(from, tmp));
    // What an earlier build left and this one does not write. tsc owns the .js and .d.ts files.
    const fontFiles = new Set(font.copies.map(([, to]) => path.basename(to)));
    for (const f of await readdir(path.join(dist, 'fonts')))
      if (!fontFiles.has(f)) await rm(path.join(dist, 'fonts', f), { force: true });
    for (const f of await readdir(dist))
      if (/\.(css|json)$/.test(f) && !(f in outputs)) await rm(path.join(dist, f), { force: true });
  } finally {
    await rm(lock, { force: true });
  }
  console.log(
    `wrote ${Object.keys(outputs).join(', ')} and ${font.copies.length} font files to dist/ (${count} tokens, ${TOOLS.length} tools)`,
  );
}
