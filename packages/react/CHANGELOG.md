# @open-earth-foundation/gds-react

## 1.1.0

### Minor Changes

- 3a1f081: The shell can match the final screens of the 1508 Figma file. Both additions are off until you ask for them; code written for 1.0.0 keeps its look and behaviour, except on a phone as below.
  
  - `ToolSwitcher` takes `view="panel"`: "Your apps", a panel with a card for each tool. Items take a `description` and a `status`, and `home`, `heading`, `context` and `closeLabel` fill the rest. Without it the pill opens the same list as before.
  - `AppShell.Root` takes `sheen`: the soft light of the pages over the tool ground. White text in the light corner is below 4.5:1 on every tool but Report, so check what you place there.
  - Fix: on a phone the city's name was cut to a letter in `TopBar`. The `ToolSwitcher` in the bar is now its round button there, with the same accessible name.

### Patch Changes

- Updated dependencies [3a1f081]
  - @open-earth-foundation/gds-tokens@1.1.0

## 1.0.0

### Major Changes

- c42a065: GDS 1.0 is the design system 1508 delivered in Figma: the same 450 variables under the same names, the same text and effect styles, and its components in React. How to move an application is in `docs/handoff-1.0.md`; the comparison with Figma is in `docs/figma-parity.md`.
  
  **Tokens.** Tier 1 is the 1508 palette and scales. Tier 2 follows the Figma taxonomy (`color.surface.default.base`, `color.content.default.primary`, `color.line.border.subtle`, `color.interactive.*.bg|fg`, with `on-inverse` layers). Every tier 2 and tier 3 name of 0.1.2 still resolves: 56 paths are deprecated aliases of their replacement and leave in 1.2.0. Values changed under names that stayed: all colours, control heights (36, 44, 56), icon sizes (14, 16, 28), container corners (14px), section spacing. The placeholder ramps of tier 1 are removed.
  
  **Tool themes.** `data-gds-tool` on any ancestor gives a screen its tool's colour (`digital-service`, `report`, `inventory`, `plan`, `risk-assessment`, `monitor`, `knowledge`). `tools`, `toolNames` and `Tool` are exported from `gds-tokens`.
  
  **No dark mode.** `data-theme`, the `dark` export, `highchartsDark` and `useColorScheme` are removed. Dark surfaces are layers: components that Figma draws on both take `on="default" | "inverse"`.
  
  **Type.** Instrument Serif, Instrument Sans and JetBrains Mono, self-hosted in `gds-tokens/fonts.css`. The 18 text styles are `type.*` tokens named after the Figma styles.
  
  **Components.** New from Figma: IconButton, Link, Tag, ConfirmationBadge, Banner, Icon, IconObject, StatusIcon, ToolIcon, Logo, ProgressBar, NumberedStep, Steps, PeriodSwitch, Menu, Popover, Select, InlineSelect, InlineEdit, InlineValue, ConvertTrigger, InlineToast, FieldRow, Question, ListProgress, BadgeItem, ReportYear, RequirementItem, ToolSwitcher, PageHeader, Footer, TopBar, CompactHeader, ConvertUnitDialog, EmissionSectionCard, PlanSectionCard, TotalCard, ActionCard, SelectableSectionCard, BoxExplainer, ChartCard. Rebuilt on the 1.0 tokens: Button (`action`, `primary`, `secondary`, `tertiary`, `destructive`), Checkbox, TextField, Tooltip, KeyFigure, Dialog, Table. Kept and restyled, not in Figma: Alert, Badge, Card, RadioGroup, Switch, Tabs, AppShell, and the six from the team (SegmentedControl, Drawer, FileUpload, MissingValue, Citation, EvidenceBox). `AppShell.Root` is now the tool ground and `AppShell.Main` the content pane; the page scrolls.
  
  **Deprecated, still working until 1.2.0:** `Button variant="ghost"` (use `tertiary`) and `iconOnly` (use `IconButton`); `Tooltip side` (use `caret`); `KeyFigure label`, `unit`, `delta`, `deltaTone` (use `description`); `AppShell.TopBar`, `AppShell.Breadcrumb` and `AppShell.PageHeader` (use `TopBar` and `PageHeader`).
  
  **Charts.** `withGdsTheme(options, tool?)` and `highchartsTheme(tool?)`; the React wrappers follow the nearest `data-gds-tool`. A chart takes `figure={false}` inside a `ChartCard`, which is the figure and names it.
  
  **Robustness.** No component makes the page scroll sideways down to a width of 320: cards wrap, the bars shrink or scroll, the page header stacks. The focus ring follows the layer: light on the inverse layer and on a tool ground, where the default blue is under 3:1 (`focus-ring.color-on-inverse`).
  
  **Migration.** `pnpm exec gds-migrate src` lists old names, names from the interim brand preview, removed tier 1 names and dark-mode leftovers; `--write` rewrites the ones with one clear replacement.

### Minor Changes

- c518bce: Add Drawer: a side panel on Base UI's Drawer (focus trap, Escape, backdrop, swipe to dismiss), from the end or start edge, with a title, description, scrolling body and pinned footer, styled with the dialog aliases.
- 685bcf7: Add Citation and EvidenceBox: a document-and-page chip (as text, a link or a button), and a box that shows an answer's sources with an optional quote, note and actions, or "No evidence found" with a hint. Also adds `formatPages`.
- a7bdec0: Add FileUpload: a dropzone that picks or receives files and sorts them by type, size and count, and a list to show them with their size, error and actions. Also adds `formatFileSize`, `sortFiles`, `UploadIcon` and `FileIcon`.
- a0b4f03: Add MissingValue: the shared "— not estimated" display for absent data (principle 10), with GPC notation-key reasons (NE, NO, IE, C) plus pending, not applicable and no evidence (for AI drafts that found nothing in their sources).
- 5d6a1cd: Add SegmentedControl: a single-select, never-empty switch between views of the same content (e.g. chart and table), on Base UI ToggleGroup.

### Patch Changes

- Updated dependencies [c42a065]
  - @open-earth-foundation/gds-tokens@1.0.0

## 0.1.2

### Patch Changes

- bacab9a: Tokens and components now agree. `input.radius` is `radius.control` (it was the pill, against its own description), and `input.padding-x` is the inset on both sides of a field. `button.padding-x` is the value the Button uses (24px at md), with `button.padding-x-sm` and `button.padding-x-lg` for the other sizes. Button and Badge labels are always one line, 40 characters at most: in a space too narrow for it, a label ends in an ellipsis instead of pushing out of its container. A tab's label is one line too, three words at most.
- Updated dependencies [bacab9a]
  - @open-earth-foundation/gds-tokens@0.1.2

## 0.1.1

### Patch Changes

- e6ec3ea: Publish to GitHub Packages under the `@open-earth-foundation` scope (previously `@oef`, never published). First version available to install.
- Updated dependencies [e6ec3ea]
  - @open-earth-foundation/gds-tokens@0.1.1

## 0.1.0

First version. See the repository README for what is included. From here on, entries are written by `changeset version` from the changesets merged into `main`.
