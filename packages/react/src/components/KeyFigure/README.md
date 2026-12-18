# KeyFigure

One number that matters, with a sentence that says what it counts and a link to where it comes from.

Figma: `Key figure` ([1908:4197](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1908-4197))

## Anatomy

```
div.gds-key-figure[data-on][data-size][data-divider]
  div.gds-key-figure__text
    p.gds-key-figure__label?            (deprecated)
    p.gds-key-figure__value
      span.gds-key-figure__unit?        (deprecated)
    p.gds-key-figure__description?
    p.gds-key-figure__delta[data-tone]? (deprecated)
    p.gds-key-figure__provenance?       (not in Figma)
  div.gds-key-figure__action?
```

## Props

| Prop          | Values                                                            | Default   |
| ------------- | ----------------------------------------------------------------- | --------- |
| `value`       | node. The figure, formatted for the locale. Figma calls it Figure | required  |
| `description` | node. Unit, period and comparison in one sentence                 |           |
| `action`      | node. Usually `<Link variant="arrow">`                            |           |
| `divider`     | boolean. The line at the start edge                               | `true`    |
| `size`        | `regular` `small`                                                 | `regular` |
| `on`          | `default` `inverse`                                               | `default` |
| `provenance`  | node. Where the number comes from. Not in Figma                   |           |
| `label`       | deprecated. Use `description`                                     |           |
| `unit`        | deprecated. Use `description`: write the unit in it               |           |
| `delta`       | deprecated. Use `description`                                     |           |
| `deltaTone`   | deprecated. `good` `bad` `neutral`                                | `neutral` |

Any other attribute is passed to the root `div`.

## Tokens

`key-figure.value-type` (`type.number-s`). The description uses `type.body-m`, or `type.body-s` when small. Colours: `color.content.default.primary` and `color.line.divider.default`; on inverse `color.content.on-inverse.primary` and `color.line.divider.on-inverse`. Space: `space.inset.lg`, `space.gap.control`. Line: `border.width.default`.

The deprecated parts keep their aliases: `key-figure.label-type`, `key-figure.label-fg`, `key-figure.delta-good`, `key-figure.delta-bad`. The provenance line uses `provenance.type` and `provenance.fg`.

## Do and don't

- The Figma component has no description of its own. These rules come from how it is drawn.
- Write the figure as it is read: "1.478.000", not a raw number. Format it for the locale before you pass it.
- Put the unit, the period and the comparison in the description: "tonnes CO₂e in 2026, down from 1.690.000 in 2019".
- In a row of figures keep the divider on every figure, so each has its line at the start. Give the row one height: the links line up at the bottom.
- `size="small"` only sets the description smaller. The figure stays the same size.
- On a dark panel pass `on="inverse"` to the figure and to the link in `action`.

## Accessibility

The figure and its description are paragraphs in reading order, so they are read as one statement. The component adds no role. The colour of a deprecated `deltaTone` is not the only cue: the delta is written with its sign.

## Differences from Figma

- The text property Figure is the prop `value`, the name published in 0.1.2.

## Not in Figma

- `provenance`: a line under the description that says where the number comes from. Built from `provenance.type` and `provenance.fg`; `color.content.on-inverse.secondary` on inverse.
- The deprecated `label`, `unit`, `delta` and `deltaTone`, published in 0.1.2. They keep working and leave two minor versions later. On the inverse layer the delta has no tone colour, because the status colours are made for light grounds.
