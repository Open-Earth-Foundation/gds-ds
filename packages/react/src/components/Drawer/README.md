# Drawer

A panel that slides in from the side of the screen: a table of contents, filters, the details of a row. Composition of Base UI `Drawer` (open/close, focus trap, Escape, backdrop press, swipe to dismiss, scroll lock), styled like Dialog.

Use Dialog instead for a decision that blocks the page ("Delete this inventory?"). Use a Drawer for content people consult or adjust while keeping their place.

## Anatomy

```
Root(side) > Trigger + Popup
  .gds-drawer__backdrop[data-open][data-starting-style][data-ending-style]
  .gds-drawer__viewport                      Base UI's swipe layer, full screen
    .gds-drawer[data-side][data-open][data-swiping]   the panel, role=dialog
      .gds-drawer__header
        .gds-drawer__heading > .gds-drawer__title + .gds-drawer__description?
        .gds-drawer__close?                  icon button, aria-label from closeLabel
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

**Root:** `side` (`'end'` by default, the right in left-to-right pages; or `'start'`), plus Base UI's Drawer root props: `open`, `defaultOpen`, `onOpenChange`, `modal`. Swiping towards the drawer's side closes it.

**Popup:** `title` (required; names the dialog), `description`, `footer` (buttons, right-aligned, primary last), `hideClose`, `closeLabel` (default "Close"; pass a translation), plus every Base UI popup prop.

**Trigger** and **Close** are Base UI's and compose any element through `render`.

## Tokens

The `dialog.*` aliases (`bg`, `scrim`, `elevation`, `padding`, `title-type`, `duration`), so a Drawer and a Dialog look like one family. `color.border.subtle` for the header and footer rules, `type.text.sm` for the description, `z.overlay`. Width is 60% of `size.reading-width` (about 25rem), and never wider than the screen minus `space.inset.xl`.

## Do and don't

- Keep one drawer open at a time.
- Put actions that apply what's in the drawer ("Apply", "Done") in the footer; navigation links close the drawer when followed.
- Don't put a long form in a drawer; give it a page.
- Pass `closeLabel` in the reader's language: the icon button has no visible text.

## Accessibility

Base UI gives the panel `role="dialog"`, names it with the title and describes it with the description. Focus moves into the panel when it opens and returns to the trigger when it closes; Tab stays inside while it's open. Escape, the backdrop, the close button and a swipe close it. The panel itself shows no focus ring (a ring around a whole screen edge reads as a glitch); the controls inside keep the global one.
