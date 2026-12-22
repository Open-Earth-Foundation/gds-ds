# RequirementItem

One requirement of a badge in a checklist: whether it is met, what it is, a meta line, a link to where it is shown and a tag.

Figma: `Requirement item` ([1881:3148](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1881-3148)). Figma `Status` is `status`.

## Anatomy

```
div.gds-requirement-item[data-status]
  svg.gds-status-icon.gds-requirement-item__icon     (StatusIcon)
  div.gds-requirement-item__text
    p.gds-requirement-item__title
    p.gds-requirement-item__meta?
    div.gds-requirement-item__link?                  (the link slot)
    div.gds-requirement-item__tag?                   (the tag slot)
```

The root is a `div`. Requirements are a list: the caller writes the `ul` and puts each item in an `li`.

## Props

| Prop          | Values                                                              | Default               |
| ------------- | ------------------------------------------------------------------- | --------------------- |
| `title`       | node. Figma Title                                                   | required              |
| `status`      | `met` `pending` `not-reported`. Figma Status                        | required              |
| `meta`        | node. Figma Meta. The line shows when it is given                   |                       |
| `link`        | node. A `Link` with `variant="arrow"`. Shows when it is given       |                       |
| `tag`         | node. A `Tag` with `variant="subtle"`. Shows when it is given       |                       |
| `statusLabel` | string. The name of the status icon. `""` makes the icon decoration | the status in English |

Any other attribute is passed to the root `div`.

```tsx
<RequirementItem
  title="GHG inventory"
  status="met"
  meta="Reported 12 May 2027"
  link={
    <Link variant="arrow" href="/mitigation">
      Met in Mitigation
    </Link>
  }
/>
```

## Tokens

Type: `type.body-m-strong` (title), `type.body-s` (meta). Colour: `color.content.default.primary` (title), `color.content.default.secondary` (meta). Space: `space.gap.md` (icon to text), `space.gap.xs` (between the lines), `space.gap.hairline` (above the icon, so it sits on the middle of the first line).

The status icon reads the `status-icon.*` tokens. RequirementItem has no tokens of its own.

## Do and don't

- The status uses the status icon, as in `ListProgress`: `met` is complete (the check), `pending` is in progress (half filled, for a requirement that waits for approval), `not-reported` is not started (the dashed ring).
- The link goes to the page where the requirement is shown. Use the arrow link.
- The tag is for a short note such as "New this year". Use the subtle tag.
- Write the tag in sentence case: the tag sets the capitals.
- The icon follows the tool of the region (`data-gds-tool` on an ancestor). Do not set its colour.
- It sits on the default layer. It has no inverse version.

## Accessibility

- The status icon is an image named after the status: "Met", "Pending", "Not reported". Pass `statusLabel` to name it in the language of the page.
- Where the meta line already says the status in words, pass `statusLabel=""` so it is read once.
- The status is told by shape and by its name, not by colour alone.
- The title is a paragraph, not a heading.
- The link keeps its own role, name and place in the tab order. Its text should say where it goes.

## Not in Figma

- `statusLabel`, the name of the status icon for assistive technology.
