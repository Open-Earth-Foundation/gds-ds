# @open-earth-foundation/gds-charts

## 1.1.0

### Patch Changes

- Updated dependencies [3a1f081]
  - @open-earth-foundation/gds-react@1.1.0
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

- 6f606de: Add React chart components at `@open-earth-foundation/gds-charts/react` (StackedBarChart, LineChart, ChartDataTable) that render safely on the server: Highcharts loads in the browser only, and the server HTML carries a height-reserving placeholder and the data table. Add `withGdsTheme(options, mode)`, typed as Highcharts `Options`. The Highcharts peer range is now >=12.

### Patch Changes

- Updated dependencies [c518bce]
- Updated dependencies [685bcf7]
- Updated dependencies [a7bdec0]
- Updated dependencies [c42a065]
- Updated dependencies [a0b4f03]
- Updated dependencies [5d6a1cd]
  - @open-earth-foundation/gds-react@1.0.0
  - @open-earth-foundation/gds-tokens@1.0.0

## 0.1.2

### Patch Changes

- Updated dependencies [bacab9a]
  - @open-earth-foundation/gds-tokens@0.1.2

## 0.1.1

### Patch Changes

- e6ec3ea: Publish to GitHub Packages under the `@open-earth-foundation` scope (previously `@oef`, never published). First version available to install.
- Updated dependencies [e6ec3ea]
  - @open-earth-foundation/gds-tokens@0.1.1

## 0.1.0

First version. See the repository README for what is included. From here on, entries are written by `changeset version` from the changesets merged into `main`.
