// Compares what the build wrote (dist/figma.variables.json, dist/variables.css) with the snapshot of the 1508
// Figma file (figma/variables.snapshot.json). Run after `pnpm build`.
//
//   node tools/figma-parity.mjs            prints the result, exits 1 on any mismatch
//   node tools/figma-parity.mjs --json     prints the result as JSON (docs/figma-parity.md is written from it)
//
// A variable matches when the token of the same name exists in the same collection, has the same type, and
// in every mode points at the same variable or carries the same value (px = rem x 16). Text and effect styles
// are compared with type.* and elevation.*. A Figma variable without a WEB code name is counted, not failed:
// the name the code uses is the one the file's own pattern gives, var(--gds-<path>).

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const pkg = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = async (f) => JSON.parse(await readFile(path.join(pkg, f), 'utf8'));
const snapshot = await read('figma/variables.snapshot.json');
const built = await read('dist/figma.variables.json');
const css = await readFile(path.join(pkg, 'dist/variables.css'), 'utf8');
const cssNames = new Set(css.match(/--gds-[a-z0-9-]+(?=:)/g));

const mismatches = [];
const missingCode = [];
const wrongCode = [];
const collections = [];
let matched = 0;
let total = 0;

const same = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 0.001;
  if (typeof a === 'string' && typeof b === 'string') return a.toLowerCase() === b.toLowerCase();
  return false;
};
const figmaType = { COLOR: 'COLOR', FLOAT: 'FLOAT', STRING: 'STRING' };

for (const col of snapshot.collections) {
  const ours = built.collections.find((c) => c.name === col.name);
  const row = {
    name: col.name,
    modes: col.modes,
    figma: col.variables.length,
    matched: 0,
    gdsOnly: 0,
  };
  collections.push(row);
  if (!ours) {
    mismatches.push(`collection ${col.name} is not in the build`);
    total += col.variables.length;
    continue;
  }
  if (JSON.stringify(ours.modes) !== JSON.stringify(col.modes))
    mismatches.push(`${col.name}: modes ${ours.modes} != Figma ${col.modes}`);
  const byName = new Map(ours.variables.map((v) => [v.name, v]));
  for (const v of col.variables) {
    total += 1;
    const t = byName.get(v.name);
    const problems = [];
    if (!t) problems.push('not in the build');
    else {
      if (t.type !== figmaType[v.type]) problems.push(`type ${t.type} != ${v.type}`);
      for (const mode of col.modes) {
        const fig = v.values[mode];
        if (typeof fig === 'string' && fig.startsWith('@')) {
          const target = t.alias?.[mode]?.replace(/^[^:]+:/, '');
          if (target !== fig.slice(1))
            problems.push(`${mode}: -> ${target ?? 'a value'} != -> ${fig.slice(1)}`);
        } else if (t.alias) problems.push(`${mode}: an alias, Figma has the value ${fig}`);
        else if (!same(t.values[mode], fig)) problems.push(`${mode}: ${t.values[mode]} != ${fig}`);
      }
      const code = `var(--gds-${v.name.replace(/[/.]/g, '-')})`;
      if (!cssNames.has(code.slice(4, -1))) problems.push(`${code} is not in variables.css`);
      if (v.codeSyntax == null) missingCode.push(`${col.name}: ${v.name}`);
      else if (v.codeSyntax !== code)
        wrongCode.push(`${col.name}: ${v.name} has ${v.codeSyntax}, code is ${code}`);
    }
    if (problems.length) mismatches.push(`${col.name}: ${v.name}: ${problems.join('; ')}`);
    else {
      matched += 1;
      row.matched += 1;
    }
  }
  const inFigma = new Set(col.variables.map((v) => v.name));
  for (const t of ours.variables) {
    if (inFigma.has(t.name)) continue;
    if (t.gdsOnly) row.gdsOnly += 1;
    else mismatches.push(`${col.name}: ${t.name} is not in Figma and is not marked gds-only`);
  }
}

