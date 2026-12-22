# Table

Rows of records. Semantic HTML with the GDS looks. Sorting, selection and pagination belong to the module that owns the data.

Figma: `Table header` ([1733:2533](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1733-2533)), `Table row` ([1353:713](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1353-713)) and `Table total row` ([1733:2548](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1733-2548)). Figma draws them for the inventory's activity table, with fixed columns. In code the table is generic: it takes the looks and the row states from Figma, and the caller sets the columns.

## Anatomy

```
.gds-table__scroll
  table.gds-table[data-striped]
    thead.gds-table__head
      tr.gds-table__row > th.gds-table__header-cell[data-numeric]*
    tbody.gds-table__body
      tr.gds-table__row[data-state][data-editable][data-selected]
        th.gds-table__cell[scope=row]            (Table.RowHeader)
        td.gds-table__cell[data-numeric][data-secondary]*
          .gds-table__primary + .gds-table__note   (when note is given)
      tr.gds-table__detail > td.gds-table__detail-cell[data-flush]   (Table.Detail, after its row)
      tr.gds-table__row > td.gds-table__empty      (Table.Empty)
    tfoot.gds-table__foot
      tr.gds-table__total-row > th.gds-table__cell + td.gds-table__cell*
```

## Parts and props

| Part               | Element          | Props                                                                                                                                |
| ------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `Table.Root`       | `table`          | `striped` (boolean, not in Figma)                                                                                                    |
| `Table.Head`       | `thead`          |                                                                                                                                      |
| `Table.Body`       | `tbody`          |                                                                                                                                      |
| `Table.Foot`       | `tfoot`          | Holds the total row                                                                                                                  |
| `Table.Row`        | `tr`             | `state`: `default` `empty` `active` `saved` `expanded` (default `default`). `editable` (boolean). `selected` (boolean, not in Figma) |
| `Table.TotalRow`   | `tr`             | Figma "Table total row"                                                                                                              |
| `Table.HeaderCell` | `th scope="col"` | `numeric`                                                                                                                            |
| `Table.RowHeader`  | `th scope="row"` | `note` (node), `numeric`. The cell that names the row                                                                                |
| `Table.Cell`       | `td`             | `note` (node), `numeric`, `secondary`                                                                                                |
| `Table.Detail`     | `tr > td`        | `colSpan`, `flush`. A full-width row that belongs to the row above it                                                                |
| `Table.Empty`      | `tr > td`        | `colSpan`. "No rows"                                                                                                                 |

Every part passes the attributes of its element through. Set a column's width with `style` on its `Table.HeaderCell`.

How the Figma properties map:

- `State` of Table row is `state` on `Table.Row`. Hover is CSS, on rows with `editable`.
- `Note` and "Show note" are `note`: the line shows when it is given.
- The "Show type / amount / factor / emissions / source / toggle" switches are not props: you render the cells you need.
- The edit strip of Active, the details of Expanded and the inline toast of Saved are a `Table.Detail` after the row.
- "Show other values" of the total row: by default give the label a `colSpan`; to bring the columns back, render a cell for each.

```tsx
<Table.Root>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Activity</Table.HeaderCell>
      <Table.HeaderCell>Amount</Table.HeaderCell>
      <Table.HeaderCell>Emissions (tCO₂e)</Table.HeaderCell>
      <Table.HeaderCell>Source</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row editable state={saved ? 'saved' : 'default'}>
      <Table.RowHeader note="Your inventory does not split this out.">Heating oil</Table.RowHeader>
      <Table.Cell>
        <InlineValue aria-label="Amount, heating oil" value="407,6" unit="TJ" />
      </Table.Cell>
      <Table.Cell>{emissions ?? <MissingValue reason="not-estimated" />}</Table.Cell>
      <Table.Cell secondary>Meridia Energy Agency, fuel statistics 2026</Table.Cell>
    </Table.Row>
    {saved ? (
      <Table.Detail colSpan={4} flush>
        <InlineToast meta="Edited by you, today">Saved.</InlineToast>
      </Table.Detail>
    ) : null}
  </Table.Body>
  <Table.Foot>
    <Table.TotalRow>
      <Table.RowHeader colSpan={2}>Residential buildings, subtotal</Table.RowHeader>
      <Table.Cell>355.500</Table.Cell>
      <Table.Cell secondary>Sum of the rows above</Table.Cell>
    </Table.TotalRow>
  </Table.Foot>
</Table.Root>
```

