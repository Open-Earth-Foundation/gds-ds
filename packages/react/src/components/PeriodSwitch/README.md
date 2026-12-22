# PeriodSwitch

Chooses one period out of a few, usually a year. One period is always selected, and what the page shows follows it.

Figma: `Period switch` ([1202:493](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1202-493)).

## Anatomy

```
.gds-period-switch[role=group][aria-label][data-disabled]
  button.gds-period-switch__option[aria-pressed][data-pressed][data-disabled]*
```

The selected state is Base UI's `data-pressed`, kept as is.

## Usage

```tsx
const [year, setYear] = useState('2026');

<PeriodSwitch value={year} onValueChange={setYear} aria-label="Year">
  <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
  <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
  <PeriodSwitch.Option value="2027">2027</PeriodSwitch.Option>
</PeriodSwitch>;
```

## Props

| `PeriodSwitch` prop | Values                                                                  | Default |
| ------------------- | ----------------------------------------------------------------------- | ------- |
| `value`             | string. The selected period, owned by the parent. Figma `Selected`      |         |
| `defaultValue`      | string. The period selected at first, when the component keeps it       |         |
| `onValueChange`     | `(value) => void`. Not called when the selected period is pressed again |         |
| `disabled`          | boolean                                                                 | `false` |
| `aria-label`        | string. The name of the group: "Year"                                   |         |

| `PeriodSwitch.Option` prop | Values                                     | Default  |
| -------------------------- | ------------------------------------------ | -------- |
| `value`                    | string                                     | required |
| `children`                 | The period as written. Figma `Option 1..3` |          |
| `disabled`                 | boolean                                    | `false`  |

Figma draws three options and names the selected one by position (`Selected = 1 | 2 | 3`). In code the options are children, any number of them, and the selected one is named by its `value`.

## Tokens

The Figma component has no tokens of its own. It reads roles:

- Track: `color.surface.default.base`, `color.line.border.subtle`, `border.width.default`, `space.inset.xs`, `space.gap.xs`, `radius.pill`.
- Option: `space.inset.md` and `space.inset.sm`, `radius.pill`, `type.body-m-strong`, `color.content.default.primary`.
- Selected option: `color.surface.tool.accent`, `color.content.on-tool-accent.primary`.
- Not in Figma: `color.interactive.item.bg-hover` and `bg-active` for hover and press, `color.interactive.item.fg-disabled` and `color.interactive.disabled.*` for disabled.

## Do and don't

- Use it for one period of a few: this year, last year, the year before. Past five options use a select.
- Keep the options in time order and write each as the period itself ("2026"), on one line.
- Always have one period selected. Start with the one the user most likely wants.
- Put it on the default layer. The selected option takes the accent of the tool it sits in (`data-gds-tool` on an ancestor).
- Do not use it to move between pages (that is `Steps`) or between views of one thing (that is `Tabs`).

## Accessibility

- Base UI `ToggleGroup` with `Toggle`: a group of buttons, each with `aria-pressed`. Give the group an `aria-label`.
- The group is one tab stop. The arrow keys move between the options and wrap; Enter or Space selects.
- Pressing the selected option keeps it selected, so the group is never empty.
- A disabled option keeps its place and cannot be selected.

## Differences from Figma

- Figma has no hover, pressed, focus or disabled state for this component. The code adds them from the `color.interactive.item.*` and `color.interactive.disabled.*` roles and the global focus ring.
- Figma has no inverse layer for it, so there is no `on` prop.

## PeriodSwitch and SegmentedControl

`SegmentedControl` (gds-only, not in Figma) has the same behaviour: Base UI `ToggleGroup`, single selection, never empty. The two differ in what they are for and how they look.

|           | PeriodSwitch                          | SegmentedControl                                 |
| --------- | ------------------------------------- | ------------------------------------------------ |
| Chooses   | a period of the data: a year          | a view of the same content: chart or table       |
| Selected  | the tool accent                       | a neutral fill                                   |
| Selection | `value` or `defaultValue`             | `value` only                                     |
| Parts     | `PeriodSwitch`, `PeriodSwitch.Option` | `SegmentedControl.Root`, `SegmentedControl.Item` |
| Source    | Figma `Period switch`                 | gds-only                                         |

PeriodSwitch is its own component and does not import SegmentedControl. If the two should share one base later, that is a change to both.
