# Tooltip

A short explanation that opens on hover or focus: a dark bubble with a caret that points at its trigger. Behaviour is Base UI `Tooltip`; the caret is its `Arrow`.

Figma: `Tooltip` ([1773:2955](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1773-2955))

## Anatomy

```
Tooltip.Root
  Trigger (your element, data-popup-open)
  Portal
    .gds-tooltip__positioner[data-side][data-align]
      .gds-tooltip[data-open | data-closed][data-side][data-align]     (the bubble)
        the text
        .gds-tooltip__caret[data-side][data-align]                      (aria-hidden)
```

## Props

| Prop       | Values                                                                 | Default        |
| ---------- | ---------------------------------------------------------------------- | -------------- |
| `content`  | node. The text                                                         | required       |
| `children` | one element that can take focus and a ref. The trigger                 | required       |
| `caret`    | `top-start` `top-end` `bottom-start` `bottom-end`                      | `bottom-start` |
| `side`     | deprecated. Use `caret`. `top` `bottom` `left` `right`, bubble centred |                |

Any other prop goes to Base UI `Tooltip.Root` (`open`, `defaultOpen`, `onOpenChange`, `disabled`). Wrap the app once in `TooltipProvider` to share the delay.

`caret` says where the caret sits on the bubble, as in Figma. `top-start` and `top-end` put the bubble below the trigger; `bottom-start` and `bottom-end` put it above. Base UI calls the same thing by the side of the trigger: `caret="top-start"` is `side="bottom"`, `align="start"`. Those are the values of `data-side` and `data-align` in the DOM. When there is no room on that side the bubble moves to the other one, and the attributes say where it ended up.

## Tokens

`tooltip.bg`, `tooltip.fg`, `tooltip.radius`, `tooltip.padding-x`, `tooltip.padding-y`, `tooltip.type`, `tooltip.max-width`, `tooltip.elevation`, `tooltip.caret-width`, `tooltip.offset` (gds-only aliases of `color.surface.inverse.base`, `color.content.on-inverse.primary`, `radius.container`, `space.inset.md`, `space.inset.control`, `type.body-s`, `size.tooltip.max`, `elevation.float`, `size.icon.sm`, `space.gap.xs`). Also `z.popover` and `motion.duration.reveal`.

## Do and don't

- Put the caret where the trigger is: a trigger at the start of the top bar takes `top-start`, one near the bottom of the page takes `bottom-start` or `bottom-end`.
- The bubble is never wider than `size.tooltip.max` (312). Write one or two short sentences.
- Never put the only copy of something the user needs in a tooltip. It cannot be reached by touch. Units and where a number comes from belong next to the value.
- No links, buttons or other controls inside. For that use a popover or a dialog.
- The tooltip is the same dark bubble on every layer. It has no `on` prop.

## Accessibility

The trigger keeps its own accessible name: a tooltip adds to it, it does not replace it. An icon-only trigger still needs its label. The tooltip opens on hover and on keyboard focus and closes on Escape. The caret is hidden from assistive technology.

## Differences from Figma

- The caret touches the bubble. In Figma the triangle does not fill its 14 by 7 frame, which leaves a gap of about 2 px between caret and bubble.
- The caret points at the middle of the trigger and keeps at least `space.inset.md` (16) from the corner of the bubble. In Figma it is drawn at that 16, which is where it sits for a small trigger.
- The bubble is as wide as its text, up to `size.tooltip.max`. In Figma it is drawn at the full 312.
- The base of the caret, 14, is a bare number in Figma. It uses `size.icon.sm`, which has that value.

## Not in Figma

- `tooltip.offset`: 4 px between the trigger and the tip of the caret, from `space.gap.xs`, so the caret stays off the focus ring.
- The deprecated `side` values `left` and `right`, published in 0.1.2. They keep working, with the caret on that side.
