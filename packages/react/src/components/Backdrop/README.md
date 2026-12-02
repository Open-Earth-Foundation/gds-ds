# Backdrop

The brand's background decoration: soft glows, a halo and dashed rings behind a page's content, to give it depth. Built from CSS and tokens only; there is no image or SVG in it.

## Anatomy

```
div.gds-backdrop[aria-hidden]
  span.gds-backdrop__shape.gds-backdrop__glow[data-tone]*
  span.gds-backdrop__shape.gds-backdrop__halo[data-tone]*
  span.gds-backdrop__shape.gds-backdrop__rings[data-tone]*   (+ 2 × .gds-backdrop__ring)
```

## Usage

```tsx
<section style={{ position: 'relative', isolation: 'isolate' }}>
  <Backdrop.Root>
    <Backdrop.Halo tone="navy" x="78%" y="42%" />
    <Backdrop.Glow tone="yellow" x="22%" y="62%" />
    <Backdrop.Rings tone="green" x="4%" y="92%" />
  </Backdrop.Root>
  …the page's content
</section>
```

`x` and `y` place a shape's centre; `size` is its diameter and must be a length, not a percentage, because the halo's blur is a share of it. `tone`: `yellow` `blue` `green` `lime` `navy`, the brand's core colours, yellow first.

## Tokens

| Shape | Guideline                                                       | Built as                                                                       |
| ----- | --------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Glow  | Radial gradient in the hue, opacity 100 to 0%                   | `radial-gradient(closest-side, glow.gradient.<tone>)`                          |
| Halo  | Neutral 1 disc, shadow in the hue at 40%, no offset, large blur | `color.surface.page` and `box-shadow: 0 0 <size × glow.blur.halo> <tone.glow>` |
| Rings | 1px dashed circles                                              | `border.default` dashed in `color.tone.<tone>.line`                            |

## Do and don't

- Decoration only. It is hidden from assistive technology, it never takes a click, and nothing in it carries a meaning.
- One or two shapes behind a landing or an overview. Not behind a table or a form.
- The parent needs `position: relative` and `isolation: isolate`, so the backdrop stays behind its content and inside it.
