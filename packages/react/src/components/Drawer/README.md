# Drawer

A panel that slides in from the side of the screen: a table of contents, filters, the details of a row. Composition of Base UI `Drawer` (open/close, focus trap, Escape, backdrop press, swipe to dismiss, scroll lock), styled like Dialog.

Use Dialog instead for a decision that blocks the page ("Delete this inventory?"). Use a Drawer for content people consult or adjust while keeping their place.

## Anatomy

```
Root(side) > Trigger + Popup
  .gds-drawer__backdrop[data-open][data-starting-style][data-ending-style]
  .gds-drawer__viewport                      Base UI's swipe layer, full screen
    .gds-drawer[data-side][data-on][data-open][data-swiping]   the panel, role=dialog
      .gds-drawer__header
        .gds-drawer__heading > .gds-drawer__title + .gds-drawer__description?
        button.gds-drawer__close[data-on]?   icon button, aria-label from closeLabel
      .gds-drawer__body?                     the only part that scrolls
      .gds-drawer__footer?                   pinned to the bottom
```

## Usage

```tsx
<Drawer.Root side="end">
  <Drawer.Trigger render={<Button variant="secondary" />}>{t('contents')}</Drawer.Trigger>
  <Drawer.Popup
    title={t('crva-contents')}
    description={t('jump-to-any-part')}
    closeLabel={t('close')}
    footer={<Drawer.Close render={<Button />}>{t('done')}</Drawer.Close>}
  >
    <nav aria-label={t('crva-contents')}>…</nav>
  </Drawer.Popup>
</Drawer.Root>
```

## Props

`Drawer.Trigger` and `Drawer.Close` are Base UI's and compose any element through `render`.

`Drawer.Root` takes Base UI's Drawer root props (`open`, `defaultOpen`, `onOpenChange`, `modal`) and:

| Prop   | Values                                                                         | Default |
| ------ | ------------------------------------------------------------------------------ | ------- |
| `side` | `end` (the right in left-to-right pages) `start`. Swiping towards it closes it | `end`   |

`Drawer.Popup` takes every Base UI popup prop and:

| Prop          | Values                                      | Default   |
| ------------- | ------------------------------------------- | --------- |
| `title`       | node. The name of the drawer                | required  |
| `description` | node. Read with the title                   |           |
| `footer`      | node. Buttons, at the end, main action last |           |
| `on`          | `default` `inverse`. New in 1.0             | `default` |
| `hideClose`   | boolean. Leaves out the corner close button | `false`   |
| `closeLabel`  | string. Accessible name of the close button | `Close`   |
| `children`    | the body                                    |           |

## Tokens

The drawer has no aliases of its own. It reads the `dialog.*` aliases, so a Drawer and a Dialog are one family:

- Panel: `dialog.bg`, `dialog.border` on the edge that faces the page, `dialog.elevation` (`elevation.float`), `dialog.padding` at the sides. On the inverse layer `dialog.inverse.bg` and no outline. Width: `size.dialog.md`, and never wider than the screen minus `space.inset.xl`.
- Scrim: `dialog.scrim` (`color.surface.overlay`) with a blur of `dialog.scrim-blur` (`blur.scrim`).
- Title: `dialog.title-type` (`type.title`). Description: `type.body-s` in `color.content.default.secondary` or `color.content.on-inverse.secondary`.
- Rules under the header and over the footer: `color.line.divider.default` or `color.line.divider.on-inverse`, `border.width.default`.
- Close button: the Figma `Button icon`, Secondary M or Inverse secondary M, as in Dialog: `button.height.md`, `button.radius`, `button.border-width`, `button.secondary.*`, `button.inverse-secondary.*`.
- Spacing: `space.inset.md` above and below the body and the footer, `space.gap.md`, `space.gap.sm`, `space.gap.xs`.
- Motion: the panel slides and the scrim fades over `dialog.duration` (`motion.duration.reveal`), `motion.easing.enter` in and `motion.easing.exit` out. `z.overlay`.

## Do and don't

- Keep one drawer open at a time.
- Put actions that apply what's in the drawer ("Apply", "Done") in the footer; navigation links close the drawer when followed.
- Don't put a long form in a drawer; give it a page.
- Pass `closeLabel` in the reader's language: the icon button has no visible text.
- Say the layer in every place: `on="inverse"` on the popup and on the buttons, links and fields inside.

## Accessibility

Base UI gives the panel `role="dialog"`, names it with the title and describes it with the description. Focus moves into the panel when it opens and returns to the trigger when it closes; Tab stays inside while it's open. Escape, the backdrop, the close button and a swipe close it. The panel itself shows no focus ring (a ring around a whole screen edge reads as a glitch); the controls inside keep the global one. The close button is 44 px, the size of a touch target.

## Not in Figma

The 1508 Figma file has no drawer, so this component is gds-only. It is the sibling of `Dialog`, and it is built from the same parts:

- The surface, the outline, the shadow and the inverse surface of the Dialog popup, which follow the Figma `Popover` ([1758:2756](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2756)).
- The scrim of Dialog: the Figma `Overlay/scrim` effect, `color.surface.overlay` with `blur.scrim`.
- The title style of a modal (`Title`) and the modal padding.
- The close button of Dialog: the Figma `Button icon` ([972:143](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=972-143)), Secondary M, with the `close` icon of the set.

Where it differs from Dialog:

- The panel touches the top, the bottom and one side of the screen. Its corners are square and only the edge that faces the page has the outline. A Dialog has `radius.container` and an outline all round.
- The header and the footer stay while the body scrolls, so each has a rule in `color.line.divider.default`.
- The description is `type.body-s`: the panel is as narrow as a small dialog.

## Changes in 1.0

- `on` is new on `Drawer.Popup`.
- The scrim blurs the page, as in Dialog.
- The close button is the secondary icon button, 44 px with an outline. It was a 36 px button with no outline.
- The panel is `size.dialog.md` wide (400). It was 60% of the reading width, about 403, and that role is now 800.
- The edge that faces the page has a thin outline. The header and footer rules are divider roles.
