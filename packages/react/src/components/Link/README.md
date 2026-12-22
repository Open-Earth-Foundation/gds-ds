# Link

A link to another place. Four looks: a text link with the yellow underline, a label with an arrow, the one prominent link with the yellow bar, and a quiet link.

Figma: `Link` ([957:43](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=957-43)). Figma `Style` is `variant`; Figma `Layer` is `on`.

## Anatomy

```
a.gds-link[data-variant][data-on]
  .gds-link__label     (children)
  .gds-link__icon?     (the arrow, for arrow and action)
```

The bar of `action` is the bottom edge of the root, so it spans the label and the arrow.

## Props

| Prop       | Values                                                             | Default     |
| ---------- | ------------------------------------------------------------------ | ----------- |
| `variant`  | `underline` `arrow` `action` `subtle`                              | `underline` |
| `on`       | `default` `inverse`                                                | `default`   |
| `href`     | string, and any other attribute of `<a>`                           |             |
| `render`   | An element or a function, as in Base UI. For example a router link |             |
| `children` | The label                                                          |             |

```tsx
<Link href="/method">Read the method</Link>
<Link variant="arrow" render={<RouterLink to="/actions" />}>See all actions</Link>
```

## Tokens

From Figma: `link.default.fg`, `link.inverse.fg`, `link.accent` (the underline and the bar), `link.gap`, `link.icon`, `link.action.icon`, `link.action.bar-gap`; `color.content.default.secondary` and `color.content.on-inverse.secondary` for `subtle`.

Text styles: `type.link` (underline, subtle), `type.body-s-strong` (arrow), `type.body-m-strong` (action). The Link style's underline is built in CSS from `link.accent`: 20% of the text size thick, 25% below the baseline.

Not in Figma (`tokens/components/link.tokens.json`): `link.action.bar-height`. Roles read directly: `border.width.default` for the subtle underline, `motion.duration.state`, `motion.easing.standard`.

## Do and don't

- **Underline** is the text link, with the yellow underline. Use it in and next to running text.
- **Arrow** is a label and an arrow, for "go to" links.
- **Action** is the one prominent link, with the yellow bar. One per view.
- **Subtle** is for links that should stay quiet: footers, meta lines.
- `on="default"` on light grounds, `on="inverse"` on dark panels. The colours come from the `link.*` tokens.
- A link goes somewhere. For something that happens on the page, use `Button`; `Button variant="tertiary"` looks like the arrow link at button height.
- Say where the link goes: "Read the method", not "Click here".
- `arrow` and `action` stay on one line. `underline` and `subtle` wrap with the text.

## Accessibility

A native `<a>`: the role is link, the label is the name, Tab reaches it and Enter follows it. The arrow is decoration and hidden from assistive technology. With `render`, give an element that is a link. A link that opens a new tab says so in its label. The focus ring is the global `:focus-visible` rule.

The link is told apart from text by its underline, bar or arrow and its medium weight, not by colour.

## Differences from Figma

- **Bar of the action link.** Figma draws it 3 high, as a bare number. No role has 3: `link.action.bar-height` points at `border.width.active` (2), so the link is 30 high and not 31.

## Not in Figma

- **Hover.** Figma has no hover variant. On hover the yellow line takes the text colour (the underline of `underline`, the bar of `action`), the `arrow` label gains the yellow underline, and `subtle` takes the full text colour (`link.default.fg`, `link.inverse.fg`).
- **Focus and visited.** Figma has no focus variant: the global ring is used. A visited link looks the same as an unvisited one.