// Text styles against type.*
const WEIGHT = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
const rem = (s) => parseFloat(s) * 16;
let styles = 0;
let stylesMatched = 0;
for (const s of snapshot.textStyles) {
  styles += 1;
  const t = built.styles.typography[s.name];
  const problems = [];
  if (!t) problems.push('no type token');
  else {
    if (!t.fontFamily.replace(/"/g, '').startsWith(s.fontFamily))
      problems.push(`family ${t.fontFamily}`);
    if (!same(rem(t.fontSize), s.fontSize)) problems.push(`size ${t.fontSize} != ${s.fontSize}px`);
    if (t.fontWeight !== WEIGHT[s.fontStyle])
      problems.push(`weight ${t.fontWeight} != ${s.fontStyle}`);
    if (!same(t.lineHeight * 100, s.lineHeightPercent))
      problems.push(`line height ${t.lineHeight} != ${s.lineHeightPercent}%`);
    if (!same(parseFloat(t.letterSpacing) * 100, s.letterSpacingPercent))
      problems.push(`letter spacing ${t.letterSpacing} != ${s.letterSpacingPercent}%`);
    const upper = s.textCase === 'UPPER';
    if ((t.textTransform === 'uppercase') !== upper)
      problems.push(`case ${t.textTransform} != ${s.textCase}`);
  }
  if (problems.length) mismatches.push(`text style ${s.name}: ${problems.join('; ')}`);
  else stylesMatched += 1;
}

// Effect styles against elevation.* and blur.scrim
const num = (d) => (typeof d === 'object' ? d.value : Number(d));
for (const e of snapshot.effectStyles) {
  styles += 1;
  const t = built.styles.effect[e.name];
  const problems = [];
  if (!t) problems.push('no token');
  else if (e.effects[0].type === 'BACKGROUND_BLUR') {
    if (!same(Number(t.value), e.effects[0].radius))
      problems.push(`blur ${t.value} != ${e.effects[0].radius}`);
  } else {
    const layers = Array.isArray(t.value) ? t.value : [t.value];
    if (layers.length !== e.effects.length)
      problems.push(`${layers.length} layers != ${e.effects.length}`);
    else
      e.effects.forEach((f, i) => {
        const l = layers[i];
        if (!same(l.color, f.color))
          problems.push(`layer ${i + 1} colour ${l.color} != ${f.color}`);
        for (const [ours, theirs] of [
          ['offsetX', 'x'],
          ['offsetY', 'y'],
          ['blur', 'radius'],
          ['spread', 'spread'],
        ])
          if (!same(num(l[ours]), f[theirs]))
            problems.push(`layer ${i + 1} ${ours} ${num(l[ours])} != ${f[theirs]}`);
      });
  }
  if (problems.length) mismatches.push(`effect style ${e.name}: ${problems.join('; ')}`);
  else stylesMatched += 1;
}

const result = {
  variables: { figma: total, matched },
  styles: { figma: styles, matched: stylesMatched },
  collections,
  gdsOnly: collections.reduce((n, c) => n + c.gdsOnly, 0),
  deprecated: built.deprecated.length,
  missingCode,
  wrongCode,
  mismatches,
};

if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
else {
  for (const c of collections)
    console.log(
      `${c.name}: ${c.matched} of ${c.figma} match${c.gdsOnly ? `, ${c.gdsOnly} more are gds-only` : ''}`,
    );
  console.log(`text and effect styles: ${stylesMatched} of ${styles} match`);
  console.log(`variables: ${matched} of ${total} match`);
  console.log(
    missingCode.length
      ? `${missingCode.length} Figma variables have no WEB code name yet`
      : 'every Figma variable has its WEB code name',
  );
  for (const m of [...wrongCode, ...mismatches]) console.log(`MISMATCH ${m}`);
}
if (mismatches.length || wrongCode.length) process.exit(1);
