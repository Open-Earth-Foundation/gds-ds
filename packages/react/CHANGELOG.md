# @open-earth-foundation/gds-react

## 0.2.0

### Minor Changes

- c518bce: Add Drawer: a side panel on Base UI's Drawer (focus trap, Escape, backdrop, swipe to dismiss), from the end or start edge, with a title, description, scrolling body and pinned footer, styled with the dialog aliases.
- 685bcf7: Add Citation and EvidenceBox: a document-and-page chip (as text, a link or a button), and a box that shows an answer's sources with an optional quote, note and actions, or "No evidence found" with a hint. Also adds `formatPages`.
- a7bdec0: Add FileUpload: a dropzone that picks or receives files and sorts them by type, size and count, and a list to show them with their size, error and actions. Also adds `formatFileSize`, `sortFiles`, `UploadIcon` and `FileIcon`.
- a0b4f03: Add MissingValue: the shared "— not estimated" display for absent data (principle 10), with GPC notation-key reasons (NE, NO, IE, C) plus pending, not applicable and no evidence (for AI drafts that found nothing in their sources).
- 5d6a1cd: Add SegmentedControl: a single-select, never-empty switch between views of the same content (e.g. chart and table), on Base UI ToggleGroup.

## 0.1.2

### Patch Changes

- bacab9a: Tokens and components now agree. `input.radius` is `radius.control` (it was the pill, against its own description), and `input.padding-x` is the inset on both sides of a field. `button.padding-x` is the value the Button uses (24px at md), with `button.padding-x-sm` and `button.padding-x-lg` for the other sizes. Button and Badge labels are always one line, 40 characters at most: in a space too narrow for it, a label ends in an ellipsis instead of pushing out of its container. A tab's label is one line too, three words at most.
- Updated dependencies [bacab9a]
  - @open-earth-foundation/gds-tokens@0.1.2

## 0.1.1

### Patch Changes

- e6ec3ea: Publish to GitHub Packages under the `@open-earth-foundation` scope (previously `@oef`, never published). First version available to install.
- Updated dependencies [e6ec3ea]
  - @open-earth-foundation/gds-tokens@0.1.1

## 0.1.0

First version. See the repository README for what is included. From here on, entries are written by `changeset version` from the changesets merged into `main`.
