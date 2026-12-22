# GDS 1.0: handoff for developers

GDS 1.0 is the design system 1508 delivered in Figma, in code: the same tokens under the same names, the same components with the same variants. This page says how to start using it, and how to move an application that already uses GDS.

1.0 is not the default install yet. `pnpm add @open-earth-foundation/gds-react` still gives 0.1.2. Applications move one at a time; [rollout-1.0.md](./rollout-1.0.md) has the order and the dates.

- Figma file: [Digital Service Prototype, page "↪ components"](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=792-62475)
- Parity, component by component, and the open points for 1508: [figma-parity.md](./figma-parity.md)
- Parity for tokens, old names and changed values: [figma-parity-tokens.md](./figma-parity-tokens.md)

## 1. Install

The packages are on GitHub Packages, private to the OEF organisation. The `.npmrc` lines and the Actions access each repository needs are in [releasing.md](./releasing.md#where-consumers-get-the-packages).

```bash
pnpm add @open-earth-foundation/gds-tokens@1 @open-earth-foundation/gds-react@1
```

1.0.0 is the default version. An application on `^0.1.2` stays on 0.1 until it asks for 1.0: nothing upgrades by itself. Charts: add `@open-earth-foundation/gds-charts@1` and `highcharts`.

## 2. Import

Three stylesheets, once, at the root of the application:

```tsx
import '@open-earth-foundation/gds-tokens/css'; // the --gds-* variables
import '@open-earth-foundation/gds-tokens/fonts.css'; // Instrument Sans, Instrument Serif, JetBrains Mono
import '@open-earth-foundation/gds-react/styles.css'; // component styles and the page base

import { Button, Tag, TextField } from '@open-earth-foundation/gds-react';
```

The fonts are in the package (SIL Open Font License). Nothing is loaded from another server.

## 3. The tool colour

Each tool of the Digital Service has its colour. A screen takes it from one attribute on any ancestor, usually `<html>` or the application root:

```html
<html data-gds-tool="inventory"></html>
```

| `data-gds-tool`   | Tool                      |
| ----------------- | ------------------------- |
| `digital-service` | Digital Service (default) |
| `report`          | Report                    |
| `inventory`       | Inventory                 |
| `plan`            | Plan                      |
| `risk-assessment` | Risk Assessment           |
| `monitor`         | Monitor                   |
| `knowledge`       | Knowledge                 |

Without the attribute a screen is Digital Service. The attribute changes eight roles: `color.surface.tool.base`, `.accent` and `.tint`, `color.surface.on-tool.selected`, `color.content.on-tool.primary`, `color.content.on-tool-accent.primary`, `color.line.border.on-tool` and `color.data.accent`. Components that sit on the tool ground (the top bar, steps, tool switcher, footer) and the ones that carry the accent (period switch, icon object, progress bar) follow it with no prop.

In TypeScript: `import { tools, toolNames, type Tool } from '@open-earth-foundation/gds-tokens'`.

A part of a screen can show another tool: put the attribute on that part.

## 4. Layers, and no dark mode

There is no dark mode in 1.0. `data-theme` and `prefers-color-scheme` do nothing; remove them.

Dark surfaces are layers of the same screen:

| Layer   | Ground                    | Text and controls on it      |
| ------- | ------------------------- | ---------------------------- |
| Default | `color.surface.default.*` | `color.content.default.*`    |
| Inverse | `color.surface.inverse.*` | `color.content.on-inverse.*` |
| Tool    | `color.surface.tool.base` | `color.content.on-tool.*`    |

A component that Figma draws on both layers takes `on="default"` or `on="inverse"`. Figma calls this property On, Layer or Surface depending on the component; in code it is always `on`. A component does not find out by itself what it sits on: when you place a `Button` on an inverse panel, pass `on="inverse"`.

The page ground is `color.surface.default.subtle` (the off-white behind cards). Cards and fields are `color.surface.default.base` (white).

## 5. Rules that changed

**Buttons.** The variant says what the button is for.

| `variant`     | Looks               | Use                                                                                  |
| ------------- | ------------------- | ------------------------------------------------------------------------------------ |
| `action`      | yellow              | Resolve something that needs the user. One per view at most, next to a yellow signal |
| `primary`     | black (the default) | The main next step                                                                   |
| `secondary`   | outline             | Alternatives                                                                         |
| `tertiary`    | text with an arrow  | A quiet action. For navigation use `Link`                                            |
| `destructive` | red (not in Figma)  | Delete, remove                                                                       |

`variant="ghost"` still works and gives `tertiary`. `iconOnly` still works; use `IconButton`. Both leave in 1.2.

**Tags.** The style carries the meaning: `outline` is settled, `dashed` is provisional, `subtle` is a category, `solid` is the audience, `attention` needs a look. `Tag` is for these; `Badge` is for status (good, warning, critical, info, neutral, AI).

**Banner and Alert.** `Banner` is the 1508 component: a prompt with a title, a tag and one action. `Alert` is for status messages (info, good, warning, critical); it is not in Figma.

**Links.** `Link` has four looks: `underline` (in text), `arrow`, `action` (with the yellow bar) and `subtle`. A `Button` is for actions, a `Link` for going somewhere.

**Type.** Three families: Instrument Serif for display, Instrument Sans for text, JetBrains Mono for labels. A text style in Figma has the same name as a token: "Body M / Strong" is `type.body-m-strong`. In CSS: `font: var(--gds-type-body-m-strong)`. Labels are upper case through the style (`--gds-type-label-text-transform`): type them in sentence case.

## 6. Moving an application

There are three starting points. The tool tells you which one a codebase is at.

```bash
pnpm exec gds-migrate src
```

It reads stylesheets, scripts, markup and templates (CSS, SCSS, TS, TSX, JS, HTML, Vue, Svelte, MDX, Python, YAML…), changes nothing, and lists what it found in six groups:

| Group   | What                                                                    | With `--write`     |
| ------- | ----------------------------------------------------------------------- | ------------------ |
| renamed | A 0.1.2 name with a new name in 1.0 (56 of them)                        | rewritten          |
| interim | A name from the interim brand preview with one clear replacement        | rewritten          |
| decide  | A name from the interim brand preview with no single replacement        | listed with a note |
| removed | A tier 1 name that is gone, with its old value and the roles that match | listed             |
| unknown | A `--gds-*` name that 1.0 does not have                                 | listed             |
| dark    | `data-theme` and `prefers-color-scheme`                                 | listed             |

```bash
pnpm exec gds-migrate src --write
```

It exits with 1 while something needs a person, so it can run in CI.

**From 0.1.2.** Every tier 2 and tier 3 name of 0.1.2 still works in 1.0: the old CSS variable is written with the value of its replacement. So the application builds after the upgrade, and the renames can follow. What to check by eye, because values changed under names that stayed:

- Colours: 0.1.2 had placeholder ramps; all colours are now the 1508 palette.
- Controls are taller: small 36 (was 32), medium 44 (was 40), large 56 (was 48).
- Icons: small 14, medium 16, large 28 (were 16, 20, 24).
- Containers have 14px corners (were 12); buttons and tags are pills.
- Section spacing is 3.5rem (was 3).
- `Dialog` is 520 wide by default (`size="modal-sm"`); it was up to 800. Pass `size="modal-lg"` for the wide one.
- `Tooltip` has a caret; `Card` has more padding; `Tabs` are text with a line under the active one.
- `Table`: rows and header have no fill; cells are 16px padded, centred vertically, in Body M; the header is the small capital label. A row tints under the pointer only with `editable`. Before, every row did.
- `AppShell`: the root is the tool ground and `AppShell.Main` is the content pane with round corners. The page scrolls; before, the top bar was fixed and the main area scrolled inside. Put `data-gds-tool` on `AppShell.Root`.

The full list of 46 sizes, spacings, corners, shadows and type values that moved is in [figma-parity-tokens.md, section 4](./figma-parity-tokens.md#4-values-that-changed-under-a-name-that-stayed).

**From the interim brand preview** (navy text, yellow primary buttons, 6px corners, built from the PDF guideline before the Figma file existed). That preview was never published as a version. About 50 of its names do not exist in 1.0: `color.tone.*`, `color.workflow.*`, `glow.*`, the filled `tabs.*`, `button.strong.*`, `color.surface.page`, `color.text.heading`. The tool rewrites the 11 with one clear replacement and lists the rest with what to use. Its components `Backdrop`, `StatusNode` and `IconDisc` are gone: use `StatusIcon` and `IconObject`. The `strong` button is gone: use `primary` or `action` by the rule above. Badge kinds `draft`, `working` and `ready` are gone: use `Tag` (`dashed` for a draft, `outline` for settled).

**Not started.** Install, import the three stylesheets, set `data-gds-tool`.

## 7. What leaves, and when

| Thing                                                                | State in 1.0                                    | Leaves |
| -------------------------------------------------------------------- | ----------------------------------------------- | ------ |
| 56 token paths of 0.1.2 (`color.text.*`, `color.border.*`, …)        | work, deprecated                                | 1.2.0  |
| `Button variant="ghost"`, `Button iconOnly`                          | work, deprecated                                | 1.2.0  |
| `Tooltip side`                                                       | works, deprecated: use `caret`                  | 1.2.0  |
| `KeyFigure label`, `unit`, `delta`, `deltaTone`                      | work, deprecated                                | 1.2.0  |
| `AppShell.TopBar`, `AppShell.Breadcrumb`, `AppShell.PageHeader`      | work, deprecated: use `TopBar` and `PageHeader` | 1.2.0  |
| Dark mode: `data-theme`, the `dark` export, `highchartsDark`         | removed                                         |        |
| `useColorScheme` in `gds-charts/react`                               | removed: charts follow the tool                 |        |
| Tier 1 placeholder ramps (`color.neutral.light.*`, `color.amber.*`…) | removed                                         |        |

The 1.2 clock starts when 1.0.0 is the default install, not before.

To keep old names from coming back, run `gds-migrate src` in the application's CI: it fails while a deprecated, removed or unknown name is in the code. (The stylelint rules GDS uses on itself are private to this repository for now.)

## 8. Charts

`@open-earth-foundation/gds-charts` follows the tool instead of the colour scheme:

- `withGdsTheme(options, tool?)` and `highchartsTheme(tool?)`.
- The React wrappers read the nearest `data-gds-tool` and follow it when it changes. A chart takes `tool` to override.
- A series takes `accent` to use the tool's colour.
- Put a chart in `ChartCard`; the text styles inside a chart are named in its README.

Sector colours are `color.data.sector.*`. Two of them, transportation and AFOLU, are hard to tell apart for people with red-green colour blindness: give sectors a second cue (a label, a pattern, an order).

## 9. Components

Every component has a README next to its code (`packages/react/src/components/<Name>/README.md`) with the Figma link, the usage rule from Figma, the props and the tokens it reads, and stories in Storybook for every variant and state. The component map with Figma links is in [figma-parity.md](./figma-parity.md#component-map).

<!-- component-list:start -->

- **Core:** `Alert`, `Badge`, `Banner`, `Button`, `Card`, `Checkbox`, `Citation`, `ConfirmationBadge`, `Dialog`, `Drawer`, `EvidenceBox`, `FileUpload`, `Icon`, `IconButton`, `IconObject`, `InlineEdit`, `InlineSelect`, `Link`, `Menu`, `NumberedStep`, `Popover`, `ProgressBar`, `Question`, `RadioGroup`, `SegmentedControl`, `Select`, `StatusIcon`, `Switch`, `Tabs`, `Tag`, `TextField`, `Tooltip`
- **Data:** `ActionCard`, `BadgeItem`, `BoxExplainer`, `ChartCard`, `ConvertTrigger`, `ConvertUnitDialog`, `EmissionSectionCard`, `FieldRow`, `InlineToast`, `InlineValue`, `KeyFigure`, `ListProgress`, `MissingValue`, `PlanSectionCard`, `ReportYear`, `RequirementItem`, `SelectableSectionCard`, `Table`, `TotalCard`
- **Shell:** `AppShell`, `CompactHeader`, `Footer`, `PageHeader`, `PeriodSwitch`, `Steps`, `ToolSwitcher`, `TopBar`
- **Brand:** `Logo`, `ToolIcon`

<!-- component-list:end -->

## 10. Known open points

These are as 1508 delivered them. GDS has not changed a Figma value; where code had to choose, the README of the component says what it chose. The full list is in [figma-parity.md](./figma-parity.md#open-points-for-1508).

- No error state on inputs and no status colours in Figma: `error` on fields, `Alert`, `Badge` and the `destructive` button are GDS's own.
- The field border is fainter than the 3:1 a control outline needs. Do not rely on the border alone to show a field; keep the label.
- White text on the selected item of the tool ground is below 4.5:1 in six tools.
- Figma draws hover, focus and disabled for fields, rows and cards. For Button (beyond its open dropdown), Button icon, Link, Checkbox, Step and Period switch it draws none. Code has them, built from the state tokens the file does have.
- Stories of the 1508 components are in English. The six components the team wrote for 0.1 follow the Language switch.

## 11. Questions

Ask in the gds-ds repository (an issue), or Carlos. A rule that changes is recorded in the [decision log](https://app.notion.com/p/40ceb557728b8163be19fb3472bd19a0).
