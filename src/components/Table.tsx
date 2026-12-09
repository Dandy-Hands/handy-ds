// No Base UI table primitive (@base-ui/react 1.8.0). Spec: docs/component-specs/table/spec.md
import { type ComponentProps, type ReactNode, useEffect, useRef, useState } from 'react';
import { Checkbox } from './Checkbox.tsx';
import './base.css';
import './shimmer.css';
import './Table.css';

export interface TableRow {
  id: string;
}

export interface TableSort {
  key: string;
  direction: 'ascending' | 'descending';
}

export interface TableColumn<Row extends TableRow = TableRow> {
  /** The row property that the column shows and sorts by. */
  key: string;
  header: ReactNode;
  /** Cell content. Default: `row[key]`. */
  cell?: (row: Row) => ReactNode;
  sortable?: boolean;
  align?: 'start' | 'end';
  /** Digits of equal width. */
  tabular?: boolean;
}

export interface TableProps<Row extends TableRow = TableRow> extends Omit<ComponentProps<'table'>, 'children' | 'style'> {
  rows: Row[];
  columns: TableColumn<Row>[];
  /** Given (also `null`): the app sorts the rows. */
  sort?: TableSort | null;
  defaultSort?: TableSort | null;
  onSortChange?: (sort: TableSort) => void;
  selectable?: boolean;
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (selected: string[]) => void;
  loading?: boolean;
  empty?: ReactNode;
  striped?: boolean;
}

const value = (row: TableRow, key: string) => (row as unknown as Record<string, unknown>)[key];
const blank = (v: unknown) => v == null || v === '';

function sortRows<Row extends TableRow>(rows: Row[], { key, direction }: TableSort) {
  const sign = direction === 'ascending' ? 1 : -1;
  return [...rows].sort((rowA, rowB) => {
    const a = value(rowA, key);
    const b = value(rowB, key);
    if (blank(a) || blank(b)) return Number(blank(a)) - Number(blank(b)); // empty last, both directions
    if (typeof a === 'number' && typeof b === 'number') return sign * (a - b);
    return sign * String(a).localeCompare(String(b), undefined, { numeric: true });
  });
}

export function Table<Row extends TableRow>({
  rows,
  columns,
  sort,
  defaultSort = null,
  onSortChange,
  selectable = false,
  selected,
  defaultSelected = [],
  onSelectedChange,
  loading = false,
  empty = 'No data',
  striped = false,
  className,
  ...props
}: TableProps<Row>) {
  const [ownSort, setOwnSort] = useState(defaultSort);
  const [ownSelected, setOwnSelected] = useState(defaultSelected);
  const activeSort = sort === undefined ? ownSort : sort;
  const picked = new Set(selected ?? ownSelected);
  const shown = sort === undefined && activeSort ? sortRows(rows, activeSort) : rows;
  const pickedShown = rows.filter((row) => picked.has(row.id)).length;
  const span = columns.length + (selectable ? 1 : 0);

  const toggleSort = (key: string) => {
    const direction = activeSort?.key === key && activeSort.direction === 'ascending' ? 'descending' : 'ascending';
    const next: TableSort = { key, direction };
    setOwnSort(next);
    onSortChange?.(next);
  };

  // Changes only the given ids, so selections on other pages stay.
  const select = (ids: string[], on: boolean) => {
    const next = new Set(picked);
    for (const id of ids) {
      if (on) next.add(id);
      else next.delete(id);
    }
    setOwnSelected([...next]);
    onSelectedChange?.([...next]);
  };

  const scroller = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  useEffect(() => {
    const el = scroller.current!;
    const observer = new ResizeObserver(() => setOverflows(el.scrollWidth > el.clientWidth));
    observer.observe(el);
    observer.observe(el.firstElementChild!);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={scroller}
      className="hds-table-scroll"
      {...(overflows && {
        role: 'region',
        tabIndex: 0,
        'aria-label': props['aria-label'],
        'aria-labelledby': props['aria-labelledby'],
      })}
    >
      <table
        data-striped={striped || undefined}
        aria-busy={loading || undefined}
        {...props}
        className={className ? `hds-table ${className}` : 'hds-table'}
      >
        <thead>
          <tr>
            {selectable && (
              <th className="hds-table__select">
                <Checkbox
                  aria-label="Select all rows"
                  disabled={loading || rows.length === 0}
                  checked={rows.length > 0 && pickedShown === rows.length}
                  indeterminate={pickedShown > 0 && pickedShown < rows.length}
                  onCheckedChange={(on) => select(rows.map((row) => row.id), on)}
                />
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                data-align={column.align}
                aria-sort={column.sortable ? (activeSort?.key === column.key ? activeSort.direction : 'none') : undefined}
              >
                {column.sortable ? (
                  <button type="button" onClick={() => toggleSort(column.key)}>
                    {column.header}
                  </button>
                ) : (
                  column.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            // Keeps the current row count, so the page does not jump on a reload.
            Array.from({ length: rows.length || 5 }, (_, i) => (
              <tr key={i} data-loading>
                {Array.from({ length: span }, (_, j) => {
                  const column = columns[j - (selectable ? 1 : 0)];
                  return (
                    <td key={j} className={column ? undefined : 'hds-table__select'} data-align={column?.align}>
                      <span
                        className="hds-shimmer"
                        {...(i === 0 && j === 0 ? { role: 'status', 'aria-label': 'Loading' } : { 'aria-hidden': true })}
                      />
                    </td>
                  );
                })}
              </tr>
            ))
          ) : shown.length === 0 ? (
            <tr>
              <td className="hds-table__message" colSpan={span}>
                {empty}
              </td>
            </tr>
          ) : (
            shown.map((row) => {
              const name = columns[0] && value(row, columns[0].key);
              return (
                <tr key={row.id} data-selected={(selectable && picked.has(row.id)) || undefined}>
                  {selectable && (
                    <td className="hds-table__select">
                      <Checkbox
                        aria-label={`Select ${typeof name === 'string' || typeof name === 'number' ? name : row.id}`}
                        checked={picked.has(row.id)}
                        onCheckedChange={(on) => select([row.id], on)}
                      />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td key={column.key} data-align={column.align} data-tabular={column.tabular || undefined}>
                      {column.cell ? column.cell(row) : (value(row, column.key) as ReactNode)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
