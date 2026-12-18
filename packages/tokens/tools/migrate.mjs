#!/usr/bin/env node
// Moves a codebase to the GDS 1.0 variable names.
//
//   npx gds-migrate <folder or file> [more…]            report only, changes nothing
//   npx gds-migrate <folder or file> [more…] --write    rename what has one clear replacement
//
// It reads every --gds-* name in the files and sorts it into one of five groups:
//   renamed     a name from 0.1.2 that 1.0 still writes but will drop (dist/meta.json). Rewritten with --write.
//   interim     a name only the interim brand preview had, with one replacement. Rewritten with --write.
//   decide      an interim name with no single replacement. Reported with what to do instead.
//   removed     a tier 1 name 1.0 does not have. Reported with its old value and the 1.0 roles that hold that value.
//   unknown     a --gds-* name that never existed.
// It also reports what is left of dark mode (data-theme, prefers-color-scheme), which 1.0 does not have.
// Exit code 1 when something needs a person; 0 when the files are clean.

import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const pkg = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = async (f) => JSON.parse(await readFile(path.join(pkg, f), 'utf8'));

const args = process.argv.slice(2);
const write = args.includes('--write');
const asJson = args.includes('--json');
const targets = args.filter((a) => !a.startsWith('--'));
if (!targets.length || args.includes('--help')) {
  console.log('usage: gds-migrate <folder or file> [more…] [--write] [--json]');
  process.exit(targets.length ? 0 : 2);
}

const meta = await json('dist/meta.json');
const map = await json('tools/migration-map.json');
const css = await readFile(path.join(pkg, 'dist/variables.css'), 'utf8');

const known = new Set(meta.names);
const renamed = meta.deprecated;
const primitives = new Set(meta.primitives);

// 1.0 roles by the value they hold with the default tool, to suggest a role for a removed tier 1 name.
const rolesByValue = new Map();
for (const [, name, value] of css
  .split(':root {')[1]
  .split('\n}')[0]
  .matchAll(/^\s*(--gds-[a-z0-9-]+):\s*(.+);$/gm)) {
  if (primitives.has(name) || name in renamed) continue;
  rolesByValue.set(value, [...(rolesByValue.get(value) ?? []), name]);
}
const sameValue = (value) => (rolesByValue.get(value) ?? []).slice(0, 6);

const TEXT =
  /\.(css|scss|sass|less|pcss|html?|vue|svelte|astro|[cm]?[jt]sx?|mdx?|json|py|ya?ml|svg)$/;
const SKIP = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
  'storybook-static',
  'coverage',
]);

async function* files(target) {
  const info = await stat(target);
  if (info.isFile()) return yield target;
  for (const entry of await readdir(target, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) yield* files(full);
    else if (TEXT.test(entry.name)) yield full;
  }
}

const found = { renamed: {}, interim: {}, decide: {}, removed: {}, unknown: {}, dark: {} };
const note = (group, name, file, extra) => {
  const entry = (found[group][name] ??= { ...extra, files: {} });
  entry.files[file] = (entry.files[file] ?? 0) + 1;
};

let changedFiles = 0;
let scanned = 0;
for (const target of targets) {
  for await (const file of files(target)) {
    const before = await readFile(file, 'utf8');
    if (!before.includes('--gds-') && !/data-theme|prefers-color-scheme/.test(before)) continue;
    scanned += 1;
    const shown = path.relative(process.cwd(), file);
    const after = before.replace(/--gds-[a-z0-9]+(?:-[a-z0-9]+)*/g, (name) => {
      if (name in renamed) {
        note('renamed', name, shown, { to: renamed[name] });
        return renamed[name];
      }
      if (known.has(name)) return name;
      const interim = map.interim[name];
      if (interim?.to) {
        note('interim', name, shown, interim);
        return interim.to;
      }
      if (interim) note('decide', name, shown, { note: interim.note });
      else if (map.removed[name])
        note('removed', name, shown, {
          ...map.removed[name],
          roles: sameValue(map.removed[name].value),
        });
      else note('unknown', name, shown, {});
      return name;
    });
    for (const [mark] of before.matchAll(/data-theme|prefers-color-scheme/g))
      note('dark', mark, shown, {});
    if (write && after !== before) {
      await writeFile(file, after);
      changedFiles += 1;
    }
  }
}

const count = (group) => Object.keys(found[group]).length;
const needsAPerson = count('decide') + count('removed') + count('unknown') + count('dark');
const toRewrite = count('renamed') + count('interim');

if (asJson) {
  console.log(JSON.stringify({ write, scanned, changedFiles, ...found }, null, 2));
} else {
  const where = (entry) =>
    Object.entries(entry.files)
      .map(([file, n]) => `${file}${n > 1 ? ` ×${n}` : ''}`)
      .join(', ');
  const section = (title, group, line) => {
    const names = Object.keys(found[group]).sort();
    if (!names.length) return;
    console.log(`\n${title} (${names.length})`);
    for (const name of names) {
      console.log(`  ${line(name, found[group][name])}`);
      console.log(`      ${where(found[group][name])}`);
    }
  };
  console.log(
    `GDS 1.0 migration: ${scanned} files with GDS names${write ? `, ${changedFiles} rewritten` : ''}`,
  );
  section(
    write ? 'Renamed' : 'To rename (run again with --write)',
    'renamed',
    (n, e) => `${n} → ${e.to}`,
  );
  section(
    write
      ? 'Renamed from the interim preview'
      : 'To rename, from the interim preview (run again with --write)',
    'interim',
    (n, e) => `${n} → ${e.to}${e.note ? `\n      ${e.note}` : ''}`,
  );
  section('Decide: no single replacement', 'decide', (n, e) => `${n}\n      ${e.note}`);
  section(
    'Removed tier 1 names: use a role',
    'removed',
    (n, e) =>
      `${n} (was ${e.value} in ${e.from})\n      ${
        e.roles.length
          ? `1.0 roles with that value: ${e.roles.join(', ')}`
          : 'no 1.0 role has that value: pick the role by its job'
      }`,
  );
  section('Unknown names', 'unknown', (n) => n);
  section('Dark mode: 1.0 has none, a dark surface is the inverse layer', 'dark', (n) => n);
  if (!toRewrite && !needsAPerson) console.log('\nNothing to change.');
  else
    console.log(
      `\n${toRewrite} names ${write ? 'renamed' : 'to rename'}, ${needsAPerson} for a person to decide. Guide: docs/handoff-1.0.md`,
    );
}
process.exit(needsAPerson || (!write && toRewrite) ? 1 : 0);
