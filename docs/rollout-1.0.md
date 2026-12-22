# Rolling out GDS 1.0

1.0 changes how every screen looks. Some prototypes already carry the 1508 brand, some carry the interim one, some are on 0.1.2. So 1.0 does not replace 0.1.2 in one step: it is published next to it, and each application moves when it is ready.

**Decision, 22 December 2026.** The development team approved releasing 1.0.0 directly, so the prerelease in stage 2 was not used: 1.0.0 is the default version, and an application moves by asking for it. Stages 0, 1 and 5 are what happened; stage 3 (moving applications) and stage 4 (the Prototype Lab) are what is left. Stage 2 is kept below as the route that was considered.

## Where things are

| Thing                         | State                                                                               |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| Branch `feature/gds-1.0-1508` | Merged into `main` with pull request 20                                             |
| `main`                        | 1.0. New work lands here                                                            |
| Published packages            | 1.0.0 is `latest`. 0.1.2 stays installable; `^0.1.2` does not move to 1.0 by itself |
| Public Storybook              | Built from `main`: shows 1.0                                                        |
| Figma (1508 file)             | One change made: the 49 missing code names. Nothing visual                          |
| Prototype Lab                 | Not touched                                                                         |

## Stages

### Stage 0. Build on a branch (done)

All work on `feature/gds-1.0-1508`, committed locally. `main` merged in, so the team's six components and the chart wrappers are on 1.0 tokens too.

### Stage 1. Review, locally

Carlos reviews before anything leaves the machine: [review-1.0.md](./review-1.0.md) lists what to open in Storybook and what to look for. Changes from the review are made on the branch.

### Stage 2. A draft pull request, and a prerelease (the prerelease was not used)

Pushing the branch and opening a **draft** pull request publishes nothing: CI runs the checks and attaches the built Storybook to the run (artifact `storybook`, kept 14 days). The release and site workflows run on `main` only.

Two things must not happen at this stage:

- The pull request is not merged. Merging to `main` rebuilds the public Storybook as 1.0 and opens "Version packages" for 1.0.0.
- The Site workflow is not run by hand on the branch. It can be (`workflow_dispatch`), and it would replace the public Storybook.

Then a prerelease, so applications can install 1.0 while 0.1.2 stays the default:

```bash
pnpm add @open-earth-foundation/gds-react@next @open-earth-foundation/gds-tokens@next
```

**Proposed way (not made):** a snapshot release from the branch. `main` is not touched by the 1.0 code.

1. One small pull request to `main` that adds `.github/workflows/prerelease.yml`. It has no package change and no changeset, so it releases nothing. (GitHub only offers a manual workflow when its file is on the default branch.)

   ```yaml
   name: Prerelease
   on:
     workflow_dispatch:
   permissions:
     contents: read
     packages: write
   jobs:
     prerelease:
       if: github.ref != 'refs/heads/main'
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: pnpm/action-setup@v4
         - uses: actions/setup-node@v4
           with:
             node-version-file: .nvmrc
             cache: pnpm
             registry-url: https://npm.pkg.github.com
             scope: '@open-earth-foundation'
         - uses: actions/setup-python@v5
           with:
             python-version: '3.12'
         - run: pnpm install --frozen-lockfile
         - run: pnpm verify
         - run: pnpm changeset version --snapshot next
         - run: pnpm build
         - run: pnpm changeset publish --tag next --no-git-tag
           env:
             NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
   ```

2. In `.changeset/config.json`, so the versions read `1.0.0-next.<date>` and not `0.0.0-next-…`:

   ```json
   "snapshot": { "useCalculatedVersion": true, "prereleaseTemplate": "{tag}.{datetime}" }
   ```

3. Run "Prerelease" from the Actions tab, on `feature/gds-1.0-1508`. Run it again after each round of fixes; applications take the newest with `@next`.

`latest` stays 0.1.2 through all of this, and the team keeps releasing 0.1.x from `main`.

The other way is changesets' prerelease mode (`changeset pre enter next`). It needs the 1.0 code on `main`, which turns the public Storybook and every later 0.1 fix into 1.0 work. Not recommended while applications are split.

**A Storybook link for 1.0.** Until 1.0 is on `main` there is no public link. Options: run it locally (`pnpm storybook`), download the `storybook` artifact from the pull request's CI run, or change the Site workflow to publish the branch under `/next/` next to `main` (a second proposal, not made).

### Stage 3. Move applications one at a time

Each application starts from one of three points. `pnpm exec gds-migrate src` says which, and lists what to change ([handoff-1.0.md, section 6](./handoff-1.0.md#6-moving-an-application)).

| Starting point                   | What it has                                                      | What the move is                                                                                                        |
| -------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| On 0.1.2                         | Placeholder colours, 0.1 components                              | Install 1.0.0. It builds at once (old names still resolve). Run `gds-migrate --write`, then check sizes by eye          |
| On the interim brand preview     | Navy text, yellow primary, 6px corners; about 50 names 1.0 lacks | Install 1.0.0, run `gds-migrate --write`, then decide the listed names one by one; replace the three removed components |
| Already on the 1508 look by hand | Its own CSS that copies the Figma values                         | Replace hand-made parts with GDS components as they are touched; set `data-gds-tool`                                    |

Suggested order: one application of each kind first, the smallest of each. What they find goes into a 1.0.x patch.

### Stage 4. Prototype Lab

The lab mirrors GDS, so it follows GDS: 1.0 comes in as its own look next to the current one, not as the default, and the new components are added there after they are reviewed here. Two things to fix in the lab when that starts: `tools/sync-gds.py` keeps only the first `:root` block, so the tool colours would be dropped; and the current preview mapping reads about 50 interim names that 1.0 does not have.

### Stage 5. 1.0.0 becomes the default (22 December 2026)

Done ahead of stage 3, with the development team's approval:

1. Merge `main` into the branch one last time, then the pull request into `main`.
2. The release workflow opens "Version packages" with 1.0.0 for the three packages. Merging it publishes 1.0.0 as `latest`, tags `v1.0.0`, and the public Storybook shows 1.0.
3. If an application still needs 0.1: cut `release/0.1` from the last 0.1 tag before the merge. Fixes there are published by hand under the tag `v0` (no workflow does this today).
4. The clock for removing deprecated names starts now: they leave in 1.2.0, two minor versions later.

## While both lines live

- New work for 0.1 lands on `main` as today. `main` is merged into the branch often, and anything that reads tokens is moved to 1.0 names there with `gds-migrate --write`.
- New components are built once, on the branch, on 1.0 tokens. Back-porting to 0.1 only when an application that cannot move yet needs it.
- The changesets on the branch: one major changeset describes 1.0; the minor changesets that came from `main` stay, so their changelog lines are in 1.0.0 too.

## Decisions that are Carlos's

1. Which application moves first, and who owns each move.
2. Whether a `release/0.1` line is kept for applications that cannot move yet (stage 5, point 3).
3. When the lab takes 1.0.
4. What goes to 1508 from the open points in [figma-parity.md](./figma-parity.md#open-points-for-1508).
