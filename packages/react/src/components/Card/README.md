# Card

A bounded group of related content: a heading, a body and, when needed, a row of actions. Plain markup, no behavior.

## Anatomy

```
section.gds-card[data-on][data-elevated]
  header.gds-card__header?
    .gds-card__heading
      .gds-card__eyebrow?
      .gds-card__title?   (h3)
    .gds-card__actions?
  .gds-card__body
  footer.gds-card__footer?
```

## Props

| Prop       | Values                                                   | Default   |
| ---------- | -------------------------------------------------------- | --------- |
| `eyebrow`  | node. Small label above the title                        |           |
| `title`    | node. Rendered as an `h3`                                |           |
| `actions`  | node. Right-aligned in the header: a tag, a menu, a link |           |
| `footer`   | node. Buttons under a divider, right-aligned             |           |
| `elevated` | boolean. Adds the raised shadow                          | `false`   |
| `on`       | `default` `inverse`. The layer the card sits on          | `default` |
| `children` | the body                                                 |           |

Plus the attributes of a `<section>`. The header shows when `eyebrow`, `title` or `actions` is given.

## Tokens

`card.bg`, `card.border`, `card.radius`, `card.padding`, `card.gap`, `card.elevation`, `card.title-type`, and on the inverse layer `card.inverse.bg`, `card.inverse.border` (gds-only aliases of `color.surface.default.base`, `color.line.border.subtle`, `radius.container`, `space.inset.xl`, `space.gap.lg`, `elevation.raised`, `type.title`, `color.surface.inverse.subtle`, `color.line.border.on-inverse-subtle`).

Read directly: `color.content.default.*` and `color.content.on-inverse.*` for text, `type.label-s` for the eyebrow, `color.line.divider.default` and `color.line.divider.on-inverse` for the footer line, `space.gap.*`, `space.inset.md`, `border.width.default`.

## Do and don't

- Border by default. Use `elevated` only where the card floats over other content, as a tile over a map.
- Set `on="inverse"` when the card sits on a dark panel, and set the same layer on the controls you put inside it.
- Write the eyebrow in sentence case. The style sets the capitals.
- Never nest cards.
- For a total, a chart, or a section that opens and closes, use the specific card of that name. This card is for content that has no card of its own.

## Accessibility

The root is a `<section>` and the title is an `h3`. Give the section a name (`aria-labelledby` or `aria-label`) when it should be a landmark. Place the card where an `h3` fits the heading order of the page.

## Not in Figma

Figma has specific cards (`Total card`, `Chart card`, `Inventory emission section card`, `Plan section card`, `Action card`, `Selectable section card`) and no generic one. This card is built from what those share: the surface `color.surface.default.base`, a `border.width.default` line in `color.line.border.subtle`, `radius.container`, `space.inset.xl` padding, the `Title` text style for the title and `Label S` for the eyebrow. The inverse layer uses `color.surface.inverse.subtle` with `color.line.border.on-inverse-subtle`. The shadow of `elevated` is `elevation.raised`, a gds-only role.
