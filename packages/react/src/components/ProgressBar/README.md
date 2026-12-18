# ProgressBar

A thin bar that shows how much of a known amount is done. Behaviour and ARIA are Base UI `Progress`.

Figma: `Progress bar` ([1526:1230](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1526-1230))

## Anatomy

```
div.gds-progress-bar[role=progressbar][data-progressing | data-complete]
  span.gds-progress-bar__label?
  div.gds-progress-bar__track
    div.gds-progress-bar__fill
```

## Props

| Prop         | Values                                     | Default  |
| ------------ | ------------------------------------------ | -------- |
| `value`      | number from 0 to 100                       | required |
| `label`      | node. A name you can see, above the bar    |          |
| `aria-label` | string. The name, when there is no `label` |          |
| `min`, `max` | number. The ends of the range              | 0, 100   |

One of `label`, `aria-label` or `aria-labelledby` is required: the types refuse a bar without a name. Any other prop goes to Base UI `Progress.Root` (`format`, `locale`, `getAriaValueText`, `aria-valuetext`).

## Tokens

`progress-bar.height`, `progress-bar.radius`, `progress-bar.track`, `progress-bar.fill` (gds-only aliases of `space.inset.xs`, `radius.mark`, `color.line.divider.default`, `color.data.accent`). The label uses `type.body-s`, `color.content.default.secondary` and `space.gap.sm`. The fill moves with `motion.duration.move`.

## Do and don't

- The track is the divider colour and the fill is the tool's data accent. The fill follows the tool of the region (`data-gds-tool` on an ancestor).
- The bar is as wide as the place it is put in. The fill is a share of that width.
- Figma offers the value in steps of 10. In code any value from 0 to 100 works. A value outside the range is shown as the nearest end.
- Use it for an amount that is known. It has no state for "working, no idea how long".
- It sits on the default layer. It has no inverse version.

## Accessibility

`role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and a value text in percent, all from Base UI. The name comes from `label`, `aria-label` or `aria-labelledby`. The bar is 4 px tall: where the number matters, write it in the label too.

## Differences from Figma

- The height, 4, is a bare number in Figma and no size role has that value. It uses `space.inset.xs` (0.25rem), which is 4 px at the default font size and grows with it.

## Not in Figma

- The visible `label`, built from `type.body-s` and `color.content.default.secondary`.
- `min` and `max`, from Base UI.
