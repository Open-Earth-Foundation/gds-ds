# BadgeItem

One recognition or commitment in a list of badges, for example the Mitigation badge of the Global Covenant of Mayors: a mark, a title and a sentence that says what the badge stands for.

Figma: `Badge item` ([1854:3045](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1854-3045)).

## Anatomy

```
div.gds-badge-item
  span.gds-badge-item__icon?          (the icon slot, an IconObject)
  div.gds-badge-item__text
    p.gds-badge-item__title
    p.gds-badge-item__description?
```

The root is a `div`. Badges are a list: the caller writes the `ul` and puts each item in an `li`.

## Props

| Prop          | Values                                                            | Default  |
| ------------- | ----------------------------------------------------------------- | -------- |
| `title`       | node. Figma Title                                                 | required |
| `description` | node. Figma Description. The line shows when it is given          |          |
| `icon`        | node. The mark, an `IconObject` with an `Icon`. Figma Icon object |          |

Any other attribute is passed to the root `div`.

```tsx
<BadgeItem
  title="Mitigation badge"
  description="The city knows its emissions, has a target and a plan to cut them"
  icon={
    <IconObject>
      <Icon name="check" />
    </IconObject>
  }
/>
```

## Tokens

Type: `type.body-m-strong` (title), `type.body-s` (description). Colour: `color.content.default.primary` (title), `color.content.default.secondary` (description). Space: `space.gap.md` (mark to text), `space.gap.xs` (title to description).

The mark reads the `icon-object.*` tokens. BadgeItem has no tokens of its own.

## Do and don't

- Use it inside the box that explains the badges of a city (Figma `Box explainer · Badges`), one item for each recognition or commitment.
- The mark is the large `IconObject` (28) with an icon. Figma exposes its Icon and its Size on the item: pass another icon, or `size="sm"`, on the `IconObject`.
- The mark follows the tool of the region (`data-gds-tool` on an ancestor). Do not set its colour.
- Figma draws one state: the badge is there. For a badge the city waits for or does not have, use the status of the `IconObject` (`pending`, `empty`) and say it in the description.
- It sits on the default layer. It has no inverse version.

## Accessibility

- The mark is decoration unless the `IconObject` has a `label`. The words carry the meaning: where a badge is not earned or is waiting, say so in the title or the description.
- The title is a paragraph, not a heading. Where the page needs a heading for each badge, pass one in `title`.

## Differences from Figma

- The mark is a slot. Figma always has an Icon object there; in code the item has a mark only when the caller gives one, and the caller builds it from `IconObject` and `Icon`.
