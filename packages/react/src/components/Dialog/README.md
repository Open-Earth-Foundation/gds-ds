# Dialog

A decision or a short task over the page. Base UI `Dialog`: focus trap, scroll lock, Escape, focus back to the trigger.

Figma: `Dialog header` ([1914:10782](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1914-10782)) is `Dialog.Header`. The surface, radius, padding, shadow and scrim of the popup follow the Figma `Popover` ([1758:2756](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2756)), which is how Figma draws a small dialog.

## Anatomy

```
Dialog.Root
  Dialog.Trigger[data-popup-open]              (Base UI; `render` to compose a Button)
  Dialog.Popup                                  (portal + backdrop + popup)
    .gds-dialog__backdrop[data-open|data-closed]
    .gds-dialog[role=dialog][data-size][data-on][data-open|data-closed]
      .gds-dialog__band[data-on]?               (Dialog.Header, through `header`)
        svg.gds-tool-icon?
        .gds-dialog__app
        .gds-dialog__info
          .gds-dialog__context?
          .gds-dialog__meta?
        button.gds-dialog__close[data-on]?
      .gds-dialog__content
        .gds-dialog__header
          .gds-dialog__title
          button.gds-dialog__close[data-on][data-compact]?
        .gds-dialog__description?
        .gds-dialog__body?
        .gds-dialog__footer?
```

## Usage

```tsx
<Dialog.Root>
  <Dialog.Trigger render={<Button />}>Open</Dialog.Trigger>
  <Dialog.Popup
    size="modal-lg"
    title="…"
    description="…"
    header={<Dialog.Header tool="knowledge" app="Knowledge" context="…" meta="HOW TO" />}
    footer={<Dialog.Close render={<Button />}>Done</Dialog.Close>}
  >
    …
  </Dialog.Popup>
</Dialog.Root>
```

## Props

`Dialog.Root`, `Dialog.Trigger` and `Dialog.Close` are Base UI's, with their props.

`Dialog.Popup`

| Prop          | Values                                                                 | Default    |
| ------------- | ---------------------------------------------------------------------- | ---------- |
| `title`       | node. The name of the dialog                                           | required   |
| `description` | node. Read with the title                                              |            |
| `header`      | node. A `Dialog.Header`, the band on top                               |            |
| `footer`      | node. The buttons                                                      |            |
| `size`        | `modal-sm` (520) `modal-lg` (1040) `dialog-sm` (320) `dialog-md` (400) | `modal-sm` |
| `on`          | `default` `inverse`                                                    | `default`  |
| `hideClose`   | boolean. Leaves out the corner close button                            | `false`    |
| `closeLabel`  | string. Accessible name of the corner close button                     | `Close`    |
| `children`    | the body                                                               |            |

The corner close button shows unless `hideClose` is set or a `header` is given: the header carries its own.

`Dialog.Header`

| Prop         | Values                                       | Default   |
| ------------ | -------------------------------------------- | --------- |
| `app`        | node. The name of the app                    | required  |
| `context`    | node. One line that says where the reader is |           |
| `meta`       | node. A short label at the end               |           |
| `tool`       | a tool id. Shows that tool's symbol          |           |
| `on`         | `default` `inverse`                          | `default` |
| `close`      | boolean. `false` leaves out the close button | `true`    |
| `closeLabel` | string. Accessible name of the close button  | `Close`   |

Figma's `Show context` and `Show meta` are not props: the part shows when its content is given. `Show close` is `close`.

## Tokens

Popup: `dialog.bg`, `dialog.border`, `dialog.inverse.bg`, `dialog.radius`, `dialog.elevation` (`elevation.float`), `dialog.padding`, `dialog.gap`, `dialog.title-type`, `dialog.small.padding`, `dialog.small.title-type`, `dialog.duration`. Width: `size.modal.sm`, `size.modal.lg`, `size.dialog.sm`, `size.dialog.md`.

