# Select

A labelled field with a fixed list of choices. It is the Input's sibling: the same box, label row and helper, with a list instead of typing. It is a composition of Base UI `Field` and `Select`.

Figma: `Dropdown` ([1747:2727](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1747-2727)). The list it opens is Figma `Menu`, Type=Listbox ([1758:2673](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2673)) with `Menu item`, Size=Compact ([1758:2629](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2629)).

```tsx
<Select
  label="Changes since the last inventory"
  placeholder="Select an option"
  onValueChange={setValue}
>
  <Select.Option value="none">No changes</Select.Option>
  <Select.Group label="Yes">
    <Select.Option value="boundary" description="The city limits moved" meta="2 cities">
      Boundary changed
    </Select.Option>
  </Select.Group>
</Select>
```

## Anatomy

```
.gds-select[data-on][data-invalid][data-disabled][data-focused][data-filled]
  .gds-select__label-row[data-hidden]
    .gds-select__label            (label; + .gds-select__required)
    .gds-select__link?            the caller's link
  .gds-select__trigger[data-popup-open][data-placeholder]   the box, a button with role combobox
    .gds-select__value[data-placeholder]
    .gds-select__chevron
  .gds-select__help | .gds-select__error

in a portal:
.gds-select__positioner
  .gds-select__popup[data-on]     role listbox
    .gds-select__group?
      .gds-select__group-label
    .gds-select__option[data-highlighted][data-selected][data-disabled]
      .gds-select__option-text
        .gds-select__option-label
        .gds-select__option-description?
      .gds-select__option-meta?
      .gds-select__option-check   only on the chosen option
```

## Props

`Select`

| Prop                                  | Values                                                             | Default   |
| ------------------------------------- | ------------------------------------------------------------------ | --------- |
| `label`                               | node. Required. The name of the field (Figma "Label")              |           |
| `hideLabel`                           | boolean. Takes the label row off the screen (Figma "Show label")   | `false`   |
| `link`                                | node. A link at the end of the label row (Figma "Link")            |           |
| `placeholder`                         | node. Shown while nothing is chosen (Figma "Placeholder")          |           |
| `description`                         | node. The helper line under the field (Figma "Helper")             |           |
| `error`                               | node. Replaces the helper and sets the field invalid. Not in Figma |           |
| `value`, `defaultValue`               | the chosen value, or `null` (Figma "Value" is its label)           |           |
| `onValueChange`                       | `(value) => void`                                                  |           |
| `open`, `defaultOpen`, `onOpenChange` | the list, controlled or not (Figma "State = Open")                 |           |
| `name`                                | string. The name the value is sent under in a form                 |           |
| `required`                            | boolean. Not in Figma                                              | `false`   |
| `disabled`                            | boolean (Figma "State = Disabled")                                 | `false`   |
| `on`                                  | `default` `inverse`. The field and its list                        | `default` |
| `children`                            | `Select.Option`, `Select.Group`                                    |           |

`Select.Option`: `value` (required), `children` (the label), `description` (second line), `meta` (a figure at the end), `disabled`, `label` (the text typing jumps to, when the label is not plain text).

`Select.Group`: `label` (required, the section label), `children`.

How the Figma properties map:

- **State.** Hover, Focus, Open and Disabled are states of the element, not props: `:hover`, `data-focused`, `data-popup-open`, `data-disabled`. Filled is a field with a value: `data-filled`, and the trigger loses `data-placeholder`.
- **Show helper, Show link.** Not props. The part shows when `description` or `link` is given.
- **Show label.** `hideLabel`. A field always has a name, so `label` stays required and only leaves the screen.
- **Menu item: Hover, Selected, Disabled.** `data-highlighted` (hover and keyboard), `data-selected`, `data-disabled`.
- **Menu: Show section label.** `Select.Group label`.

`Select` reads the labels from its `Select.Option` children, so the field shows the chosen label before the list has ever opened. Put the options directly in `Select`, in a `Select.Group` or in a fragment, not inside a component of your own.

Also exported for `InlineSelect`, which opens the same list: `SelectOption`, `SelectGroup`, `SelectPopup`, `selectItems`.

## Tokens

