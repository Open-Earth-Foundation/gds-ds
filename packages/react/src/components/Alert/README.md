# Alert

An inline message about a status: something went well, needs care, or went wrong. It says what happened and what to do next. It is the `Banner`'s sibling: the same shape, in the colours of a status.

## Anatomy

```
.gds-alert[data-kind][data-size][role=status|alert]
  .gds-alert__icon              the icon of the kind
  .gds-alert__body
    .gds-alert__title           (p)
    .gds-alert__text?
  .gds-alert__action?           the caller's Button or Link
```

The parts keep the names they were published with in 0.1.2. `body` is the Banner's `text`; `text` is the Banner's `description`.

## Props

| Prop       | Values                                         | Default |
| ---------- | ---------------------------------------------- | ------- |
| `kind`     | `info` `good` `warning` `critical`             | `info`  |
| `title`    | node. Required                                 |         |
| `children` | node. The text under the title                 |         |
| `action`   | node. A button or link that resolves the alert |         |
| `size`     | `small` `regular`, the sizes of the Banner     | `small` |

Every other `<div>` attribute passes through to the root, `role` included.

## Tokens

- Colour: `alert.<kind>.bg`, `alert.<kind>.border`, `alert.<kind>.fg`, which point at `color.status.<kind>.*`. Title, text and icon take `fg`.
- Corner: `alert.radius` (`radius.container`, the Banner's).
- Everything else is read from the roles the Banner uses, so the two stay the same shape: padding `space.inset.lg` with `space.inset.xl` at the start (`regular`), `space.inset.md` and `space.inset.lg` (`small`); `space.gap.md` between icon, text and action; `space.gap.sm` or `space.gap.xs` between title and text; `type.title` or `type.body-m-strong` for the title; `type.body-s-strong` for the text; `border.width.default`; `size.icon.lg` or `size.icon.md` for the icon.
- `alert.padding` was published in 0.1.2 and stays. Alert no longer reads it: the Banner's padding differs by side and by size.

## Do and don't

- Say what happened in the title and what to do next in the text.
- Pick the kind by what the user must do: `good` nothing, `info` know, `warning` check, `critical` fix.
- `small` is the default: it is the size alerts had in 0.1.2, for a card, a form or a pane, with a `Button size="sm"`. Use `regular` at page level.
- The action is a `Button variant="secondary"` or a `Link`. Not the yellow `action` button: that one belongs to the Banner.
- Do not use an alert for a state of the work. That is a Banner.
- For a confirmation that goes away by itself use a toast. For a decision use a `Dialog`.

## Accessibility

- `critical` is `role="alert"`: a screen reader announces it at once. The other kinds are `role="status"` and are announced politely. Pass `role` to change it.
- The kind is not told by colour alone. Each kind has its own icon, and the title says what happened. The icon is decoration (`aria-hidden`): the words carry the status.
- `color.status.<kind>.fg` on `color.status.<kind>.bg` meets 4.5:1. The token check enforces it.
- The title is a paragraph, not a heading.

## Not in Figma

The 1508 file has no status colours and no alert. Alert is built from the gds-only `color.status.*` roles and the anatomy of the Figma `Banner` ([1781:65466](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1781-65466)), in its `subtle` style: a tinted surface, a thin border, no shadow. It adds the icon, and it leaves out the Banner's tag and meta line.

When to use which:

- **Banner**: a state of the work, in the brand's own colours. "Working. 1 change. Make ready for Report." It belongs to the page or the piece of work, it stays while the state lasts, and it offers the one action that moves the work on.
- **Alert**: a status. Something went well, needs care, or went wrong. "Inventory submitted." "3 sub-sectors have no data." "Import failed." It answers something that happened, and its colour says how it went.

There is no `on` prop. The status colours have one set, made for the default layer. On a dark panel the alert stays a light, tinted box.

The icons are the gds-only status icons in `src/icons` (`InfoIcon`, `GoodIcon`, `WarningIcon`, `CriticalIcon`), not the Figma `Icon` set, which has no status drawings.
