# Badge

A status word: good, warning, critical, info, neutral, or proposed by a model. It has the shape of the Figma Tag and the colours of the status roles. No behavior.

## Anatomy

```
span.gds-badge[data-kind][data-variant]
  .gds-badge__dot?
  .gds-badge__label
```

## Props

| Prop       | Values                                            | Default   |
| ---------- | ------------------------------------------------- | --------- |
| `kind`     | `good` `warning` `critical` `info` `neutral` `ai` | `neutral` |
| `variant`  | `subtle` (tint, border, coloured text) `solid`    | `subtle`  |
| `dot`      | boolean. A leading dot in the status colour       | `false`   |
| `children` | the label, written in sentence case               |           |

Plus the attributes of a `<span>`.

## Tokens

Shape: `badge.padding-x`, `badge.padding-y`, `badge.gap`, `badge.radius`, `badge.border-width`, `badge.dot-size`, `badge.type`. These read the same roles as the Figma tag tokens (`space.inset.sm`, `space.inset.xs`, `space.gap.xs`, `radius.small`, `border.width.default`, `type.label-s`).

Colour: `badge.<kind>.bg`, `.fg`, `.border` for subtle and `badge.<kind>.solid` with `badge.solid-fg` for solid. The five statuses read `color.status.<kind>.*`; `ai` reads `color.ai.*`.

The label's line is capped at half of `size.measure.text`.

## Do and don't

- Write the label in sentence case. The style sets the capitals.
- The word carries the status. The colour and the dot repeat it; they never stand alone.
- A label is one line, 40 characters at most, and shorter is better. It never wraps. In a space too narrow for it, it ends in an ellipsis.
- `ai` marks content a model proposed and a person has not confirmed.
- On a dark panel use `solid`. The subtle tints are made for the light ground.
- A badge is not a control. Do not make it clickable.

## Accessibility

The label is plain text and is read as written. The dot is decoration (`aria-hidden`). Status text on its tint and the solid colours on the page meet the contrast minimums that the token check enforces.

## Not in Figma

Figma has no status colours. Its label on a thing is the `Tag` ([1180:567](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1180-567)), and Badge is built as its sibling: the same padding, gap, radius, border width, dot size and text style, through gds-only aliases in `tokens/components/badge.tokens.json`. Only the colours differ: they come from the gds-only roles `color.status.*` and `color.ai.*`.

When to use which:

- **Tag** says what a thing is, in the brand's own colours: settled or provisional, a category, an audience, something that needs a look. "Ready for report", "Draft", "Transport", "Public", "1 change". Where a piece of work stands (draft, working, ready) is a Tag: Dashed while it is provisional, Outline when it is settled.
- **Badge** says a status: good, warning, critical, info. "Approved", "3 missing", "Rejected", "In review". Use it where the reader needs the colour of the outcome, as in a validation result or a review queue.

The kinds `draft`, `working` and `ready` were interim and are gone; use `Tag` for them.

The Figma Tag draws its dot at 8 with no variable. No size role has that value, so `badge.dot-size` reads `space.inset.sm`, which has it.
