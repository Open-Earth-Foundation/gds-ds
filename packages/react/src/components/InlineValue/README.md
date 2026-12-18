# InlineValue

A value with its unit that is edited in place inside a table cell. At rest it is text with a line under it. A press opens a compact field. Behavior from Base UI `Button` and `Input`.

Figma: `Inline value` ([1352:602](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1352-602)). State Default, Hover, Focus, Read-only, Disabled, Empty.

## Anatomy

```
span.gds-inline-value[data-editing][data-focused][data-empty][data-readonly][data-disabled]
  span.gds-inline-value__convert?            (the convert slot)
  at rest:
    button.gds-inline-value__value           (a span when read-only)
      span.gds-inline-value__text
        span.gds-inline-value__figure + span.gds-inline-value__unit
        or span.gds-inline-value__placeholder + svg.gds-icon[data-name=edit]
  open:
    input.gds-inline-value__input
    span.gds-inline-value__unit
```

## Props

| Prop                              | Values                                                                 | Default     |
| --------------------------------- | ---------------------------------------------------------------------- | ----------- |
| `aria-label` or `aria-labelledby` | The name of the value. One of the two is required                      | required    |
| `value`                           | string. The saved value, formatted. Empty or absent is the Empty state |             |
| `unit`                            | node                                                                   |             |
| `placeholder`                     | string. Shown when there is no value                                   | `Add value` |
| `onValueChange`                   | `(draft) => void`. Every change while the field is open                |             |
| `onSave`                          | `(draft) => void`. Enter                                               |             |
| `onCancel`                        | `() => void`. Escape                                                   |             |
| `editing`                         | boolean. Opens and closes the field from outside                       |             |
| `defaultEditing`                  | boolean                                                                | `false`     |
| `onEditingChange`                 | `(editing) => void`                                                    |             |
| `readOnly`                        | boolean. Figma Read-only                                               | `false`     |
| `disabled`                        | boolean. Figma Disabled                                                | `false`     |
| `convert`                         | node. A `ConvertTrigger`. Figma Show convert                           |             |
| `inputMode`                       | The keyboard on a touch device                                         | `decimal`   |

Every other attribute goes to the root `span`.

How the Figma states map: Default and Empty follow `value`. Hover is CSS. Focus is the open field (`editing`). Read-only and Disabled are props.

The component does not store the value. `onSave` gives the text; the application checks it, stores it and passes it back as `value`.

```tsx
<InlineValue
  aria-label="Amount, heating oil"
  value={amount}
  unit="TJ"
  onSave={setAmount}
  convert={<Dialog.Trigger render={<ConvertTrigger aria-label="Convert the unit" />} />}
/>
```

With a row that has its own Save and Cancel, hold `editing` in the application: `onEditingChange` says when the user opens the field, `onValueChange` gives the text for the Save button, and setting `editing={false}` closes the field.

## Tokens

Roles read directly, as Figma binds them: `type.body-m`, `type.body-m-strong` (hover), `type.body-s` (the unit in the field), `color.content.default.primary`, `color.content.default.secondary`, `color.line.border.strong` (the line under the placeholder), `color.interactive.disabled.fg`, `color.interactive.field.bg`, `color.interactive.field.fg`, `color.interactive.field.fg-placeholder`, `color.interactive.field.border-focus`, `border.width.default`, `border.width.focus`, `radius.control`, `space.gap.hairline`, `space.gap.xs`, `space.gap.sm`, `space.inset.control`, `motion.duration.state`, `motion.easing.standard`. Not bound in Figma: `border.width.selected` (the 2 px line on hover), `color.interactive.field.border` (the open field without focus).

## Do and don't

- Use it for a figure inside a table row. A field on a form is a `TextField`.
- At rest an editable figure is underlined. That line is how people see they can change it.
- Read-only is a plain figure that is not edited here. Disabled is a figure that can be edited and is locked right now. Do not swap them.
- Empty means no value yet: the placeholder with the edit icon over a strong line. For a read-only value that is missing, use `MissingValue`.
- Put a `ConvertTrigger` in `convert` when the value can be entered in another unit.
- Pass the value formatted for the reader. The component does not format or parse numbers.

## Accessibility

- At rest the value is a native button. Its name is the label and the value together ("Amount, heating oil 407,6 TJ"), so the visible text is in the name. Enter or Space opens the field.
- The open field is a text input with the label as its name and the unit as its description. Focus moves into it and its text is selected.
- Enter saves. Escape cancels and does not close a dialog or drawer around it. Either way focus goes back to the value.
- Leaving the field does not save or cancel: a row's Save and Cancel must stay reachable. Close it through `editing`.
- Read-only is text, not a control. Disabled is a disabled button and is skipped by Tab.
- The convert slot takes no room at rest on a device that hovers. Tab still reaches it, and it shows as soon as it has focus. On a touch device it always shows.

## Differences from Figma

- **Hover line.** The Figma description says "yellow link underline". The Hover variant draws a 2 px line in `color.content.default.primary`. The code follows the drawing.
- **Height at rest.** Figma is 27 high at rest and 28 on hover. The code keeps the room of the thick line at rest (28), so nothing moves on hover.
- **Open field without focus.** Figma draws the field only with focus. When focus is elsewhere and the field is still open, the border is `color.interactive.field.border` at 1 px, as in `TextField`.
- **Convert at rest.** Figma shows the trigger only in Hover and Focus. The code also shows it with keyboard focus inside, while its dialog is open, and always on a touch device.

## Not in Figma

- **Hover of Empty.** The same as the hover of a value: the thick line and the strong text.
- **Focus of the value at rest.** The global focus ring.
