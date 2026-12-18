# Tag

A label that says what state or kind something is. It is not a control: it cannot be pressed.

Figma: `Tag` ([1180:567](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1180-567)). Style Outline, Dashed, Subtle, Solid, Attention on two layers (On Default, Inverse), with an optional leading dot.

## Anatomy

```
span.gds-tag[data-variant][data-on][data-dot]
  span.gds-tag__dot   (when dot is set, and always on attention; decoration)
  the label
```

## Props

| Prop       | Values                                                       | Default   |
| ---------- | ------------------------------------------------------------ | --------- |
| `variant`  | `outline` `dashed` `subtle` `solid` `attention`. Figma Style | `outline` |
| `on`       | `default` `inverse`. Figma On                                | `default` |
| `dot`      | boolean. Figma Leading dot. `attention` always has it        | `false`   |
| `children` | The label. Figma Label                                       | required  |

Every other attribute of a `span` passes through.

## Tokens

From Figma: `tag.padding-x`, `tag.padding-y`, `tag.gap`, `tag.radius`, `tag.border-width`, and per layer `tag.default.fg`, `border`, `subtle-bg`, `solid-bg`, `solid-fg`, `dot`, `dot-border` and `tag.inverse.fg`, `border`, `subtle-bg`, `solid-bg`, `solid-fg`, `dot`.

gds-only (`tokens/components/tag.tokens.json`): `tag.dot-size`.

The label is `type.label-s`, which sets the capitals.

## Do and don't

The style carries the meaning. Pick the style by what the label says, not by how it looks:

| Style       | Means                  | Examples                                           |
| ----------- | ---------------------- | -------------------------------------------------- |
| `outline`   | Settled, final         | Ready for report, Approved, Entered, Edited by you |
| `dashed`    | Provisional            | Working, Draft, Prefilled, AI-read                 |
| `subtle`    | A category             | Transport, Adaptation                              |
| `solid`     | Visibility or audience | Public                                             |
| `attention` | Needs a look           | 1 change, Editing, Not yet ready                   |

- Use `on="inverse"` on dark panels and on the ground of every tool.
- Write the label in sentence case. The style sets the capitals; do not type them.
- Do not make a tag a button, a link or a filter. Figma reserves "Chip" for interactive filters, which do not exist yet.
- Do not use a style for its look. A dashed tag on something final tells the reader it may still change.

## Accessibility

A tag is plain text in the reading order. It has no role and takes no focus. The capitals come from CSS, so a screen reader reads the label as written. The dot is decoration and is hidden; the meaning is in the words, so write a label that stands without the style ("Not yet ready", not "Status"). Text contrast is at least 4.5:1 in every style on the default layer and on the inverse layer.

## Differences from Figma

- **Dash rhythm.** Figma draws the dashed outline with short dashes and gaps of about 2. CSS `border-style: dashed` leaves the rhythm to the browser, which draws slightly longer dashes. The width and colour are the tokens.
- **Dot size.** The dot is 8 in Figma with no variable, and no size role has that value. `tag.dot-size` points at `space.inset.sm`, which is 8.
- **Dot outline width.** The dot's outline on the default layer is 1 in Figma with no variable. It uses `tag.border-width`, which is 1.
