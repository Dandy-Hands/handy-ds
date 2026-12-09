# Interview Guide: Table re-interview

- Status: complete
- Started: 2026-12-07
- Replaces: `interview-guide-2026-09-23.md` (retroactive, no user answers)

## 1. Scope

- [x] Q1: Does Table only style native markup, or does it take data (`columns`, `rows`) and render the markup?
  > "I like B, but I also want the cells to be in a cell render, so the agent can put whatever it needs to in the cells instead of just text."
- [x] Q2: Column `cell: (row) => ReactNode`. Optional, with `row[key]` as the default?
  > Accepted ("I'm good with that then"). Rules: the name is `cell`; it is optional; sort uses `row[key]`; each row needs a unique `id`; one cell can read many properties.
- [x] Q3: Which features does v1 have: row selection, pagination, filter?
  > Row selection is in v1: `selectable`, `selected`, `defaultSelected`, `onSelectedChange` (row `id` strings). The header checkbox changes only the visible rows. Pagination and filter are external controls: "only the display of the data that is given to the table is what the table is responsible for."
- [x] Q4: Sort with pagination: `sort` and `onSortChange`; when `sort` is given, the app sorts the rows?
  > Accepted: "I do, except also add a pagination control component to the component to-do list." `sort`, `defaultSort`, `onSortChange`.
- [x] Q5: Other members: `empty`, `loading`, `striped`, column `align`, built-in horizontal scroll?
  > "I like the align in. I think I would like also a tabular prop so that data that needs to be read with tabular characters, it can be toggled on for that." Column `align` and column `tabular` accepted. The other members and the omissions: "I agree."

## 2. Base UI props

Base UI 1.8.0 has no table primitive.

## 3. Extension props

## 4. Token mapping

Known defect in the old docs: they say striped rows read `surface/base`. The CSS reads `surface/sunken`.
