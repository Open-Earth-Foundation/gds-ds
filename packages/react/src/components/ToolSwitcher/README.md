# ToolSwitcher

The pill in the top bar that names the tool you are in and opens the list of tools. It sits on the tool ground.

Figma: `Tool switcher` ([990:122](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=990-122)). The list is built from `Menu` ([1758:2673](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2673)) and `Menu item` ([1758:2629](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2629)).

## Anatomy

```
button.gds-tool-switcher[aria-haspopup=menu][aria-expanded][data-popup-open][data-tool][data-disabled]
  .gds-tool-switcher__icon          (Icon grid)
  .gds-tool-switcher__label         (the current tool's name)
  .gds-tool-switcher__chevron       (Icon chevron-down, turned when open)

.gds-tool-switcher__positioner[data-side]            (in a portal)
  .gds-tool-switcher__menu[role=menu][data-open]
    .gds-tool-switcher__item[role=menuitem][data-tool][data-current][data-highlighted]*
      svg.gds-tool-icon
      .gds-tool-switcher__item-label
      .gds-tool-switcher__check     (current tool only)
```

Behavior comes from Base UI `Menu`. An item is an `a` when it has `href`, a `div` otherwise.

## Usage

```tsx
// The app owns the current tool.
<ToolSwitcher tool={tool} onToolChange={setTool} />

// Each tool is a page.
<ToolSwitcher
  tool="inventory"
  tools={[
    { tool: 'report', href: '/report' },
    { tool: 'inventory', href: '/inventory' },
    { tool: 'plan', label: 'Climate Action Plan', href: '/plan' },
  ]}
/>
```

## Props

| Prop           | Values                                                                                                  | Default         |
| -------------- | ------------------------------------------------------------------------------------------------------- | --------------- |
| `tool`         | `digital-service` `report` `inventory` `plan` `risk-assessment` `monitor` `knowledge`. The current tool | required        |
| `tools`        | `{ tool, label?, href? }[]`. The list, in order. `label` replaces the name from `toolNames`             | all seven tools |
| `onToolChange` | `(tool) => void`. Called for an item without `href`. Not called for the current tool                    |                 |
| `aria-label`   | string. What the control does. The pill's name is this and the current tool: "Switch tool: Report"      | `Switch tool`   |
| `compact`      | boolean. The round button with the grid icon only (Figma: the switcher in `Compact header`)             | `false`         |
| `open`         | boolean. The parent owns the open state                                                                 |                 |
| `defaultOpen`  | boolean                                                                                                 | `false`         |
| `onOpenChange` | `(open, details) => void`                                                                               |                 |
| `disabled`     | boolean                                                                                                 | `false`         |

Other props go to the button. Figma `Label` is the name of the current tool: it comes from `tool`, or from `label` of that tool in `tools`. Figma `State = Open` is Base UI's `data-popup-open`, not a prop.

## Tokens

The pill: `tool-switcher.bg`, `tool-switcher.border`, `tool-switcher.fg` (gds-only aliases of `color.surface.on-tool.selected`, `color.line.border.on-tool` and `color.content.on-tool.primary`), `size.control.lg`, `space.inset.xl`, `space.gap.md`, `radius.pill`, `border.width.default`, `type.body-m-strong`.

Not in Figma: `tool-switcher.border-hover`, `tool-switcher.focus-ring` (both `color.content.on-tool.primary`).

The list reads the aliases of `Menu`, so the two stay the same: `menu.bg`, `menu.border`, `menu.radius`, `menu.elevation`, `menu.padding`, `menu.offset`, `menu.duration`. An item: `menu.item.gap`, `menu.item.padding-x`, `menu.item.padding-y`, `menu.item.radius`, `menu.item.type`, `menu.item.icon-size`, and `color.interactive.item.bg`, `bg-hover`, `bg-active`, `bg-selected`, `fg`.

## Do and don't

- Put the pill on the tool ground (`color.surface.tool.base`), in the top bar. Its colours follow the tool of the ancestor with `data-gds-tool`.
- Use one switcher per page.
- List the tools the user can open. Keep the order the same on every page.
- Give each item an `href` when a tool is its own page. Use `onToolChange` when the app changes the tool without loading a page.
- Do not use it for anything that is not a tool. For a list of actions use `Menu`.

## Accessibility

- The pill is a button with `aria-haspopup="menu"` and `aria-expanded`. Its name holds the visible text, so speech input works: "Switch tool: Report".
- Enter, Space or the down arrow opens the list. The arrow keys move, Home and End jump, a letter jumps to the tool that starts with it, Enter picks, Escape closes and puts the focus back on the pill.
- The current tool carries `aria-current` (`page` on a link, `true` otherwise) and a check.
- The focus ring on the pill takes the text colour of the tool ground, because the default ring colour can equal the ground.
- `aria-label` is text the app passes in its language.

## Differences from Figma

- Hover is not drawn in Figma. The outline takes `color.content.on-tool.primary`.
- The Figma description names `tool-switcher/*` tokens. The file has none: the component is bound to the tool roles directly. The aliases here are gds-only and point at those roles.
- An item with a tool symbol is 52 high, not 48: the symbol is 28 (`ToolIcon` `sm`, its smallest size) and the Figma item draws a 16 icon.

## Not in Figma

The list. Figma draws the pill in two states and no menu. The list is the Figma `Menu` (Type Actions, Surface Default) with `Menu item` (Size Regular) rows: `ToolIcon` in the dark tone, the tool's name, and the selected fill with a check on the current tool.
