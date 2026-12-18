# ChartCard

The card a chart or graph sits in: a head that says what is measured and in which unit, the chart, and a footer for the legend.

Figma: `Chart card` ([1652:2603](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1652-2603)). The text styles of a chart are in the panel "Chart text styles" ([1652:2639](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1652-2639)).

## Anatomy

```
figure.gds-chart-card                       (named by the head)
  figcaption.gds-chart-card__head?          (when eyebrow or subtitle is given)
    p.gds-chart-card__eyebrow?
    p.gds-chart-card__subtitle?
  div.gds-chart-card__chart                 (children)
  div.gds-chart-card__footer[data-divider]? (when footer is given)
```

The legend, for the footer:

```
ul.gds-chart-card__legend
  li.gds-chart-card__legend-item
    span.gds-chart-card__legend-key[data-variant]   (decoration)
    span.gds-chart-card__legend-label
```

## Props

`ChartCard`

| Prop       | Values                                       | Default  |
| ---------- | -------------------------------------------- | -------- |
| `eyebrow`  | node. What is measured                       |          |
| `subtitle` | node. The unit of the chart                  |          |
| `children` | The chart                                    | required |
| `footer`   | node. The legend, usually `ChartCard.Legend` |          |
| `divider`  | boolean. The line above the footer           | `true`   |

Any other attribute is passed to the `figure`.

`ChartCard.Legend` takes `ChartCard.LegendItem`s as children and every attribute of a `ul`.

`ChartCard.LegendItem`

| Prop       | Values                                                                    | Default |
| ---------- | ------------------------------------------------------------------------- | ------- |
| `variant`  | `solid` (a filled key) `stipple` (a dashed outline: a part with no value) | `solid` |
| `color`    | string. The colour of the series, as a data token                         |         |
| `children` | The label                                                                 |         |

A part shows when its content is given. Figma's Show head, Show subtitle and Show footer are not props. Show divider is `divider`. The instance swap Chart is `children`.

```tsx
<ChartCard
  eyebrow="Completeness"
  subtitle="Parts estimated per sector"
  footer={
    <ChartCard.Legend>
      <ChartCard.LegendItem>Estimated</ChartCard.LegendItem>
      <ChartCard.LegendItem variant="stipple">Not estimated (NE)</ChartCard.LegendItem>
    </ChartCard.Legend>
  }
>
  <StackedBarChart … />
</ChartCard>
```

## Why a figure

The card is a `figure` and its head is the `figcaption`. A chart with its caption and legend is what a figure is. A figure is not a landmark, so a page with many charts does not fill the list of regions, which a `section` with a name would do. The head names the figure without the caller wiring an id. The card also sets `aria-labelledby` to the head, because not every screen reader takes the name from the `figcaption`.

The charts of `@open-earth-foundation/gds-charts` render a `figure` of their own, with a hidden caption from their `title`. Inside a chart card that is a figure in a figure. It is valid. Give the chart a `title` that says what the chart shows, so the two names do not repeat each other.

## Tokens

gds-only alias (`tokens/components/chart-card.tokens.json`): `chart-card.legend.key-size` (`size.icon.sm`).

Card: `color.surface.default.base`, `color.line.border.subtle`, `border.width.default`, `radius.container`, `space.inset.xl`, `space.gap.lg`. Head: `space.gap.xs`, eyebrow `type.label-s` in `color.content.default.secondary`, subtitle `type.body-s` in `color.content.default.primary`. Footer: `color.line.divider.default`, `border.width.default`, `space.gap.md`. Legend: `type.body-s` in `color.content.default.secondary`, `space.gap.lg` between items, `space.gap.sm` between key and label and between rows, `radius.small`; the solid key is `color.data.accent`, the stipple key is `border.width.control` dashed in `color.data.stipple`.

## Text styles inside the chart

The chart inside the card uses these styles. They are the Figma panel "Chart text styles", with the token names of today.

| Text in the chart                         | Style                | Colour                            |
| ----------------------------------------- | -------------------- | --------------------------------- |
| Eyebrow: what is measured                 | `type.label-s`       | `color.content.default.secondary` |
| Subtitle: the unit of the chart           | `type.body-s`        | `color.content.default.primary`   |
| Big share, key number                     | `type.number-m`      | `color.content.default.primary`   |
| Category name                             | `type.body-s`        | `color.content.default.primary`   |
| Data label: the value on a point or a bar | `type.body-s-strong` | `color.content.default.primary`   |
| Data annotation, under a data label       | `type.label-s`       | `color.content.default.secondary` |
| Value under a category, a count           | `type.label-s`       | `color.content.default.secondary` |
| Axis of time (x)                          | `type.body-s`        | `color.content.default.primary`   |
| Axis of scale (y)                         | `type.label-s`       | `color.content.default.secondary` |
| Legend                                    | `type.body-s`        | `color.content.default.secondary` |
| Footnote and source, below the card       | `type.body-s`        | `color.content.default.secondary` |

## Do and don't

- Use it as the container of a chart or a graph. One chart in one card.
- The eyebrow says what is measured. The subtitle says the unit. Write the eyebrow in sentence case: the style sets the capitals.
- The footer is optional. It holds the legend, under a line.
- Put the source or a footnote below the card, not inside it: `type.body-s` in `color.content.default.secondary`.
- Give a legend key the colour its series has in the chart, as a data token (`var(--gds-color-data-sector-waste)`). Without `color` the solid key takes the colour of the tool.
- Use `variant="stipple"` for what has no value, such as "Not estimated (NE)". The dashed outline tells it apart without colour.
- It sits on the default layer. It has no inverse version.

## Accessibility

The card is a `figure` named by its head: "Completeness Parts estimated per sector". Without a head, pass `aria-label` or `aria-labelledby`. A name the caller passes wins over the head.

The card does not describe the chart. The chart needs its own text alternative: a `role="img"` with a label, or the data table the charts package renders.

The legend is a list (`ul`, `role="list"`). The key is decoration and hidden from assistive technology. The label says what the key stands for, and the stipple key differs by shape, so colour is not the only cue.

## Differences from Figma

- The legend key is a bare 14 in Figma with no variable. The code uses `size.icon.sm`, the role with that value, through `chart-card.legend.key-size`.
- The line above the footer is the top border of the footer, with `space.gap.md` under it. Figma draws a 1 px rectangle in the footer. It looks the same.
- The head text wraps when the card is narrow. Figma keeps it on one line and clips it.
- The chart part grows when the card is taller than its content, so the footer stays at the bottom in a row of cards with one height.
- The Figma panel and the description name the text styles `Pane/Small`, `Pane/Small strong`, `Pane/Label Small` and `Pane/Number`. These are the styles `Body S`, `Body S strong`, `Label S` and `Number M`. This file uses the token names.

## Not in Figma

- `ChartCard.Legend` and `ChartCard.LegendItem` as parts of their own. In Figma the legend is drawn inside the footer with two fixed items. The parts are built from the same values: `type.body-s`, `color.data.accent`, `color.data.stipple`, `radius.small`.
- `color` on a legend item, for charts with more than one series.
