// Runs against dist/: `pnpm build` first. CI does.
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  tokens,
  toolTokens,
  tools,
  toolNames,
  deprecated,
  light,
  cssVar,
  paths,
} from '../dist/tokens.js';
import { highcharts, highchartsTheme, highchartsAccent } from '../dist/highcharts.js';

const css = readFileSync(new URL('../dist/variables.css', import.meta.url), 'utf8');
const fonts = readFileSync(new URL('../dist/fonts.css', import.meta.url), 'utf8');
const meta = JSON.parse(readFileSync(new URL('../dist/meta.json', import.meta.url), 'utf8'));
const published: string[] = JSON.parse(
  readFileSync(new URL('./published-0.1.2.json', import.meta.url), 'utf8'),
).tier23;

const flatten = (o: object, p: string[] = []): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === 'object' && !('fontFamily' in v)
      ? flatten(v, [...p, k])
      : [[...p, k].join('.')],
  );
const blockOf = (selector: string) => css.split(`${selector} {`)[1]!.split('}')[0]!;
const root = blockOf(':root');

describe('generated outputs', () => {
  it('lists every path once', () => {
    expect(paths.length).toBe(flatten(tokens).length);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('every custom property carries the gds prefix', () => {
    const names = css.match(/^\s*--[\w-]+(?=:)/gm) ?? [];
    expect(names.length).toBeGreaterThan(700);
    for (const n of names) expect(n.trim().startsWith('--gds-')).toBe(true);
  });

  it('carries the 1508 palette and no colour mode', () => {
    expect(tokens.color.neutral['0']).toBe('#ffffff');
    expect(tokens.color.navy['7']).toBe('#1c3567');
    expect(tokens.color.yellow['bright-sun']).toBe('#ffe50e');
    expect(css).not.toContain('data-theme');
    expect(css).not.toContain('prefers-color-scheme');
    expect(light).toBe(tokens);
  });

  it(':root is Digital Service and every tool has a block with the same names', () => {
    expect(tools[0]).toBe('digital-service');
    expect(root).toContain(`--gds-color-surface-tool-base: ${tokens.color.surface.tool.base};`);
    const namesOf = (block: string) => block.match(/--gds-[a-z0-9-]+(?=:)/g)!;
    const first = namesOf(blockOf('[data-gds-tool="digital-service"]'));
    for (const tool of tools) {
      const block = blockOf(`[data-gds-tool="${tool}"]`);
      expect(namesOf(block)).toEqual(first);
      expect(block).toContain(
        `--gds-color-surface-tool-base: ${toolTokens[tool].color.surface.tool.base};`,
      );
      expect(block).not.toContain('--gds-space-');
      expect(block).not.toContain('--gds-color-navy-');
      expect(toolNames[tool]).toBeTruthy();
    }
    expect(toolTokens.monitor.color.content['on-tool-accent'].primary).toBe(
      tokens.color.neutral['10'],
    );
  });

  it('a type style carries its case, and letter spacing follows the font size', () => {
    expect(tokens.type['serif-l'].fontFamily.startsWith('"Instrument Serif"')).toBe(true);
    expect(tokens.type['serif-l'].letterSpacing).toBe('-0.03em');
    expect(tokens.type['label-s'].textTransform).toBe('uppercase');
    expect(tokens.type.label.textTransform).toBe('none');
    expect(root).toContain('--gds-type-label-s-text-transform: uppercase;');
    expect(root).toContain('--gds-type-body-m-text-transform: none;');
  });

  it('an elevation is the shadow Figma builds from its parts', () => {
    expect(tokens.elevation.pane).toBe('0px 24px 60px -20px #000d4059');
    expect(tokens.elevation.float.split(', ')).toHaveLength(2);
    expect(tokens.blur.scrim).toBe('6px');
  });

  it('ships the files of every family the tokens name', () => {
    const families = ['Instrument Sans', 'Instrument Serif', 'JetBrains Mono'];
    expect(tokens.font.family.text.startsWith('"Instrument Sans"')).toBe(true);
    expect(tokens.font.family.display.startsWith('"Instrument Serif"')).toBe(true);
    expect(tokens.font.family.mono.startsWith('"JetBrains Mono"')).toBe(true);
    for (const f of families) expect(fonts).toContain(`font-family: '${f}'`);
    expect(fonts).not.toContain('Variable');
    const files = [...fonts.matchAll(/url\(\.\/(fonts\/[^)]+)\)/g)].map((m) => m[1]!);
    expect(files.length).toBeGreaterThan(0);
    expect(fonts).not.toMatch(/https?:/);
    for (const f of files) expect(existsSync(new URL(`../dist/${f}`, import.meta.url))).toBe(true);
  });

  it('cssVar derives the property name from the path', () => {
    expect(cssVar('color.surface.default.base')).toBe('var(--gds-color-surface-default-base)');
    expect(cssVar('button.primary.bg-hover')).toBe('var(--gds-button-primary-bg-hover)');
    expect(cssVar('color.text.primary')).toBe('var(--gds-color-text-primary)');
  });
});

describe('deprecated names (TOKENS.md section 7)', () => {
  it('each old path names a live replacement and keeps its CSS name with the new value', () => {
    expect(Object.keys(deprecated).length).toBeGreaterThan(50);
    for (const [old, { use, message }] of Object.entries(deprecated)) {
      expect(paths).toContain(use);
      expect(paths).not.toContain(old);
      expect(message.startsWith(`Use ${use}.`)).toBe(true);
    }
    expect(root).toContain(`--gds-color-text-primary: ${tokens.color.content.default.primary};`);
    expect(root).toContain(`--gds-type-text-md-font-size: ${tokens.type['body-m'].fontSize};`);
    expect(meta.deprecated['--gds-color-text-primary']).toBe('--gds-color-content-default-primary');
    expect(meta.deprecated['--gds-type-text-md-font-size']).toBe('--gds-type-body-m-font-size');
  });

  it('no custom property of tier 2 or 3 published in 0.1.2 has disappeared', () => {
    const now = new Set(css.match(/--gds-[a-z0-9-]+(?=:)/g));
    const gone = published.filter((n) => !now.has(n));
    expect(gone).toEqual([]);
  });

  it('meta lists tier 1 names and what Figma does not have', () => {
    expect(meta.primitives).toContain('--gds-color-navy-7');
    expect(meta.primitives).not.toContain('--gds-color-content-default-primary');
    expect(meta.gdsOnly).toContain('color.status.critical.fg');
    expect(meta.gdsOnly).not.toContain('button.action.bg');
  });
});

describe('highcharts theme', () => {
  it('reads the categorical ramp and the 1508 roles', () => {
    expect(highcharts.colors).toHaveLength(8);
    expect(highcharts.chart.backgroundColor).toBe(tokens.color.surface.default.base);
    expect(Object.keys(highcharts.gds.sectors)).toHaveLength(5);
  });

  it('takes the accent from the tool', () => {
    expect(highchartsTheme().gds.accent).toBe(tokens.color.data.accent);
    for (const tool of tools) {
      expect(highchartsTheme(tool).gds.accent).toBe(toolTokens[tool].color.data.accent);
      expect(highchartsAccent[tool]).toBe(toolTokens[tool].color.data.accent);
    }
  });
});
