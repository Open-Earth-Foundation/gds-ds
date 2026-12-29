# ToolSwitcher

The pill in the top bar that names the tool you are in and opens the others: a list, or with `view="panel"` the panel "Your apps". It sits on the tool ground.

Figma: `Tool switcher` ([990:122](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=990-122)). The list is built from `Menu` ([1758:2673](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2673)) and `Menu item` ([1758:2629](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2629)). The panel is "Z2 · App menu" ([1296:60172](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1296-60172)) on the page "↪ Final screens"; it is a frame there, not a component.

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

With `view="panel"` the pill has `aria-haspopup="dialog"` and opens this instead:

```
.gds-tool-switcher__backdrop                         (in a portal)
.gds-tool-switcher__panel[role=dialog][data-open]
  .gds-tool-switcher__head
    .gds-tool-switcher__heading
      .gds-tool-switcher__context   (where you are)
      h2.gds-tool-switcher__title
    button.gds-icon-button          (close)
  nav.gds-tool-switcher__nav
    ul.gds-tool-switcher__cards
      li.gds-tool-switcher__entry
        .gds-tool-switcher__card[data-tool][data-current]
          .gds-tool-switcher__top
            .gds-tool-switcher__tile[data-gds-tool]  (ToolIcon on the ground of its own tool)
            .gds-tool-switcher__status
          .gds-tool-switcher__card-label
          .gds-tool-switcher__description
    .gds-tool-switcher__foot
      .gds-tool-switcher__home[data-current]
        svg.gds-tool-switcher__home-icon
        .gds-tool-switcher__home-text
```

Behavior comes from Base UI `Dialog`. A card, and the row home, is an `a` when it has `href`, a `button` otherwise.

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

// The panel of the final screens.
<ToolSwitcher
  view="panel"
  tool="inventory"
  context="Digital Service · Riverton"
  tools={[
    { tool: 'report', description: 'Report your city’s progress', status: 'Draft · 2 of 6', href: '/report' },
    { tool: 'inventory', description: 'Track your emissions', href: '/inventory' },
  ]}
  home={{ label: 'Back to Riverton’s home', description: 'Your start page', href: '/' }}
