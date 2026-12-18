// What the showcase pages read: the built token values and what the build knows about each token, so every
// page follows the tokens instead of repeating them.
import { cssVar, paths, tokens, toolTokens } from '@open-earth-foundation/gds-tokens';
import type { TokenPath, Tool } from '@open-earth-foundation/gds-tokens';
import meta from '@open-earth-foundation/gds-tokens/meta';

export const REPO = 'https://github.com/Open-Earth-Foundation/gds-ds';
export const FIGMA = 'https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/';

type Tree = { [key: string]: unknown };

const at = (tree: unknown, path: string): unknown =>
  path
    .split('.')
    .reduce<unknown>(
      (node, key) => (node && typeof node === 'object' ? (node as Tree)[key] : undefined),
      tree,
    );

const show = (value: unknown): string => {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'object') return String(value);
  const v = value as Tree;
  if ('fontSize' in v)
    return `${String(v.fontWeight)} ${String(v.fontSize)}/${String(v.lineHeight)}`;
  return JSON.stringify(value);
};

/** Token paths under a prefix, in source order. */
export const under = (prefix: string): TokenPath[] =>
  paths.filter((p) => p === prefix || p.startsWith(`${prefix}.`));

/** A token's resolved value as text: with the default tool, or with the tool given. */
export const valueOf = (path: string, tool?: Tool): string =>
  show((tool && at(toolTokens[tool], path)) ?? at(tokens, path));

/** `var(--gds-…)` for a path built at runtime. */
export const v = (path: string): string => cssVar(path as TokenPath);

const GDS_ONLY = new Set<string>(meta.gdsOnly);
/** True for a token the 1508 Figma file does not have. */
export const gdsOnly = (path: string): boolean => GDS_ONLY.has(path);

/** Every token the 1508 Figma file does not have, in source order. */
export const gdsOnlyPaths: string[] = paths.filter((p) => GDS_ONLY.has(p));

/** What Figma or the token file says the token is for. */
export const descriptionOf = (path: string): string | undefined =>
  (meta.descriptions as Record<string, string>)[path];

/** Old path -> the path to use, for every deprecated name. */
export const deprecated: [string, string][] = Object.entries(
  meta.deprecated as Record<string, string>,
).map(([from, to]) => [from, to]);
export const removeIn: string = meta.removeIn;

export interface Link {
  tier: 'Component' | 'Semantic' | 'Primitive';
  path: string;
}

const TIER_NAMES = { 1: 'Primitive', 2: 'Semantic', 3: 'Component' } as const;
const TIER = new Map<string, Link['tier']>(
  ([1, 2, 3] as const).flatMap((n) =>
    (meta.tiers[n] as string[]).map((p) => [p, TIER_NAMES[n]] as [string, Link['tier']]),
  ),
);
const REFERENCES = meta.references as Record<string, string>;

/** A token's references, tier by tier, down to the value (with the default tool). */
export function chain(path: string): { links: Link[]; value: string } {
  const links: Link[] = [];
  let current: string | undefined = path;
  while (current && links.length < 6) {
    const tier = TIER.get(current);
    if (!tier) break;
    links.push({ tier, path: current });
    current = REFERENCES[current];
  }
  return { links, value: valueOf(path) };
}
