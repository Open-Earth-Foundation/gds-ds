# RadioGroup and Radio

One of a few choices that exclude each other, all visible. Base UI `RadioGroup` and `Radio`.

## Anatomy

```
.gds-radio-group[role=radiogroup][data-on]                                   (Base UI RadioGroup)
  .gds-radio-group__legend
  label.gds-radio-group__item*                                               (one per Radio)
    .gds-radio-group__control[data-checked|data-unchecked][data-disabled]    (Base UI Radio.Root, role=radio)
      .gds-radio-group__indicator                                            (Base UI Radio.Indicator, mounted when chosen)
    .gds-radio-group__text
```

## Props

RadioGroup:

| Prop            | Values                                             | Default   |
| --------------- | -------------------------------------------------- | --------- |
| `label`         | The group's label, shown above the options         | required  |
| `on`            | `default` `inverse`. Every Radio inside follows it | `default` |
| `value`         | The chosen value. Controlled                       |           |
| `defaultValue`  | The chosen value at first. Uncontrolled            |           |
| `onValueChange` | `(value, event) => void`                           |           |
| `name`          | Form field name                                    |           |
| `disabled`      | boolean. Disables every option                     | `false`   |

Radio:

| Prop       | Values                   | Default  |
| ---------- | ------------------------ | -------- |
| `value`    | The value of this option | required |
| `children` | The option's label       | required |
| `disabled` | boolean                  | `false`  |

## Tokens

All gds-only (`tokens/components/radio.tokens.json`): `radio.size`, `radio.radius`, `radio.border-width`, `radio.dot-size`, `radio.gap`, and per layer (`radio.default.*`, `radio.inverse.*`) `on-bg`, `on-fg`, `off-border`, `on-bg-hover`, `off-bg-hover`, `disabled-bg`, `disabled-fg`, `label-fg`.

The legend is `type.body-m-strong`; the options are `type.body-m`.

## Do and don't

- Use it for two to five options that are all worth reading. For a longer list use a select.
- Choose one option by default when there is a safe default. Leave none chosen when the person must decide.
- Use `on="inverse"` on dark panels. The component does not detect its ground.
- For choices that do not exclude each other, use Checkbox.

## Accessibility

The group has `role="radiogroup"` and takes its name from the legend. Each option has `role="radio"` and takes its name from its text. Tab moves into the group, to the chosen option; the arrow keys move the choice; a disabled option is skipped. The global focus ring shows on the control.

## Not in Figma

The 1508 file has no radio. This one is the Checkbox ([972:86](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=972-86)) made round, so the two sit together in one form:

- The control has the checkbox's size (`size.control.check`), outline width (`border.width.control`) and colours, with `radius.pill`.
- Off is an outline in `color.line.border.strong`. On is a fill in `color.interactive.selected.bg` with a dot in `color.interactive.selected.fg`, where the checkbox has its check. The inverse layer uses `color.line.border.on-inverse` and `color.interactive.on-inverse.*`.
- The dot is 8 wide. No size role has that value, so `radio.dot-size` points at `space.inset.sm`.
- Label, hover, disabled and focus are built as in Checkbox, from the same roles.
