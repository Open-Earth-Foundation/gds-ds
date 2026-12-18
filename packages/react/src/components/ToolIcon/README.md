# ToolIcon

The symbol of a tool. These seven are the only icons that stand for a tool.

Figma: `Tool icon` ([897:106](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=897-106)). One drawing per tool, generated from the Figma export (`packages/tokens/figma/svg/tool-icon`); the three tones of the Figma component share the drawing and differ in colour and stroke width, which this component sets from tokens.

## Anatomy

```
svg.gds-tool-icon[data-tool][data-tone][data-size]
  path   (the drawing)
```

## Props

| Prop    | Values                                                                                | Default  |
| ------- | ------------------------------------------------------------------------------------- | -------- |
| `tool`  | `digital-service` `report` `inventory` `plan` `risk-assessment` `monitor` `knowledge` | required |
| `tone`  | `dark` `light` `accent`                                                               | `dark`   |
| `size`  | `md` (48, as drawn) `sm` (28)                                                         | `md`     |
| `label` | string. Makes the symbol an image with that name                                      |          |

## Tokens

`tool-icon.size.md`, `tool-icon.size.sm`, `tool-icon.dark.fg`, `tool-icon.dark.stroke`, `tool-icon.light.fg`, `tool-icon.light.stroke`, `tool-icon.accent.fg`, `tool-icon.accent.stroke` (gds-only aliases of `color.content.*`, `border.width.icon.*` and `size.icon.*`).

## Do and don't

- `dark` on the default layer. `light` on the tool ground and on dark panels: the stroke goes from 1.2 to 1.5 so the symbol holds against a colour. `accent` only on a tile filled with `color.surface.tool.accent`.
- The `accent` colour follows the tool the symbol sits in (`data-gds-tool` on an ancestor): white, except on Monitor's lime tile, where it is black.
- Do not use a tool symbol for anything that is not that tool, and do not draw a tool with an interface icon.
- The stroke scales with the symbol. Use the two sizes; do not shrink a symbol below 28.

## Accessibility

Decoration by default (`aria-hidden`): the tool's name is written next to it. Pass `label` where the symbol stands alone, as in the tool switcher's collapsed state.

## Not in Figma

The 48 px size has no variable in the Figma file (`size.icon.xl` is gds-only). The description of the Figma component names the light tone's colour as "tool/on-accent"; the drawing uses the text colour of the tool ground, which is what this component uses (`color.content.on-tool.primary`).
