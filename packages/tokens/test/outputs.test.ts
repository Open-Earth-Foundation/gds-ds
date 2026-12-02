// Runs against dist/: `pnpm build` first. CI does.
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { light, dark, cssVar, paths } from '../dist/tokens.js';
import { highchartsTheme } from '../dist/highcharts.js';

const css = readFileSync(new URL('../dist/variables.css', import.meta.url), 'utf8');
const fonts = readFileSync(new URL('../dist/fonts.css', import.meta.url), 'utf8');

const flatten = (o: object, p: string[] = []): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === 'object' && !('fontFamily' in v)
      ? flatten(v, [...p, k])
      : [[...p, k].join('.')],
  );

describe('generated outputs', () => {
  it('light and dark have the same paths', () => {
    expect(flatten(light)).toEqual(flatten(dark));
    expect(paths.length).toBe(flatten(light).length);
  });

  it('every custom property carries the gds prefix', () => {
    const names = css.match(/^\s*--[\w-]+(?=:)/gm) ?? [];
    expect(names.length).toBeGreaterThan(400);
    for (const n of names) expect(n.trim().startsWith('--gds-')).toBe(true);
  });

  it('dark mode only overrides what changes', () => {
    const darkBlock = css.split(':root[data-theme="dark"]')[1]!.split('}')[0]!;
    expect(darkBlock).toContain('--gds-color-surface-base: #040810');
    expect(darkBlock).not.toContain('--gds-color-navy-');
    expect(darkBlock).not.toContain('--gds-space-');
    expect(darkBlock).not.toContain('--gds-radius-');
  });

  it('the brand ramps carry the guideline values and no mode', () => {
    expect(light.color.navy['7']).toBe('#1c3567');
    expect(light.color.yellow['6']).toBe('#fad307');
    expect(dark.color.navy).toEqual(light.color.navy);
    expect(css).not.toMatch(/--gds-color-[a-z]+-(light|dark)-\d/);
  });

  it('a glow is a ramp step at 40%, and a gradient is a list of stops ending transparent', () => {
    expect(light.color.alpha['blue-7']['40']).toBe(`${light.color.blue['7']}66`);
    expect(light.gradient.glow.yellow).toMatch(/^#fad307[0-9a-f]{2} 0%, .+ #fad30700 100%$/);
    expect(css).toContain('--gds-gradient-glow-yellow: #fad307');
  });

  it('letter spacing follows the font size', () => {
    expect(light.type.display.lg.letterSpacing).toBe('-0.01em');
    expect(light.type.text.md.letterSpacing).toBe('-0.005em');
  });

  it('ships the files of the family the tokens name', () => {
    expect(light.font.family.text.startsWith('"Instrument Sans"')).toBe(true);
    const files = [...fonts.matchAll(/url\(\.\/(fonts\/[^)]+)\)/g)].map((m) => m[1]!);
    expect(files.length).toBeGreaterThan(0);
    expect(fonts).toContain("font-family: 'Instrument Sans'");
    expect(fonts).not.toMatch(/https?:/);
    for (const f of files) expect(existsSync(new URL(`../dist/${f}`, import.meta.url))).toBe(true);
  });

  it('cssVar derives the property name from the path', () => {
    expect(cssVar('color.surface.base')).toBe('var(--gds-color-surface-base)');
    expect(cssVar('button.primary.bg-hover')).toBe('var(--gds-button-primary-bg-hover)');
  });

  it('highcharts theme reads the categorical ramp', () => {
    expect(highchartsTheme('light').colors).toHaveLength(8);
    expect(highchartsTheme('dark').chart.backgroundColor).toBe(dark.color.surface.base);
  });
});
