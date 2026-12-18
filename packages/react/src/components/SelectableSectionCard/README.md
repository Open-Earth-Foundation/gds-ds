# SelectableSectionCard

A section the user can choose and open, for example the sectors to import. The checkbox selects; the rest of the head opens the rows under it. Built on Base UI `Collapsible` and the GDS `Checkbox`.

Figma: `Selectable section card` ([1815:3573](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1815-3573)) and `Selectable section card / Sub-row` ([1815:2963](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1815-2963)).

## Anatomy

```
div.gds-selectable-section-card[data-on][data-selected][data-available][data-open|data-closed]   (Base UI Collapsible.Root)
  .gds-selectable-section-card__head
    label.gds-checkbox.gds-selectable-section-card__checkbox                (Checkbox, named by the title)
    button.gds-selectable-section-card__trigger[data-panel-open]            (Base UI Collapsible.Trigger)
      .gds-selectable-section-card__text
        .gds-selectable-section-card__title
        .gds-selectable-section-card__meta                                  (when meta is given)
      .gds-selectable-section-card__value                                   (when value or unit is given)
        .gds-selectable-section-card__figure + .gds-selectable-section-card__unit
      svg.gds-selectable-section-card__chevron                              (Icon chevron-down, turned when open)
  div.gds-selectable-section-card__panel                                    (Base UI Collapsible.Panel, mounted when open)
    .gds-selectable-section-card__clip
      dl.gds-selectable-section-card__body
        div.gds-selectable-section-card__sub-row                            (SelectableSectionCard.SubRow)
          dt.gds-selectable-section-card__sub-row-name
          dd.gds-selectable-section-card__sub-row-value
```

Not available (`available={false}`): the trigger is a plain `div.gds-selectable-section-card__summary` with the text and `.gds-selectable-section-card__not-reported`. There is no chevron and no panel.

## Props

`SelectableSectionCard`

| Prop               | Values                                              | Default   |
| ------------------ | --------------------------------------------------- | --------- |
| `title`            | The name of the section. Figma Title                | required  |
| `meta`             | A line under the title. Figma Meta and Show meta    |           |
| `value`            | The figure, already formatted. Figma Value          |           |
| `unit`             | The unit after the figure. Figma Unit               |           |
| `selected`         | boolean. Controlled. Figma Selected                 |           |
| `defaultSelected`  | boolean. Uncontrolled                               | `false`   |
| `onSelectedChange` | `(selected) => void`                                |           |
| `open`             | boolean. Controlled. Figma Open                     |           |
| `defaultOpen`      | boolean. Uncontrolled                               | `false`   |
| `onOpenChange`     | `(open, eventDetails) => void`                      |           |
| `available`        | boolean. `false` is Figma Availability=Not reported | `true`    |
| `notReportedValue` | Stands in place of the figure when not available    |           |
| `on`               | `default` `inverse`. Figma Surface                  | `default` |
| `children`         | `SelectableSectionCard.SubRow` rows                 |           |

Every other prop of Base UI `Collapsible.Root` passes through to the root. Figma State=Hover and State=Focus are CSS.

`SelectableSectionCard.SubRow`

| Prop    | Values                                  | Default  |
| ------- | --------------------------------------- | -------- |
| `name`  | What the row is. Figma Name             | required |
| `value` | Its figure or notation key. Figma Value | required |

A sub-row takes its layer from the card it sits in. It has no `on` of its own.

## Tokens

The Figma component has no variables of its own. It reads roles, as Figma does. The second name is the one for `on="inverse"`.

- Rest: `color.interactive.item.bg` / `color.interactive.item-on-inverse.bg`, `color.line.border.subtle` / `color.line.border.on-inverse-subtle`, `border.width.default`, `radius.container`.
- Hover: `color.interactive.item.bg-hover` / `color.interactive.item-on-inverse.bg-hover`, `color.line.border.strong` / `color.line.border.on-inverse`.
- Selected: `color.interactive.item.bg-selected` / `color.interactive.item-on-inverse.bg-selected`, `color.line.border.selected` / `color.line.border.selected-on-inverse` at `border.width.selected`.
- Open: `color.line.border.active` / `color.line.border.active-on-inverse` at `border.width.active`.
- Focus: `color.line.focus` at `border.width.focus`.
- Text: `type.body-m-strong` (title), `type.body-s` (meta, not-reported value, sub-rows), `type.subtitle` (figure), `type.label-s` (unit); `color.content.default.primary` and `secondary` / `color.content.on-inverse.primary` and `secondary`.
- Sub-row divider: `color.line.divider.default` / `color.line.divider.on-inverse`.
- Space: `space.inset.md`, `space.inset.lg`, `space.gap.md`, `space.gap.xs`, `space.gap.hairline`. The rows start after the checkbox: `space.inset.lg` + `size.control.check` + `space.gap.md`.
- Motion: `motion.duration.state` for hover and selected, `motion.duration.reveal` with `motion.easing.enter` and `motion.easing.exit` for the body.

## Do and don't

- Use it where the user picks sections and may want to look inside one before choosing, such as the sectors to import.
- The checkbox selects. The rest of the head opens. Do not make a click on the head select the card.
- Selected shows as the selected fill with the selected border. Open shows as the active border. A card can be both.
- Use `available={false}` for an optional section that has no data, such as a sector with the notation key NE. Say why in `meta` and give the notation in `notReportedValue`.
- Use `on="inverse"` on a dark panel. The card does not detect its ground.
- Format figures before you pass them. The card does not format numbers.

## Accessibility

The head holds two controls side by side. Neither is inside the other.

- The checkbox has `role="checkbox"` and takes its name from the title (`aria-labelledby`). Space toggles it. The global focus ring shows on the box.
- The button opens the body. Its name is the text of the head: the title, the meta line, the figure and the unit. It carries `aria-expanded` and `aria-controls`. Enter and Space open and close it. When it has focus the card shows it: closed, the border becomes the focus line; open, the border already has that colour, so the ring sits outside the card.
- The rows are a description list: each name is a `dt` and each value a `dd`.

**A card that is not available cannot be selected.** Its checkbox is disabled (`aria-disabled="true"`), and the reason is its description (`aria-describedby`): the not-reported value, then the meta line. A screen reader says, for example, "IPPU, checkbox, unavailable, Not estimated (NE), Optional under GCoM requirements". The card has no button, because there is nothing to open. The application cannot select it either: `selected` is ignored while `available` is `false`.

## Differences from Figma

- **Card height when selected, open or focused.** In Figma the thicker border makes the card grow by two pixels. Here the second half of the border is drawn over the card, so nothing moves when the state changes.
- **Not available.** Figma draws the checkbox off and enabled. Here it is disabled, in the disabled look of `Checkbox`, because the section cannot be chosen.
- **Open and focused.** Figma draws focus for a closed card only: the border becomes `line/focus`. An open card already has a border of that colour and width (`line/border/active`), so the focus ring sits outside the card there.
- **Open border and the description.** The Figma description names only the selected border. The Open variants use `line/border/active` at `border/width/active`, also when the card is selected. The code follows the variants.
- **Sub-row value.** Figma keeps the value on one line. Here a long value wraps when the row is too narrow for it.
