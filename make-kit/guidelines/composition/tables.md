# Tables

`Table` gives style only. The app holds the sort, filter and selection state. There is no data grid or pagination component.

- Sort: put a `<button>` in the `th`. Set `aria-sort` on the sorted `th` only.
- Filter: put `SearchInput` or `Select` above the table.
- Multi-select: a `Checkbox` in the first column, each with an `aria-label`. The header checkbox takes `indeterminate`.
- Wide tables: wrap the table in a `div` with `overflow-x: auto`.
- Pagination: two `Button`s and a caption under the table.

## Status badge

There is no Badge component. Show status as an icon and a word with a tone. Do not use color alone.

```tsx
<Stack gap="300">
  <SearchInput aria-label="Filter reports" value={query} onValueChange={setQuery} />
  <div style={{ overflowX: 'auto' }} data-density="compact">
    <Table>
      <thead>
        <tr>
          <th><Checkbox aria-label="Select all" checked={allSelected} indeterminate={someSelected} onCheckedChange={selectAll} /></th>
          <th aria-sort="ascending"><button type="button" onClick={toggleSort}>Report</button></th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><Checkbox aria-label="Select March summary" /></td>
          <td>March summary</td>
          <td><Text variant="label" tone="success" render={<span />}><Icon>check_circle</Icon> Sent</Text></td>
        </tr>
      </tbody>
    </Table>
  </div>
</Stack>
```

Status tones: `success` done, `warning` needs attention, `danger` failed, `info` in progress.