/>
```

## Props

| Prop           | Values                                                                                                                                                                                                            | Default         |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `tool`         | `digital-service` `report` `inventory` `plan` `risk-assessment` `monitor` `knowledge`. The current tool                                                                                                           | required        |
| `tools`        | `{ tool, label?, href?, description?, status? }[]`. The tools, in order. `label` replaces the name from `toolNames`. `description` and `status` show in the panel, where a `digital-service` item is the row home | all seven tools |
| `view`         | `list` `panel`. What the pill opens                                                                                                                                                                               | `list`          |
| `onToolChange` | `(tool) => void`. Called for an item without `href`. Not called for the current tool                                                                                                                              |                 |
| `aria-label`   | string. What the control does. The pill's name is this and the current tool: "Switch tool: Report"                                                                                                                | `Switch tool`   |
| `compact`      | boolean. The round button with the grid icon only (Figma: the switcher in `Compact header`)                                                                                                                       | `false`         |
| `open`         | boolean. The parent owns the open state                                                                                                                                                                           |                 |
| `defaultOpen`  | boolean                                                                                                                                                                                                           | `false`         |
| `onOpenChange` | `(open, details) => void`                                                                                                                                                                                         |                 |
| `disabled`     | boolean                                                                                                                                                                                                           | `false`         |
| `home`         | With `view="panel"`. `{ label?, description?, href? }`. The row that leads to the service's home. It wins over a `digital-service` item                                                                           |                 |
| `heading`      | With `view="panel"`. node. The title of the panel                                                                                                                                                                 | `Your apps`     |
| `context`      | With `view="panel"`. node. The line above the title                                                                                                                                                               |                 |
| `closeLabel`   | With `view="panel"`. string. The name of the close button                                                                                                                                                         | `Close`         |

Other props go to the button. Figma `Label` is the name of the current tool: it comes from `tool`, or from `label` of that tool in `tools`. Figma `State = Open` is Base UI's `data-popup-open`, not a prop.

## Tokens

The pill: `tool-switcher.bg`, `tool-switcher.border`, `tool-switcher.fg` (gds-only aliases of `color.surface.on-tool.selected`, `color.line.border.on-tool` and `color.content.on-tool.primary`), `size.control.lg`, `space.inset.xl`, `space.gap.md`, `radius.pill`, `border.width.default`, `type.body-m-strong`.

Not in Figma: `tool-switcher.border-hover`, `tool-switcher.focus-ring` (both `color.content.on-tool.primary`).

The list reads the aliases of `Menu`, so the two stay the same: `menu.bg`, `menu.border`, `menu.radius`, `menu.elevation`, `menu.padding`, `menu.offset`, `menu.duration`. An item: `menu.item.gap`, `menu.item.padding-x`, `menu.item.padding-y`, `menu.item.radius`, `menu.item.type`, `menu.item.icon-size`, and `color.interactive.item.bg`, `bg-hover`, `bg-active`, `bg-selected`, `fg`.

The panel: `tool-switcher.panel.bg`, `radius`, `elevation`, `width`, `padding`, `gap`; the title in `type.serif-s`, the context and the status in `type.label-s`. The scrim and the motion are those of `Dialog`. A card: `tool-switcher.card.bg`, `bg-current`, `border`, `border-current`, `radius`; not in Figma: `bg-hover`, `bg-active`. The tile is `size.control.md`, `radius.control` and `color.surface.tool.base` of its own tool.

## Do and don't

- Put the pill on the tool ground (`color.surface.tool.base`), in the top bar. Its colours follow the tool of the ancestor with `data-gds-tool`.
- Use one switcher per page.
- List the tools the user can open. Keep the order the same on every page.
- Give each item an `href` when a tool is its own page. Use `onToolChange` when the app changes the tool without loading a page.
- In the panel, keep the description to one line about what the tool is for, and the status to two or three words.
- Do not use it for anything that is not a tool. For a list of actions use `Menu`.

## Accessibility

- The pill is a button with `aria-haspopup="menu"` and `aria-expanded`. Its name holds the visible text, so speech input works: "Switch tool: Report".
- Enter, Space or the down arrow opens the list. The arrow keys move, Home and End jump, a letter jumps to the tool that starts with it, Enter picks, Escape closes and puts the focus back on the pill.
- The current tool carries `aria-current` (`page` on a link, `true` otherwise) and a check.
- The panel is a dialog named by its title. The focus moves to the close button and stays in the panel; Escape, the scrim or the close button closes it and puts the focus back on the pill. The cards are a list inside a navigation. A card is named after its tool and described by its status and its line.
- The focus ring on the pill takes the text colour of the tool ground, because the default ring colour can equal the ground.
- `aria-label`, `heading` and `closeLabel` are text the app passes in its language.

## Differences from Figma

- Hover is not drawn in Figma. The outline takes `color.content.on-tool.primary`.
- The Figma description names `tool-switcher/*` tokens. The file has none: the component is bound to the tool roles directly. The aliases here are gds-only and point at those roles.
- An item with a tool symbol is 52 high, not 48: the symbol is 28 (`ToolIcon` `sm`, its smallest size) and the Figma item draws a 16 icon.
- The panel opens at the top right, one page edge from the screen, and slides in, as in the prototype. The Figma frame shows it in the middle of the page.
- The current card's outline is 2 where the others have 1. Its padding gives the difference back, so the symbols of a column stay in line; in Figma they are 1 apart.
- Hover and pressed of a card are not drawn in Figma: it takes the fills of an item on the inverse layer.
- The secondary text on the current card is just below 4.5:1, as delivered.
- In a `TopBar` under 48rem the pill is the round button with the icon, so the city's name has room.

## Not in Figma

The list. Figma draws the panel and no list. The list is the Figma `Menu` (Type Actions, Surface Default) with `Menu item` (Size Regular) rows: `ToolIcon` in the dark tone, the tool's name, and the selected fill with a check on the current tool.
