import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const script = fileURLToPath(new URL('../tools/migrate.mjs', import.meta.url));

const run = (dir: string, ...flags: string[]) => {
  try {
    return { code: 0, out: execFileSync('node', [script, dir, ...flags], { encoding: 'utf8' }) };
  } catch (error) {
    const e = error as { status: number; stdout: string };
    return { code: e.status, out: e.stdout };
  }
};

const sheet = (css: string) => {
  const dir = mkdtempSync(path.join(tmpdir(), 'gds-migrate-'));
  const file = path.join(dir, 'app.css');
  writeFileSync(file, css);
  return { dir, read: () => readFileSync(file, 'utf8') };
};

describe('gds-migrate', () => {
  it('reports without changing anything unless --write is given', () => {
    const { dir, read } = sheet('.a { color: var(--gds-color-text-primary); }');
    const { code, out } = run(dir);
    expect(code).toBe(1);
    expect(out).toContain('--gds-color-text-primary → --gds-color-content-default-primary');
    expect(read()).toContain('--gds-color-text-primary');
  });

  it('renames 0.1.2 names and interim names that have one replacement', () => {
    const { dir, read } = sheet(
      '.a { color: var(--gds-color-text-primary); background: var(--gds-color-surface-page); gap: var(--gds-space-gap-sm); }',
    );
    expect(run(dir, '--write').code).toBe(0);
    expect(read()).toBe(
      '.a { color: var(--gds-color-content-default-primary); background: var(--gds-color-surface-default-subtle); gap: var(--gds-space-gap-sm); }',
    );
  });

  it('leaves what a person has to decide and says so', () => {
    const css =
      '.a { color: var(--gds-color-tone-navy-line); padding: var(--gds-space-5); margin: var(--gds-nope); }\n[data-theme="dark"] .a { color: red; }';
    const { dir, read } = sheet(css);
    const result = JSON.parse(run(dir, '--write', '--json').out);
    expect(read()).toBe(css);
    expect(Object.keys(result.decide)).toEqual(['--gds-color-tone-navy-line']);
    expect(result.removed['--gds-space-5'].value).toBe('1.25rem');
    expect(Object.keys(result.unknown)).toEqual(['--gds-nope']);
    expect(Object.keys(result.dark)).toEqual(['data-theme']);
  });

  it('does not touch a name that only starts like an old one', () => {
    const { dir, read } = sheet('.a { color: var(--gds-color-surface-default-base); }');
    expect(run(dir, '--write').code).toBe(0);
    expect(read()).toContain('--gds-color-surface-default-base');
  });
});
