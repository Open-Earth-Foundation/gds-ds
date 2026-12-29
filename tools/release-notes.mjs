// Notes for the GitHub release of the current version, taken from the changelogs `changeset version` writes.
// The three packages are linked: one version, one release. A change that touches several packages is in each of their
// changelogs, so it is listed once here.
//
//   node tools/release-notes.mjs            the notes, in Markdown
//   node tools/release-notes.mjs --version  the version alone, e.g. 1.1.0
import { readFileSync } from 'node:fs';

const REPO = 'https://github.com/Open-Earth-Foundation/gds-ds';
const PACKAGES = ['tokens', 'react', 'charts'];
const KINDS = ['Major Changes', 'Minor Changes', 'Patch Changes'];

const read = (path) => readFileSync(new URL(`../packages/${path}`, import.meta.url), 'utf8');
const versionOf = (name) => JSON.parse(read(`${name}/package.json`)).version;

// Linked packages share a number, but one that did not change keeps its old one: the release takes the highest.
const byNumber = (a, b) => a.localeCompare(b, 'en', { numeric: true });
const version = PACKAGES.map(versionOf).sort(byNumber).at(-1);

/** The entries of this version in one changelog: [{ kind, id, text }]. */
function entries(changelog) {
  const found = [];
  let inVersion = false;
  let kind;
  for (const line of changelog.split('\n')) {
    if (line.startsWith('## ')) inVersion = line.slice(3).trim() === version;
    else if (!inVersion) continue;
    else if (line.startsWith('### ')) kind = line.slice(4).trim();
    else if (line.startsWith('- ')) {
      const [, id, text] = line.match(/^- (?:([0-9a-f]{7,}): )?(.*)$/);
      found.push({ kind, id: id ?? text, text: `- ${text}` });
    } else if (found.length) found.at(-1).text += `\n${line.trimEnd()}`;
  }
  return found.filter((entry) => !entry.text.startsWith('- Updated dependencies'));
}

function notes() {
  const changes = new Map();
  for (const entry of PACKAGES.flatMap((name) => entries(read(`${name}/CHANGELOG.md`)))) {
    const seen = changes.get(entry.id);
    if (!seen || KINDS.indexOf(entry.kind) < KINDS.indexOf(seen.kind)) {
      changes.set(entry.id, entry);
    }
  }
  if (!changes.size) throw new Error(`No changelog entry for ${version}`);

  const sections = KINDS.map((kind) => [
    kind,
    [...changes.values()].filter((entry) => entry.kind === kind),
  ])
    .filter(([, list]) => list.length)
    .map(([kind, list]) => `## ${kind}\n\n${list.map((entry) => entry.text.trim()).join('\n')}`);

  const at = `${REPO}/blob/v${version}`;
  const changelogs = PACKAGES.map((name) => `[${name}](${at}/packages/${name}/CHANGELOG.md)`);
  return [
    `GDS ${version}, the GCoM Digital Service design system.`,
    ...sections,
    `## Install\n\n${PACKAGES.map((name) => `\`@open-earth-foundation/gds-${name}\` ${versionOf(name)}`).join(', ')}, from GitHub Packages. Access is explained in [releasing.md](${at}/docs/releasing.md). Changelogs: ${changelogs.join(', ')}.`,
    `## Attached, for designers and anyone without a build\n\n\`gds-tokens-dist-${version}.zip\`: \`variables.css\`, \`fonts.css\` with the font files, \`figma.variables.json\`, \`highcharts.ts\` and \`tokens.ts\`.`,
  ].join('\n\n');
}

console.log(process.argv.includes('--version') ? version : notes());
