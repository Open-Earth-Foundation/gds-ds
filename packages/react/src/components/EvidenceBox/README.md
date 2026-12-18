# EvidenceBox

Shows where an answer comes from: one or more citations, an optional quote, a note and actions. When nothing was found it says so: "— No evidence found", with a hint about where the source usually is.

Use it under every AI-drafted answer and every value that needs a source. An answer without a source shows the no-evidence state; it is never left without a box (principle 10: absence of data is data).

Plain markup, no Base UI primitive. It borrows the card radius but is lighter than a Card: no header, no title, compact padding, a subtle background, so it sits inside a Card or a form without competing with it.

## Anatomy

```
.gds-evidence-box[data-no-evidence]
  .gds-evidence-box__row
    .gds-evidence-box__label?         "Source", "Sources"
    .gds-evidence-box__sources        the Citation chips
    | .gds-evidence-box__empty        "— No evidence found" (dash aria-hidden)
    .gds-evidence-box__actions?       "Change", "Upload the source"
  blockquote.gds-evidence-box__quote? the passage cited (not with no evidence)
  .gds-evidence-box__note             note, or the hint with no evidence
```

## Usage

```tsx
<EvidenceBox label={t('source')} quote={c.quote} note={t('matched-by-clima')}
  actions={<Button variant="secondary" size="sm">{t('change')}</Button>}>
  <Citation label={c.label} page={c.page} pageEnd={c.pageEnd} />
</EvidenceBox>

<EvidenceBox noEvidence={t('no-evidence-found')} hint={t('usually-in', { where })}
  actions={<Button variant="secondary" size="sm">{t('upload-the-source')}</Button>} />
```

## Props

`label`, `children` (citations), `quote`, `note`, `actions`, `noEvidence` (`true` for the English text, or the translated text), `hint` (shown with `noEvidence`), plus every `<div>` prop.

With `noEvidence`, the citations, the quote and the note are not shown; the hint takes the note's place.

## Tokens

`color.surface.subtle`, `color.border.subtle` (dashed `color.border.default` with no evidence), `card.radius`, `space.inset.sm` / `.md`, `type.text.sm`, `color.text.secondary` for the label, note and empty text, `color.text.tertiary` for the dash, `color.border.strong` for the quote's rule.

## Do and don't

- Say "No evidence found", never guess and never leave the box out. The no-evidence text matches MissingValue's `no-evidence` reason.
- Quote only what the source says, word for word. Paraphrase belongs in the answer, not the quote.
- Keep the note to one line: how the source was matched, or what to check.
- Don't add colour to the no-evidence state: it isn't an error. If the person must act, put the action in `actions`.

## Accessibility

The dash is hidden from screen readers, so they read "No evidence found". The quote is a `<blockquote>`. Actions are ordinary buttons with their own names.
