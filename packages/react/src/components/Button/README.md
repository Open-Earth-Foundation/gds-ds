# Button

The pill button: the control for an action. Five weights, three sizes, an optional arrow or icon, and a dropdown form that opens a menu. Behavior from Base UI `Button` (native `<button>`, `data-disabled`).

Figma: `Button` ([109:72201](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=109-72201)).

| Figma                        | Code                               |
| ---------------------------- | ---------------------------------- |
| Style = Action               | `variant="action"`                 |
| Style = Primary              | `variant="primary"`                |
| Style = Secondary            | `variant="secondary"`              |
| Style = Tertiary             | `variant="tertiary"`               |
| Style = Inverse primary      | `variant="primary" on="inverse"`   |
| Style = Inverse secondary    | `variant="secondary" on="inverse"` |
| Size = L, M, S               | `size="lg"`, `"md"`, `"sm"`        |
| Show arrow right, arrow left | `arrow="right"`, `arrow="left"`    |
| Type = Dropdown              | `dropdown`                         |
| Type = Dropdown open         | `dropdown`, while its menu is open |
| Label                        | `children`                         |

## Anatomy

```
button.gds-button[data-variant][data-size][data-on][data-dropdown][data-icon-only][data-disabled]
  .gds-button__icon?                        (iconStart, or the arrow of arrow="left")
  .gds-button__label                        (children)
  .gds-button__icon?                        (iconEnd, or the arrow of arrow="right")
  .gds-button__icon.gds-button__chevron?    (dropdown, in place of the end icon)
```

## Props

| Prop                   | Values                                                            | Default   |
| ---------------------- | ----------------------------------------------------------------- | --------- |
| `variant`              | `action` `primary` `secondary` `tertiary` `destructive`           | `primary` |
| `size`                 | `sm` (36) `md` (44) `lg` (56)                                     | `md`      |
| `on`                   | `default` `inverse`                                               | `default` |
| `arrow`                | `left` `right`. The arrow icon before or after the label          |           |
| `dropdown`             | boolean. A chevron after the label, in place of the end icon      | `false`   |
| `iconStart`, `iconEnd` | ReactNode. An `Icon`; it wins over `arrow` on its side            |           |
| `disabled`             | boolean                                                           | `false`   |
| `render`               | Base UI render prop. Pass `nativeButton={false}` for a non-button |           |

Deprecated, still working:

| Prop              | Use instead                                                 |
| ----------------- | ----------------------------------------------------------- |
| `variant="ghost"` | `variant="tertiary"`. `ghost` renders as `tertiary`         |
| `iconOnly`        | `IconButton`. `iconOnly` still gives a square, round button |

To show both arrows, as Figma can, pass `arrow="left"` and `iconEnd={<Icon name="arrow-right" />}`.

### As a menu trigger

The open look is CSS on `[aria-expanded='true']`, which menus, selects and popovers set: the chevron turns up and the ring shows. A tooltip does not set it, so a button with a tooltip shows no ring. So the button works as the trigger of a Base UI menu, with no prop for "open":

```tsx
<Menu.Root>
  <Menu.Trigger render={<Button variant="secondary" dropdown />}>Export</Menu.Trigger>…
</Menu.Root>
```

## Tokens

From Figma: `button.primary.*`, `button.secondary.*`, `button.action.*`, `button.tertiary.fg`, `button.inverse-primary.*`, `button.inverse-secondary.*`, `button.disabled.*`, `button.focus-ring.color`, `button.focus-ring.width`, `button.radius`, `button.border-width`, `button.height.*`, `button.padding-x.*`, `button.gap.*`, `button.icon.*`.

Not in Figma (`tokens/components/button.tokens.json`): `button.label.lg|md|sm` (the label style per size: `type.body-m-strong` for L and M, `type.body-s-strong` for S), `button.destructive.bg|bg-hover|bg-active|fg`, `button.inverse-tertiary.fg`.

Roles read directly: `focus-ring.offset` for the open ring, `space.inset.xs|sm|control` for the tertiary ring, `border.width.default` for the tertiary hover underline, `opacity.disabled` for disabled on the inverse layer, `size.measure.text` for the longest label, `motion.duration.state|reveal`, `motion.easing.standard`.

## Do and don't

- **Action** (yellow) resolves something that needs you. At most one per view, always next to a yellow signal.
- **Primary** (black) is the main next step on a page.
- **Secondary** (outline) is for alternatives.
- **Tertiary** (text and arrow) is for navigation.
- `on="inverse"` is for buttons inside the dark input panes.
- Sizes: `lg` (56) at page level, `md` (44) in cards, `sm` (36) inline in tables and lists.
- **Destructive** is only for an action that removes data. Pair it with a confirmation dialog.
- The label is a verb phrase: "Save draft", not "OK".
- A label is one line, 40 characters at most. It never wraps. If the space is still too narrow, the label ends in an ellipsis: shorten the label or give the button room.
- A button with only an icon is an `IconButton`.
- Do not set the open look yourself. It follows the menu.

## Accessibility

Native button semantics: Tab reaches it, Enter and Space press it. The arrow, the chevron and slot icons are decoration and hidden from assistive technology; the label is the name. A disabled button is a native `disabled` button and carries `data-disabled`. As a menu trigger, Base UI sets `aria-haspopup` and `aria-expanded`.

With `render={<a href />}` the element keeps the button role. For a link that should be announced as a link, use `Link`.

The focus ring is the global `:focus-visible` rule. With `on="inverse"` the ring takes `focus-ring.color-on-inverse` (gds-only, `color.content.on-inverse.primary`): `button.focus-ring.color` is under 3:1 against the inverse layer and equals the Digital Service tool ground. The tertiary button has no box, so its ring is drawn around the label with room at the sides.

## Differences from Figma

- **Open ring gap.** Figma draws the ring 3 away from the button. No role has 3: the ring uses `focus-ring.offset` (2), the same as the focus ring everywhere else.
- **Tertiary ring at S.** Figma draws it 30 high. No role gives that: the ring sits `space.inset.xs` inside the button's height, which is 28. At L (40) and M (36) it matches.
- **Inverse primary width.** In Figma, Action and Primary carry a 1 px stroke in their fill colour and Inverse primary has none, so it is 2 px narrower with the same label. In code every filled button has the same transparent 1 px border, so a label gives the same width in every variant.
- **Chevron.** Figma swaps `chevron-down` for `chevron-up`. Code flips the one `chevron-down`, which is the same drawing mirrored.

## Not in Figma

- **`destructive`.** Figma has no destructive action. It is built from `color.status.critical.solid` (fill), `color.status.critical.fg` (hover and pressed fill) and `color.content.on-inverse.primary` (label). The critical status has no darker step for pressed, so pressed equals hover.
- **Hover and pressed of tertiary.** Figma has tokens for the hover and pressed fill of every filled style and none for tertiary. On hover the tertiary label is underlined in its own colour.
- **Disabled.** Figma has `button.disabled.*` tokens and no disabled variant. On the default layer a filled button takes `button.disabled.bg` and `button.disabled.fg`, an outlined one `button.disabled.border`, a tertiary one `button.disabled.fg`. Figma has no disabled colours for the inverse layer: there the button keeps its colours at `opacity.disabled`.
- **Tertiary, action and destructive on the inverse layer.** Figma draws only Inverse primary and Inverse secondary. Tertiary takes `color.content.on-inverse.primary`. Action and destructive keep their colours.
- **Focus.** Figma has no focus variant. The layer of the open state is named "Focus ring", and code uses that ring for both.
