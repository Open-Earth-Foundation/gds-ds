# Checkbox

One on/off choice, or one of many in a list. Base UI `Checkbox` inside a `<label>`, so the text is part of the hit area.

Figma: `Checkbox` ([972:86](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=972-86)). Figma draws the box in two states (On, Off) on two layers (Default, Inverse). The label, hover, disabled and indeterminate are not in Figma; see "Not in Figma".

## Anatomy

```
label.gds-checkbox[data-on]
  .gds-checkbox__box[data-checked|data-unchecked][data-indeterminate][data-disabled]   (Base UI Checkbox.Root, role=checkbox)
    .gds-checkbox__indicator   (Base UI Checkbox.Indicator, mounted when on or indeterminate)
      svg.gds-checkbox__check  (Icon check)  |  .gds-checkbox__dash  (indeterminate)
  .gds-checkbox__text          (when there is a label)
```

## Props

| Prop              | Values                                                  | Default   |
| ----------------- | ------------------------------------------------------- | --------- |
| `children`        | The label. Leave it out only where the box stands alone |           |
| `on`              | `default` `inverse`. Figma Layer                        | `default` |
| `checked`         | boolean. Controlled. Figma State On / Off               |           |
| `defaultChecked`  | boolean. Uncontrolled                                   | `false`   |
| `onCheckedChange` | `(checked, event) => void`                              |           |
| `indeterminate`   | boolean. Some of the items under it are chosen          | `false`   |
| `disabled`        | boolean                                                 | `false`   |
| `name`, `value`   | Form field name and the value sent when on              |           |
| `required`        | boolean                                                 | `false`   |

Every other prop of Base UI `Checkbox.Root` passes through to the box.

## Tokens

From Figma: `checkbox.size`, `checkbox.radius`, `checkbox.border-width`, `checkbox.icon`, and per layer `checkbox.default.on-bg`, `on-fg`, `off-border` and `checkbox.inverse.on-bg`, `on-fg`, `off-border`.

gds-only (`tokens/components/checkbox.tokens.json`): `checkbox.gap`, and per layer `on-bg-hover`, `off-bg-hover`, `disabled-bg`, `disabled-fg`, `label-fg`.

The label is `type.body-m`.

## Do and don't

- Use `on="default"` on light grounds and `on="inverse"` on dark panels. The component does not detect its ground.
- The check mark is the Icon `check`. Do not swap it for another drawing.
- Use a checkbox for a choice that is saved with the rest of the form. For a setting that takes effect at once, use Switch. For one of many, use RadioGroup.
- Write the label as a statement that is true when the box is on.

## Accessibility

The box has `role="checkbox"` and `aria-checked` (`true`, `false`, or `mixed` when indeterminate). The label names it, and a click on the label toggles it. Space toggles it from the keyboard. The global focus ring shows on the box. A box without a label needs `aria-label`. The mark is decoration and is hidden from assistive technology.

## Not in Figma

Figma draws only the box, on and off. The rest is built from tier 2 roles through gds-only aliases:

- **Label**: `type.body-m` in `color.content.default.primary` or `color.content.on-inverse.primary`, `space.gap.sm` from the box.
- **Hover**: an off box fills with `color.interactive.subtle.bg-hover` (inverse: `color.interactive.on-inverse-subtle.bg-hover`). An on box goes to `color.interactive.default.bg-hover` (inverse: `color.interactive.on-inverse.bg-hover`).
- **Disabled**: the box fills with `color.interactive.disabled.bg` and loses its outline; the mark and the label use `color.interactive.disabled.fg`. On the inverse layer the fill is `color.surface.on-inverse.subtle` and the mark and label use `color.interactive.field-on-inverse.fg-disabled`, the only disabled text role for that layer.
- **Indeterminate**: the on colours with a dash in place of the check. The dash is as heavy as the check's stroke (`checkbox.border-width`) and half the mark wide. The Figma icon set has no minus, so the dash is drawn in CSS.
- **Focus**: the global focus ring (`color.line.focus`).
