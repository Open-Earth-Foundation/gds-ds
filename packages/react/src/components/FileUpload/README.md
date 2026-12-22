# FileUpload

A dropzone that picks or receives files, and a list to show them. The dropzone sorts each pick or drop by `accept`, `maxSize` and `multiple` and reports both groups; the parent owns the files, uploads them and renders the list.

There is no Base UI primitive for file input. The behaviour comes from a native `<input type="file">`, visually hidden inside the zone's `<label>`, so a click, Enter or Space opens the browser's picker and the input keeps the focus.

## Anatomy

```
.gds-file-upload[data-dragging][data-invalid][data-disabled]
  label.gds-file-upload__zone       the dashed box; click target and drop target
    input.gds-file-upload__input    type=file, visually hidden, focusable
    .gds-file-upload__icon
    .gds-file-upload__label         names the input
    .gds-file-upload__help | .gds-file-upload__error

ul.gds-file-upload__list
  li.gds-file-upload__item[data-invalid]
    .gds-file-upload__file-icon
    .gds-file-upload__body
      .gds-file-upload__heading > .gds-file-upload__name + .gds-file-upload__meta?
      .gds-file-upload__item-error?
    .gds-file-upload__actions?      badges and buttons
```

`data-dragging` is set while files are dragged over the zone. Dragging text or links does nothing.

## Usage

```tsx
<FileUpload.Dropzone
  label={t('upload-documents')}            // "Click or drag to upload your documents"
  description={t('upload-formats')}        // "PDF · up to 20 MB"
  accept=".pdf,application/pdf"
  maxSize={20_000_000}
  multiple
  onFiles={(accepted, rejected) => {
    upload(accepted);
    showErrors(rejected);                  // [{ file, reason: 'type' | 'size' | 'count' }]
  }}
/>

<FileUpload.List aria-label={t('your-documents')}>
  {files.map((f) => (
    <FileUpload.Item key={f.id} name={f.name} meta={formatFileSize(f.size, lng)} error={f.error}>
      <Badge kind="warning">{t('details-needed')}</Badge>
      <Button variant="secondary" size="sm">{t('edit-details')}</Button>
      <IconButton variant="tertiary" size="sm" aria-label={t('remove', { name: f.name })}>
        <Icon name="close" />
      </IconButton>
    </FileUpload.Item>
  ))}
</FileUpload.List>
```

## Props

**Dropzone:** `label` (required), `description`, `error` (sets invalid), `accept`, `maxSize` (bytes), `multiple` (default `false`, as on a native input), `disabled`, `name`, `id`, `onFiles(accepted, rejected)` (required).

**List:** every `<ul>` prop. Give it an `aria-label`.

**Item:** `name` (required; long names end in an ellipsis, the full name is in the `title`; when badges and buttons would leave the name less than a third of the reading width, they wrap to their own line), `meta` (size, page count), `error` (sets invalid), `children` (trailing badges and buttons), plus every `<li>` prop.

**Helpers:** `formatFileSize(bytes, locale?)` gives "2.1 MB" in the reader's locale (decimal units, as operating systems show them). `sortFiles(files, { accept, maxSize, multiple })` is the dropzone's own check, for files that arrive another way.

## Tokens

It has no aliases of its own. It reads roles:

- Zone: `color.interactive.field.bg`, a dashed `border.width.default` line in `color.line.border.strong`, `radius.container`, `space.inset.xl` above and below, `space.inset.lg` at the sides.
- Zone states: `color.interactive.item.bg-hover` and `bg-active` under the pointer and pressed. While files are over it, a solid line in `color.interactive.field.border-focus`. Invalid: `color.status.critical.border`. Disabled: `color.interactive.field.bg-disabled`, `color.interactive.field.border`, `color.interactive.field.fg-disabled`. Focus: the `focus-ring.*` roles on the zone, because the input is hidden.
- Zone text: `type.body-m-strong` for the label, `type.body-s` in `color.content.default.secondary` for the description, `type.body-s` in `color.status.critical.fg` for the error. Icon: `size.icon.lg`, `color.content.default.secondary`.
- Item: `color.interactive.field.bg`, `color.interactive.field.border`, `radius.control`, `space.inset.sm` and `space.inset.md`, `color.status.critical.border` when invalid. `type.body-m-strong` for the name, `type.body-s` in `color.content.default.secondary` for the meta, `color.status.critical.fg` for the error. The file icon is `Icon` `file` at `size.icon.md`.
- The name keeps a quarter of `size.measure.text` before the badges and buttons wrap under it.

## Do and don't

- Say the formats and the size limit in the description, before anyone picks a file.
- Error text says what to do: "Upload a PDF", "Upload a file up to 20 MB", not "Invalid file".
- Show rejected files in the list with their error, so the person sees which file failed and why. Don't drop them silently.
- Pass translated words: the component has no text of its own except the file name you give it.
- Buttons in a row are `Button` and `IconButton` at `size="sm"`: `secondary` for an action with a label, `tertiary` for the remove button. `variant="ghost"` and `iconOnly` on `Button` are deprecated.
- A remove button is an `IconButton`, and its `aria-label` names the file: "Remove Flood hazard map.pdf".
- Don't use it for a single image with a preview (an avatar); that needs a different component.

## Accessibility

The input is named by the label and described by the description or the error, and it takes `aria-invalid` with an error. It keeps the keyboard focus, and the zone shows the focus ring. Dragging is a shortcut, never the only way: the zone always opens the picker. Announce changes to the list yourself, e.g. a polite live region with "2 documents added, 1 not added".

## Not in Figma

The 1508 Figma file has no file upload, so this component is gds-only. It is the sibling of `TextField` (Figma `Input`, [1326:614](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1326-614)), and its buttons are `Button` and `IconButton`.

It is built from:

- The field roles of `TextField` for the zone and the rows: the field surface, the field outline and radius on a row, the focus colour while files are over the zone, the invalid and disabled colours.
- The dashed line of the dashed `Tag` for the zone: `border.width.default`, dashed, in `color.line.border.strong`. Dashed means there is nothing here yet.
- The hover and press fills of a surface you can click: `color.interactive.item.*`.
- `Icon` `file` from the set for a row. The upload arrow of the zone is not in the Figma icon set: it is the gds-only `UploadIcon`.

## Changes in 1.0

- The zone turns to the item hover fill under the pointer, and has a pressed fill. While files are over it the outline is the focus colour and the fill is the hover fill; it was a grey fill.
- A disabled zone is the disabled field: a grey fill with no visible outline.
- The file icon of a row is the `file` icon of the set.
- The name keeps a quarter of the reading width (200) before buttons wrap. It was a third of a narrower width (224).
