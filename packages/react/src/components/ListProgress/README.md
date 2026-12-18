# ListProgress

One row in a list of sources, steps or versions that says how far a piece of work is: a status icon, a title, the status in words, a bar while the work is going on, a meta line and the actions for the row.

Figma: `List progress` ([1395:1188](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1395-1188)). Figma `State` is `state`.

## Anatomy

```
div.gds-list-progress[data-state]
  span.gds-list-progress__status
    svg.gds-status-icon                  (StatusIcon)
  div.gds-list-progress__head
    p.gds-list-progress__title
    span.gds-list-progress__tag?         (the tag slot)
    div.gds-list-progress__actions?      (the action slot)
  div.gds-list-progress__body?           (when there is a bar or a meta line)
    div.gds-list-progress__bar?          (in progress, with a value)
      div.gds-progress-bar               (ProgressBar)
    p.gds-list-progress__meta?
```

The root is a `div`. Items are a list: the caller writes the `ul` and puts each item in an `li`. The line between two items is the caller's too (`border.width.default`, `color.line.divider.default`).

## Props

| Prop         | Values                                                              | Default  |
| ------------ | ------------------------------------------------------------------- | -------- |
| `title`      | node. Figma Title                                                   | required |
| `state`      | `complete` `in-progress` `not-started`. Figma State                 | required |
| `tag`        | node. The state in words, a `Tag`                                   |          |
| `meta`       | node. Figma Meta. The line shows when it is given                   |          |
| `value`      | number from 0 to 100. The bar shows when the state is `in-progress` |          |
| `action`     | node. Figma Actions. The actions show when they are given           |          |
| `stateLabel` | string. The name of the status icon. `""` makes the icon decoration | see text |

Any other attribute is passed to the root `div`.

```tsx
<ul>
  <li>
    <ListProgress
      title="Emissions Inventory 2025"
      state="in-progress"
      tag={<Tag>In progress</Tag>}
      value={50}
      meta="3 of 6 sectors have data"
      action={
        <Button variant="tertiary" size="sm">
          Edit
        </Button>
      }
    />
  </li>
</ul>
```

## Tokens

Type: `type.body-m-strong` (title), `type.body-s` (meta). Colour: `color.content.default.primary` (title), `color.content.default.secondary` (meta). Space: `space.inset.lg` (above and below), `space.gap.md` (icon to text), `space.gap.control` (title, tag, actions), `space.gap.sm` (between actions, between the rows, between bar and meta), `space.inset.xs` (above the bar).

The status icon reads the `status-icon.*` tokens and the bar the `progress-bar.*` tokens. ListProgress has no tokens of its own.

## Do and don't

- Use it on overview pages for a list of sections, sources, steps or versions. Each item sums up one of them and leads to it. It has no body content.
- Write the state next to the title in a `Tag`: `outline` for complete and in progress, `dashed` for not started.
- Complete is the filled circle with the check. Only complete shows a check.
- Give `value` while the work is in progress. The bar is not drawn in the other two states: complete and not started say it already.
- Keep the actions small: tertiary buttons of size `sm`, an icon button for a menu, or one link.
- The icon and the bar follow the tool of the region (`data-gds-tool` on an ancestor). Do not set their colour.
- It sits on the default layer. It has no inverse version.

## Accessibility

- With a `tag`, the tag says the state and the status icon is decoration. Without a `tag`, the icon is an image named after the state ("Complete", "In progress", "Not started"). Pass `stateLabel` to name it in the language of the page.
- The bar is a `progressbar` named by the title, with its value in percent.
- The title is a paragraph, not a heading. Where the page needs a heading for each item, pass one in `title`.
- The actions keep their own roles, names and place in the tab order. Give each button a name that works out of context when several rows have the same actions, for example `aria-label="Edit Emissions Inventory 2025"`.
- The state is told by shape and by words, not by colour alone.

## Differences from Figma

- The title row wraps where it is narrow: the tag and then the actions drop under the title. Figma draws one line and clips it. The status icon stays on the first line of the title.
- Figma keeps the title on one line. In code a long title wraps.
- The tag is a slot. Figma puts a `Tag` there in every variant; in code the row has a tag only when the caller gives one.
- Figma sets the length of the bar by resizing a layer. In code it is `value`.
- With neither a bar nor a meta line the body is not rendered, so the row is 8 px shorter than the same Figma variant with Show meta off.

## Not in Figma

- `stateLabel`, the name of the status icon for assistive technology.
