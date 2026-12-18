# Popover

A small surface anchored to a control, for a short task or an explanation: a title, your content, actions and a footnote. Behaviour is Base UI `Popover`: it opens on click, closes on Escape or a click outside, and gives focus back to the trigger.

Figma: `Popover` ([1758:2756](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-2756))

It is the same thing as a small `Dialog` (`size="dialog-sm"`, `dialog-md`): same surface, padding, title and close mark. A popover is anchored and lets the page stay in use; a dialog is modal.

## Anatomy

```
Popover.Root
  Popover.Trigger[data-popup-open]                    (Base UI; `render` to compose a Button)
  Popover.Popup                                        (portal + positioner + popup)
    .gds-popover__positioner[data-side][data-align]
      .gds-popover[role=dialog][data-size][data-on][data-open|data-closed][data-side][data-align]
        .gds-popover__header?                          (when there is a title or a close mark)
          h2.gds-popover__title?
          button.gds-popover__close?
        .gds-popover__body?
        .gds-popover__actions?
        p.gds-popover__footnote?
```

## Usage

```tsx
<Popover.Root>
  <Popover.Trigger render={<Button variant="secondary" />}>Convert</Popover.Trigger>
  <Popover.Popup
    title="Convert to TJ"
    footnote="Natural gas: 35,48 MJ per m³ · SEAI 2025, Ireland"
    actions={
      <>
        <Popover.Close render={<Button size="sm" />}>Confirm</Popover.Close>
        <Popover.Close render={<Button size="sm" variant="secondary" />}>Cancel</Popover.Close>
      </>
    }
  >
    …
  </Popover.Popup>
</Popover.Root>
```

## Props

`Popover.Root`, `Popover.Trigger` and `Popover.Close` are Base UI's, with their props.

`Popover.Popup`

| Prop         | Values                                                    | Default   |
| ------------ | --------------------------------------------------------- | --------- |
| `title`      | node. A short label that names the popover. Figma "Title" |           |
| `children`   | the body. Figma "Body"                                    |           |
| `actions`    | node. Buttons, main action first                          |           |
| `footnote`   | node. A quiet line under the actions. Figma "Footnote"    |           |
| `size`       | `sm` (320) `md` (400)                                     | `sm`      |
| `on`         | `default` `inverse`. Figma "Surface"                      | `default` |
| `close`      | boolean. The close mark in the header. Figma "Show close" | `false`   |
| `closeLabel` | string. Accessible name of the close mark                 | `Close`   |
| `side`       | `bottom` `top` `left` `right` `inline-start` `inline-end` | `bottom`  |
| `align`      | `start` `center` `end`                                    | `start`   |

Any other prop goes to Base UI `Popover.Popup` (`aria-label`, `initialFocus`, `finalFocus`).

Figma's `Show title`, `Show actions` and `Show footnote` are not props: the part shows when its content is given. The two private Figma parts, `_Popover body / Placeholder` and `_Popover content / Convert unit`, are examples of a body. In code the body is `children`.

## Tokens

`popover.bg`, `popover.border`, `popover.inverse.bg`, `popover.radius`, `popover.elevation`, `popover.padding`, `popover.gap`, `popover.title-type`, `popover.offset`, `popover.duration` (gds-only aliases of `color.surface.default.base`, `color.line.border.subtle`, `color.surface.inverse.subtle`, `radius.container`, `elevation.float`, `space.inset.lg`, `space.gap.md`, `type.label-s`, `space.gap.xs`, `motion.duration.reveal`). Width: `size.dialog.sm`, `size.dialog.md`. Also `border.width.default` and `z.popover`.

Text: the title is `color.content.default.secondary`; the body is `type.body-s` in `color.content.default.primary`; the footnote is `type.body-s` in `color.content.default.secondary`. On the inverse layer they are `color.content.on-inverse.primary` and `.secondary`. Header and actions use `space.gap.sm`.

Close mark: `size.control.check` (20), `radius.small`, the `close` icon at `size.icon.sm`, `color.interactive.item.*` or `color.interactive.item-on-inverse.*`.

Motion: opacity and scale over `popover.duration`, `motion.easing.enter` in and `motion.easing.exit` out.

`popover.padding` was `space.inset.sm` in 0.1.2, when no component read it. It is now the padding of the Figma Popover, `space.inset.lg`. The padding of a menu is `menu.padding`.

## Do and don't

- Show the close mark when the popover has no Cancel. With a Cancel button, leave it out.
- The title is a short label. Put the explanation in the body.
- Use small buttons (`size="sm"`) in the actions, the main one first. On the inverse layer the main one is `variant="action"` and the other buttons take `on="inverse"`.
- Wrap an action in `Popover.Close` when it should close the popover.
- Say the layer in every place: `on="inverse"` on the popup and on what is inside.
- A popover is for one short task next to its control. For a decision that must be made before going on, or for more content, use a `Dialog`.
- Without a `title`, give the popup an `aria-label`.

## Accessibility

- The popup has `role="dialog"`. `title` is its name, as an `h2`. Without a title, pass `aria-label`.
- The trigger has `aria-expanded` and `aria-haspopup="dialog"`. Focus moves into the popover when it opens and back to the trigger when it closes.
- Escape and a click outside close it. It is not modal: the page behind stays in use, and Tab leaves the popover.
- The close mark is a real button with the name "Close". Set `closeLabel` in another language.
- The close mark is 20 px, as Figma draws it. It stands alone in its row, so the WCAG 2.2 spacing exception for target size holds. Do not put another control next to it.

## Differences from Figma

- **Body text.** The Figma placeholder is `Body S` in the primary colour inside the popover, and secondary in the private part on its own. The body is `type.body-s` in the primary colour; a component inside carries its own styles.
- **Actions wrap.** In Figma the actions are one row. In code they wrap to a second row when they do not fit, which a long translation needs.
- **Hover and pressed on the close mark.** Figma draws the close mark at rest only. It uses `color.interactive.item.bg-hover` and `bg-active`, as the small `Dialog` does.

## Not in Figma

- **`popover.offset`.** 4 px between the trigger and the popover, from `space.gap.xs`. Figma does not show the popover with its trigger.
- **`side`, `align`.** Where the popover opens. The default is under the trigger, lined up with its start. Figma has no caret, so there is none.
- **Motion.** The Figma file has no motion. The roles are gds-only.
