# TextField

A labelled text input with a helper line or an error. It is a composition of Base UI `Field` (state, validation, label wiring) and `Input`.

Figma: `Input` ([1326:614](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1326-614)). The component was published as `TextField` in 0.1.2 and keeps that name.

## Anatomy

```
.gds-text-field[data-on][data-invalid][data-disabled][data-focused][data-filled]
  .gds-text-field__label-row[data-hidden]
    .gds-text-field__label        (label; + .gds-text-field__required)
    .gds-text-field__link?        the caller's link
  .gds-text-field__control        the visible box: border, background, radius
    .gds-text-field__input        the <input>, it fills the box
    .gds-text-field__suffix?      unit or currency
  .gds-text-field__help | .gds-text-field__error
```

State lives on the field root, not on the input, so every part can react to it.

## Props

| Prop          | Values                                                             | Default   |
| ------------- | ------------------------------------------------------------------ | --------- |
| `label`       | node. Required. The name of the field (Figma "Label")              |           |
| `hideLabel`   | boolean. Takes the label row off the screen (Figma "Show label")   | `false`   |
| `link`        | node. A link at the end of the label row (Figma "Link")            |           |
| `description` | node. The helper line under the field (Figma "Helper")             |           |
| `error`       | node. Replaces the helper and sets the field invalid. Not in Figma |           |
| `suffix`      | node. Text after the value. Not in Figma                           |           |
| `required`    | boolean. Not in Figma                                              | `false`   |
| `disabled`    | boolean (Figma "State = Disabled")                                 | `false`   |
| `name`        | string                                                             |           |
| `on`          | `default` `inverse`                                                | `default` |

Every `<input>` prop passes through: `placeholder` (Figma "Placeholder"), `value` and `defaultValue` (Figma "Value"), `type`, `onChange`.

How the Figma properties map:

- **State.** Hover, Focus and Disabled are states of the element, not props: `:hover`, `data-focused`, `data-disabled`. Filled is a field with a value: `data-filled`.
- **Show helper, Show link.** Not props. The part shows when `description` or `link` is given.
- **Show label.** `hideLabel`. A field always has a name, so `label` stays required and only leaves the screen. The link sits in the label row, so it is not shown either.
- **Helper.** The prop is `description`, the name it was published with in 0.1.2.

## Tokens

`input.*` (gds-only aliases: the Figma component binds semantic roles and has no variables of its own).

| Part               | Default layer                                                | Points at                                                          |
| ------------------ | ------------------------------------------------------------ | ------------------------------------------------------------------ |
| Box                | `input.bg`, `input.border`, `input.radius`                   | `color.interactive.field.*`, `radius.control`                      |
| Box, hover         | `input.border-hover`                                         | `color.interactive.field.border-hover`                             |
| Box, focus         | `input.border-focus` at `border.width.focus`                 | `color.interactive.field.border-focus`                             |
| Box, disabled      | `input.bg-disabled`, `input.fg-disabled`                     | `color.interactive.field.*`                                        |
| Value, placeholder | `input.fg`, `input.placeholder`, `input.type`                | `color.interactive.field.*`, `type.body-m`                         |
| Padding            | `input.padding-x`, `input.padding-y`                         | `space.inset.md`, `space.inset.control`                            |
| Label, link        | `input.label-fg`, `input.link-fg`, `input.label-fg-disabled` | `color.content.default.primary`, `color.interactive.disabled.fg`   |
| Helper             | `input.help-fg`, `input.help-fg-disabled`                    | `color.content.default.secondary`, `color.interactive.disabled.fg` |
| Invalid            | `input.border-invalid`, `input.error-fg`                     | `color.status.critical.*`                                          |

On the inverse layer the same names sit under `input.inverse.*` and point at `color.interactive.field-on-inverse.*` and `color.content.on-inverse.*`.

Read straight from the roles: `type.body-s-strong` (label, link), `type.body-s` (helper, error, suffix, the word "required"), `space.gap.sm` (label to box to helper, and inside the box), `space.gap.md` (label to link), `border.width.default`.

`input.height` was published in 0.1.2 and stays. TextField no longer reads it: the Figma field has no height of its own. It is `input.padding-y` around one line of text, 48 in all.

## Do and don't

The Figma component has no description. These rules come from the service.

- Give every field a label. Hide it only when what is next to the field already names it, such as a search box beside its button.
- The helper says what goes in the field. The placeholder is an example value. Do not put the instruction in the placeholder: it goes away when the user types.
- The link slot holds one short link that belongs to this field, such as "Forgot password?". Use `Link variant="subtle"`, with the same `on` as the field.
- Error text says what to do, not what went wrong: "Enter a whole number", not "Invalid value".
- Required is said in words, never only with a colour or an asterisk.
- Numbers with units get a `suffix`. Do not put the unit in the placeholder.
- Pass `on="inverse"` on a dark panel. The field does not find out by itself.

## Accessibility

- Base UI `Field` ties the label to the input, and the helper or the error to the input as its description. An error sets `aria-invalid`.
- The label is always in the page. `hideLabel` takes it off the screen, not out of the accessibility tree.
- The link comes before the input in the tab order, as it does on screen.
- Focus shows on the box: its border goes to the focus width and the focus colour. The input inside draws no ring of its own.
- A click anywhere in the box, outside the suffix, lands in the input.
- The word "required" is part of the label, so it is read with the name. The input is also `required`.
- The placeholder colour is the one Figma gives. Do not rely on a placeholder for anything the user must read.

## Differences from Figma

- **Border.** Figma draws the border inside a 48 px box. Code uses a real border and takes its width off the padding, so the box is 48 px too.
- **Focus.** Figma changes the border from 1 to 2 px. Code keeps the 1 px border and draws the 2 px inward as an outline, so the text does not move.

## Not in Figma

- **Invalid.** The Figma Input has no error state. `error` sets the field invalid: the border takes `color.status.critical.border` and the message `color.status.critical.fg`. On the inverse layer both take `color.status.critical.border`, the step of that colour that reads on a dark ground. No status role is made for text on the inverse layer.
- **Suffix.** A unit after the value, in `type.body-s` and the helper colour. It sits in the box, after the gap the Figma field already has between its children.
- **Required.** The word "required" after the label, in `type.body-s` and the helper colour.
