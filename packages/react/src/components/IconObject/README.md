# IconObject

An icon on a circle. It marks an item in a list or a row, and its three statuses say whether the item is done, waiting or not there yet.

Figma: `Icon object` ([1392:1032](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1392-1032))

## Anatomy

```
span.gds-icon-object[data-size][data-status]
  the icon     (not when empty)
```

## Props

| Prop       | Values                                           | Default   |
| ---------- | ------------------------------------------------ | --------- |
| `size`     | `lg` (28, icon 16) `sm` (20, icon 14)            | `lg`      |
| `status`   | `default` `pending` `empty`                      | `default` |
| `children` | the icon, usually `<Icon />`                     |           |
| `label`    | string. Makes the circle an image with that name |           |

Any other attribute is passed to the `span`.

## Tokens

`icon-object.size.lg`, `icon-object.size.sm`, `icon-object.icon.lg`, `icon-object.icon.sm`, `icon-object.radius`, `icon-object.border-width`, `icon-object.default.bg`, `icon-object.default.fg`, `icon-object.pending.bg`, `icon-object.pending.border`, `icon-object.pending.fg` (gds-only aliases of `size.icon.lg`, `size.control.check`, `size.icon.md`, `size.icon.sm`, `radius.pill`, `border.width.control`, `color.surface.tool.accent`, `color.content.on-tool-accent.primary`, `color.surface.default.base`, `color.line.border.strong`, `color.surface.tool.base`).

## Do and don't

- `default`: the circle is filled with the tool accent and the icon takes the colour that reads on it.
- `pending`: a dotted ring in the strong border colour, with the icon in the colour of the tool ground.
- `empty`: the dotted ring alone. An icon passed to it is not shown.
- The colours follow the tool of the region (`data-gds-tool` on an ancestor). Do not set them.
- The circle sets the size of the icon. Pass the icon without a size.
- It sits on the default layer. It has no inverse version.

## Accessibility

Without `label` the circle adds nothing for assistive technology: write the status in words next to it. With `label` it is `role="img"` with that name. The status is told by shape (filled, ring with icon, empty ring) and not by colour alone.

## Differences from Figma

- The ring is drawn with a CSS dotted border. The dots are close to Figma's dash pattern but not the same, and each browser draws them a little differently.

## Not in Figma

- `label`, for a circle that stands alone.
