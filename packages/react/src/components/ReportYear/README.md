# ReportYear

One year in the row of reporting years: a disc with the year and, under it, what happened with the report of that year.

Figma: `Report year` ([1875:3106](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1875-3106)). Figma `State` is `state`.

## Anatomy

```
div.gds-report-year[data-state]
  p.gds-report-year__year
  p.gds-report-year__label?
```

The root is a `div` and it is static text. Figma draws no hover, focus or selected state and shows no use where a year is chosen, so the disc is not a link or a button and takes no `href` or `render`. The years of a timeline are a list: the caller writes the `ol` and puts each year in an `li`.

## Props

| Prop    | Values                                                          | Default      |
| ------- | --------------------------------------------------------------- | ------------ |
| `year`  | node. Figma Year, for example "2026"                            | required     |
| `state` | `carried-in` `no-report` `approved` `draft`. Figma State        | `carried-in` |
| `label` | node. Figma Label. The state in words, written in sentence case |              |

Any other attribute is passed to the root `div`.

```tsx
<ol>
  <li>
    <ReportYear year="2026" state="approved" label="Approved" />
  </li>
  <li>
    <ReportYear year="2027" state="draft" label="Draft" />
  </li>
</ol>
```

## Tokens

gds-only (`tokens/components/report-year.tokens.json`): `report-year.radius`, `report-year.gap`, and for each state `bg`, `fg`, `border`, `border-width`.

| State        | `bg`                         | `fg`                            | `border`                   | `border-width`         | Line   |
| ------------ | ---------------------------- | ------------------------------- | -------------------------- | ---------------------- | ------ |
| `carried-in` | `color.surface.default.base` | `color.content.default.primary` | `color.line.border.subtle` | `border.width.focus`   | solid  |
| `no-report`  | `color.surface.default.base` | `color.interactive.disabled.fg` | `color.line.border.subtle` | `border.width.control` | solid  |
| `approved`   | `color.surface.tool.base`    | `color.content.on-tool.primary` | none                       | none                   | none   |
| `draft`      | `color.surface.default.base` | `color.content.default.primary` | `color.line.border.strong` | `border.width.default` | dashed |

`report-year.radius` is `radius.pill` and `report-year.gap` is `space.gap.xs`. The year is `type.number-s`, the label `type.label-s`, which sets the capitals. The diameter is three times `size.control.lg`.

## Do and don't

- Use it for one reporting year on a report timeline.
- `carried-in` is a report brought over from another platform. `no-report` is a year without a report and is muted. `approved` is filled with the colour of the tool. `draft` has a dashed ring.
- The approved disc follows the tool of the region (`data-gds-tool` on an ancestor). Do not set its colour.
- Always pass `label`: it is the only place where the state is written in words. Write it in sentence case ("Carried in"); the text style sets the capitals.
- It sits on the default layer. It has no inverse version.

## Accessibility

- The year and the label are text and are read in that order: "2026 Approved". Without a `label` the state is told by the ring and the fill alone, which assistive technology cannot read.
- The disc is not a control: it has no role and is not in the tab order.
- `no-report` uses the disabled text colour as Figma draws it. That colour is 2.5:1 on white, below the 4.5:1 a label needs and the 3:1 the large year needs. It is reported to the agency.

## Differences from Figma

- The diameter, 168, is a bare number in Figma and no size role has that value. It is written as three times `size.control.lg` (56), which is the same length. The disc gets smaller when its place is narrower than that.
- Figma's description says Carried in and Draft have a dotted ring in the strong border colour. The drawing shows a solid ring in the subtle border colour for Carried in and a dashed ring for Draft. The component follows the drawing: a report that was carried in is settled, and in this system a dashed line means provisional.
- The dashed ring is a CSS dashed border. The dashes are close to Figma's but not the same, and each browser draws them a little differently.
- Figma always shows the label. In code the label is left out when none is given.
