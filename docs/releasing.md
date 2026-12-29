# Versioning and releasing

Nobody creates a release by hand. Versions come out of the work through [changesets](../.changeset/README.md).

## The flow

1. **Change on a branch, open a pull request.**
2. **If a published package changed, add a changeset:** `pnpm changeset`. It asks which packages, what kind of bump, and one line for the changelog, and writes a file into `.changeset/` that goes into the pull request.

   | Bump  | Means                          | Example                            |
   | ----- | ------------------------------ | ---------------------------------- |
   | patch | nothing changes for a consumer | a colour value, a bug in a story   |
   | minor | something new, nothing removed | a new component, a new token       |
   | major | a consumer's code could break  | a token or prop renamed or removed |

   Changes to CI, docs, tooling or tests need no changeset.

3. **Merge the pull request.** Nothing is versioned yet.
4. **The release workflow opens a pull request named "Version packages"** and keeps it updated as more changesets land: version bumps for the three packages together (they are linked and always share a number), changelog entries, changeset files removed.
5. **Merging "Version packages" is the release.** The workflow publishes the packages, then creates one GitHub release for the version (`v1.2.0`): the tag, notes taken from the changelogs (`tools/release-notes.mjs`) and a zip of the generated outputs for designers: `variables.css`, `fonts.css` with the font files, `figma.variables.json`, `highcharts.ts`, `tokens.ts`. If the job fails halfway, run it again: it publishes and creates only what is missing.

## Planned versions

| Version | When           | What                                                                                              |
| ------- | -------------- | ------------------------------------------------------------------------------------------------- |
| 0.1.0   | 6 Nov 2026     | Tokens, build, checker, first components, CI                                                      |
| 0.2.0   | week of 17 Nov | Brand dry run with an invented palette; components added for the shell flows                      |
| 1.0.0   | 18 Dec 2026    | v1, contract deliverable D1: the 1508 design system, same tokens and components in Figma and code |

## Deprecating a token or a prop

A published tier 2 or tier 3 token is never renamed in place (TOKENS.md section 7):

1. Add the new path. Move the old path into `packages/tokens/tokens/deprecated.json`, pointing at the new one, with a `$deprecated` note that starts with "Use …".
2. The build keeps writing the old CSS variable with the value of its replacement, lists it in `dist/meta.json`, and the lint rule `gds/no-deprecated-tokens` reports it in a stylesheet.
3. The old path leaves two minor versions later. `deprecated.json` names that version in `removeIn`: the names deprecated in 1.0 leave in 1.2.0.

A component prop or value follows the same clock: it keeps working, maps to its replacement, carries `@deprecated Use …` in its doc comment, and leaves with the tokens.

Tier 1 (the raw scales and ramps) is not part of this promise. Applications read roles, not primitives, and `gds/no-primitive-tokens` keeps it that way.

## Where consumers get the packages

GitHub Packages, private to the OEF organisation (decided 9 Nov 2026, Milan and Pablo). The release workflow publishes with its own `GITHUB_TOKEN`; no secret to manage. Package names carry the org as scope: `@open-earth-foundation/gds-tokens`, `@open-earth-foundation/gds-react`, `@open-earth-foundation/gds-charts`.

To install in the Digital Service (or any OEF repo):

1. `.npmrc` in the consuming repo:
   ```
   @open-earth-foundation:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```
2. Locally, `GITHUB_TOKEN` is a personal access token with `read:packages` (classic) or a fine-grained token with package read on the org. In GitHub Actions the workflow's own `GITHUB_TOKEN` works once the workflow has `packages: read` **and** the repo has been granted access to each package it installs: on GitHub, the package's Package settings → Manage Actions access → Add Repository, role Read. Do this for `gds-tokens` and `gds-react` (and `gds-charts` if used); without it CI fails `npm ci` / `pnpm install` with a 403. A package admin has to add it; ask in the gds-ds repo.
3. `pnpm add @open-earth-foundation/gds-tokens @open-earth-foundation/gds-react`.

What an application imports and how it moves from 0.1.2 to 1.0 is in [handoff-1.0.md](./handoff-1.0.md).

Each version is also attached to its GitHub release as a zip of the generated outputs, for designers and anyone without a package manager.
