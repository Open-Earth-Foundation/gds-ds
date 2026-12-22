# EmissionSectionCard

A card that holds one section of a report or an inventory and opens to show it. Closed it is a header with the section's title and figure. Open it shows the body under the header.

Figma: `Inventory emission section card` ([1347:642](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1347-642)), with its header `Inventory emission section card / Header` ([1347:593](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1347-593)). The Figma part `Inventory emission section card / Slot` ([1347:545](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1347-545)) is the placeholder for the body. In code it is `children`.

| Figma                             | Code                                           |
| --------------------------------- | ---------------------------------------------- |
| State = Closed, Open              | `open`, `defaultOpen`, a press on the header   |
| State = Empty                     | `empty` (the message), `emptyAction`, and open |
| Figure = Number, Muted            | `figure="number"`, `figure="muted"`            |
| Title, Meta, Value, Unit          | `title`, `meta`, `value`, `unit`               |
| Status (the Muted text)           | `status`                                       |
| Empty message                     | `empty`                                        |
| Show meta, Show unit, Show figure | the part shows when its content is given       |
| Show meta link                    | `metaLink`                                     |
| Content                           | `children`                                     |

## Anatomy

```
div.gds-emission-section-card[data-figure][data-empty][data-open | data-closed]
  div.gds-emission-section-card__header
    div.gds-emission-section-card__text
      div.gds-emission-section-card__title-row
        h3.gds-emission-section-card__heading          (h2, h3 or h4)
          button.gds-emission-section-card__trigger[aria-expanded][data-panel-open]   (the title)
      p.gds-emission-section-card__meta?
        span                                           (meta)
        span.gds-emission-section-card__meta-link?     (metaLink)
    p.gds-emission-section-card__figure?
      span.gds-emission-section-card__value + span.gds-emission-section-card__unit?   (number)
      span.gds-emission-section-card__status                                          (muted)
    svg.gds-icon.gds-emission-section-card__chevron
  div.gds-emission-section-card__panel                 (only when open)
    div.gds-emission-section-card__clip > div.gds-emission-section-card__body
    children
    p.gds-emission-section-card__empty + div.gds-emission-section-card__empty-action?   (when empty)
```

The trigger holds the title only. Its `::after` covers the whole header, so a press anywhere on the header opens the card. The meta link lies above that area and takes its own presses.

`PlanSectionCard` renders the same card and adds a status icon and a tag. The shared part is `SectionCardFrame` in this folder. It is not exported from the package.

## Props

| Prop           | Values                                                               | Default  |
| -------------- | -------------------------------------------------------------------- | -------- |
| `title`        | node. The heading and the label of the trigger                       | required |
| `meta`         | node. The line under the title                                       |          |
| `metaLink`     | node. A link after the meta line, usually `<Link>`                   |          |
| `value`        | node. The figure, formatted for the locale                           |          |
| `unit`         | node. Set after the value                                            |          |
| `figure`       | `number` `muted`                                                     | `number` |
| `status`       | node. Words in place of a number, shown when `figure="muted"`        |          |
| `headingLevel` | `2` `3` `4`                                                          | `3`      |
| `open`         | boolean. Controlled                                                  |          |
| `defaultOpen`  | boolean. Uncontrolled                                                | `false`  |
| `onOpenChange` | `(open, eventDetails) => void`, as Base UI Collapsible               |          |
| `disabled`     | boolean. The header does not respond. As Base UI Collapsible         | `false`  |
| `empty`        | node. The message of an empty section. Takes the place of `children` |          |
| `emptyAction`  | node. Usually `<Button variant="secondary" size="sm" arrow="right">` |          |
| `children`     | node. The body                                                       |          |

Any other attribute is passed to the root `div`.

