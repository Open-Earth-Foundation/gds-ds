# Figma parity: the 1508 file against the code

What 1508 delivered, what the code has, and where the two differ. Tokens have their own page, generated from the build: [figma-parity-tokens.md](./figma-parity-tokens.md).

- Figma file: [Digital Service Prototype, page "↪ components"](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=792-62475), read on 18 December 2026.
- Snapshot of the file the checks compare against: `packages/tokens/figma/variables.snapshot.json`.
- Check: `pnpm --dir packages/tokens parity` (part of `pnpm verify`).

## Summary

| What                     | Figma                                   | Code                                                                               |
| ------------------------ | --------------------------------------- | ---------------------------------------------------------------------------------- |
| Variables                | 450 in five collections                 | 450 of 450 match, by name and by value, in all seven tool modes                    |
| Text and effect styles   | 18 and 5                                | 23 of 23 match (`type.*`, `elevation.*`, `blur.scrim`)                             |
| Code names on variables  | 401 had one                             | The 49 missing ones were filled in Figma. This is the only change made to the file |
| Components               | 61 (59 public, 2 private popover parts) | Every one has its place in code: see the map                                       |
| In code and not in Figma |                                         | 14 components and the tokens marked gds-only                                       |

The Figma file is the source of truth for everything it contains. The code does not change a Figma value. Where Figma is silent (a state it does not draw, a size with no variable) the code chooses from the roles the file has, and the component's README says what it chose.

## How Figma maps to code

- **Names.** A variable `color/content/default/primary` is the token `color.content.default.primary` and the CSS variable `--gds-color-content-default-primary`. A text style "Body M / Strong" is `type.body-m-strong`.
- **Components.** A new component takes the Figma name in PascalCase ("Period switch" is `PeriodSwitch`). A component published in 0.1 keeps its name ("Input" is `TextField`), and its README gives the Figma name.
- **Variant properties** become props with the same words in lower case (`Style=Dashed` is `variant="dashed"`), and data attributes on the root (`data-variant="dashed"`).
- **On, Layer, Surface.** Figma uses three names for the same property. In code it is always `on="default" | "inverse"`.
- **Text properties** become props or `children`. **Boolean "Show …" properties** disappear: the part shows when its prop is given.
- **Instance swaps** become `children` or a slot prop that takes any node.
- **State variants** (Hover, Focus, Open…) are CSS states or state from Base UI, not props.
- **Tool Theme modes** are the `data-gds-tool` attribute on any ancestor.

## Semantics the code enforces

| Rule from Figma                                                                                      | Where it lives in code                                                             |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Three tiers: primitives, semantic roles, component tokens. A component reads roles, not values       | `tools/check.py` (tiers), `gds/no-primitive-tokens`, `gds/no-raw-values`           |
| Button: Action resolves something that needs you; Primary is the main next step; Secondary, Tertiary | `Button` variants and README; the default is `primary`                             |
| Tag: the style carries the meaning (outline, dashed, subtle, solid, attention)                       | `Tag` variants and README                                                          |
| Dark surfaces are a layer, not a mode                                                                | `on`; no dark mode in the build                                                    |
| Each tool has its colour; a screen takes it from one place                                           | `data-gds-tool`; eight roles change, checked in all seven tools                    |
| Text contrast                                                                                        | `tools/check.py` pairs, in every tool. Figma's own failures are listed, not hidden |

## Component map

Figma component, where it is in code, and whether it is built. The link opens the component in Figma.

<!-- component-map:start -->

