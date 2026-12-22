# InlineSelect

A choice that sits in a row or a sentence. It shows as a value on an underline, with no box until its list is open. It is Base UI `Field` and `Select`, and it opens the same list as `Select`.

Figma: `Input · Inline dropdown` ([1567:1744](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1567-1744)).

```tsx
<InlineSelect label="Finance" placeholder="Select an option" defaultValue="secured">
  <InlineSelect.Option value="secured">Secured</InlineSelect.Option>
  <InlineSelect.Option value="partial">Partially secured</InlineSelect.Option>
</InlineSelect>
```

## Anatomy

```
.gds-inline-select[data-on][data-width][data-disabled][data-focused][data-filled]
  .gds-inline-select__label-row[data-hidden]
    .gds-inline-select__label
    (tag)?                          the caller's Tag
  .gds-inline-select__trigger[data-popup-open][data-placeholder][data-readonly]   the value and its underline
    .gds-inline-select__value[data-placeholder]
    .gds-inline-select__chevron
  .gds-inline-select__help?

in a portal: the list of Select
.gds-select__positioner.gds-inline-select__positioner
  .gds-select__popup[data-on] > .gds-select__option …
```

## Props

| Prop                                  | Values                                                           | Default   |
| ------------------------------------- | ---------------------------------------------------------------- | --------- |
| `label`                               | node. Required. The name of the value (Figma "Label")            |           |
| `hideLabel`                           | boolean. Takes the label row off the screen (Figma "Show label") | `false`   |
| `tag`                                 | node. A `Tag` next to the label (Figma "Show tag")               |           |
| `placeholder`                         | node. Shown while nothing is chosen (Figma "Placeholder")        |           |
| `description`                         | node. The helper line (Figma "Helper")                           |           |
| `width`                               | `fill` `hug` (Figma "Width")                                     | `fill`    |
| `value`, `defaultValue`               | the chosen value, or `null` (Figma "Value" is its label)         |           |
| `onValueChange`                       | `(value) => void`                                                |           |
| `open`, `defaultOpen`, `onOpenChange` | the list, controlled or not (Figma "State = Open")               |           |
| `readOnly`                            | boolean (Figma "State = Read-only")                              | `false`   |
| `disabled`                            | boolean. Not in Figma                                            | `false`   |
| `name`, `required`                    | for a form                                                       |           |
| `on`                                  | `default` `inverse`. Not in Figma                                | `default` |
| `children`                            | `InlineSelect.Option`, `InlineSelect.Group`                      |           |

`InlineSelect.Option` and `InlineSelect.Group` are `Select.Option` and `Select.Group`: see the Select README.

How the Figma properties map:

- **State.** Hover and Open are states of the element: `:hover`, `data-popup-open`. Empty is a select with no value: `data-placeholder`. Read-only is the `readOnly` prop: the application decides it.
- **Show tag, Show helper.** Not props. The part shows when `tag` or `description` is given.
- **Show label.** `hideLabel`. The tag sits in the label row, so it is not shown either.

## Tokens

`inline-select.*` (gds-only aliases: the Figma component binds semantic roles).

| Part          | Token                                                                                   | Points at                                                                                                                             |
| ------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Label, helper | `inline-select.label-fg`, `.help-fg`, `.label-type`                                     | `color.content.default.secondary`, `type.body-s`                                                                                      |
| Value         | `inline-select.value-fg`, `.value-type`                                                 | `color.content.default.primary`, `type.subtitle`                                                                                      |
| Placeholder   | `inline-select.placeholder-fg`                                                          | `color.content.default.secondary`                                                                                                     |
| Underline     | `inline-select.underline`, `.underline-hover` (hover and empty)                         | `color.line.divider.default`, `color.line.border.strong`                                                                              |
| Open field    | `inline-select.field.bg`, `.fg`, `.border-focus`, `.radius`, `.padding-x`, `.padding-y` | `color.interactive.field.*`, `radius.control`, `space.inset.control`, `space.inset.sm`                                                |
| List          | `inline-select.popup.offset`, `.popup.min-width`; the rest is `select.*`                | `space.gap.xs`, `size.dialog.sm`                                                                                                      |
| Disabled      | `inline-select.fg-disabled`                                                             | `color.interactive.disabled.fg`                                                                                                       |
| Inverse layer | `inline-select.inverse.*`                                                               | `color.content.on-inverse.*`, `color.line.divider.on-inverse`, `color.line.border.on-inverse`, `color.interactive.field-on-inverse.*` |

Read straight from the roles: `space.gap.md` (label to value to helper), `space.gap.sm` (label to tag), `space.gap.control` (value to chevron), `space.gap.xs` (value to underline), `border.width.default`, `border.width.focus`.

## Do and don't

From the Figma description: the same look as the inline edit. The value is underlined; hover makes the underline stronger and shows the chevron; open is a focused field with the list.

- Use it where a boxed field would be too heavy: in a profile, a table row, a summary. In a form, use `Select`.
- Use it next to `InlineEdit` for values of the same kind. The two look the same on purpose.
- Give a placeholder that says what to do: "Select an option". An empty value shows it with the chevron and the strong underline.
- Use `readOnly` for a value the user may see and not change. It shows as plain text.
- Put a `Tag` in `tag` to say where the value comes from: `dashed` for prefilled, `outline` for edited by you.
- Use `width="hug"` in a sentence or a tight row, `fill` in a column.

## Accessibility

- The same as `Select`: a button with `role="combobox"` named by the label, a `listbox` of `option`s, focus back on the trigger when the list closes.
- Keyboard: Enter, Space or an arrow key opens. Arrow keys move, typing jumps, Enter or Space chooses, Escape closes.
- Keyboard focus on the closed value shows the standard focus ring and the chevron. Figma draws no focus state for it.
- The chevron shows on hover and on focus only. The underline and the pointer are what say "this can be changed" on a touch screen.
- A read-only value stays in the tab order and is announced as read-only. It does not open.

## Differences from Figma

- **Chevron space.** Figma adds the chevron on hover, so a hugging value gets 28 px wider under the pointer. Code keeps the chevron's place at rest and only shows it, so nothing next to it moves. A hugging value at rest is 28 px wider than in Figma.
- **List width.** Figma draws the list 280 px wide. No size role has that value. Code uses `size.dialog.sm` (320 px) as the smallest width, and the list grows to its longest option.
- **Open, hug.** In Figma the open field of a hugging select stretches to the width of the list, because both sit in one column. In code the list floats, so the field stays as wide as its value.
- **Chevron when open.** Figma swaps the icon. Code flips the one icon.

## Not in Figma

- **Disabled.** Built from `color.interactive.disabled.fg` for the label, the value and the helper, with the resting underline.
- **Inverse layer.** Built from the `on-inverse` content and line roles and `color.interactive.field-on-inverse.*`. The list is the inverse list of `Select`, which is in Figma.
- **Keyboard focus at rest.** The standard focus ring.
