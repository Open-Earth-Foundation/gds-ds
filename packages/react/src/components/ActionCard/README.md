# ActionCard

One action in a list of actions, with its status in the head and its detail in a body that opens. Built on Base UI `Collapsible`.

Figma: `Action card` ([1508:1303](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1508-1303)). It is styled like `Inventory emission section card` ([1347:642](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1347-642)).

## Anatomy

```
div.gds-action-card[data-progress][data-open|data-closed]            (Base UI Collapsible.Root)
  h3.gds-action-card__heading                                        (h2, h3 or h4)
    button.gds-action-card__trigger[data-panel-open]                 (Base UI Collapsible.Trigger)
      svg.gds-status-icon                                            (when progress is given)
      .gds-action-card__main
        .gds-action-card__title
        .gds-action-card__tag                                        (when tag is given)
      .gds-action-card__sector-tag                                   (when sectorTag is given)
      .gds-action-card__linked-target                                (when linkedTarget is given)
      svg.gds-action-card__chevron                                   (Icon chevron-down, turned when open)
  div.gds-action-card__panel[data-open|data-closed]                  (Base UI Collapsible.Panel, mounted when open)
    .gds-action-card__clip
      .gds-action-card__body                                         (children)
```

## Props

| Prop            | Values                                                              | Default             |
| --------------- | ------------------------------------------------------------------- | ------------------- |
| `title`         | The name of the action. Figma Title                                 | required            |
| `progress`      | `complete` `in-progress` `not-started`. Figma Progress              | no status icon      |
| `progressLabel` | string. The status in words, read with the title                    | the status in words |
| `tag`           | The attention tag after the title. Pass a `Tag variant="attention"` |                     |
| `sectorTag`     | The sector. Pass a `Tag variant="subtle"`. Figma Show sector tag    |                     |
| `linkedTarget`  | Text. Figma Linked target and Show linked target                    |                     |
| `headingLevel`  | `2` `3` `4`                                                         | `3`                 |
| `open`          | boolean. Controlled. Figma State=Open                               |                     |
| `defaultOpen`   | boolean. Uncontrolled                                               | `false`             |
| `onOpenChange`  | `(open, eventDetails) => void`                                      |                     |
| `children`      | The body. Figma Content                                             |                     |

Every other prop of Base UI `Collapsible.Root` passes through to the root. Figma State=Hover is CSS.

## Tokens

The Figma component has no variables of its own. It reads roles, as Figma does:

- Card: `color.surface.default.base`, `color.line.border.subtle`, `border.width.default`, `radius.container`.
- Hover: `color.interactive.item.bg-hover`, `color.line.border.strong`.
- Open: `color.line.border.active` at `border.width.active`; the divider is `color.line.divider.default`.
- Focus: `color.line.focus` at `border.width.focus`.
- Head and body: `space.inset.lg`, `space.gap.md`, `space.gap.control`, `space.gap.sm`.
- Text: `type.body-m-strong` in `color.content.default.primary` for the title, `type.body-s` in `color.content.default.secondary` for the linked target.
- Motion: `motion.duration.state` for hover, `motion.duration.reveal` with `motion.easing.enter` and `motion.easing.exit` for the body.

## Do and don't

- Use it for an item of a list that opens in place. For a section of a report or an inventory, use the section cards.
- Show the status with the status icon and a tag. Complete: the filled check and no tag. In progress: the half circle and an attention tag that says what is missing ("2 actions missing"). Not started: the dashed circle and an attention tag.
- Pass the tags as `Tag`. Their text belongs to the application.
- Keep `tag`, `sectorTag` and `linkedTarget` to text. They sit inside the button, so a link or a button there is not valid.
- Put controls in the body, not in the head.

## Accessibility

The head is a real `<button>` inside a heading, so the cards show in the page outline and the button says whether it is open (`aria-expanded`, `aria-controls`). Pick `headingLevel` to fit the page. Enter and Space open and close it. The body is not in the page while the card is closed.

The name of the button is everything in the head, in order: the status, the title, the tag, the sector, the linked target. The status icon speaks English by default; pass `progressLabel` in the language of the page.

Focus shows on the card. Closed, the border becomes the focus line. Open, the border already has that colour, so the ring sits outside the card.

## Differences from Figma

- **Open border.** The Figma description says "border strong". The Open variants are bound to `line/border/active` at `border/width/active`, and so are the other section cards. The code follows the variants.
- **Card height when open.** In Figma the thicker border makes the card grow by the difference. Here the second half of the border is drawn over the card, so the content does not move when it opens.
- **Linked target width.** Figma gives the linked target a fixed width of 140 with no variable. No role has that value. Here it takes the width of its text.
- **Title.** Figma keeps the title on one line. Here a long title wraps.
- **Focus.** Figma draws no focus for this card. It follows Figma `Selectable section card` State=Focus. For an open card, which Figma draws for neither, the ring sits outside.
- **Hover when open.** Figma draws hover for the closed card only. When the card is open the head takes the tint and the border stays active.
- **Narrow panes.** The title keeps a width of at least 200 (a quarter of `size.measure.text`). In a pane too narrow for one line, the sector tag and the linked target move under the title and the chevron stays at the end of the last line.
