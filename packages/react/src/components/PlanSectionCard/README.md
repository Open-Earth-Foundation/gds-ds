# PlanSectionCard

A card that holds one section of a Climate Action Plan (About the plan, Mitigation targets) and opens to show it. It is the section card of `EmissionSectionCard` with a status: an icon that says where the section stands, and a tag that says why.

Figma: `Plan section card` ([1574:1757](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1574-1757)).

| Figma                                       | Code                                                  |
| ------------------------------------------- | ----------------------------------------------------- |
| State = Closed, Open                        | `open`, `defaultOpen`, a press on the header          |
| Status = Complete, In progress, Not started | `status="complete"`, `"in-progress"`, `"not-started"` |
| Title, Meta, Value, Unit                    | `title`, `meta`, `value`, `unit`                      |
| Show meta, Show figure, Show unit           | the part shows when its content is given              |
| The tag in the title row                    | `tag`                                                 |
| Content                                     | `children`                                            |

## Anatomy

The card, the header and the body are those of `EmissionSectionCard`, so they carry its class names. The root also carries `gds-plan-section-card`. Two parts are the plan card's own: the status icon and the tag.

```
div.gds-emission-section-card.gds-plan-section-card[data-status][data-open | data-closed]
  div.gds-emission-section-card__header
    svg.gds-status-icon.gds-plan-section-card__status
    div.gds-emission-section-card__text
      div.gds-emission-section-card__title-row
        h3.gds-emission-section-card__heading          (h2, h3 or h4)
          button.gds-emission-section-card__trigger[aria-expanded][data-panel-open]   (the title)
        span.gds-plan-section-card__tag?               (tag)
      p.gds-emission-section-card__meta?
    p.gds-emission-section-card__figure?
      span.gds-emission-section-card__value + span.gds-emission-section-card__unit?
    svg.gds-icon.gds-emission-section-card__chevron
  div.gds-emission-section-card__panel                 (only when open)
    div.gds-emission-section-card__clip > div.gds-emission-section-card__body
    children
```

## Props

| Prop           | Values                                                                | Default               |
| -------------- | --------------------------------------------------------------------- | --------------------- |
| `title`        | node. The heading and the label of the trigger                        | required              |
| `status`       | `complete` `in-progress` `not-started`                                | `not-started`         |
| `statusLabel`  | string. The name of the status icon. `""` when the tag says the same  | the status in English |
| `tag`          | node. Usually `<Tag variant="attention">` or `<Tag variant="dashed">` |                       |
| `meta`         | node. The line under the title                                        |                       |
| `value`        | node. The figure of the section                                       |                       |
| `unit`         | node. Set after the value                                             |                       |
| `headingLevel` | `2` `3` `4`                                                           | `3`                   |
| `open`         | boolean. Controlled                                                   |                       |
| `defaultOpen`  | boolean. Uncontrolled                                                 | `false`               |
| `onOpenChange` | `(open, eventDetails) => void`, as Base UI Collapsible                |                       |
| `disabled`     | boolean. The header does not respond                                  | `false`               |
| `children`     | node. The body                                                        |                       |

Any other attribute is passed to the root `div`.

```tsx
<PlanSectionCard
  title="Mitigation targets"
  status="in-progress"
  tag={<Tag variant="attention">2 not in your plan</Tag>}
  meta="Riverton Climate Action Plan 2024–2035 · adopted 14 November 2024"
  value="2024–2035"
  unit="Plan period"
>
  …field rows…
</PlanSectionCard>
```

## Tokens

The card reads the aliases of `emission-section-card` and the same roles: see the README of `EmissionSectionCard`. The status icon reads the `status-icon.*` aliases, so complete and in progress take the colour of the tool. The gap between the title and the tag is `space.gap.control`. The plan card has no token file of its own.

## Do and don't

- Use it for the sections of a Climate Action Plan. It has the same style as `EmissionSectionCard`, plus the status.
- The status icon says where the section stands: complete, in progress, not started.
- In progress: add an attention tag that says what is missing, "2 not in your plan".
- Not started: add a dashed tag, "Not started".
- Complete: no tag.
- Open shows the border of an active container, a divider and the body. Put the field rows of the section in the body.
- Write the tag in sentence case. The tag sets the capitals.
- Pass `statusLabel` in the language of the page. Pass `statusLabel=""` when the tag says the same words as the status, so they are read once.

## Accessibility

As `EmissionSectionCard`: the title is a native `<button>` inside a heading, with `aria-expanded` and `aria-controls`, opened with Enter or Space. The status icon comes first in reading order as an image named after the status. The tag follows the heading and is outside the button, so the heading stays the title alone. The status is told by the shape of the icon and by the tag, not by colour.

## Differences from Figma

- **"Open: border strong".** The Figma description says so. The Figma variants bind `color.line.border.active` at `border.width.active`, and code follows the variants.
- **Default status.** Figma's default is Complete. Code's default is `not-started`, so a card never claims to be complete by omission.
- **Chevron.** Figma swaps `chevron-down` for `chevron-up`. Code turns one `chevron-down` over.
- **Title wrap.** Figma keeps the title on one line. In code the title wraps and the tag moves under it when the card is narrow.

## Not in Figma

- **The tag has no property in Figma.** It is drawn in the In progress and Not started variants. In code it is the slot `tag`.
- `statusLabel`, `headingLevel` and `disabled`.
- Hover, focus and the opening of the body: as `EmissionSectionCard`.