Scrim: `dialog.scrim` (`color.surface.overlay`) with a blur of `dialog.scrim-blur` (`blur.scrim`).

Header: `color.surface.default.base` and `color.line.border.subtle`, or `color.surface.inverse.base` and `color.line.border.on-inverse-subtle`; `space.inset.md` above and below, `space.inset.xl` at the start, `space.inset.lg` at the end, `space.gap.control` between the items; `type.body-s-strong` for the app, `type.body-s` for the context, `type.label` for the meta; `color.content.default.*` or `color.content.on-inverse.*`.

Close button: it is the Figma `Button icon`, Secondary M or Inverse secondary M, and reads the tokens that component is bound to: `button.height.md`, `button.radius`, `button.border-width`, `button.secondary.*`, `button.inverse-secondary.*`. In a small dialog it is the small mark of the Figma Popover: `size.control.check`, `radius.small`, `color.interactive.item.*` or `color.interactive.item-on-inverse.*`.

Motion: opacity and scale over `dialog.duration` (`motion.duration.reveal`), `motion.easing.enter` in and `motion.easing.exit` out. Reduced motion removes the transitions through the base stylesheet.

## Do and don't

- The header is the top band of a full dialog (a how-to, an import, a research paper): tool symbol, app name, context line, meta label and close. Use it in the modal sizes and let it fill the dialog's width.
- `modal-sm` and `modal-lg` are modals. `dialog-sm` and `dialog-md` are small dialogs for a short task next to a control. Use a modal for anything bigger.
- The title asks the question or names the task. The main button answers it with a verb: "Delete", not "Yes".
- In a small dialog the title is a short label. Put the question in the description.
- Say the layer in every place: `on="inverse"` on the popup, on the header and on the buttons inside.
- A dialog needs a way out that can be seen. With `hideClose` or `close={false}`, keep a `Dialog.Close` in the footer.
- Write the meta label the way it should read. Its style does not set capitals.

## Accessibility

- The popup has `role="dialog"`. `title` is its name and `description` its description.
- Base UI moves focus into the dialog, keeps it there, closes on Escape and gives focus back to the trigger.
- The close buttons are real buttons with the name "Close". Set `closeLabel` in another language.
- The tool symbol is decoration: the app name is written next to it.
- The app name in the header is not the dialog's name. The name is always `title`.
- The small close mark is 20 px, as Figma draws it. It stands alone in its row, so the WCAG 2.2 spacing exception for target size holds. Do not put another control next to it.

## Differences from Figma

- **Tool symbol tone.** Figma uses the Accent tone of the tool icon on both layers. On the default layer that is white on white and cannot be seen, and on the inverse layer it would be black for Monitor. The header uses the Dark tone on the default layer and the Light tone on the inverse layer, which is the rule in the Tool icon's own description.
- **Meta without context.** In Figma the meta label sits in a row with the context line and moves to the start when the context is hidden. The code does the same. This looks unintended and is on the list for the agency.

## Not in Figma

- **The popup.** Figma has the header, and a `Popover` for small dialogs, and no component for a modal body. The popup is built from the Popover's values: `color.surface.default.base` with a `border.width.default` line in `color.line.border.subtle`, or `color.surface.inverse.subtle` with no line; `radius.container`; `elevation.float`. The small sizes take the Popover's `space.inset.lg` padding, `space.gap.md` gap and `Label S` title. The modal sizes take `space.inset.xl`, which lines the content up with the start of the header, and the `Title` style.
- **The scrim.** Figma has the `Overlay/scrim` effect style and no scrim component. The backdrop is `color.surface.overlay` with `blur.scrim`.
- **`tool` on the header.** Figma exposes the nested Tool icon so the tool can be switched. In code that is the `tool` prop.
- **Anchoring.** A small dialog here is centred like a modal. A dialog anchored to a control is the `Popover`, which a later release builds.
- **Motion.** The Figma file has no motion. The roles are gds-only.
- **Header band in a narrow dialog.** The context keeps a width of at least 200 and the tools move to a second line.
