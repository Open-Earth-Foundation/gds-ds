# StatusIcon

Where a piece of work stands, told by shape: not started is a dashed empty ring, in progress a half-filled ring, complete a filled disc with a check.

Figma: `Status icon` ([1515:1180](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1515-1180)).

## Anatomy

```
svg.gds-status-icon[data-status]
  .gds-status-icon__disc + .gds-status-icon__check     (complete)
  .gds-status-icon__ring + .gds-status-icon__half      (in-progress)
  .gds-status-icon__ring                               (not-started, dashed)
```

## Props

| Prop     | Values                                 | Default             |
| -------- | -------------------------------------- | ------------------- |
| `status` | `complete` `in-progress` `not-started` | required            |
| `label`  | string. `""` makes the icon decoration | the status in words |

## Tokens

`status-icon.size`, `status-icon.complete.bg`, `status-icon.complete.fg`, `status-icon.in-progress.fg`, `status-icon.not-started.fg` (gds-only aliases of `color.surface.tool.accent`, `color.content.on-tool-accent.primary`, `color.data.accent`, `color.content.default.secondary`, `size.control.check`).

## Do and don't

- Only complete shows a check.
- Complete and in progress take the colour of the tool (`data-gds-tool` on an ancestor). Not started is always the secondary text colour.
- The shape carries the status; colour only supports it. Do not recolour an icon to mean something else.
- For a status that is not progress (good, warning, critical), use `Badge` or `Alert`.

## Accessibility

`role="img"` with the status as its name ("Complete", "In progress", "Not started"). Where the same words are written next to the icon, pass `label=""` so they are read once.
