# ConfirmationBadge

Confirms that an inline save went through: a check and a word on the accent of the tool.

Figma: `Confirmation badge` ([1413:1084](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1413-1084)). One variant, with the label "Saved".

## Anatomy

```
span.gds-confirmation-badge[role=status]
  svg.gds-icon[data-name=check][data-size=sm]   (decoration)
  the label
```

## Props

| Prop       | Values                          | Default  |
| ---------- | ------------------------------- | -------- |
| `children` | The label. Figma Label, "Saved" | required |

Every other attribute of a `span` passes through. `role` can be overridden.

## Tokens

`color.surface.tool.accent` (ground), `color.content.on-tool-accent.primary` (check and label), `size.icon.sm` (check), `type.label-s` (label), and the tag's `tag.padding-x`, `tag.padding-y`, `tag.gap`, `tag.radius`. Figma binds the badge to the tag's tokens, so it keeps the tag's shape.

It has no tokens of its own.

## Do and don't

- Show it after an inline save: a value edited in place and saved without a Save button or a page change. Put it next to the value that was saved.
- Do not use it for a state that lasts. "Approved" or "Entered" is a Tag. The badge says something just happened.
- Keep the label to one word in sentence case: "Saved". The style sets the capitals.
- Do not use it for a failed save. It has one look, and it means success.
- The colour follows the tool it sits in (`data-gds-tool` on an ancestor). Do not set a colour on it.

## Accessibility

The badge has `role="status"`, so a screen reader announces its label politely when it appears, without moving focus. The check is decoration and is hidden. Do not rely on the badge alone if it goes away after a moment: the saved value must also show as saved. The text on the accent passes 4.5:1 in every tool.

## Differences from Figma

None in the drawing. The Figma description says what it is and where its colour comes from; it does not say how long the badge stays or whether it replaces another element. That is left to the screen that uses it.
