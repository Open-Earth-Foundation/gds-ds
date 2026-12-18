# Icon

The 19 interface icons of the system, one drawing each at 16 px with a 1.5 stroke.

Figma: `Icon` ([969:43](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=969-43)). The drawings are generated from the Figma export (`packages/tokens/figma/svg/icon`) by `tools/build-icons.mjs`; they are not edited by hand.

## Anatomy

```
svg.gds-icon[data-name][data-size]
  path | circle | rect   (the drawing)
```

## Props

| Prop    | Values                                                                                                                                                                                                       | Default  |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `name`  | `arrow-right` `arrow-left` `arrow-down` `chevron-down` `chevron-up` `chevron-left` `close` `check` `check-circle` `file` `search` `home` `convert` `grid` `edit` `more` `circle-dashed` `circle-half` `plus` | required |
| `size`  | `sm` (14) `md` (16) `lg` (28)                                                                                                                                                                                | `md`     |
| `label` | string. Makes the icon an image with that name                                                                                                                                                               |          |

Any other SVG attribute is passed to the `svg`.

## Tokens

`size.icon.sm`, `size.icon.md`, `size.icon.lg`. Colour is `currentColor`.

## Do and don't

- The icon takes the colour of the text it sits with. To change it, set `color` on the parent with the content role of that layer (`color.content.default.primary`, `color.content.on-inverse.primary`, `color.content.on-tool.primary`).
- The stroke stays 1.5 when the icon is resized. For a size outside the three, set `width` and `height` on the icon in your stylesheet from a size role.
- These 19 are the set. A tool is shown with `ToolIcon`, never with one of these. A progress state is shown with `StatusIcon`.
- `check-circle`, `circle-half` and `circle-dashed` are the three states of a requirement or a step, by shape and not by colour.

## Accessibility

Without `label` the icon is decoration: `aria-hidden`, and the control it sits in carries the name. With `label` it is `role="img"` with that accessible name. An icon is never the only way a state is told: pair it with text.
