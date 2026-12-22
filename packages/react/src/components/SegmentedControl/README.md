# SegmentedControl

Switches between views of the same content, such as a chart and its table. Single-select and never empty. Base UI `ToggleGroup` and `Toggle`.

## Anatomy

```
.gds-segmented-control[role=group][data-disabled]          (Base UI ToggleGroup)
  .gds-segmented-control__item[data-pressed][data-disabled]*  (Base UI Toggle, aria-pressed)
```

The selected state is Base UI's `data-pressed`, kept as is rather than renamed.

## Usage

```tsx
const [view, setView] = useState<'chart' | 'table'>('chart');

<SegmentedControl.Root value={view} onValueChange={setView} aria-label="Results view">
  <SegmentedControl.Item value="chart">Chart</SegmentedControl.Item>
  <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
</SegmentedControl.Root>;
```

## Props

| `SegmentedControl.Root` prop | Values                                                                  | Default  |
| ---------------------------- | ----------------------------------------------------------------------- | -------- |
| `value`                      | string. The selected option, owned by the parent                        | required |
| `onValueChange`              | `(value) => void`. Not called when the selected option is pressed again | required |
| `aria-label`                 | string. The name of the group: "Results view"                           |          |
| `disabled`                   | boolean                                                                 | `false`  |
| `orientation`, `loopFocus`   | As in Base UI `ToggleGroup`                                             |          |

| `SegmentedControl.Item` prop | Values              | Default  |
| ---------------------------- | ------------------- | -------- |
| `value`                      | string              | required |
| `children`                   | The label, one line |          |
| `disabled`                   | boolean             | `false`  |

It is controlled only, so the component holds no state of its own. Use it inside a client component that owns the value.

## Tokens

It has no aliases of its own. It reads roles, the same ones as `PeriodSwitch` except for the selected fill:

- Track: `color.surface.default.base`, `color.line.border.subtle`, `border.width.default`, `space.inset.xs`, `space.gap.xs`, `radius.pill`. With its outline the track is `size.control.md` high (44).
- Option: `size.control.sm` high (36), `space.inset.md` at the sides, `radius.pill`, `type.body-m-strong`, `color.content.default.primary`.
- Hover and press: `color.interactive.item.bg-hover`, `color.interactive.item.bg-active`.
- Selected option: `color.interactive.selected.bg`, `color.interactive.selected.fg`.
- Disabled: `color.interactive.item.fg-disabled`. A disabled option that is selected: `color.interactive.disabled.bg`, `color.interactive.disabled.fg`.

## Which one: SegmentedControl, PeriodSwitch or Tabs

All three show a few choices with one selected. Each has one job.

| Use                | When                                                                                      | Looks                                                | What it is                                    |
| ------------------ | ----------------------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------- |
| `SegmentedControl` | Two to five views of the same content, next to it: chart or table, list or map            | A pill track. The selected option is black           | A group of toggle buttons, one always pressed |
| `PeriodSwitch`     | One period of the data, usually a year. The view stays, the data changes                  | A pill track. The selected option is the tool accent | A group of toggle buttons, one always pressed |
| `Tabs`             | Sections of one thing inside a page, each with its own panel: the sectors of an inventory | Text labels. The selected one has a line under       | A tablist with panels                         |

- If each choice has its own panel of content, use `Tabs`.
- If the choice is a year or another period, use `PeriodSwitch`.
- If the choice only changes how the same content is drawn, use `SegmentedControl`.
- For a choice in a form use `RadioGroup`. For on or off use `Switch`. For the pages of a workflow use `Steps`.

## Do and don't

- Use it for two to five views of the same content.
- An option's label is one or two words and always one line: "Chart", "Table". It never wraps.
- Always give the group an `aria-label`.
- Put it on the default layer. It has no inverse look.
- Do not use it to move between pages.

## Accessibility

- Each option is a button with `aria-pressed`. Give the group an `aria-label`.
- The group is one tab stop. The arrow keys move between the options; Enter or Space selects.
- Pressing the selected option keeps it selected, so the group is never empty.
- An option is 36 px high inside a 44 px track.

## Not in Figma

The 1508 Figma file has no segmented control, so this component is gds-only. It is the sibling of `PeriodSwitch` (Figma `Period switch`, [1202:493](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1202-493)) and of `Tabs`.

It is built from the PeriodSwitch track and option: the same surface, outline, pill radius, text style, hover, press and disabled roles. Two things differ:

- The selected option is `color.interactive.selected.bg` with `color.interactive.selected.fg`, the neutral selection of the default layer. The tool accent stays with PeriodSwitch, so a period and a view never look the same.
- An option is `size.control.sm` high and the track with its outline is `size.control.md` high. The PeriodSwitch option takes its height from its padding, as Figma draws it.

## Changes in 1.0

- The track is white (`color.surface.default.base`), as the PeriodSwitch track. It was the subtle surface, which is now the colour of the page.
- The selected option is black with white text. It was a light grey fill.
- Labels that are not selected are in the primary text colour and take a fill under the pointer. They were secondary text that turned primary.
- The track is 44 px high and an option 36. In 0.1 they were 42 and 32.
