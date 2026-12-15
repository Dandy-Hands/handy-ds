# Table

## Usage

Table shows records in columns, with sort and row selection. Use it when the user compares records across columns; do not use it for layout or a one-column list. Page and filter the data in your code, because Table shows the rows that you give it.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `{ id: string, ... }[]` | | One object for each row; `id` must be unique. |
| `columns` | `TableColumn[]` | | The columns, in order (see the next table). |
| `sort` | `{ key, direction } \| null` | | Give this when your code sorts the rows; Table then does not move them. `direction` is `"ascending"` (low to high) or `"descending"` (high to low). |
| `defaultSort` | `{ key, direction } \| null` | `null` | The first sort when Table sorts the rows. |
| `onSortChange` | `(sort) => void` | | Runs on a click on a sortable header. |
| `selectable` | `boolean` | `false` | Adds a checkbox to each row and to the header. |
| `selected` | `string[]` | | The ids of the selected rows (controlled). |
| `defaultSelected` | `string[]` | `[]` | The ids selected at the start. |
| `onSelectedChange` | `(selected: string[]) => void` | | Runs on a checkbox change; the header checkbox changes only the visible rows. |
| `loading` | `boolean` | `false` | Shows placeholder rows while the data loads. |
| `empty` | `ReactNode` | `"No data"` | The content for zero rows. |
| `striped` | `boolean` | `false` | Gives every second row a different background. |
| `aria-label` | `string` | | The name of the table for screen readers; give this or `aria-labelledby`. |

`id`, `className`, `ref`, and other `aria-*` and `data-*` attributes are also accepted.

### Column

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | | The row property that the column shows and sorts by. |
| `header` | `ReactNode` | | The header content. |
| `cell` | `(row) => ReactNode` | `row[key]` | The cell content; it can read many row properties. |
| `sortable` | `boolean` | `false` | Makes the header a sort button. |
| `align` | `"start" \| "end"` | `"start"` | `"start"` for text; `"end"` for numbers and actions. |
| `tabular` | `boolean` | `false` | Gives all digits the same width. |

## Examples

```tsx
<Table
  aria-label="Customers"
  rows={people}
  columns={[
    { key: 'name', header: 'Name', sortable: true,
      cell: (row) => (
        <Stack gap="050">
          <Text>{row.name}</Text>
          <Text variant="caption">{row.plan}</Text>
        </Stack>
      ) },
    { key: 'seats', header: 'Seats', sortable: true, align: 'end', tabular: true },
  ]}
/>
```

Selection, with sort and pages in your code:

```tsx
<Table
  aria-label="Customers"
  rows={sorted.slice(page * 20, (page + 1) * 20)}
  columns={columns}
  sort={sort}
  onSortChange={setSort}
  selectable
  selected={selected}
  onSelectedChange={setSelected}
/>
```

## Contexts

`on-primary` and `on-secondary`.
