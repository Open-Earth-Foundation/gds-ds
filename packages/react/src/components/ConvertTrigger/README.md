# ConvertTrigger

The small button in an inline value that opens the unit conversion. Behavior from Base UI `Button` (native `<button>`, `data-disabled`).

Figma: `Convert trigger` ([1722:2568](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1722-2568)). State Default and Hover; Hover is CSS.

## Anatomy

```
button.gds-convert-trigger[aria-label][data-disabled][data-popup-open]
  svg.gds-icon[data-name=convert][data-size=sm]
```

## Props

| Prop         | Values                                       | Default  |
| ------------ | -------------------------------------------- | -------- |
| `aria-label` | string. What the button does                 | required |
| `disabled`   | boolean                                      | `false`  |
| `render`     | Base UI render prop                          |          |
| `onClick`    | and every other attribute of a `<button>`    |          |

The icon is fixed: `convert`.

```tsx
<Dialog.Root>
  <Dialog.Trigger render={<ConvertTrigger aria-label="Convert the unit" />} />
  <Dialog.Popup title="Convert unit">…</Dialog.Popup>
</Dialog.Root>

<InlineValue aria-label="Amount, heating oil" value="407,6" unit="TJ" convert={…the trigger above…} />
```

## Tokens

Roles read directly: `size.control.check` (the square), `radius.small`, `size.icon.sm` (through `Icon`), `color.interactive.item.bg`, `color.interactive.item.bg-hover`, `color.content.default.secondary`, `color.content.default.primary`, `motion.duration.state`, `motion.easing.standard`. Not in Figma: `color.interactive.item.bg-active` (pressed), `color.interactive.item.fg-disabled` (disabled), `space.gap.hairline` (the pointer target past the edge).

## Do and don't

- Use it inside an `InlineValue`, through its `convert` slot. It opens the dialog that converts a unit.
- At rest the icon is `color.content.default.secondary` with no fill. Under the pointer the fill is `color.interactive.item.bg-hover` and the icon is `color.content.default.primary`.
- Do not use it for another action. A small button with another icon is an `IconButton`.
- Do not add a label. The name goes in `aria-label`.

## Accessibility

The button has no visible text, so `aria-label` is required by the type and is its only name. Say what it does ("Convert the unit"), not what the icon shows. Native button semantics: Tab reaches it, Enter and Space press it. As a dialog trigger it carries `aria-haspopup` and `aria-expanded` from Base UI. The focus ring is the global `:focus-visible` rule.

The square is 20 px. The pointer target reaches 2 px past each edge, which makes it 24 px, the minimum target size of WCAG 2.2 (2.5.8).

## Differences from Figma

- **The Figma description names `interactive/subtle/bg-hover`.** The hover variant is bound to `interactive/item/bg-hover`, and no `interactive/subtle` token exists. The code uses `color.interactive.item.bg-hover`.

## Not in Figma

- **Pressed.** `color.interactive.item.bg-active`, the next step of the same role.
- **Open.** While its dialog is open (`data-popup-open`) it keeps the hover look.
- **Disabled.** No fill, the icon in `color.interactive.item.fg-disabled`.
- **Focus.** Figma draws no focus variant. The button takes the global focus ring.
