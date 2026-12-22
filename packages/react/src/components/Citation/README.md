# Citation

A document and the page it is cited from: "Climate Action Plan 2020 · p. 12–14". Used inside an EvidenceBox, next to an AI draft, or in a chat reply.

Plain markup, no Base UI primitive. It renders a `<span>`, a link (`href`) or a button (`onClick`), so opening the document uses the element the browser already knows.

## Anatomy

```
.gds-citation[data-interactive]       span, a or button
  svg.gds-icon.gds-citation__icon     the `file` icon, decoration
  .gds-citation__label                the document; one line, ellipsis
  .gds-citation__pages?               "p. 12" or "p. 12–14"
```

## Props

`label` (required), `page`, `pageEnd` (ignored when it equals `page`), `pages` (replaces the formatted pages, for translation), `href` (link), `onClick` (button).

The props match the CRVA contract's `Citation`, so a citation from the API goes straight in:

```tsx
{
  citations.map((c) => (
    <Citation key={c.evidenceId ?? c.label} label={c.label} page={c.page} pageEnd={c.pageEnd} />
  ));
}
```

`formatPages(page, pageEnd)` is exported for text that needs the same format.

## Tokens

It has no aliases of its own. It reads roles, and the `link.accent` alias of `Link`:

- Chip: `color.surface.default.base`, a `border.width.default` line in `color.line.border.subtle`, `radius.small`, `space.inset.xs` above and below and `space.inset.sm` at the sides (the outline sits inside the padding), `space.gap.xs`.
- Text: `type.body-s` in `color.content.default.primary`. Icon and pages: `color.content.default.secondary`; the icon is `size.icon.sm`.
- As a link or a button: the label is `type.link` with an underline in `link.accent`; under the pointer the underline takes the text colour and the outline is `color.line.border.strong`.
- The label is capped at half of `size.measure.text`, like a Badge label.

## Do and don't

- Cite the page whenever there is one. A document without a page is a weaker citation; say so in the note if it matters.
- Make it a link or a button only when it opens the document at that page.
- Pass `pages` in the reader's language: "S. 12" in German, "p. 12" in Spanish and Portuguese.
- Don't use it for a source that isn't a document (a person, a dataset); write that in words.

## Accessibility

The accessible name is the label and the pages. The full label is in the `title` when it is cut. As a link or button it takes the global focus ring.

## Not in Figma

The 1508 Figma file has no citation, so this component is gds-only. It is the sibling of `Tag` (Figma `Tag`, [1180:567](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1180-567)) and of `Link` (Figma `Link`, [957:43](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=957-43)).

It is built from:

- The shape of `Tag`: `radius.small`, a thin outline drawn inside the padding, one line.
- The surface of `Card`: `color.surface.default.base` with `color.line.border.subtle`.
- The look of `Link` when it opens something: the `Link` text style and the accent underline, which takes the text colour under the pointer.
- The meta text of `Banner` for the pages: `type.body-s` in the secondary colour.
- `Icon` `file` from the set.

It does not take the Tag's text style. A Tag is a short label in capitals; a document name is read as written.

## Changes in 1.0

- The corners are `radius.small` (4). They were `radius.control` (8).
- A citation that is a link or a button shows the Link underline at rest. It was underlined only under the pointer.
- The icon is the `file` icon of the set.
- The height is the same, 28.