| Figma component                                                                                                                                     | Variants | In code                          | Folder                                                                                      | Note                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------- |
| [Top bar / Context](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1162-299)                        | 1        | `TopBar `context``               | [`TopBar`](../packages/react/src/components/TopBar/README.md)                               | part                             |
| [Top bar](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1163-3773)                                 | 3        | `TopBar`                         | [`TopBar`](../packages/react/src/components/TopBar/README.md)                               |                                  |
| [Compact header / Segment](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1174-363)                 | 2        | `CompactHeader.Segment`          | [`CompactHeader`](../packages/react/src/components/CompactHeader/README.md)                 | part                             |
| [Compact header](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1174-492)                           | 4        | `CompactHeader`                  | [`CompactHeader`](../packages/react/src/components/CompactHeader/README.md)                 |                                  |
| [Tool switcher](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=990-122)                             | 2        | `ToolSwitcher`                   | [`ToolSwitcher`](../packages/react/src/components/ToolSwitcher/README.md)                   |                                  |
| [Step](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1000-4798)                                    | 7        | `Steps.Step`                     | [`Steps`](../packages/react/src/components/Steps/README.md)                                 |                                  |
| [Steps](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1000-4916)                                   | 4        | `Steps`                          | [`Steps`](../packages/react/src/components/Steps/README.md)                                 |                                  |
| [Period switch](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1202-493)                            | 3        | `PeriodSwitch`                   | [`PeriodSwitch`](../packages/react/src/components/PeriodSwitch/README.md)                   |                                  |
| [Page header](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1202-563)                              | 3        | `PageHeader`                     | [`PageHeader`](../packages/react/src/components/PageHeader/README.md)                       |                                  |
| [Footer](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1193-558)                                   |          | `Footer`                         | [`Footer`](../packages/react/src/components/Footer/README.md)                               |                                  |
| [Button](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=109-72201)                                  | 54       | `Button`                         | [`Button`](../packages/react/src/components/Button/README.md)                               | published in 0.1                 |
| [Button icon](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=972-143)                               | 18       | `IconButton`                     | [`IconButton`](../packages/react/src/components/IconButton/README.md)                       |                                  |
| [Link](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=957-43)                                       | 8        | `Link`                           | [`Link`](../packages/react/src/components/Link/README.md)                                   |                                  |
| [Checkbox](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=972-86)                                   | 4        | `Checkbox`                       | [`Checkbox`](../packages/react/src/components/Checkbox/README.md)                           | published in 0.1                 |
| [Tag](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1180-567)                                      | 10       | `Tag`                            | [`Tag`](../packages/react/src/components/Tag/README.md)                                     |                                  |
| [Banner](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1781-65466)                                 | 8        | `Banner`                         | [`Banner`](../packages/react/src/components/Banner/README.md)                               |                                  |
| [Input](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1326-614)                                    | 10       | `TextField`                      | [`TextField`](../packages/react/src/components/TextField/README.md)                         | published in 0.1; keeps its name |
| [Input · Inline edit](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1413-1166)                     | 12       | `InlineEdit`                     | [`InlineEdit`](../packages/react/src/components/InlineEdit/README.md)                       |                                  |
| [Confirmation badge](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1413-1084)                      |          | `ConfirmationBadge`              | [`ConfirmationBadge`](../packages/react/src/components/ConfirmationBadge/README.md)         |                                  |
| [Input · Inline dropdown](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1567-1744)                 | 10       | `InlineSelect`                   | [`InlineSelect`](../packages/react/src/components/InlineSelect/README.md)                   |                                  |
| [Dropdown](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1747-2727)                                | 12       | `Select`                         | [`Select`](../packages/react/src/components/Select/README.md)                               |                                  |
| [Icon](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=969-43)                                       | 19       | `Icon`                           | [`Icon`](../packages/react/src/components/Icon/README.md)                                   | 19 glyphs                        |
| [Icon object](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1392-1032)                             | 6        | `IconObject`                     | [`IconObject`](../packages/react/src/components/IconObject/README.md)                       |                                  |
| [Status icon](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1515-1180)                             | 3        | `StatusIcon`                     | [`StatusIcon`](../packages/react/src/components/StatusIcon/README.md)                       |                                  |
| [Logo](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1296-60279)                                   | 2        | `Logo`                           | [`Logo`](../packages/react/src/components/Logo/README.md)                                   |                                  |
| [Tool icon](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=897-106)                                 | 21       | `ToolIcon`                       | [`ToolIcon`](../packages/react/src/components/ToolIcon/README.md)                           |                                  |
| [Inventory emission section card](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1347-642)          | 3        | `EmissionSectionCard`            | [`EmissionSectionCard`](../packages/react/src/components/EmissionSectionCard/README.md)     |                                  |
| [Inventory emission section card / Header](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1347-593) | 2        | `EmissionSectionCard props`      | [`EmissionSectionCard`](../packages/react/src/components/EmissionSectionCard/README.md)     | part                             |
| [Inventory emission section card / Slot](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1347-545)   |          | `EmissionSectionCard `children`` | [`EmissionSectionCard`](../packages/react/src/components/EmissionSectionCard/README.md)     | placeholder in Figma             |
| [Total card](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1372-683)                               |          | `TotalCard`                      | [`TotalCard`](../packages/react/src/components/TotalCard/README.md)                         |                                  |
| [Plan section card](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1574-1757)                       | 6        | `PlanSectionCard`                | [`PlanSectionCard`](../packages/react/src/components/PlanSectionCard/README.md)             |                                  |
| [Field row](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1558-1621)                               | 12       | `FieldRow`                       | [`FieldRow`](../packages/react/src/components/FieldRow/README.md)                           |                                  |
| [Question](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1591-2491)                                | 16       | `Question`                       | [`Question`](../packages/react/src/components/Question/README.md)                           |                                  |
| [Action card](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1508-1303)                             | 9        | `ActionCard`                     | [`ActionCard`](../packages/react/src/components/ActionCard/README.md)                       |                                  |
| [Selectable section card](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1815-3573)                 | 18       | `SelectableSectionCard`          | [`SelectableSectionCard`](../packages/react/src/components/SelectableSectionCard/README.md) |                                  |
| [Selectable section card / Sub-row](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1815-2963)       | 2        | `SelectableSectionCard.SubRow`   | [`SelectableSectionCard`](../packages/react/src/components/SelectableSectionCard/README.md) | part                             |
| [Progress bar](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1526-1230)                            | 11       | `ProgressBar`                    | [`ProgressBar`](../packages/react/src/components/ProgressBar/README.md)                     |                                  |
| [List progress](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1395-1188)                           | 3        | `ListProgress`                   | [`ListProgress`](../packages/react/src/components/ListProgress/README.md)                   |                                  |
| [Box explainer](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1639-2620)                           | 2        | `BoxExplainer`                   | [`BoxExplainer`](../packages/react/src/components/BoxExplainer/README.md)                   |                                  |
| [Box explainer · Badges](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1854-3113)                  | 2        | `BoxExplainer.Badges`            | [`BoxExplainer`](../packages/react/src/components/BoxExplainer/README.md)                   |                                  |
| [Badge item](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1854-3045)                              |          | `BadgeItem`                      | [`BadgeItem`](../packages/react/src/components/BadgeItem/README.md)                         |                                  |
| [Chart card](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1652-2603)                              |          | `ChartCard`                      | [`ChartCard`](../packages/react/src/components/ChartCard/README.md)                         |                                  |
| [Report year](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1875-3106)                             | 4        | `ReportYear`                     | [`ReportYear`](../packages/react/src/components/ReportYear/README.md)                       |                                  |
| [Requirement item](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1881-3148)                        | 3        | `RequirementItem`                | [`RequirementItem`](../packages/react/src/components/RequirementItem/README.md)             |                                  |
| [Key figure](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1908-4197)                              | 4        | `KeyFigure`                      | [`KeyFigure`](../packages/react/src/components/KeyFigure/README.md)                         | published in 0.1                 |
| [Numbered step](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1910-3193)                           | 4        | `NumberedStep`                   | [`NumberedStep`](../packages/react/src/components/NumberedStep/README.md)                   |                                  |
| [Table header](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1733-2533)                            |          | `Table.Head`                     | [`Table`](../packages/react/src/components/Table/README.md)                                 | published in 0.1                 |
| [Table row](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1353-713)                                | 6        | `Table.Row`                      | [`Table`](../packages/react/src/components/Table/README.md)                                 | published in 0.1                 |
| [Inline value](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1352-602)                             | 6        | `InlineValue`                    | [`InlineValue`](../packages/react/src/components/InlineValue/README.md)                     |                                  |
| [Convert trigger](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1722-2568)                         | 2        | `ConvertTrigger`                 | [`ConvertTrigger`](../packages/react/src/components/ConvertTrigger/README.md)               |                                  |
| [Inline toast](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1352-603)                             |          | `InlineToast`                    | [`InlineToast`](../packages/react/src/components/InlineToast/README.md)                     |                                  |
| [Table total row](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1733-2548)                         |          | `Table total row`                | [`Table`](../packages/react/src/components/Table/README.md)                                 |                                  |
| [Tooltip](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1773-2955)                                 | 4        | `Tooltip`                        | [`Tooltip`](../packages/react/src/components/Tooltip/README.md)                             | published in 0.1                 |
| [Menu item](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1758-2629)                               | 16       | `Menu.Item`                      | [`Menu`](../packages/react/src/components/Menu/README.md)                                   |                                  |
| [Menu](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1758-2673)                                    | 4        | `Menu`                           | [`Menu`](../packages/react/src/components/Menu/README.md)                                   |                                  |
| [Menu section label](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1770-2830)                      | 2        | `Menu.SectionLabel`              | [`Menu`](../packages/react/src/components/Menu/README.md)                                   |                                  |
| [Popover](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1758-2756)                                 | 4        | `Popover`                        | [`Popover`](../packages/react/src/components/Popover/README.md)                             |                                  |
| [Dialog · Convert unit](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1717-2743)                   |          | `ConvertUnitDialog`              | [`ConvertUnitDialog`](../packages/react/src/components/ConvertUnitDialog/README.md)         |                                  |
| [_Popover body / Placeholder](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1758-2674)             |          | `Popover `children``             | [`Popover`](../packages/react/src/components/Popover/README.md)                             | private part in Figma            |
| [_Popover content / Convert unit](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1758-4016)         |          | `ConvertUnitDialog content`      | [`ConvertUnitDialog`](../packages/react/src/components/ConvertUnitDialog/README.md)         | private part in Figma            |
| [Dialog header](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/Digital-Service-Prototype-_-Shared?node-id=1914-10782)                          | 2        | `Dialog.Header`                  | [`Dialog`](../packages/react/src/components/Dialog/README.md)                               | Dialog published in 0.1          |

