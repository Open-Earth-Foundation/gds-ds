# Tabs

Views of one thing inside a page, one visible at a time. Base UI `Tabs`, drawn as quiet text: each tab is a label, and the selected one has a line under it.

## Anatomy

```
.gds-tabs[data-on]
  .gds-tabs__list[role=tablist]
    button.gds-tabs__tab[role=tab][data-active][data-disabled]*
      .gds-tabs__count
  .gds-tabs__panel[role=tabpanel]*
```

The selected state is Base UI's `data-active`, kept as is rather than renamed.

## Usage

```tsx
<Tabs.Root defaultValue="a">
  <Tabs.List aria-label="Sectors">
    <Tabs.Tab value="a" count={12}>
      Stationary
    </Tabs.Tab>
    <Tabs.Tab value="b">Transport</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="a">…</Tabs.Panel>
  <Tabs.Panel value="b">…</Tabs.Panel>
</Tabs.Root>
```

## Props

| Part         | Prop                                     | Values                                 | Default   |
| ------------ | ---------------------------------------- | -------------------------------------- | --------- |
| `Tabs.Root`  | `on`                                     | `default` `inverse`                    | `default` |
| `Tabs.Root`  | `value`, `defaultValue`, `onValueChange` | The selected tab, as in Base UI `Tabs` |           |
| `Tabs.List`  | `aria-label`                             | string. The name of the tablist        |           |
| `Tabs.Tab`   | `value`                                  | Which panel it shows                   | required  |
| `Tabs.Tab`   | `count`                                  | A count after the label                |           |
| `Tabs.Tab`   | `disabled`                               | boolean                                | `false`   |
| `Tabs.Panel` | `value`                                  | The tab it belongs to                  | required  |

Each part also takes the props of its Base UI part.

## Tokens

- Label: `tabs.type`, `tabs.fg`, `tabs.fg-active` for the selected tab and under the pointer, `tabs.fg-disabled`.
- Line under the selected tab: `tabs.indicator`, `tabs.indicator-width`.
- Line under the list: `tabs.border`, `tabs.border-width`.
- Spacing: `tabs.gap` between tabs, `tabs.padding-y`, `tabs.count-gap`, `tabs.panel-gap`.
- Count: `tabs.count-type`.
- Inverse layer: `tabs.inverse.fg`, `tabs.inverse.fg-active`, `tabs.inverse.fg-disabled`, `tabs.inverse.indicator`, `tabs.inverse.border`.

## Do and don't

- A tab's label is three words at most and always one line: "Stationary energy", not "Stationary energy and buildings". It never wraps.
- Tabs are for views of the same thing. The page stays, the panel changes.
- Say which layer the tabs sit on with `on`. The component does not read its ground.
- Do not put tabs on the tool ground. The step row sits there.

## Accessibility

- Base UI gives the roles (`tablist`, `tab`, `tabpanel`), `aria-selected` and the link between a tab and its panel. Give `Tabs.List` an `aria-label`.
- The list is one tab stop. The arrow keys move between tabs; Enter or Space selects.
- A tab is 44 px high with its padding, the size of a touch target.
- The panel can take focus and shows the global focus ring.

## Not in Figma

The 1508 Figma file has no tabs inside a page, so this component is gds-only. It is built from the 1.0 roles through the `tabs.*` aliases: text in `color.content.default.secondary` and `primary` (`color.content.on-inverse.*` on the inverse layer), the line under the selected tab in `color.line.border.selected` (`selected-on-inverse`), the line under the list in `color.line.divider.default` (`on-inverse`), the label in `type.body-s-strong`, the count in `type.label`.

Three components look like tabs or switches. Each has one job:

| Use            | When                                                                                         | What it is                                    |
| -------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `Tabs`         | Views of one thing inside a page: the sectors of an inventory, chart or table or method      | A tablist. The page and the URL stay          |
| `Steps`        | The pages of a workflow, in order, with their progress. One row per tool, on the tool ground | Navigation. Each step is a link to a page     |
| `PeriodSwitch` | One period out of a few, usually a year. The same view, other data                           | A group of toggle buttons, one always pressed |

## Changes in 1.0

- The filled pill tabs of 0.1.2 are gone. The API is the same; `on` is new.
- `tabs.fg`, `tabs.fg-active`, `tabs.indicator`, `tabs.border` and `tabs.type` keep their names and point at the 1.0 roles. `tabs.indicator` is now the line under the selected tab, `tabs.border` the line under the list, `tabs.type` is `type.body-s-strong`.
- The panel no longer hides its focus ring.