## Tokens

All gds-only (`tokens/components/table.tokens.json`): the Figma parts bind their values to roles, and the aliases point at those roles.

- Header: `table.header.type` (`type.label-s`), `table.header.fg`, `table.header.border`, `table.header.bg`, `table.header.padding-top`, `table.header.padding-bottom`.
- Cells: `table.cell.type` (`type.body-m`), `table.cell.numeric-type`, `table.cell.fg`, `table.cell.padding-x` (the inset at the two ends of a row), `table.cell.padding-y`, `table.cell.gap` (between columns).
- Note and secondary cell: `table.note.type` (`type.body-s`), `table.note.fg`, `table.note.gap`.
- Rows: `table.row.bg`, `table.row.border`, `table.row.hover.bg`, `table.row.active.bg`, `table.row.expanded.bg`, `table.row.expanded.radius`, `table.row.striped.bg`, `table.row.selected.bg`.
- Detail: `table.detail.padding`, `table.detail.expanded-padding-top`.
- Total row: `table.total.bg`, `table.total.border`, `table.total.radius`, `table.total.type` (`type.body-m-strong`).
- `table.empty.fg`.

Roles read directly: `border.width.default`, `space.inset.xl` (the empty state), `motion.duration.state`, `motion.easing.standard`.

## Do and don't

- Give the header the same columns as the rows, so headings line up with the rows.
- A row that holds a figure to edit gets `editable`: it tints under the pointer. A row with nothing to edit does not tint.
- While a figure is edited the row is `active`: tinted, with the edit strip (what the value was, Cancel, Save) in a `Table.Detail` under it.
- After a save the row is `saved`: back to its default look, with an `InlineToast` in a flush `Table.Detail` under it.
- A row with no figure yet is `empty`: an empty `InlineValue` invites the entry, and the cells that depend on it show `MissingValue`. Never leave a blank or write a zero.
- Close a table with `Table.TotalRow` in `Table.Foot`: a label and the total. By default the label spans the columns that have no total.
- Use `Table.RowHeader` for the cell that names the row.
- Do not use `numeric` in the activity table: Figma aligns its columns left. Use it where figures are compared down a column.

## Accessibility

Native table semantics: `th scope="col"` for headings, `th scope="row"` for the cell that names a row, `tfoot` for the total. A `Table.Detail` is a row with one cell across the columns; an `InlineToast` in it is a status. The states are also on the DOM as `data-state`, but a state is never shown by the tint alone: the field, the strip or the toast carries it. The table scrolls sideways in its wrapper when it does not fit. While it does, the wrapper is in the tab order, so the arrow keys scroll it, and it is a region named by the table's `aria-label` or caption.

## Differences from Figma

- **Columns.** The Figma parts have fixed columns (Type 130, Amount, Factor and Emissions 150, Source 220, Activity fills). In code the caller sets the widths.
- **Column gap.** Figma puts a 24 gap between cells. In a table it is 12 of padding on each side of a cell, 16 at the two ends of the row. The sum is the same.
- **Row fill.** A Figma row has no fill. `table.row.bg` and `table.header.bg` point at `color.interactive.item.bg`, which is transparent: no role says "no fill".
- **The line over the total row.** In Figma the last row keeps its line and the total row adds a strong one. In code the strong line replaces the line of the last row.
- **Expanded details.** The detail of an expanded row has the Figma padding (8 on top, 16 on the other sides). Its content, the inputs and the result line, is the caller's.

## Not in Figma

- **`striped`**, from `color.surface.default.subtle`.
- **`selected`**, from `color.interactive.item.bg-selected`.
- **`numeric`**: right-aligned, tabular figures.
- **`Table.Empty`**: the "no rows" line, from `color.content.default.secondary`.
- **`secondary` and `Table.RowHeader`** are how the code names what Figma draws as the Source text and the Activity cell.
