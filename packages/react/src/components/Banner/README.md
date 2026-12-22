# Banner

A message that reports a state of the work and offers the one action that moves it on: "Working. 1 change. Make ready for Report." It speaks in the brand's own colours.

Figma: `Banner` ([1781:65466](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1781-65466)).

## Anatomy

```
.gds-banner[role=status][data-variant][data-size][data-on]
  .gds-banner__text
    .gds-banner__title            (p)
    .gds-banner__row?             shows when there is a tag, a meta line or a description
      .gds-banner__meta?
        (tag)                     the caller's Tag
        .gds-banner__meta-text?
      .gds-banner__description?
  .gds-banner__action?            the caller's Button
```

## Props

| Prop          | Values                                                          | Default   |
| ------------- | --------------------------------------------------------------- | --------- |
| `title`       | node. Required. Key words in `<mark>` take the highlight colour |           |
| `tag`         | node. A `Tag` at the start of the meta row                      |           |
| `meta`        | node. One line: when, where, what                               |           |
| `description` | node. One line. `children` does the same                        |           |
| `action`      | node. One `Button`                                              |           |
| `variant`     | `default` `subtle` (Figma "Style")                              | `default` |
| `size`        | `regular` `small`                                               | `regular` |
| `on`          | `default` `inverse`                                             | `default` |

Every other `<div>` attribute passes through to the root, `role` included.

The Figma booleans "Show meta", "Show description" and "Show action" are not props. A part shows when its content is given. The meta row shows for a `tag`, a `meta` line, or both.

## Tokens

The Figma component binds semantic roles and has no variables of its own, so there is no `banner.*` group.

| Part                 | `default` on default                 | `default` on inverse              | `subtle` on default               | `subtle` on inverse                   |
| -------------------- | ------------------------------------ | --------------------------------- | --------------------------------- | ------------------------------------- |
| Ground               | `color.surface.inverse.base`         | `color.surface.default.base`      | `color.surface.default.subtle`    | `color.surface.on-inverse.subtle`     |
| Border               | none                                 | none                              | `color.line.border.subtle`        | `color.line.border.on-inverse.subtle` |
| Shadow               | `elevation.float`                    | `elevation.float`                 | none                              | none                                  |
| Title, description   | `color.content.on-inverse.primary`   | `color.content.default.primary`   | `color.content.default.primary`   | `color.content.on-inverse.primary`    |
| Meta line            | `color.content.on-inverse.secondary` | `color.content.default.secondary` | `color.content.default.secondary` | `color.content.on-inverse.secondary`  |
| Key words (`<mark>`) | `color.content.highlight`            | the title colour                  | the title colour                  | `color.content.highlight`             |

| Part                             | `regular`                                           | `small`                                         |
| -------------------------------- | --------------------------------------------------- | ----------------------------------------------- |
| Padding                          | `space.inset.lg`, and `space.inset.xl` at the start | `space.inset.md` block, `space.inset.lg` inline |
| Title                            | `type.title`                                        | `type.body-m-strong`                            |
| Title to row                     | `space.gap.sm`                                      | `space.gap.xs`                                  |
| Tag to meta, meta to description | `space.gap.md`                                      | `space.gap.sm`                                  |

Both sizes: `radius.container`, `space.gap.md` between text and action, `type.body-s` for the meta line, `type.body-s-strong` for the description, `border.width.default` for the subtle border.

## Do and don't

- Use a banner for a state of the work and the prompt that goes with it. For a status (something went well, needs care, or went wrong) use `Alert`.
- `default` is the strong banner. It floats: place it freely on the page. `subtle` is the inline banner. It sits in the content.
- `on="default"` for light pages. `on="inverse"` for dark panels and for a tool's coloured ground.
- Give it one action. In the `default` variant that is a `Button variant="action"`: the yellow button resolves the one thing that needs you, so a view has at most one. In the `subtle` variant it is a `Button variant="secondary"`.
- Match the button to the banner: `size="md"` in a `regular` banner, `size="sm"` in a `small` one.
- The meta row is a tag, then one line. Keep the line to one line.
- What goes into a banner takes the banner's ground, not the page's. The `default` banner on the default layer is a dark panel: its tag is `on="inverse"`. The same banner with `on="inverse"` is a light panel: its tag is `on="default"`. A `subtle` banner keeps the layer it sits on.
- Key words in the title can take `color.content.highlight`: wrap them in `<mark>`. Do not colour whole titles.
- Do not stack banners. If two things need the user, the page has a problem a banner does not solve.

## Accessibility

- The root is `role="status"`. A banner reports a state of the work ("Working", "Ready for report"). It does not interrupt. A screen reader announces it politely when it appears or changes after the page has loaded.
- For a message that must interrupt, use `Alert kind="critical"`, or pass `role="alert"`.
- The title is a paragraph, not a heading: a banner is a message, not a section of the page.
- The action is the caller's button and keeps its own name and keyboard behavior.
- A focus ring inside a banner takes the colour that shows on the banner's ground: the default banner is a dark panel on the default layer and a light panel on the inverse layer, so the ring is `focus-ring.color-on-inverse` in the first and the default ring in the second. A control with its own `on` decides for itself.
- `<mark>` is not announced by most screen readers. Do not let the colour carry meaning the words do not.

## Differences from Figma

- **`default`, `small`, on the default layer.** Figma draws this one variant with a border (`color.line.border.on-inverse.subtle`) and no shadow. The other three `default` variants, and the component description ("strong floating banner: inverse surface + float shadow"), have the shadow and no border. Code follows the description: shadow, no border.
- **Width.** Figma draws one width, with the meta line and the description on one line. In code the row wraps, and an action that does not fit beside the text goes under it.
- **Gap between meta and description, `regular`.** Figma has a bare 16 there. Code uses `space.gap.md`, which is 16.
- **The tag.** The tag is a fixed layer in Figma, shown with "Show meta". In code it is the `tag` slot, so the caller chooses its words and style.
- **Key words.** The description allows `color.content.highlight` for key words in the title and draws none. Code gives them `<mark>`, and keeps the title colour on the two light grounds, where yellow does not read.