The field reads `input.*`, the aliases of `TextField`, so the two boxes stay the same: `input.bg`, `input.border`, `input.border-hover`, `input.border-focus`, `input.border-invalid`, `input.radius`, `input.padding-x`, `input.padding-y`, `input.type`, `input.fg`, `input.placeholder`, `input.label-fg`, `input.link-fg`, `input.help-fg`, `input.error-fg`, the disabled ones, and `input.inverse.*` on the inverse layer.

The list reads `select.*` (gds-only aliases: the Figma Menu and Menu item bind semantic roles) and the item roles.

| Part              | Token                                                                                    | Points at                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| List              | `select.popup.bg`, `.border`, `.radius`, `.elevation`, `.padding`                        | `color.surface.default.base`, `color.line.border.subtle`, `radius.container`, `elevation.float`, `space.inset.xs` |
| List, inverse     | `select.inverse.popup.bg`, `.border`                                                     | `color.surface.inverse.subtle`, `color.line.border.on-inverse-subtle`                                             |
| Gap to the field  | `select.popup.offset`                                                                    | `space.gap.sm`                                                                                                    |
| Opening           | `select.popup.duration`, `motion.easing.enter`, `motion.easing.exit`                     | `motion.duration.reveal`                                                                                          |
| Option            | `select.option.padding-x`, `.padding-y`, `.gap`, `.radius`, `.type`, `.icon-size`        | `space.inset.control`, `space.inset.sm`, `space.gap.control`, `radius.control`, `type.body-s`, `size.icon.md`     |
| Option colours    | `color.interactive.item.bg`, `bg-hover`, `bg-active`, `bg-selected`, `fg`, `fg-disabled` | read straight from the roles                                                                                      |
| Option, inverse   | `color.interactive.item-on-inverse.*`                                                    | read straight from the roles                                                                                      |
| Second line, meta | `select.option.description-fg`, `select.option.meta-type`                                | `color.content.default.secondary`, `type.label`                                                                   |
| Section label     | `select.group-label.fg`, `.type`, `.padding-x`, `.padding-top`, `.padding-bottom`        | `color.content.default.secondary`, `type.label-s`, `space.inset.control`, `space.inset.xs`                        |

The values are the ones `Menu` uses for its compact size, so the two lists look the same.

## Do and don't

From the Figma description: a field with a fixed list of choices.

- Use it when the choices are known and there are more than a few. For two or three choices that should all be seen, use radio buttons.
- Give every field a label. Hide it only when what is next to the field already names it.
- The placeholder says what to do ("Select an option"). The helper says what the choice means.
- Keep option labels short and parallel. Put the detail in `description`, a figure in `meta`.
- Group long lists with `Select.Group`. The section label is written in sentence case; the style sets the capitals.
- Pass `on="inverse"` on a dark panel. The field does not find out by itself, and its list follows it.
- Do not put actions in the list. A list of actions is a `Menu`.

## Accessibility

- The trigger is a button with `role="combobox"`, named by the label and described by the helper or the error. The list is a `listbox` of `option`s; a group is named by its section label.
- Keyboard: Enter, Space or an arrow key opens the list. Arrow keys move, typing jumps to a label, Enter or Space chooses, Escape closes. Focus returns to the trigger when the list closes.
- The highlighted option holds focus. Hover and keyboard highlight look the same.
- The check on the chosen option is decoration: `aria-selected` says it.
- An error sets `aria-invalid`. Required is said in words in the label.
- In a form the value is sent by a hidden input under `name`.

## Differences from Figma

- **Border.** Figma draws the border inside a 48 px box. Code uses a real border and takes its width off the padding, so the box is 48 px too.
- **Focus and Open.** Figma changes the border from 1 to 2 px. Code keeps the 1 px border and draws the 2 px inward as an outline, so the text does not move. This is what `TextField` does.
- **Chevron.** Figma swaps `chevron-down` for `chevron-up` when open. Code flips the one icon.
- **List width.** Figma draws the list as wide as the field. Code does the same and lets it grow to its longest option, never past the window.
- **Pressed option.** Figma has no pressed state for a Menu item. Code uses `color.interactive.item.bg-active`, the role made for it.

## Not in Figma

- **Invalid.** The Figma Dropdown has no error state. `error` works as in `TextField`: `input.border-invalid` on the box, `input.error-fg` on the message.
- **Required.** The word "required" after the label, as in `TextField`.
