# InlineToast

The confirmation that appears under a table row after a save. It says what was saved and what that changed, and can offer one way back.

Figma: `Inline toast` ([1352:603](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1352-603)).

## Anatomy

```
div.gds-inline-toast[role=status]
  span.gds-inline-toast__mark > svg.gds-icon[data-name=check]     (or `icon`)
  div.gds-inline-toast__text
    div.gds-inline-toast__message      (children)
    div.gds-inline-toast__meta-row?
      span.gds-inline-toast__meta?
      span.gds-inline-toast__action?
```

## Props

| Prop       | Values                                                 | Default  |
| ---------- | ------------------------------------------------------ | -------- |
| `children` | node. The message. Figma Message                       | required |
| `meta`     | node. Who, when, what it was. Figma Meta and Show meta |          |
| `action`   | node. One link after the meta. Figma Show link         |          |
| `icon`     | node. Replaces the check on the tool accent            |          |
| `role`     | and every other attribute of a `div`                   | `status` |

```tsx
<Table.Detail colSpan={6} flush>
  <InlineToast
    meta="Edited by you, Thursday 20 May 2027 · was 487,2 TJ and 36.100 tCO₂e"
    action={
      <Link variant="subtle" href="…">
        Restore the previous values
      </Link>
    }
  >
    Saved, and your Report 2027 draft is updated.
  </InlineToast>
</Table.Detail>
```

## Tokens

Roles read directly, as Figma binds them: `color.surface.default.subtle`, `color.content.default.primary`, `color.content.default.secondary`, `type.body-s-strong` (message), `type.body-s` (meta), `space.inset.md`, `space.gap.control`, `space.gap.xs`, `space.gap.sm`. The mark reads the aliases of the large `IconObject`: `icon-object.size.lg`, `icon-object.radius`, `icon-object.default.bg`, `icon-object.default.fg`.

## Do and don't

- Show it under the row that was saved, in a flush `Table.Detail`. It is temporary: the application removes it.
- The ground is neutral. The mark carries the accent of the tool the table sits in.
- Say what was saved and what it changed elsewhere. Put who, when and the previous value in `meta`.
- Offer at most one action, a subtle `Link`.
- Do not use it for an error or for something the user must act on. That is an `Alert` or a `Banner`.

## Accessibility

`role="status"`: a screen reader says the message when it appears, without moving focus. Mount the toast when the save is done, not before. The check is decoration. The action is a link in the tab order, right after the row. Because the toast goes away by itself, never make it the only place where the previous value can be restored.

## Differences from Figma

- **Height.** Figma fixes the height at 80. In code the height follows the content: 77 with a message and a meta line, more when the text wraps.
- **Action without meta.** In Figma the link sits in the meta line and goes away with it. In code the action also shows when there is no meta.

## Not in Figma

- **`icon`**: another mark in place of the check.
- **The mark** is drawn here from the `IconObject` tokens, so the component does not import `IconObject`.
