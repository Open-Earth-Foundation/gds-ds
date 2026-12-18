# EvidenceBox

Shows where an answer comes from: one or more citations, an optional quote, a note and actions. When nothing was found it says so: "— No evidence found", with a hint about where the source usually is.

Use it under every AI-drafted answer and every value that needs a source. An answer without a source shows the no-evidence state; it is never left without a box (principle 10: absence of data is data).

Plain markup, no Base UI primitive. It is lighter than a Card: no header, no title, compact padding, a subtle background, so it sits inside a Card or a form without competing with it.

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

It has no aliases of its own. It reads roles:

- Box: `color.surface.default.subtle`, a `border.width.default` line in `color.line.border.subtle`, `radius.container`, `space.inset.sm` above and below, `space.inset.md` at the sides, `space.gap.xs` and `space.gap.sm`.
- No evidence: the same box with a dashed line in `color.line.border.strong`.
- Label: `type.label-s` in `color.content.default.secondary`.
- Quote: `type.body-s` in `color.content.default.primary`, with a `border.width.default` rule in `color.line.divider.strong` at its start edge.
- Note, hint and the no-evidence text: `type.body-s` in `color.content.default.secondary`. The no-evidence text is italic, as in MissingValue.

## Do and don't

- Say "No evidence found", never guess and never leave the box out. The no-evidence text matches MissingValue's `no-evidence` reason.
- Quote only what the source says, word for word. Paraphrase belongs in the answer, not the quote.
- Keep the note to one line: how the source was matched, or what to check.
- Don't add colour to the no-evidence state: it isn't an error. If the person must act, put the action in `actions`.
- Buttons in `actions` are `Button` at `size="sm"`.
- Put it on the default layer, on the page or inside a Card. It has no inverse look.

## Accessibility

The dash is hidden from screen readers, so they read "No evidence found". The quote is a `<blockquote>`. Actions are ordinary buttons with their own names.

## Not in Figma

The 1508 Figma file has no evidence box, so this component is gds-only. It is the sibling of the subtle `Banner` (Figma `Banner`, [1781:65466](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1781-65466)), of `Card` and of `Tag` (Figma `Tag`, [1180:567](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1180-567)).

It is built from:

- The box of the subtle Banner: `color.surface.default.subtle`, a thin line in `color.line.border.subtle`, `radius.container`, no shadow. The padding is tighter than a Banner's.
- The label style of `Tag` and of the Card eyebrow, `type.label-s`, for the lead ("Source").
- The dashed line of the dashed `Tag` for the no-evidence state. Dashed means not there yet.
- The meta text of Banner, `type.body-s` in the secondary colour, for the note and the hint.
- `Citation` chips as children, and the words and style of `MissingValue` for "No evidence found".

## Changes in 1.0

- The lead is a small label in capitals (`type.label-s`). It was body text.
- The dashed line of the no-evidence state is `color.line.border.strong`, so it shows on the subtle surface. After the token rename it was the same light line as the box with evidence.
- On the page, which is now `color.surface.default.subtle`, the box has the page's colour and shows by its line. Inside a Card it shows as a subtle fill, as before.