<!-- component-map:end -->

## In code and not in Figma

These stay in GDS because applications use them or need them. Each is built from 1508's tokens as the sibling of a Figma component, and its README has a "Not in Figma" section. They are candidates for the Figma file.

<!-- gds-only:start -->

| Component                                                                         | Why it is here                                                                                               | Since |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----- |
| [`Alert`](../packages/react/src/components/Alert/README.md)                       | Status messages: info, good, warning, critical. Figma has Banner, with no status colours                     | 0.1   |
| [`Badge`](../packages/react/src/components/Badge/README.md)                       | Status kinds: good, warning, critical, info, neutral, AI. Figma has Tag, where the style carries the meaning | 0.1   |
| [`Card`](../packages/react/src/components/Card/README.md)                         | The plain container. Figma has only purpose-made cards                                                       | 0.1   |
| [`RadioGroup`](../packages/react/src/components/RadioGroup/README.md)             | Not drawn. Built as the sibling of Checkbox                                                                  | 0.1   |
| [`Switch`](../packages/react/src/components/Switch/README.md)                     | Not drawn. Built as the sibling of Checkbox                                                                  | 0.1   |
| [`Tabs`](../packages/react/src/components/Tabs/README.md)                         | Not drawn. Steps is for the path through a tool, PeriodSwitch for the period; Tabs for views of one content  | 0.1   |
| [`Dialog`](../packages/react/src/components/Dialog/README.md)                     | The modal itself (Figma has the header and the small sizes through Popover)                                  | 0.1   |
| [`AppShell`](../packages/react/src/components/AppShell/README.md)                 | The page frame that places the top bar, steps and content                                                    | 0.1   |
| [`SegmentedControl`](../packages/react/src/components/SegmentedControl/README.md) | Team component (0.1). Sibling of PeriodSwitch                                                                | main  |
| [`MissingValue`](../packages/react/src/components/MissingValue/README.md)         | Team component (0.1). The mark for a value that is missing, in tables and field rows                         | main  |
| [`FileUpload`](../packages/react/src/components/FileUpload/README.md)             | Team component (0.1)                                                                                         | main  |
| [`Citation`](../packages/react/src/components/Citation/README.md)                 | Team component (0.1)                                                                                         | main  |
| [`EvidenceBox`](../packages/react/src/components/EvidenceBox/README.md)           | Team component (0.1)                                                                                         | main  |
| [`Drawer`](../packages/react/src/components/Drawer/README.md)                     | Team component (0.1). Sibling of Dialog                                                                      | main  |

