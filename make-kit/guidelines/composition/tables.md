# Tables

`Table` takes `rows` and `columns`. It does the markup, the sort buttons, row selection, and horizontal scroll. The app does the filter and the pages.

- Sort: set `sortable` on a column. If the app pages the rows, also give `sort` and `onSortChange`, and sort all the rows.
- Filter: put `SearchInput` or `Select` above the table.
- Multi-select: set `selectable`. The app shows the actions for the selected rows.
- Pagination: two `Button`s and a caption under the table. Give `Table` only the rows of one page.
- Loading: set `loading`. Do not add a spinner.

## Status badge

There is no Badge component. Show status as an icon and a word with a tone, in the column `cell`. Do not use color alone.

Status tones: `success` done, `warning` needs attention, `danger` failed, `info` in progress.

```tsx
import { useState } from 'react';
import { Button, Icon, Inline, SearchInput, Stack, Table, type TableSort, Text } from 'handy-ds';

const statuses = {
  sent: { label: 'Sent', icon: 'check_circle', tone: 'success' },
  review: { label: 'In review', icon: 'rate_review', tone: 'info' },
  late: { label: 'Late', icon: 'warning', tone: 'warning' },
  failed: { label: 'Failed', icon: 'error', tone: 'danger' },
} as const;

type Report = { id: string; name: string; status: keyof typeof statuses; pages: number };

const reports: Report[] = [
  { id: 'r1', name: 'March summary', status: 'sent', pages: 12 },
  { id: 'r2', name: 'April summary', status: 'review', pages: 9 },
  { id: 'r3', name: 'Safety audit', status: 'failed', pages: 41 },
  { id: 'r4', name: 'Budget forecast', status: 'late', pages: 7 },
  { id: 'r5', name: 'Staff survey', status: 'sent', pages: 23 },
  { id: 'r6', name: 'Site inspection', status: 'review', pages: 5 },
];

const pageSize = 4;

export default function TablesExample() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort>({ key: 'name', direction: 'ascending' });

  // The app filters, sorts and pages all the rows. Table shows the rows that it gets.
  const found = reports
    .filter((report) => report.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const key = sort.key as 'name' | 'pages';
      const order = String(a[key]).localeCompare(String(b[key]), undefined, { numeric: true });
      return sort.direction === 'ascending' ? order : -order;
    });
  const pages = Math.max(1, Math.ceil(found.length / pageSize));

  return (
    <Stack gap="300">
      <SearchInput
        aria-label="Filter reports"
        placeholder="Filter reports"
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setPage(0);
        }}
      />
      <div data-density="compact">
        <Table
          aria-label="Reports"
          rows={found.slice(page * pageSize, (page + 1) * pageSize)}
          empty="No reports match the filter"
          sort={sort}
          onSortChange={(next) => {
            setSort(next);
            setPage(0);
          }}
          selectable
          selected={selected}
          onSelectedChange={setSelected}
          columns={[
            { key: 'name', header: 'Report', sortable: true },
            {
              key: 'status',
              header: 'Status',
              cell: ({ status }) => (
                <Text variant="label" tone={statuses[status].tone} render={<span />}>
                  <Icon>{statuses[status].icon}</Icon> {statuses[status].label}
                </Text>
              ),
            },
            { key: 'pages', header: 'Pages', sortable: true, align: 'end', tabular: true },
          ]}
        />
      </div>
      <Inline gap="200">
        <Button variant="secondary" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
        <Button variant="secondary" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next</Button>
        <Text variant="caption" tone="muted">
          Page {page + 1} of {pages}. {selected.length} selected.
        </Text>
      </Inline>
    </Stack>
  );
}
```
