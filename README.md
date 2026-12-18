# GDS: the GCoM Digital Service design system

One token source and one set of components, the same in Figma and in code, so that every tool of the Digital Service reads as one service.

**See it:** [open-earth-foundation.github.io/gds-ds](https://open-earth-foundation.github.io/gds-ds/) has the overview, the architecture, the tokens and every component with its variants and states. It is this repository's Storybook, published from `main`, so it shows the released version.

**1.0 is the design system 1508 delivered in Figma**, token for token and component for component. It is being rolled out next to 0.1.2, one application at a time:

- [docs/handoff-1.0.md](./docs/handoff-1.0.md): for developers. Install, import, tool colours, layers, moving from 0.1.2.
- [docs/figma-parity.md](./docs/figma-parity.md): Figma against the code, and the open points for 1508.
- [docs/rollout-1.0.md](./docs/rollout-1.0.md): the stages and who decides.

The repository holds the token rules and files, the build that turns them into CSS, TypeScript, Figma variables and a Highcharts theme, the components on [Base UI](https://base-ui.com) with CSS Modules, and the checks that keep all of it honest.

| Package                                                                       | What                                                                                                                      | Import                                                                                                                                                                  |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@open-earth-foundation/gds-tokens`](./packages/tokens)                      | DTCG token files, rules, checker, generated outputs                                                                       | `@open-earth-foundation/gds-tokens`, `@open-earth-foundation/gds-tokens/css`, `@open-earth-foundation/gds-tokens/highcharts`, `@open-earth-foundation/gds-tokens/figma` |
| [`@open-earth-foundation/gds-react`](./packages/react)                        | The components: the 59 of the Figma file and the ones GDS keeps besides ([the map](./docs/figma-parity.md#component-map)) | `@open-earth-foundation/gds-react`, `@open-earth-foundation/gds-react/styles.css`                                                                                       |
| [`@open-earth-foundation/gds-charts`](./packages/charts)                      | Highcharts theme, React wrappers and the conventions every chart follows                                                  | `@open-earth-foundation/gds-charts`                                                                                                                                     |
| [`@open-earth-foundation/stylelint-plugin-gds`](./tools/stylelint-plugin-gds) | The lint rule that rejects raw values in component styles (private)                                                       |                                                                                                                                                                         |

## Use it in an app

Packages are on GitHub Packages, private to the OEF organisation. Once your repo has the `.npmrc` lines from [`docs/releasing.md`](./docs/releasing.md):

```bash
pnpm add @open-earth-foundation/gds-tokens @open-earth-foundation/gds-react
```

```tsx
import '@open-earth-foundation/gds-tokens/css'; // --gds-* variables
import '@open-earth-foundation/gds-tokens/fonts.css'; // Instrument Sans, Instrument Serif, JetBrains Mono
import '@open-earth-foundation/gds-react/styles.css'; // component styles
import { Button, TextField } from '@open-earth-foundation/gds-react';
```

A screen takes its tool's colour from `data-gds-tool="inventory"` (or `report`, `plan`, `risk-assessment`, `monitor`, `knowledge`) on any ancestor. There is no dark mode: dark surfaces are layers, and a component on one takes `on="inverse"`.

## How it is built

Three tiers of tokens, the same three as the Figma collections. Primitives hold raw values: the 1508 palette and scales, and GDS's own scales for what Figma does not state (motion, z-index). Semantic roles name a job and come in ladders (`surface.default.base / subtle / emphasized`), so "a bit darker" has one answer everywhere. Component aliases point at roles and never at values. The rule in one sentence: **anyone can create an alias, nobody can create a value.** [`packages/tokens/TOKENS.md`](./packages/tokens/TOKENS.md) has the full set.

Components take behavior from Base UI (headless, accessible, state exposed as data attributes) and take every visual value from the tokens through CSS Modules. One root class per component (`gds-button`), parts as `gds-button__icon`, variants and sizes as `data-variant` / `data-size`, the layer as `data-on`, state as Base UI sets it (`data-disabled`, `data-checked`, `data-active`, `data-open`). [`docs/component-conventions.md`](./docs/component-conventions.md) spells it out.

What fails the build: a raw value outside primitives, a token referencing the wrong tier, a tool theme that lacks a role (`tools/check.py`); a variable or style that differs from the Figma snapshot (`tools/figma-parity.mjs`); a raw colour, length or duration, a primitive or an unknown name in a component stylesheet (`gds/no-raw-values`, `gds/no-primitive-tokens`, `gds/no-unknown-tokens`); a contrast ratio below the rule for a pair of roles the code owns.

## Work in this repository

```bash
pnpm install
pnpm verify        # check + build + lint + typecheck + test, what CI runs
pnpm storybook     # every component, every state, every tool
```

Branches `feature/<thing>` or `fix/<thing>`, one reviewer, the pull request template asks for the reason. A change to a published package adds a changeset (`pnpm changeset`). A change to a rule is recorded in the [decision log](https://app.notion.com/p/40ceb557728b8163be19fb3472bd19a0). [CONTRIBUTING.md](./CONTRIBUTING.md) has the rest.

## Where the thinking lives

- [Design principles](https://claude.ai/artifact/YXpw4QWUCALTg9r4HBDaA8): the 17 principles, the brand-application checklist, the timeline.
- [Tokens, visually](https://claude.ai/artifact/GHkWLkqbgxJWoTEDcr1QJp): naming, ladders, component anatomy with live previews.
- [Brand swap simulator](https://claude.ai/artifact/T9J1LKgcwtS4ELpxFjxEBa): the swap as it was imagined before the brand arrived; kept for the record.
- [Decision log](https://app.notion.com/p/40ceb557728b8163be19fb3472bd19a0) (Notion, OEF).
- [Everything in one place](https://claude.ai/artifact/VKoUYR4mszTj4XDE1Z4B7s).

## Status and licence

Published: 0.1.2. 1.0 is on the branch `feature/gds-1.0-1508` until its review; [docs/rollout-1.0.md](./docs/rollout-1.0.md) says what happens next. The interim brand that was built from the PDF guideline before the Figma file existed is superseded; [docs/brand-application.md](./docs/brand-application.md) keeps the record.

MIT. Base UI is MIT; Instrument Sans, Instrument Serif and JetBrains Mono are under the SIL Open Font License 1.1.
