# Menu

A floating list of commands that opens from a button: download, app menu, row actions. Behaviour is Base UI `Menu`: arrow keys, typeahead, Escape, focus back to the trigger.

Figma: `Menu` ([1758:2673](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2673)), `Menu item` ([1758:2629](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2629)), `Menu section label` ([1770:2830](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1770-2830))

The Figma Menu has two types. `Actions` is this component. `Listbox` is the list a field opens to pick a value: that is `Select`, which draws the same rows at the compact size.

## Anatomy

```
Menu.Root
  Menu.Trigger[data-popup-open]                      (Base UI; `render` to compose a Button)
  Menu.Popup                                          (portal + positioner + popup)
    .gds-menu__positioner[data-side][data-align]
      .gds-menu[role=menu][data-on][data-size][data-open|data-closed][data-side][data-align]
        Menu.Group[role=group]?                       (Base UI)
          .gds-menu__section-label?                   (Menu.SectionLabel, names the group)
        .gds-menu__item[data-highlighted][data-disabled][data-checked|data-unchecked]
          .gds-menu__icon?                            (aria-hidden)
          .gds-menu__text
            .gds-menu__label
            .gds-menu__description?
          .gds-menu__meta?
          .gds-menu__check?                           (radio and checkbox rows, when on)
```

## Usage

```tsx
<Menu.Root>
  <Menu.Trigger render={<Button variant="secondary" dropdown />}>Download</Menu.Trigger>
  <Menu.Popup>
    <Menu.Item description="3 pages to print or share" onClick={…}>Summary for decision makers</Menu.Item>
    <Menu.Item description="as you see it" onClick={…}>This page as PDF</Menu.Item>
  </Menu.Popup>
</Menu.Root>
```

## Props

`Menu.Root`, `Menu.Trigger`, `Menu.Group` and `Menu.RadioGroup` are Base UI's, with their props.

`Menu.Popup`

| Prop       | Values                                                    | Default   |
| ---------- | --------------------------------------------------------- | --------- |
| `on`       | `default` `inverse`. Figma "Surface"                      | `default` |
| `size`     | `regular` `compact`. Figma "Size" of the Menu item        | `regular` |
| `side`     | `bottom` `top` `left` `right` `inline-start` `inline-end` | `bottom`  |
| `align`    | `start` `center` `end`                                    | `start`   |
| `children` | the rows                                                  |           |

Any other prop goes to Base UI `Menu.Popup`.

`Menu.Item`, `Menu.RadioItem`, `Menu.CheckboxItem`

| Prop          | Values                                  | Default |
| ------------- | --------------------------------------- | ------- |
| `children`    | the label. Figma "Label"                |         |
| `description` | node. A second line under the label     |         |
| `meta`        | node. A short figure or note at the end |         |
| `icon`        | node. An `Icon` before the label        |         |
| `disabled`    | boolean                                 | `false` |

Plus the props of the Base UI part: `onClick`, `closeOnClick`, `render` on all three; `value` on `Menu.RadioItem`; `checked`, `defaultChecked`, `onCheckedChange` on `Menu.CheckboxItem`.

`Menu.SectionLabel`: `children` is the label. It sits in a `Menu.Group` and names it.

How the Figma properties map:

| Figma                                  | Code                                                        |
| -------------------------------------- | ----------------------------------------------------------- |
| Menu, Type = Actions                   | `Menu.Popup` (`size="regular"`)                             |
| Menu, Type = Listbox                   | `Select`. `size="compact"` gives a menu the same rows       |
| Surface = Default, Inverse             | `on`                                                        |
| Show section label 1, 2                | a `Menu.SectionLabel` in a `Menu.Group`                     |
| Menu item, Size = Regular, Compact     | `size` on the popup                                         |
| State = Hover                          | `data-highlighted`: the pointer or the arrow keys           |
| State = Selected                       | `data-checked` on a `Menu.RadioItem` or `Menu.CheckboxItem` |
| State = Disabled                       | `disabled`, `data-disabled`                                 |
| Show description, Show meta, Show icon | the part shows when `description`, `meta`, `icon` is given  |

## Tokens

Surface: `menu.bg`, `menu.border`, `menu.inverse.bg`, `menu.inverse.border`, `menu.radius`, `menu.elevation`, `menu.padding`, `menu.compact.padding`, `menu.offset`, `menu.duration` (gds-only aliases of `color.surface.default.base`, `color.line.border.subtle`, `color.surface.inverse.subtle`, `color.line.border.on-inverse-subtle`, `radius.container`, `elevation.float`, `space.inset.sm`, `space.inset.xs`, `space.gap.xs`, `motion.duration.reveal`). Also `border.width.default`, `size.dialog.sm` for the widest a menu gets, and `z.popover`.

