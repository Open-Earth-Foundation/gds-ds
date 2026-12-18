# Footer

The footer of every page. It sits on the tool ground and is the same on every screen.

Figma: `Footer` ([1193:558](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1193-558)).

## Anatomy

```
footer.gds-footer
  .gds-footer__top
    .gds-footer__brand            (Logo s, or `brand`)
    nav.gds-footer__nav[aria-label]
      ul.gds-footer__list
        li.gds-footer__item*
          a.gds-footer__link
  p.gds-footer__copyright
```

With `children`, the navigation holds them in place of the list.

## Usage

```tsx
<Footer
  links={[
    { label: 'Contact', href: '/contact' },
    { label: 'Methodology', href: '/methodology' },
    { label: 'About', href: '/about' },
  ]}
  copyright={
    '© 2026 Digital Service. All rights reserved.\nA service of Global Covenant of Mayors.'
  }
/>
```

## Props

| Prop        | Values                                                              | Default           |
| ----------- | ------------------------------------------------------------------- | ----------------- |
| `brand`     | ReactNode. Figma `Brand`                                            | `<Logo size="s">` |
| `links`     | `{ label, href }[]`. Figma `Link 1`, `Link 2`, `Link 3`. Any number |                   |
| `children`  | ReactNode. Your own links in the navigation, in place of `links`    |                   |
| `navLabel`  | string. The name of the navigation                                  | `Footer`          |
| `copyright` | ReactNode. Figma `Copyright`. A line break in a string is kept      |                   |

Other props go to the `footer`. The navigation and the copyright line show when their content is given.

## Tokens

`color.content.on-tool.primary` for every text, the logo and the focus ring. `space.section` (top), `space.inset.pane` (sides), `space.inset.input-pane` (bottom), `space.gap.xl` between the rows, `space.gap.nav` between the links. `type.body-m` for the links, `type.body-s` for the copyright line.

## Do and don't

- Put the footer on the tool ground (`color.surface.tool.base`), at the end of every page. The footer paints no ground: its colour follows the tool of the ancestor with `data-gds-tool`.
- Keep it the same on every screen: the same brand, links and copyright line.
- Keep the links few and short. They are for the service as a whole, not for the page.
- Do not put it on a light ground or a dark panel. Its text is the text colour of the tool ground.

## Accessibility

- `footer` is the content information landmark when it is not inside `main`, `article` or `section`. Use one per page.
- The links sit in a `nav` with a name. Pass `navLabel` in the language of the page.
- The logo is an image named "GCoM Digital Service".
- The focus ring takes the text colour of the tool ground, because the default ring colour can equal the ground.

## Differences from Figma

- Figma `Brand` is a text property of the logo's wordmark. `Logo` is one drawing with the letters as outlines, so the text cannot change. Pass `brand` to show something else.
- Hover is not drawn in Figma. A link gains an underline in the text colour.
- Figma draws one width (1408). In a narrow window the links wrap and go under the brand.
