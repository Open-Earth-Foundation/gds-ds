# Switch

A setting that takes effect at once. Base UI `Switch` inside a `<label>`, so the text is part of the hit area.

## Anatomy

```
label.gds-switch[data-on]
  .gds-switch__track[data-checked|data-unchecked][data-disabled]   (Base UI Switch.Root, role=switch)
    .gds-switch__thumb[data-checked|data-unchecked]                (Base UI Switch.Thumb)
  .gds-switch__text                                                (when there is a label)
```

## Props

| Prop              | Values                                                     | Default   |
| ----------------- | ---------------------------------------------------------- | --------- |
| `children`        | The label. Leave it out only where the switch stands alone |           |
| `on`              | `default` `inverse`                                        | `default` |
| `checked`         | boolean. Controlled                                        |           |
| `defaultChecked`  | boolean. Uncontrolled                                      | `false`   |
| `onCheckedChange` | `(checked, event) => void`                                 |           |
| `disabled`        | boolean                                                    | `false`   |
| `name`            | Form field name                                            |           |

Every other prop of Base UI `Switch.Root` passes through to the track.

## Tokens

All gds-only (`tokens/components/switch.tokens.json`): `switch.height`, `switch.radius`, `switch.border-width`, `switch.thumb-size`, `switch.gap`, and per layer (`switch.default.*`, `switch.inverse.*`) `on-bg`, `on-fg`, `off-border`, `off-fg`, `on-bg-hover`, `off-bg-hover`, `disabled-bg`, `disabled-fg`, `label-fg`.

The label is `type.body-m`.

## Do and don't

- Use it for a setting that applies the moment it is flipped. If the change waits for a Save button, use Checkbox.
- Write the label as the thing that is on, not as a question: "Show estimated values".
- Use `on="inverse"` on dark panels. The component does not detect its ground.

## Accessibility

The track has `role="switch"` and `aria-checked`. The label names it, and a click on the label flips it. Space flips it from the keyboard. The global focus ring shows on the track. A switch without a label needs `aria-label`. On and off differ by fill and by the place of the thumb, not by colour alone.

## Not in Figma

The 1508 file has no switch. This one is built from the roles of the Checkbox ([972:86](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=972-86)), so the two sit together in one form:

- The track is as high as the checkbox (`size.control.check`) and twice as wide, with the checkbox's outline width (`border.width.control`) and `radius.pill`.
- Off is an outline in `color.line.border.strong` with a thumb of the same colour. On is a fill in `color.interactive.selected.bg` with a thumb in `color.interactive.selected.fg`. The inverse layer uses `color.line.border.on-inverse` and `color.interactive.on-inverse.*`.
- The thumb is `size.icon.sm` and sits one outline width inside the outline.
- Label, hover, disabled and focus are built as in Checkbox, from the same roles.
