# NumberedStep

One step of a how-to guide or one recommendation in a list: a large number, a title and a sentence or two.

Figma: `Numbered step` ([1910:3193](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1910-3193))

## Anatomy

```
div.gds-numbered-step[data-on][data-highlighted][data-divider]
  div.gds-numbered-step__row
    p.gds-numbered-step__number
    div.gds-numbered-step__text
      p.gds-numbered-step__note?
        span.gds-numbered-step__dot     (aria-hidden)
      p.gds-numbered-step__title
      p | div.gds-numbered-step__description?
```

## Props

| Prop          | Values                                                    | Default   |
| ------------- | --------------------------------------------------------- | --------- |
| `number`      | node. The number as shown, for example "01"               | required  |
| `title`       | node                                                      | required  |
| `description` | node. One or two sentences                                |           |
| `children`    | node. The same place as `description`, for more than text |           |
| `note`        | node. A short line above the title, with a dot            |           |
| `highlighted` | boolean. Figma State = Highlighted                        | `false`   |
| `divider`     | boolean. The line above the step                          | `true`    |
| `on`          | `default` `inverse`                                       | `default` |

Any other attribute is passed to the root `div`.

## Tokens

Type: `type.serif-s` (number), `type.subtitle` (title), `type.body-m` (description), `type.label` (note). Space: `space.inset.xl`, `space.inset.lg`, `space.gap.lg`, `space.gap.xs`, `space.gap.sm`. Shape: `radius.tab`, `radius.pill`, `border.width.default`.

| Part         | Default layer                     | Highlighted                          | Inverse                              | Inverse, highlighted                 |
| ------------ | --------------------------------- | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| Ground       | none                              | `color.surface.highlight.base`       | none                                 | `color.surface.inverse.subtle`       |
| Outline      | none                              | none                                 | none                                 | `color.content.highlight`            |
| Number       | `color.content.default.secondary` | `color.content.on-highlight.primary` | `color.content.on-inverse.secondary` | `color.content.highlight`            |
| Title        | `color.content.default.primary`   | `color.content.on-highlight.primary` | `color.content.on-inverse.primary`   | `color.content.on-inverse.primary`   |
| Description  | `color.content.default.secondary` | `color.content.on-highlight.primary` | `color.content.on-inverse.secondary` | `color.content.on-inverse.secondary` |
| Note and dot | `color.content.default.primary`   | `color.content.on-highlight.primary` | `color.content.highlight`            | `color.content.highlight`            |
| Divider      | `color.line.divider.default`      | `color.line.divider.default`         | `color.line.divider.on-inverse`      | `color.line.divider.on-inverse`      |

## Do and don't

- Use it for how-to guides and for recommendations, where the order matters.
- Highlight one step at most: the one that needs the reader now. Yellow is the colour of the one thing that needs you.
- Write the number with the same count of digits in every step ("01", "02"), so the titles line up.
- Keep the note short. Write it the way the page writes labels: the Figma example is in capitals, and the component does not change the case.
- On a dark panel pass `on="inverse"`.

## Accessibility

Put steps that follow each other in an ordered list: an `ol` with each step in an `li`. The number is read with the step. The dot before the note is decoration and hidden from assistive technology. The title is a paragraph, not a heading: where the page needs a heading for each step, pass one in `title`.

## Differences from Figma

- The width of the number column, 72, is a bare number in Figma. It uses the font size of `type.serif-s`, which has that value, so the column is as wide as the type is tall.
- The dot, 8, is a bare number in Figma. It uses `space.gap.sm`, which has that value.
