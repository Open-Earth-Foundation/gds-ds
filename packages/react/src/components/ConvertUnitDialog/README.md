# ConvertUnitDialog

A popover that converts an amount from another unit into the unit of the row: type the amount, pick its unit, read the figure, press "Use…". It does no conversion itself and saves nothing.

Figma: `Dialog · Convert unit` ([1717:2743](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1717-2743)) with the private part `_Popover content / Convert unit` ([1758:4016](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1758-4016)).

It is `Popover` (`size="md"`, `on="inverse"`) with fixed content, built from `TextField`, `Select` and `Button`.

## Anatomy

```
(the trigger you pass)[aria-expanded][data-popup-open]
.gds-popover.gds-convert-unit-dialog[role=dialog][data-size=md][data-on]      (in a portal)
  .gds-popover__header > h2.gds-popover__title
  .gds-popover__body
    .gds-convert-unit-dialog__conversion
      .gds-text-field.gds-convert-unit-dialog__value       (the amount; its label is not shown)
      .gds-select.gds-convert-unit-dialog__unit            (the unit of the amount; its label is not shown)
      .gds-convert-unit-dialog__arrow
      output.gds-convert-unit-dialog__result[data-empty]
    p.gds-convert-unit-dialog__note
  .gds-popover__actions                                    (Button action sm "Use…", Button secondary sm "Cancel")
  p.gds-popover__footnote
```

## Usage

```tsx
<InlineValue
  convert={
    <ConvertUnitDialog
      trigger={<ConvertTrigger aria-label="Convert the unit" />}
      units={[
        { value: 'm3', label: 'm³' },
        { value: 'kwh', label: 'kWh' },
      ]}
      toUnit="TJ"
      convert={(value, from, to) => format(toTerajoules(parse(value), from))}
      note="Natural gas: 35.48 MJ per m³ (net calorific value) · SEAI 2025, Ireland"
      onUse={(result) => setDraft(result)}
    />
  }
/>
```

## Props

| Prop                                              | Values                                                                                                                       | Default                                             |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `trigger`                                         | an element. What opens the popover: `<ConvertTrigger>`                                                                       | required                                            |
| `units`                                           | `{ value, label }[]`. The units the amount can be in                                                                         | required                                            |
| `toUnit`                                          | string. The unit of the row                                                                                                  | required                                            |
| `toUnitLabel`                                     | string. The target unit as written                                                                                           | `toUnit`                                            |
| `value`, `defaultValue`, `onValueChange`          | string. The amount as typed                                                                                                  | `''`                                                |
| `fromUnit`, `defaultFromUnit`, `onFromUnitChange` | string. The unit of the amount                                                                                               | the first of `units`                                |
| `convert`                                         | `(value, fromUnit, toUnit) => number \| string \| null`. Does the conversion. Called on every render with the current amount |                                                     |
| `result`                                          | number, string or `null`. The figure, when the parent has it. Takes the place of `convert`                                   |                                                     |
| `onUse`                                           | `(result, unit) => void`. Called on "Use…" with the figure and `toUnit`. The popover then closes                             |                                                     |
| `title`                                           | ReactNode                                                                                                                    | `Convert to` and the target unit                    |
| `valueLabel`                                      | string. Name of the amount field                                                                                             | `Value`                                             |
| `unitLabel`                                       | string. Name of the unit field                                                                                               | `Unit`                                              |
| `emptyResult`                                     | string. Stands in for the figure while there is none                                                                         | `–`                                                 |
| `note`                                            | ReactNode. The factor and its source                                                                                         |                                                     |
| `useLabel`                                        | `(figure) => ReactNode`. Gets the figure with its unit                                                                       | `Use` and the figure                                |
| `cancelLabel`                                     | ReactNode                                                                                                                    | `Cancel`                                            |
| `footnote`                                        | ReactNode                                                                                                                    | `Nothing is saved until you press Save in the row.` |
| `on`                                              | `default` `inverse`                                                                                                          | `inverse`                                           |
| `open`, `defaultOpen`, `onOpenChange`             | The open state, as in `Popover`                                                                                              |                                                     |
| `side`, `align`                                   | Where the popover opens, as in `Popover`                                                                                     | `bottom`, `start`                                   |

A number from `convert` is shown as JavaScript writes it. Give back text to show it in the format of the page ("3.146,2").

## Tokens

The surface, the title, the actions and the footnote are `Popover`'s (`popover.*`). The fields read `input.*` and `input.inverse.*` through `TextField` and `Select`.

Its own: `space.gap.sm` between the parts of the row, `space.gap.md` above the note, `type.body-m-strong` for the figure, `type.body-s` for the note, `color.content.on-inverse.primary` (figure) and `color.content.on-inverse.secondary` (arrow, note, no figure yet). On the default layer: `color.content.default.primary` and `color.content.default.secondary`.

## Do and don't

- Open it from the `ConvertTrigger` of an `InlineValue`.
- The figure is only used when the user presses "Use…". Put it in the row's field then; the row's Save saves it. The footnote says so: keep it.
- Give the factor and its source in `note`, so the user can check the figure.
- Do the arithmetic and the number format in the application. The component shows what it is given.
- Do not save from `onUse`.
- Do not use it for anything that is not a unit conversion. For another short task use `Popover`.

## Accessibility

- Behaviour is `Popover`: a `dialog` named by the title, opened with Enter or Space on the trigger, closed with Escape, Cancel or a click outside. Focus goes into the popover and back to the trigger.
- The two fields have names that are not shown (`valueLabel`, `unitLabel`). Pass them in the language of the page.
- The figure is an `output`: a change is announced politely.
- "Use…" is disabled while there is no figure. Its name holds the figure and the unit.
- Every text is a prop. The defaults are English.

## Differences from Figma

- The amount field is 140 wide and the unit field 84 in Figma, both bare numbers. Here the unit field is as wide as its content and the amount takes the rest.
- Figma draws the amount field in its focus state. That is the state the popover opens in, not a look of its own.
- The colour of the arrow is not bound to a variable in what Figma returns. It uses `color.content.on-inverse.secondary`.
- `on="default"` is not drawn in Figma.
- The state with no amount is not drawn in Figma: the figure is `emptyResult` and "Use…" is disabled.
