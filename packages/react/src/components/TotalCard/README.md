# TotalCard

The grand total at the end of a report or inventory page. It sits under the stack of section cards and closes it.

Figma: `Total card` ([1372:683](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1372-683)). Figma's Show meta and Show unit are not props: the part shows when `meta` or `unit` is given.

## Anatomy

```
div.gds-total-card
  div.gds-total-card__text
    h3.gds-total-card__title        (h2, h3 or h4)
    p.gds-total-card__meta?
  p.gds-total-card__figure
    span.gds-total-card__value
    span.gds-total-card__unit?
```

## Props

| Prop           | Values                                                 | Default  |
| -------------- | ------------------------------------------------------ | -------- |
| `title`        | node. What the total is of                             | required |
| `value`        | node. The total, formatted for the locale              | required |
| `meta`         | node. What the total leaves out, the figure per capita |          |
| `unit`         | node. Set after the value                              |          |
| `headingLevel` | `2` `3` `4`                                            | `3`      |

Any other attribute is passed to the root `div`. There is no `on` prop: the card is the inverse surface by itself.

```tsx
<TotalCard
  title="Total emissions 2026"
  meta="Excluding grid-supplied generation · IPPU & AFOLU not reported (NE) · 4,3 tCO₂e per capita"
  value="1.477.300"
  unit="tCO₂e"
/>
```

## Tokens

gds-only (`tokens/components/total-card.tokens.json`): `total-card.bg` (`color.surface.inverse.base`), `total-card.radius-top` (`radius.small`), `total-card.radius-bottom` (`radius.pane`), `total-card.padding` (`space.inset.xl`), `total-card.value-type` (`type.number-m`, one step above `key-figure.value-type`).

Roles read directly: `type.title`, `type.body-s`, `type.label`, `color.content.on-inverse.primary`, `color.content.on-inverse.secondary`, `space.gap.md`, `space.gap.sm`, `space.gap.xs`.

## Do and don't

- Use it once, at the end of a report or inventory page, for the grand total.
- Put it last in the stack of section cards, with the same gap as between the cards (`space.gap.lg`). The small radius at the top meets the cards. The pane radius at the bottom closes the stack.
- Do not use it alone or in the middle of a page. For a figure elsewhere use `KeyFigure`.
- Format the value for the locale before you pass it. Put the unit in `unit`, not in the value.
- Say in `meta` what the total leaves out.
- Give `headingLevel` the level of the section cards above it.

## Accessibility

The title is a heading, so the total is found the same way as the sections above it. The value and the unit are one paragraph and are read together. The card adds no role.

## Differences from Figma

- **Height.** Figma fixes the card at 120 and lets the two lines of text overflow the padding by 1 at the top and the bottom. In code the content sets the height: 122 with a meta line of one line. No size role has 120.

## Not in Figma

- `headingLevel`.
- Narrow panes. The text keeps a width of at least 200 (a quarter of `size.measure.text`). In a pane too narrow for the text and the figure side by side, the figure moves under the text, and the unit under the value if the two do not fit one line.
