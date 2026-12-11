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

Zone: `border.default` dashed in `color.border.strong`, `radius.container`, `space.inset.xl` / `.lg`, `color.surface.base`, `color.surface.subtle` on hover, `color.border.focus` and `color.interactive.selected-subtle-bg` while dragging, `color.status.critical-border` when invalid, `color.surface.muted` and `color.text.disabled` when disabled. Focus uses the `focus-ring.*` tokens on the zone, because the input is hidden.

Item: `color.border.subtle`, `radius.control`, `space.inset.sm` / `.md`, `type.label.md` for the name, `type.text.sm` and `color.text.secondary` for the meta, `color.status.critical-fg` for the error.

## Do and don't

- Say the formats and the size limit in the description, before anyone picks a file.
- Error text says what to do: "Upload a PDF", "Upload a file up to 20 MB", not "Invalid file".
- Show rejected files in the list with their error, so the person sees which file failed and why. Don't drop them silently.
- Pass translated words: the component has no text of its own except the file name you give it.
- An icon-only remove button needs an `aria-label` that names the file: "Remove Flood hazard map.pdf".
- Don't use it for a single image with a preview (an avatar); that needs a different component.

## Accessibility

The input is named by the label and described by the description or the error, and it takes `aria-invalid` with an error. It keeps the keyboard focus, and the zone shows the focus ring. Dragging is a shortcut, never the only way: the zone always opens the picker. Announce changes to the list yourself, e.g. a polite live region with "2 documents added, 1 not added".
