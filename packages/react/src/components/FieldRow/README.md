# FieldRow

A row of a detail list: what the row is about on the left, its value or the control that edits it on the right. The row lays the parts out and carries the state. It does not bring a control of its own.

Figma: `Field row` ([1558:1621](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1558-1621)).

| Figma                  | Code                                                                         |
| ---------------------- | ---------------------------------------------------------------------------- |
| Title                  | `title`                                                                      |
| Input = Text, Dropdown | `children`: the caller puts the value, the inline edit or the dropdown there |
| State = Default        | `state="default"`                                                            |
| State = Hover          | CSS of the control in the slot. The row itself does not change               |
| State = Editing        | `state="editing"`, with Save and Cancel in `actions` or inside the control   |
| State = Saved          | `state="saved"` and `status={<ConfirmationBadge>Saved</ConfirmationBadge>}`  |
| State = Missing value  | `state="missing-value"` and `status={<Tag variant="attention">…</Tag>}`      |
| State = Read-only      | `state="read-only"`                                                          |

## Anatomy

```
div.gds-field-row[role=group][data-state]
  .gds-field-row__header
    .gds-field-row__title      (names the row)
    .gds-field-row__note?      (describes the row)
  .gds-field-row__main
    .gds-field-row__body
      .gds-field-row__value    (children)
      .gds-field-row__actions?
    .gds-field-row__status?
```

## Props

| Prop       | Values                                                                              | Default   |
| ---------- | ----------------------------------------------------------------------------------- | --------- |
| `title`    | ReactNode. What the row is about. Figma Title                                       | required  |
| `note`     | ReactNode. A line under the title. Not drawn in Figma                               |           |
| `children` | ReactNode. The value, or the control that edits it. Figma Input                     | required  |
| `actions`  | ReactNode. Save and Cancel, after the control                                       |           |
| `status`   | ReactNode. A `ConfirmationBadge` after a save, an attention `Tag` for a missing one |           |
| `state`    | `default` `editing` `saved` `missing-value` `read-only`                             | `default` |
| `id`       | string. The title gets `<id>-title`, the note `<id>-note`                           | generated |

Every other attribute of a `div` passes through.

What a state does to the row:

- `editing`: the control takes the width that is left in the row. The actions keep their own width.
- `saved`: the status sits next to the value.
- `missing-value`: the status moves to the end of the row.
- `default` and `read-only`: nothing moves. The attribute is there for the application and its tests.

## A missing value

A row never shows a blank. When there is no value, put `MissingValue` in the slot. It says why the value is absent. Add the attention `Tag` in `status` when the person has to do something about it.

```tsx
<FieldRow
  title="Year the action starts"
  state="missing-value"
  status={<Tag variant="attention">Missing value</Tag>}
>
  <MissingValue reason="pending">not entered yet</MissingValue>
</FieldRow>
```

A value that is absent for a reason and needs nothing from the person is a `read-only` row with `MissingValue` and no status.

## Tokens

From the roles Figma binds: `space.gap.lg` between the parts, `space.inset.md` above and below, `border.width.default` and `color.line.divider.default` for the line under the row, `type.body-m` and `color.content.default.secondary` for the title, `type.subtitle` and `color.content.default.primary` for a value written as text, `space.gap.sm` between the control and the actions.

gds-only (`tokens/components/field-row.tokens.json`): `field-row.title-width`.

The note is `type.body-s` in `color.content.default.secondary`, with `space.gap.xs` under the title.

## Do and don't

- Use it for the rows of a detail list: a label and its value, one under the other.
- Give the title column room: a long label should fit on one line on a wide page.
- Put an inline edit in the slot for a value typed by hand. Put a dropdown there for every yes or no answer and for every other fixed set of choices.
- Leave the control without a visible label. The title of the row is its label.
- Do not add a line between rows. Each row draws the divider under itself (`color.line.divider.default`).
- Do not leave the value empty. Use `MissingValue`.

## Accessibility

The row is a `div` with `role="group"`, named by its title (`aria-labelledby`) and described by its note (`aria-describedby`). The control in the row has no visible label of its own, so the group is what tells a screen reader user which value they are about to change: on entering the row they hear the title, then the control.

Why a group and not a description list or list items: `dt` and `dd` pair a label with a value, but they do not name a control, and a row here often holds one. A list item says nothing about which text is the label. A group does both jobs, for a row that is read and for a row that is edited, so every row of a list has the same shape. Where the list should be counted ("list, 12 items"), wrap each row in an `li`.

A control that takes a name should still get one. Pass the row an `id` and point the control at the title: `aria-labelledby="<id>-title"`. A `TextField` takes the title as its `label` with `hideLabel`.

The row adds no tab stops and does not change the tab order: the control, then the actions. A `ConfirmationBadge` in `status` is a live region (`role="status"`), so a save is announced when the badge appears.

## Differences from Figma

- **Title width.** The title column is 384 wide in Figma with no variable, and no size role has that value. `field-row.title-width` points at `size.dialog.md`, which is 400. The column is never wider than 40% of the row, so it gives way on a narrow pane; Figma draws one width only.
- **Narrow panes.** When the value and the status do not fit on one line, the status goes under the value. Figma draws the row at 1100 only.
- **The control is a slot.** Figma nests `Input · Inline edit` or `Input · Inline dropdown` in the row. Here the caller puts the control in `children`, so Figma's `Input` property has no prop.
- **Save and Cancel.** Figma draws them inside the inline edit. `actions` is the same place in the row, for a caller that builds the editing state from a field and two buttons.

## Not in Figma

- **`note`.** The Figma component declares a `Note` text and a `Show note` switch, but no variant draws them. The note is built from `type.body-s`, `color.content.default.secondary` and `space.gap.xs`.