```tsx
<EmissionSectionCard
  title="Transportation"
  meta="Imported from Inventory 2026 (Ready for Report) · 12 May 2027"
  value="466.300"
  unit="tCO₂e"
>
  <Table.Root>…</Table.Root>
</EmissionSectionCard>

<EmissionSectionCard
  title="IPPU"
  defaultOpen
  figure="muted"
  status="Not estimated (NE)"
  empty="Nothing here yet. Add the first figure to start this section."
  emptyAction={<Button variant="secondary" size="sm" arrow="right">Add figure</Button>}
/>
```

## Tokens

gds-only (`tokens/components/emission-section-card.tokens.json`): `emission-section-card.bg`, `bg-hover`, `border`, `border-hover`, `border-open`, `border-empty`, `border-width`, `border-width-open`, `radius`, `padding`. They point at `color.surface.default.base`, `color.interactive.item.bg-hover`, `color.line.border.subtle`, `color.line.border.strong`, `color.line.border.active`, `border.width.default`, `border.width.active`, `radius.container` and `space.inset.xl`.

Roles read directly. Text: `type.title` (title and value), `type.body-s` (meta), `type.label` (unit), `type.subtitle` (the muted status), `type.body-m` (the empty message). Colour: `color.content.default.primary`, `color.content.default.secondary`, `color.line.divider.default`. Space: `space.gap.md`, `space.gap.sm`, `space.gap.xs`, `space.gap.control`, `space.inset.lg`. Line: `border.width.default`. Motion: `motion.duration.state`, `motion.duration.reveal`, `motion.easing.standard`, `motion.easing.enter`. Focus: `focus-ring.width`, `focus-ring.color`, `focus-ring.offset`.

## Do and don't

- Use it for one section of a report or an inventory. Closed shows the header only. Open shows the header and the body.
- Put the content of the section in the body: a `Table`, a list of questions.
- For a section with nothing in it, pass `empty` with a message and `emptyAction` with one action, and open the card (`defaultOpen`), so the message shows.
- Use `figure="muted"` with `status` when the section has no number, for example "Not estimated (NE)". Do not write words into `value`.
- Format the value for the locale before you pass it.
- Stack section cards with `space.gap.lg` between them. Close the stack with `TotalCard`.
- Set `headingLevel` to fit the outline of the page. It does not change the look.
- Do not put a control in `title` or `meta`. A link goes in `metaLink`.

## Accessibility

The title is a native `<button>` inside a heading, so the card is found by heading and opened with Enter or Space. The button carries `aria-expanded` and `aria-controls` from Base UI Collapsible. The meta line and the figure follow the heading in reading order. The chevron is decoration. The body is in the document only while the card is open.

The meta link is a sibling of the button, never inside it, and is the next Tab stop after it.

The focus ring is drawn around the whole card, with the global ring tokens.

## Differences from Figma

- **Border of State = Empty.** As Figma draws it: `color.line.border.strong`, where an open card with content has `color.line.border.active`. Figma binds its width to `border.width.focus`; code uses `border.width.active`, which has the same value, because this is not a focus ring.
- **Chevron.** Figma swaps `chevron-down` for `chevron-up`. Code turns one `chevron-down` over.
- **Body gap.** Figma sets `space.gap.md` between children of the body. Code sets it only between the empty message and its action. The body holds one slot, and content brings its own spacing.
- **Meta and title wrap.** Figma keeps the meta line on one line. In code it wraps when the card is narrow. The text keeps a width of at least 200 (a quarter of `size.measure.text`): in a pane too narrow for the text and the figure side by side, the figure moves under the text and the chevron stays at the end of that line.
- **Empty is not a state of its own.** An empty card can be closed. Figma draws Empty open only.

## Not in Figma

- **Hover.** The header takes `color.interactive.item.bg-hover` and a closed card takes `color.line.border.strong`, as Selectable section card does.
- **Focus.** The global focus ring around the card.
- **Opening.** The body opens over `motion.duration.reveal` by growing its grid row, as `ActionCard` does. Figma draws the two states only.
- `headingLevel` and `disabled`.
