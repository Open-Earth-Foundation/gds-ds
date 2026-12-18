# Logo

The GCoM mark with "Digital Service", as one lockup.

Figma: `Logo` ([1296:60279](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1296-60279)). Generated from the Figma export (`packages/tokens/figma/svg/logo`); the letters are outlines, so the logo needs no font.

## Anatomy

```
svg.gds-logo[data-size]
  path   (the lockup)
```

## Props

| Prop    | Values                                 | Default                |
| ------- | -------------------------------------- | ---------------------- |
| `size`  | `m` (48 high) `s` (28 high)            | `m`                    |
| `label` | string. `""` makes the logo decoration | `GCoM Digital Service` |

## Tokens

`logo.height.m`, `logo.height.s` (gds-only aliases of `size.icon.xl` and `size.icon.lg`). Colour is `currentColor`.

## Do and don't

- The logo is one colour: the text colour of the ground it sits on. In the interface that is the tool ground (`color.content.on-tool.primary`).
- `m` and `s` are two lockups drawn for their size. Do not scale one to the other's height, and do not set another height.
- Do not rebuild the logo from the mark and live text.

## Accessibility

`role="img"` named "GCoM Digital Service". Inside a link that already says where it goes ("Home"), pass `label=""`.

## Not in Figma

The Figma component has no description, and its two heights have no variables.
