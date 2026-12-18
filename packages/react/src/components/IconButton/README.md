# IconButton

A round button with only an icon. The same weights, sizes and colours as `Button`. Behavior from Base UI `Button` (native `<button>`, `data-disabled`).

Figma: `Button icon` ([972:143](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=972-143)). Style and Size map as in `Button`: "Inverse primary" is `variant="primary" on="inverse"`, "Inverse secondary" is `variant="secondary" on="inverse"`.

## Anatomy

```
button.gds-icon-button[data-variant][data-size][data-on][data-disabled][aria-label]
  .gds-icon-button__icon    (children: an Icon)
```

## Props

| Prop         | Values                                                   | Default   |
| ------------ | -------------------------------------------------------- | --------- |
| `aria-label` | string. What the button does                             | required  |
| `children`   | ReactNode. The icon, for example `<Icon name="close" />` | required  |
| `variant`    | `action` `primary` `secondary` `tertiary` `destructive`  | `primary` |
| `size`       | `sm` (36) `md` (44) `lg` (56)                            | `md`      |
| `on`         | `default` `inverse`                                      | `default` |
| `disabled`   | boolean                                                  | `false`   |
| `render`     | Base UI render prop                                      |           |

```tsx
<IconButton aria-label="Close" variant="secondary" on="inverse">
  <Icon name="close" />
</IconButton>
```

## Tokens

The tokens of `Button`: `button.primary.*`, `button.secondary.*`, `button.action.*`, `button.tertiary.fg`, `button.inverse-primary.*`, `button.inverse-secondary.*`, `button.disabled.*`, `button.focus-ring.color`, `button.focus-ring.width`, `button.radius`, `button.border-width`, `button.height.*` (the width too), `button.icon.*`. Not in Figma: `button.destructive.*`, `button.inverse-tertiary.fg`. Roles read directly: `focus-ring.offset`, `opacity.disabled`, `motion.duration.state`, `motion.easing.standard`.

## Do and don't

- Use it where there is no room for a label and the icon is understood without one: close, edit, more, search.
- The icon is an `Icon` of the set. In Figma the default is `close`; in code you always pass the icon.
- Secondary M on the inverse layer is the close button of panels and dialogs.
- The weights mean the same as in `Button`: action is the one thing that needs you, primary the main step, secondary an alternative, tertiary the quiet one.
- Do not put text in it. A button with a label is a `Button`.
- The icon is 16 at `lg` and `md` and 14 at `sm`. Do not resize it.

## Accessibility

The button has no visible text, so `aria-label` is required by the type and is its only name. Say what the button does ("Close", "Edit target"), not what the icon shows. The icon is decoration and hidden from assistive technology. Native button semantics: Tab reaches it, Enter and Space press it. Add a `Tooltip` with the same words where sighted users may not know the icon. The focus ring is the global `:focus-visible` rule.

## Differences from Figma

- **Inverse primary border.** In Figma, Primary and Action carry a 1 px stroke in their fill colour and Inverse primary has none. The size is fixed, so nothing changes on screen: in code every filled variant has the same transparent 1 px border.

## Not in Figma

- **`destructive`**, built as in `Button` from `color.status.critical.*`.
- **Hover and pressed of tertiary.** Figma has no token for them. The tertiary icon button takes the hover and pressed fill of the secondary one (`button.secondary.bg-hover`, `button.inverse-secondary.bg-hover` on the inverse layer), so the round shape shows.
- **Disabled.** Figma has `button.disabled.*` tokens and no disabled variant. On the default layer the button takes them; on the inverse layer, where Figma has none, it keeps its colours at `opacity.disabled`.
- **Open.** As a menu trigger (`aria-expanded='true'`) it shows the ring of `Button`.
- **Tertiary, action and destructive on the inverse layer.** Figma draws only Inverse primary and Inverse secondary. Tertiary takes `color.content.on-inverse.primary`; action and destructive keep their colours.