<!-- gds-only:end -->

Tokens that are in code and not in Figma (status colours, chart colours, motion, z-index, the aliases of the components above) are listed in [figma-parity-tokens.md, section 2](./figma-parity-tokens.md#2-in-the-code-and-not-in-figma-gds-only). Each carries `$extensions.gds.figma = false` in its file.

Removed, because nothing published used them and Figma does not have them: `Backdrop`, `StatusNode`, `IconDisc`, the `strong` button, the badge kinds `draft`, `working` and `ready`, and the tokens `color.tone.*`, `color.workflow.*`, `glow.*`, `gradient.*`. Dark mode is removed.

## Open points for 1508

Nothing below was fixed by changing a Figma value. Each line says what the file has, and what the code does meanwhile.

### The file as a whole

1. **Interaction states are drawn for fields, rows and cards, not for the basic controls.** 15 components have state variants: Input and Dropdown (hover, focus, filled, disabled), the inline fields, Field row, Table row, Inline value, Menu item, the section and action cards, Tool switcher and Convert trigger. Button has one, `Dropdown open` with its ring, and no hover, pressed, focus or disabled. Button icon, Link, Checkbox, Step and Period switch have none of the four (some have the tokens). Code builds the missing ones from the state tokens that exist.
2. **No error or invalid state** on Input, Dropdown and the inline fields; no required marker. Code: `error` on fields, from the gds-only critical status colour.
3. **No status colours** (critical, warning, success, info) beyond `status/ready`. Code keeps its own, and `Alert`, `Badge` and the `destructive` button use them. Their hues overlap tool hues: green is Plan, orange is Risk Assessment, purple is Knowledge.
4. **No Radio, Switch, Tabs, plain Card or modal body.** Code keeps its own, as siblings of Checkbox, Steps and Popover.
5. **No dark mode.** Removed from code. Several variable descriptions still say "Dark: same as Light until dark screens exist" and name `color/white/1` and `color/black/1`, which no longer exist.
6. **The layer property has three names:** On, Layer, Surface. One name would do.
7. **11 components have no description:** Top bar and its Context part, the Compact header Segment, Period switch, Input, Logo, Key figure, the Header of the emission section card, the Sub-row of the selectable card, and the two private popover parts.
8. **Text styles are not bound to variables.** The 18 styles and the font variables hold the same values twice.
9. **Bare numbers with no variable:** the 8px attention dot (Tag, Step, Numbered step), the 4px progress bar, the 48px input height (controls are 44), the tooltip pointer (14 by 7), the 72px number column, the 16px step fillet, the 3px action-link bar, the open-menu ring (5px out). A size role of 8 and one of 4 are missing.
10. **Inverse layer is incomplete:** no disabled roles on inverse; `interactive/item-on-inverse/fg-disabled` has the same value as normal secondary text on inverse; no inverse Tooltip, Icon object, Progress bar, Period switch, Confirmation badge.

### Contrast and colour vision, as delivered

11. **Field border** on white is 1.40:1, and on inverse 1.64:1. A control's outline needs 3:1.
12. **White text on the selected item of the tool ground** is below 4.5:1 in six of the seven tools.
13. **`alpha/neutral-0/18` is 20%**, not 18%.
14. **Sector colours:** transportation and AFOLU merge under red-green colour blindness; categorical 4 and 6 are close (ΔE 5).
15. **Focus ring** (`#006dff`) is the colour of the Digital Service tool ground, so it is invisible there, and it is 2.4:1 against the inverse layer. There is no on-tool or on-inverse focus role. Code uses the text colour of the layer for the ring on a tool ground and on the inverse layer (gds-only `focus-ring.color-on-inverse`).
16. **Off-white on the Digital Service ground.** The inverse Button, Tag and Link use `content/on-inverse/primary` (`#f7f5f2`). On the Digital Service ground that is 4.17:1; white (`content/on-tool/primary`) is 4.53:1. The other six grounds pass.
17. **Secondary text on the tinted fills of the inverse layer** is 4.25:1: the meta line of a subtle Banner (`surface/on-inverse/subtle`) and of a selected card (`interactive/item-on-inverse/bg-selected`). On the plain inverse surfaces it passes.
18. **Small text below 4.5:1 as drawn:** the tagline of the top bar (10px at 72% opacity, 2.9:1 to 3.9:1 depending on the tool) and the year without a report (`interactive/disabled/fg` on white, 2.5:1).
19. **The ground sheen lightens the corner where the city's name and the first step stand.** White text there is 3.0:1 to 3.5:1 on six of the seven grounds; Report has 5.2:1. The contrast grows along the diagonal and passes before the middle of the page.

The measured values are in [figma-parity-tokens.md, section 5](./figma-parity-tokens.md#5-contrast-and-colour-vision-as-delivered).

### Component by component

<!-- gaps:start -->

**Button, Button icon, Link**

- Tertiary has one token (`button/tertiary/fg`): no hover or pressed, no inverse.
- Action, Primary, Secondary and Inverse secondary have a 1px stroke; Inverse primary and Tertiary have none, so Inverse primary is 2px narrower than Primary.
- Button has two arrow booleans that can both be on. Code: `arrow="left" | "right"`.
- Link is drawn at 14px only; nothing says how a link in Body M text looks. The underline colour is not a variable.
- Nothing says whether Action may sit on a dark panel.

**Checkbox, Tag, Confirmation badge**

- Checkbox has no indeterminate state and no label in the component.
- Tag: the description says the inverse tag works on every tool ground; it is shown on one. The dashed rhythm is not stated.
- Confirmation badge: nothing says how long it stays, where it sits, or what shows when a save fails.

**Banner, Input**

- Banner: the description says "attention tag", the drawing uses the Solid tag. The set description calls Style=Default the "inverse surface", but on On=Inverse it is the default surface. All eight variants share one description. Default, Small, On=Default has a border and no shadow, unlike its siblings.
- Banner: the tag is a fixed layer, not a property. Words in the highlight colour are allowed in the title and cannot work on a light ground. No narrow-width behaviour.
- Input: 48 high, next to a 44 button. Disabled looks differ between the two layers. The link slot is plain text in the label style. Focus thickens the stroke from 1 to 2, which moves the content unless drawn inside.

**Dialog header, Popover**

- Dialog header on the default layer: the tool icon in the Accent tone is white on white. Code uses the Dark tone there.
- Dialog header: the meta text jumps to the start when the context is hidden.
- On inverse, the header (`surface/inverse/base`) is darker than the popover body (`surface/inverse/subtle`). Intended?
- The popover close mark is 20px: it passes the target-size rule only through the spacing exception.
- "Dialog · Convert unit" is a Popover by its own description; the name says Dialog.

**Step, Steps, Period switch**

- The Editing variant has a dot that is always on, plus the optional signal dot: two dots with Show signal on. Its "EDITING" text is not bound to the Status property.
- The Steps description says 5, 6 or 7 steps; the set has 8. It calls the part "Pane / Step".
- The Steps examples hide the progress line of the current Saved step by override, against the Saved variant.
- Nothing is drawn for a current step that is not started or in progress.
- The left fillet of a first, current step sticks 16px outside the Steps frame. The same on the right for a last one. In code a first or last current step has no fillet on its outer side: its edge runs into the edge of the pane, and `AppShell.Main joins` squares that corner of the pane.
- Period switch has no description, no inverse, and three options only.

**Tooltip, Icon object, Progress bar, Key figure, Numbered step**

- Tooltip: the pointer is detached from the bubble by about 2px. Nothing says how far it sits from its trigger or whether the pointer follows the trigger.
- Icon object: all six variants carry the description of the filled one. The ring is described as dotted and drawn as dashed. The pending tick uses a surface colour as its foreground.
- Progress bar: no label, no value text, no indeterminate state.
- Key figure: no place for a source or provenance line. The text column keeps its bottom padding when the action is hidden.
- Numbered step: the note is typed in capitals in a style with no case transform. The inverse highlighted outline uses a content colour. The inverse highlighted variant is 2px taller. The divider still shows above a highlighted step.

**List progress, Badge item, Report year, Requirement item**

- List progress: one line, clipped; nothing drawn for a narrow width. The tag is fixed in every variant. The bar's length is set by resizing a layer.
- Report year: the 168 diameter has no variable. The description says Carried in and Draft have a dotted ring in the strong border colour; the drawing has a solid subtle ring for Carried in and a dashed one for Draft. Code follows the drawing.

**Field row, Question**

- Field row: the 384 title column has no variable, and the row is drawn at 1100 wide only.
- Question: the 500 answer width has no variable.

**Tool switcher, Page header, Footer**

- Tool switcher: the panel it opens is drawn on the final screens ("Z2 · App menu", 1296:60172) and is not a component. Code: `ToolSwitcher` with `view="panel"`; without it the pill opens the list published in 1.0.0. The frame shows it in the middle of the page; the prototype opens it at the top right, and code follows the prototype. The description names `tool-switcher/*` tokens the file does not have. No hover, focus or disabled.
- Tool switcher: the row draws a 16 icon where the smallest Tool icon is 28.
- App menu: the outline of the current card is 2 and of the others 1, so its symbol sits 1 lower and to the right.
- Page header: the description says 56px between the context row and the title; the drawing has a 24 gap after a 44 row. The description says the breadcrumb is in Body; the drawing uses Label S. Code follows the drawing.
- Page header: nothing narrower than 1248 is drawn, and the 128px title has no smaller step.
- Footer: no fill is bound to a variable. The Brand text property conflicts with the logo being a fixed lockup. No hover or focus for its links, no narrow layout.

**Menu, Menu item, Menu section label**

- Menu item: no Focus, no Pressed, and no look for a chosen item under the pointer. A keyboard highlight on the chosen item looks the same as chosen.
- The text frame has a fixed height and clips: may a label wrap?
- No distance to the trigger and no minimum or maximum width. Figma draws 320 for actions and 280 for a list of options.
- The section label is drawn only at the compact inset.

**Popover**

- The description covers "Show close" only: no rule for sizes, the title, the footnote, or when to use a popover and when a dialog.
- The inverse popover has no outline; the inverse menu has one.
- The inverse popover confirms with an Action (yellow) button, the default one with Primary. The rule is not stated.

**Dropdown, Input · Inline dropdown, Input · Inline edit**

- Dropdown: no error state. The chevron has no colour variable.
- Inline dropdown and Inline edit: no Inverse, no Disabled, no keyboard focus at rest.
- Opening either one grows it from about 28 to 39px and moves the text 12px to the right, so what is under it shifts.
- Inline dropdown: the chevron appears on hover and widens a hugging value by 28px. The list is 280 wide, a bare number, against the Menu rule "at least as wide as the field".
- The gap between field and list is 8 in Dropdown and 4 in Inline dropdown; neither has a variable.
- Inline edit: Editing is drawn only with the focus border, so nothing shows how it looks with focus on Save or Cancel. Hug + Editing is drawn at the fill width.
- No content role for disabled text on the inverse layer.

**Table header, Table row, Table total row, Inline value, Convert trigger, Inline toast**

- Table parts have no component variables, and "no fill" has no role. Column widths 130, 150 and 220 are bare numbers.
- Table row: the description says Empty is "+ Add figure"; the drawing has "Add value", an edit icon and a "Missing value" tag.
- The total row and the last row are not drawn together, so it is open whether both lines show.
- The expanded row uses `radius/container` (14), the total row `radius/tab` (16), for corners that look alike.
- Figures are aligned left in every column.
- Inline value: the description says Hover has a "yellow link underline"; the drawing has a 2px line in the primary text colour. Hover also changes the weight, which changes the width.
- Inline value with the convert trigger: Hover puts the trigger in front of the value and pushes it 24px. Nothing is drawn for touch or keyboard.
- Convert trigger: the description names `interactive/subtle/bg-hover`, which does not exist; the variant is bound to `interactive/item/bg-hover`. It is 20px, under the 24px minimum target. No focus, no disabled.
- Inline toast: "temporary", with no duration and no rule for when it leaves. Its 80 height has no variable.

**Inventory emission section card, Plan section card, Total card**

- The open border has three answers: Emission Open and Plan Open use `line/border/active`; Emission Empty uses `line/border/strong` at `border/width/focus`; the Plan description says "Open: border strong". Code follows each drawing.
- `border/width/focus` is used on a border that is not a focus ring (Emission Empty).
- Neither card has Hover or Focus, and neither has an inverse layer. The Selectable section card has all three.
- Plan section card: the tag is fixed text, not a property. It has no Empty state, no muted figure and no meta link, though it is described as the same card.
- Total card: the 120 height is a bare number, 2 less than its content with padding.

**Action card, Selectable section card**

- Action card: the description says "Open (border strong)"; the Open variants use `line/border/active`. No Focus, no inverse. The linked target is 140 wide with no variable.
- Selectable section card: when selected and open, the active border replaces the selected one, so only the fill shows the selection.
- Open looks the same as Focus: `line/border/active` and `line/focus` are both #006dff at 2px. Focus on an open card cannot be seen as drawn.
- Not reported: the checkbox is drawn enabled though the section cannot be chosen. Figma has no disabled checkbox at all.
- Selected, open and focus each grow the card by 2px, so the list moves on every state change. Code draws the extra width over the card instead.
- The sub-row value does not wrap and overflows a narrow panel.

**Box explainer, Box explainer · Badges, Chart card**

- Box explainer as a card has a minimum height of 400 with no variable; the Badges card has none.
- The figure block has 24 of vertical padding in the card and 32 in the plain container, with no reason given; in Badges it is 24 in both.
- The description asks for the explanation at the bottom of a taller card; no variant shows it, and the layout packs from the top.
- Chart card: the description and the "Chart text styles" panel use old style names (`Pane/Small`, `Pane/Label Small`, `Pane/Number`).
- Chart card: the legend is two fixed items, so a third series cannot be shown. The 14 key has no variable.
- Chart card: the default content is a placeholder borrowed from the emission section card.
- Neither has an inverse layer. The tag in Box explainer has no text property.

**Top bar, Top bar / Context, Compact header, the pages**

- Top bar and Top bar / Context have no description.
- Two text properties are used by no layer: `Back link` on Top bar and `Status` on Top bar / Context.
- The tagline is at 72% opacity with no variable. Code uses `opacity.muted` (70%).
- Public is drawn for the Digital Service bar only. No account menu, no hover or focus, nothing narrower than the desktop width.
- Compact header: the round 40 tool switcher is not a variant of Tool switcher. Code: `<ToolSwitcher compact>`.
- Compact header: a segment has no status or progress, so what Steps shows is lost once the page is scrolled.
- The pages have a "Ground sheen" layer with no variable. Code paints it when `AppShell.Root` has `sheen`, from two gds-only tokens, `color.surface.ground-sheen.light` and `.dark`. It lightens the start corner by 28%, where the city's name and the first step stand: white text there is 3.0:1 to 3.5:1 on six of the seven grounds (Report 5.2:1).

**Dialog · Convert unit**

- The field widths 140 and 84 and the body gap 16 are bare numbers.
- No empty, invalid or loading state.

<!-- gaps:end -->

## What the code decided where Figma was silent

Each of these is in the README of its component. The ones a designer would notice:

- Solid status badges use darker fills than the status border colours, so white labels pass 4.5:1.
- The focus ring on the tool ground is the on-tool text colour, and on the inverse layer it is the on-inverse text colour (`focus-ring.color-on-inverse`). Measured in Storybook, `color.line.focus` is 2.4:1 against the inverse subtle surface and 1:1 on the Digital Service ground. The focus border of a field on the inverse layer stays as Figma draws it.
- Narrow screens. Figma draws 1248 and wider. In code no component makes the page scroll sideways down to 320: cards move their figure under the title, the top bar drops what repeats a symbol, the steps and the compact header scroll sideways and keep the current step in view, and the page header stacks and steps its title down one serif size (128 to 72, 72 to 40).
- The section cards open by growing, over `motion.duration.reveal`. Figma draws the two states only.
- A chart inside `ChartCard` is named once, by the card.
- The home link of the top bar and the links of the compact header answer the pointer (an underline on the name, a ring on the avatar). Figma draws no hover for them.
- `Tooltip` sits above its trigger by default, as in 0.1.2. Figma's default draws it below.
- `KeyFigure` keeps the prop name `value` for Figma's "Figure".
- `TextField` draws focus as an inner outline so the content does not move.
- A `Button` rendered as a link keeps the button look only; for navigation use `Link`.
- The inverse disabled item uses the field's disabled colour, because the item's own is the same as normal text.
