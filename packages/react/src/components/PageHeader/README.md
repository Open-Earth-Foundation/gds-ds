# PageHeader

The head of a page inside a tool: where you are, the title, a description, the state of the page, its main action and its key figure.

Figma: `Page header` ([1202:563](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1202-563)).

## Anatomy

```
header.gds-page-header[data-size]
  .gds-page-header__context-row
    p.gds-page-header__context
    .gds-page-header__utilities
  .gds-page-header__body
    .gds-page-header__text
      h1.gds-page-header__title         (or h2)
      p.gds-page-header__description
      .gds-page-header__status
      .gds-page-header__actions
    .gds-page-header__figure
      p.gds-page-header__number
        span.gds-page-header__value
        span.gds-page-header__unit
      p.gds-page-header__figure-caption
```

Only the title is required. Every other part shows when its content is given.

## Usage

```tsx
<PageHeader
  context="Your report 2027"
  title="Emissions Inventory"
  description="Riverton · GPC · 1 Jan – 31 Dec 2026"
  utilities={<PeriodSwitch aria-label="Report year">…</PeriodSwitch>}
  status={
    <>
      <Tag variant="dashed">Working</Tag>1 change since the 12 May version
    </>
  }
  actions={<Button arrow="right">Continue report</Button>}
  figure="1,478,000"
  unit="tCO₂e"
  figureCaption="4.3 tCO₂e per person"
/>
```

## Props

| Prop            | Values                                                                                                       | Default  |
| --------------- | ------------------------------------------------------------------------------------------------------------ | -------- |
| `size`          | `page` `hero` `section`. Figma `Size`                                                                        | `page`   |
| `title`         | ReactNode. Figma `Title`                                                                                     | required |
| `as`            | `h1` `h2`. The heading level of the title                                                                    | `h1`     |
| `context`       | ReactNode. Figma `Context`: an eyebrow or a breadcrumb                                                       |          |
| `description`   | ReactNode. Figma `Description`, `Show description`                                                           |          |
| `utilities`     | ReactNode. The end of the context row. Figma `Show secondary action`, `Show links`, `Show period`            |          |
| `status`        | ReactNode. A tag and a sentence, and a link if there is one. Figma `Status text`, `Show status`, `Show Link` |          |
| `actions`       | ReactNode. Figma slot `Actions`, `Show action`                                                               |          |
| `figure`        | ReactNode. Figma `Figure`, `Show figure`                                                                     |          |
| `unit`          | ReactNode. Figma `Unit`. Shows with `figure`                                                                 |          |
| `figureCaption` | ReactNode. Figma `Figure caption`. Shows with `figure`                                                       |          |

Other props go to the `header`.

## Tokens

- Text: `type.label-s` (context), `type.serif-l` (title), `type.title` (description), `type.body-s` (status, figure caption), `type.number-m` (figure), `type.label` (unit). Section: `type.serif-s` (title), `type.subtitle` (description).
- Colour: `color.content.default.primary` and `color.content.default.secondary`. Hero: `color.content.on-tool.primary` for every text.
- Space: `space.gap.lg` between the parts, `space.gap.nav` between the text and the figure, `space.gap.sm` inside the status, the actions and the figure, `space.inset.xl` under the header. Section: `space.gap.sm` between the parts and no space under it.
- Size: `size.measure.text` for the widest description, `size.control.md` for the height of the context row.

## Do and don't

- Keep the order: the context row, then title, description, status and primary action, 24 apart. The key figure sits at the end, on the bottom line of the text, 32 away. The header keeps 32 under it.
- Switch parts on and off. Do not move them.
- `page` is the head of a page in the content pane. `hero` is the same header on the tool ground (`color.surface.tool.base`). `section` is the head of a part of a page: eyebrow, title and description.
- The header paints no ground. Put `hero` on the tool ground yourself.
- In `hero`, give the parts in the slots their inverse layer: `<Tag on="inverse">`, `<Button on="inverse">`. The primary action on the tool ground is `<Button variant="action">`.
- Put a tag and one sentence in `status`, 8 apart. The tag says the state, the sentence says what it means.
- Put the secondary action, the links and the period switch in `utilities`, in that order.
- Use one `h1` per page. A `section` header under a page title takes `as="h2"`.

## Accessibility

- The root is a `header`. Inside `main` it is not a landmark, which is right for a page head.
- The title is a heading. Its level is `as`, so the look and the level stay apart.
- The figure, the unit and the caption are plain text, read in order. Write the unit so it reads well ("tCO₂e").
- The slots keep the accessibility of what you put in them. Give a group of links a `nav` with a name.

## Differences from Figma

- The context row of `page` and `hero` is 44 high in Figma because a hidden button holds it open. Here it is `min-height: size.control.md`, the height of that button. With the period switch (50 high) the row grows by 6, as in Figma.
- Figma draws `section` with context, title and description only. Here the other parts also work in `section`, with the same styles as `page`.
- The Figma description says 56 between the context row and the title. The drawing has `space.gap.lg` (24) after a 44 row. The component follows the drawing.
- The links of the context row are plain Body M text in Figma. `Link` has no such variant, so the component leaves them to the caller.
- Narrow screens. Figma draws nothing narrower than 1248, and the 128 title has no smaller step. Under 48rem the figure moves under the text, the utilities wrap under the context line, and the title takes the next smaller serif style: `type.serif-s` (72) for `page` and `hero`, `type.serif-xs` (40) for `section`.
- Focus on the tool ground. Inside `hero` a focus ring takes `color.content.on-tool.primary`, because the default ring colour can equal the ground.
