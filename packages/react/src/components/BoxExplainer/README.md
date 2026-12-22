# BoxExplainer

Explains a chart or an illustration with one key figure and its context. `BoxExplainer.Badges` is the same box with a list of badges in place of the figure, for recognitions and commitments.

Figma: `Box explainer` ([1639:2620](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1639-2620)) and `Box explainer · Badges` ([1854:3113](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1854-3113)). Figma `Container` is `container`.

## Anatomy

```
div.gds-box-explainer[data-container]
  p.gds-box-explainer__eyebrow?
  div.gds-box-explainer__figure
    div.gds-box-explainer__head?            (when tag or title is given)
      div.gds-box-explainer__tag?
      p.gds-box-explainer__title?
    p.gds-box-explainer__value
      span.gds-box-explainer__number
      span.gds-box-explainer__unit?
    div.gds-box-explainer__changes?         (when change or changeNote is given)
      p.gds-box-explainer__change           (one for each line)
  p.gds-box-explainer__explanation?
```

`BoxExplainer.Badges`:

```
div.gds-box-explainer[data-container]
  p.gds-box-explainer__eyebrow?
  ul.gds-box-explainer__badges              (named by the eyebrow)
    li.gds-box-explainer__badge             (one for each child)
  div.gds-box-explainer__footer?            (when explanation or link is given)
    p.gds-box-explainer__explanation?
    div.gds-box-explainer__link?
```

## Props

`BoxExplainer`

| Prop          | Values                                                 | Default  |
| ------------- | ------------------------------------------------------ | -------- |
| `container`   | `card` `plain`                                         | `card`   |
| `eyebrow`     | node. The small label at the top                       |          |
| `tag`         | node. Usually `<Tag>`                                  |          |
| `title`       | node. What the figure counts                           |          |
| `value`       | node. The figure, formatted for the locale             | required |
| `unit`        | node. Set after the figure                             |          |
| `change`      | node. The change behind the figure                     |          |
| `changeNote`  | node. A second line about the change                   |          |
| `explanation` | node. A sentence or two. In a card it stays at the end |          |

`BoxExplainer.Badges`

| Prop          | Values                                              | Default  |
| ------------- | --------------------------------------------------- | -------- |
| `container`   | `card` `plain`                                      | `card`   |
| `eyebrow`     | node. The small label at the top. It names the list |          |
| `children`    | The badges, one `BadgeItem` each                    | required |
| `explanation` | node. A sentence or two under the list              |          |
| `link`        | node. Usually `<Link variant="arrow">`              |          |

Any other attribute is passed to the root `div`.

A part shows when its content is given. Figma's Show tag, Show title, Show change, Show change note, Show explanation, Show link and Show footer are not props. Show badge 3 is the number of children.

```tsx
<BoxExplainer
  eyebrow="Since inventory 2025"
  tag={<Tag>Ready for report</Tag>}
  title="Tonnes CO₂e a year"
  value="−43.000"
  unit="tCO₂e"
  change="1.521.000 → 1.478.000"
  changeNote="−2,8% from 2025"
  explanation="A jump from one inventory to the next is worth a second look."
/>

<BoxExplainer.Badges
  eyebrow="Commitments and recognition"
  explanation="Riverton joined the Global Covenant of Mayors in March 2023."
  link={<Link variant="arrow" href="/badges">What the badges mean</Link>}
>
  <BadgeItem title="Mitigation badge" description="…" icon={…} />
  <BadgeItem title="Adaptation badge" description="…" icon={…} />
</BoxExplainer.Badges>
```

## Tokens

gds-only aliases (`tokens/components/box-explainer.tokens.json`): `box-explainer.value-type` (`type.number-m`), `box-explainer.card.min-height` (`size.dialog.md`).

Card: `color.surface.default.base`, `color.line.border.subtle`, `border.width.default`, `radius.container`, `space.inset.xl`, `space.gap.xl`. Plain: `color.line.divider.default`, `border.width.default`, `space.inset.xl`, `space.gap.md`.

Text: eyebrow `type.label-s`, title `type.body-m-strong`, unit `type.label`, change lines `type.body-s`, explanation `type.body-m`. Colours: `color.content.default.primary`; `color.content.default.secondary` for the eyebrow, the unit and the change lines. Space inside: `space.inset.lg`, `space.gap.md`, `space.gap.sm`, `space.gap.xs`.

## Do and don't

- Use it to explain a chart or an illustration: one key figure with its context.
- `container="card"` stands beside a chart card. Give the two the same height, for example in a grid row. The explanation stays at the bottom of the box.
- `container="plain"` sits inside a card. It has a line at its start edge and no ground of its own.
- Write the figure as it is read and format it for the locale before you pass it: "−43.000", not a raw number.
- Write the eyebrow in sentence case. The style sets the capitals.
- `BoxExplainer.Badges` is for recognitions and commitments: an eyebrow, a list of `BadgeItem`s, an explanation and a link.
- The badge circles follow the tool of the region (`data-gds-tool` on an ancestor). Do not set their colour.
- It sits on the default layer. It has no inverse version.

## Accessibility

The parts are paragraphs in reading order, so the box is read as one statement: eyebrow, tag, title, figure and unit, change, explanation. The figure and its unit are one paragraph. The component adds no role and no heading: when the box needs a heading, put it above the box.

In `BoxExplainer.Badges` the badges are a list (`ul`, `role="list"`), and the eyebrow is its name. Every child is one list item, so a screen reader says how many badges there are.

## Differences from Figma

- Figma sets a least height of 400 on Container=Card with no variable. The code uses `size.dialog.md`, the role with that value, through `box-explainer.card.min-height`.
- In a card that is taller than its content, the explanation (or the footer of Badges) moves to the bottom. Figma keeps the parts packed at the top. The description asks for "same height, explanation at the bottom", so the code does it.
- The unit moves under the figure when the two do not fit in one line. Figma clips them.
- `BoxExplainer.Badges` has no `footer` prop. The footer is the explanation and the link, and it shows when one of them is given.
