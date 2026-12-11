# Citation

A document and the page it is cited from: "Climate Action Plan 2020 · p. 12–14". Used inside an EvidenceBox, next to an AI draft, or in a chat reply.

Plain markup, no Base UI primitive. It renders a `<span>`, a link (`href`) or a button (`onClick`), so opening the document uses the element the browser already knows.

## Anatomy

```
.gds-citation[data-interactive]       span, a or button
  .gds-citation__icon                 file icon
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

`color.border.subtle` (`color.border.strong` on hover when it opens something), `radius.control`, `space.inset.sm`, `color.surface.base`, `type.text.sm`, `color.text.secondary` for the icon and pages, `size.icon.sm`. The label is capped at half of `size.reading-width`, like Badge labels.

## Do and don't

- Cite the page whenever there is one. A document without a page is a weaker citation; say so in the note if it matters.
- Make it a link or a button only when it opens the document at that page.
- Pass `pages` in the reader's language: "S. 12" in German, "p. 12" in Spanish and Portuguese.
- Don't use it for a source that isn't a document (a person, a dataset); write that in words.

## Accessibility

The accessible name is the label and the pages. The full label is in the `title` when it is cut. As a link or button it takes the global focus ring.