Row: `menu.item.gap`, `menu.item.padding-x`, `menu.item.padding-y`, `menu.item.radius`, `menu.item.type`, `menu.item.description-type`, `menu.item.meta-type`, `menu.item.icon-size`, and for compact rows `menu.item.compact.padding-x`, `menu.item.compact.padding-y`, `menu.item.compact.radius`, `menu.item.compact.type` (aliases of `space.gap.control`, `space.inset.md`, `space.inset.control`, `radius.container`, `type.body-m`, `type.body-s`, `type.label`, `size.icon.md`, `space.inset.control`, `space.inset.sm`, `radius.control`, `type.body-s`).

Row colours are the tier 2 group Figma binds: `color.interactive.item.bg`, `bg-hover`, `bg-active`, `bg-selected`, `fg`, `fg-disabled`, and `color.interactive.item-on-inverse.*` on the inverse layer. The second line and the meta are `color.content.default.secondary` or `color.content.on-inverse.secondary`.

Section label: `menu.section-label.padding-x`, `padding-top`, `padding-bottom`, `type` (aliases of `space.inset.control`, `space.inset.control`, `space.inset.xs`, `type.label-s`).

Motion: opacity and scale over `menu.duration`, `motion.easing.enter` in and `motion.easing.exit` out; row grounds over `motion.duration.state` with `motion.easing.standard`.

## Do and don't

- A menu picks an action. To pick a value for a field use `Select`.
- Regular rows are for a menu of actions, with an optional icon and second line. Compact rows are for a list of values, with optional section labels and a meta at the end.
- Write the label as the action: "This page as PDF". The second line says what you get, in a few words.
- The meta is a short figure or unit. It does not wrap.
- A section label is the heading of a group, such as "Used in this inventory" and "Other fuels". Put it in a `Menu.Group` with its rows.
- Use `Menu.RadioItem` in a `Menu.RadioGroup` for one choice out of a few, `Menu.CheckboxItem` for a setting that is on or off. Only they show the selected ground and the check.
- Say the layer in every place: `on="inverse"` on the popup and on the trigger button.
- The menu is on `elevation.float` on both layers.

## Accessibility

- The popup has `role="menu"`. Rows are `menuitem`, `menuitemradio` or `menuitemcheckbox`; the last two carry `aria-checked`.
- The trigger has `aria-haspopup="menu"` and `aria-expanded`. Enter, Space and the down arrow open the menu and move focus to the first row.
- Arrow keys move through the rows, Home and End jump, typing a letter jumps to a label, Enter and Space run the row, Escape closes and gives focus back to the trigger.
- A disabled row has `aria-disabled` and can still be reached with the arrow keys, so a screen reader finds it.
- The icon and the check are decoration. The label names the row, and the checked state is in `aria-checked`.
- A section label names its group through `aria-labelledby`.
- The focus ring of a row sits inside the row, because the menu scrolls and would cut a ring outside it.

## Differences from Figma

- **Width.** Figma draws the menu 320 wide for actions and 280 for a listbox. In code the menu is as wide as its longest row, never narrower than its trigger and never wider than `size.dialog.sm` (320); longer text wraps.
- **Hover and keyboard highlight are one state.** Figma has Hover. Base UI marks the row under the pointer and the row the arrow keys are on with the same `data-highlighted`, and both get `bg-hover`.
- **Pressed.** Figma has no Pressed variant of the row. The row uses `color.interactive.item.bg-active`, the role the token set has for it.
- **A selected row does not change on hover.** Figma has no Selected and Hover variant. The selected ground stays; the keyboard focus ring shows where the reader is.
- **Disabled icon.** A disabled row greys its icon with the label (`fg-disabled`), as Figma draws it. The second line keeps the secondary colour, also as Figma draws it.

## Not in Figma

- **`Menu.RadioItem`, `Menu.CheckboxItem`.** Figma has one Selected state. In a menu that state is a radio or a checkbox row, so that assistive technology hears it.
- **Section label in a regular menu.** Figma shows the label in the listbox only, 12 from the edge. In a regular menu it lines up with the row text, at `menu.item.padding-x`.
- **`menu.offset`.** 4 px between the trigger and the menu, from `space.gap.xs`. Figma does not show the menu with its trigger.
- **`side`, `align`.** Where the menu opens. The default is under the trigger, lined up with its start.
- **Motion.** The Figma file has no motion. The roles are gds-only.
