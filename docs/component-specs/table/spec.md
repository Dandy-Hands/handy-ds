# Internal Spec: Table

Status:
- spec: reviewed
- code: built
- figma: pending
- docs: pending

- Date: 2026-12-07
- Interview: `interview-guide-2026-12-07.md` (replaces the 2026-09-23 spec)
- Base UI version documented from: `@base-ui/react` 1.8.0 (no table primitive)

## Description

Table shows rows of records in columns. The caller gives data (`rows`, `columns`), and Table renders the markup, the sort, and the row selection. It replaces the styled `<table>` with caller-written markup. No backward compatibility.

## Usage

- Do use Table for records that the user compares across columns.
- Do not use it for a layout or a one-column list.
- Do page and filter the data outside Table. Table shows the rows that it gets.
- Do give an `aria-label` or `aria-labelledby`.

## Base UI API

No Base UI primitive. Native `<table>` markup. The checkbox is the library `Checkbox`.

| Native member | Decision |
| --- | --- |
| `id`, `aria-*`, `data-*`, `ref` | Passed to `<table>`. |
| `className` | Passed to `<table>`. |
| `children`, `style` | Omitted. |

## Extension API

```ts
type TableRow = { id: string };
type TableSort = { key: string; direction: 'ascending' | 'descending' };
type TableColumn<Row> = {
  key: string;
  header: ReactNode;
  cell?: (row: Row) => ReactNode;
  sortable?: boolean;
  align?: 'start' | 'end';
  tabular?: boolean;
};
```

| Prop | Type | Default |
| --- | --- | --- |
| `rows` | `Row[]` | required |
| `columns` | `TableColumn<Row>[]` | required |
| `sort` | `TableSort \| null` | none |
| `defaultSort` | `TableSort \| null` | `null` |
| `onSortChange` | `(sort: TableSort) => void` | none |
| `selectable` | `boolean` | `false` |
| `selected` | `string[]` | none |
| `defaultSelected` | `string[]` | `[]` |
| `onSelectedChange` | `(selected: string[]) => void` | none |
| `loading` | `boolean` | `false` |
| `empty` | `ReactNode` | `"No data"` |
| `striped` | `boolean` | `false` |

### Behavior

- `cell` is optional. Without it, the cell shows `row[key]`.
- A sort button click sets `ascending`. A second click on the same column sets `descending`. There is no click back to unsorted.
- `sort` not given: Table sorts a copy of `rows` by `row[key]`. Numbers sort as numbers. Other values use `localeCompare` with `numeric: true`. Empty values go last in the two directions.
- `sort` given (also `null`): Table shows the arrow and reports the click. It does not move rows.
- The `th` of a sortable column has `aria-sort`.
- The header checkbox selects or clears the visible rows only. It keeps other ids in `selected`. It shows the mixed state for a partial selection.
- Checkbox names: "Select all rows", and "Select {first column value}" (`row.id` if that value is not a string or number).
- `loading`: shimmer rows replace the rows, with one placeholder in each cell. The row count is `rows.length`, or 5 when there are no rows. The table has `aria-busy`. (Changed 2026-12-07: no spinner.)
- Zero rows and not loading: one full-width body row shows `empty`.
- Table has its own horizontal scroll container. While the content overflows, the container is a focusable region with the table name.

### Left out

Sticky header, column width, column resize, row click, built-in pagination, built-in filter. `Pagination` is a separate component on the to-do list.

## Token mapping

Claude's call. All names start with `hds/sem/`.

| Part | Tokens |
| --- | --- |
| Row ground | transparent, so the parent surface shows |
| Striped even rows | `color/surface/sunken/bg` |
| Row hover | `color/action/tertiary/hover/bg` |
| Selected row | `color/action/tertiary/selected/bg` |
| Row lines | `border/divider`, `color/graphic/divider/default` |
| Header underline | `border/divider`, `color/graphic/divider/strong` |
| Header text | `color/content/default/fg`, `typography/label/{family,weight,tracking}`, `typography/label/{size,leading}/md` |
| Cell text | `color/content/default/fg`, `typography/body/{family,weight,tracking}`, `typography/body/{size,leading}/md` |
| Loading placeholder | `radius/indicator`, `color/graphic/divider/default`, `color/surface/raised/bg` (shared `shimmer.css`) |
| Empty text | `color/content/muted/fg` |
| Cell padding | `measure/space/200` block, `measure/space/300` inline |
| Sort button | `color/action/tertiary/{default,hover,active}/bg`; focus ring inset |

`tabular` uses `font-variant-numeric: tabular-nums`. The sort arrows are `::after` content.

## Notes for the code step

- Update `docs/rules.md` (the Table row), `docs-site/src/Showcase.tsx`, `docs-site/src/theme-tool/Preview.tsx`, and `src/components/render.test.ts`.
- Add `e2e/table.spec.ts` (sort and selection).
