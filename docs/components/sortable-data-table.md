# sortable-data-table: `DataTable` (new export)

`pui/sortable-data-table` now exports `DataTable`, a data grid for app lists, next to Arc's `SortableDataTable`. `SortableDataTable` is unchanged: same props, same rendering, still the uiarc preview.

`DataTable` is a separate export because it differs from `SortableDataTable` in role (`grid` with focusable rows, not `table` with a tab stop per control), in what a row click does (opens the row, or ticks it once something is ticked), in its column shape (`header` and `cell(row)`, not `label` and `render(value)`), and in its selection (a `Set` that keeps ids from other pages). One component with a switch for all four would branch on that switch in every handler. Both share Arc's checkbox, sort arrow, collator and CSS, so they look the same.

## Exports

```ts
import { DataTable, type DataTableColumn, type DataTableProps, type SortState, type SortValue } from "pui/sortable-data-table";
```

`SortState` is `{ key: string; direction: "asc" | "desc" }` (shared with `SortableDataTable`). `SortValue` is `string | number | boolean | Date | null | undefined`.

## `DataTable<T>` props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `columns` | `readonly DataTableColumn<T>[]` | required | See below. |
| `rows` | `readonly T[] \| undefined` | required | In the caller's order unless a `sortValue` column is sorted. `undefined` while loading. |
| `aria-label` | `string` | required | The grid's name. |
| `rowKey` | `(row: T) => string` | `row.id` | Required by the types when `T` has no `id`. |
| `rowLabel` | `(row: T) => string` | the row's text | What typing a row's first letters matches. |
| `loading` | `boolean` | `false` | With no rows: skeleton rows. With rows: they dim after 120 ms (`data-busy`). Sets `aria-busy`. |
| `skeletonRows` | `number` | `5` | |
| `empty` | `ReactNode` | "No rows to show" in the table's frame | Rendered alone (no headers) when there are no rows and nothing is loading. |
| `sort` | `SortState \| null` | uncontrolled | Controls the sort. |
| `defaultSort` | `SortState \| null` | `null` | Starting sort when uncontrolled. |
| `onSortChange` | `(sort: SortState) => void` | | Called on every header press. |
| `onRowAction` | `(row: T) => void` | | Click or Enter opens a row. With a selection, a click opens until a row is ticked, then ticks. Enter always opens. |
| `selectedKeys` | `ReadonlySet<string>` | | With `onSelectionChange`, adds the checkbox column. Ids not shown stay ticked. |
| `onSelectionChange` | `(keys: Set<string>) => void` | | Receives a new `Set`. The types require both or neither. |
| `canSelect` | `(row: T) => boolean` | every row | Rows it rejects get a disabled box and are skipped by ranges and select-all. They still open. |
| `className` | `string` | | On the outer frame. |

## `DataTableColumn<T>`

| Field | Type | Notes |
| --- | --- | --- |
| `key` | `string` | Column id, and `SortState.key`. |
| `header` | `ReactNode` | |
| `cell` | `(row: T) => ReactNode` | |
| `sortValue` | `(row: T) => SortValue` | Sorts here: text numeric-aware and case-insensitive, empty values (null, "", NaN, invalid dates) last both ways, ties in the given order. |
| `sortable` | `boolean` | The header sorts but rows stay as given (server sort). Cannot be combined with `sortValue` (type error). |
| `firstSort` | `"asc" \| "desc"` | First direction on press; the next press turns it over. Default `"asc"`. |
| `numeric` | `boolean` | Right-aligned, tabular numerals, header included. |
| `rowHeader` | `boolean` | The cell that names the row (`role="rowheader"`); first column by default. |
| `className` | `string` | On the column's header and cells. |

## Keyboard and pointer

- Rows are one tab stop (the last one focused). ↑/↓, Home, End move between rows; typing jumps to a row; ↑ from the first row reaches the header controls (←/→ between them, ↓ back to the rows).
- Enter opens a row (`onRowAction`), or ticks it when there is no row action. Space ticks.
- Shift-click (on a box, or on a row once a click there ticks) sets every row from the last one clicked the way the clicked one went. Shift+↑/↓ starts a range at the focused row, grows it, and shrinks it when heading back toward its start.
- Escape clears the rows shown and stops there (an enclosing dialog stays open) only when something shown is ticked. ⌘A or Ctrl+A ticks the rows shown. The header box ticks or clears the rows shown.
- Rows that open or tick can't be drag-selected (`user-select: none`), so values people copy belong in the row's detail.

## Usage

```tsx
const columns: DataTableColumn<Agent>[] = [
  { key: "name", header: "Name", cell: (a) => a.name, sortValue: (a) => a.name },
  { key: "runs", header: "Runs", numeric: true, firstSort: "desc", cell: (a) => a.runs, sortValue: (a) => a.runs },
];

<DataTable
  aria-label="Agents"
  columns={columns}
  rows={agents.data}
  loading={agents.isPending}
  rowLabel={(a) => a.name}
  onRowAction={(a) => navigate(`/agents/${a.id}`)}
  selectedKeys={selected}
  onSelectionChange={setSelected}
  empty={<Empty title="No agents yet" />}
/>
```

## For the template (moving off `src/ui/Table.tsx`)

- Rename per column: `id` → `key`. Per table: `selected` → `selectedKeys`, `onSelectedChange` → `onSelectionChange`. Directions: `"ascending"`/`"descending"` → `"asc"`/`"desc"` in `sort`, `defaultSort`, `onSortChange` and `firstSort`; the sort's `column` field is `key`. `lib/sortRows.ts` and `lib/rangeSelect.ts` are no longer needed by the table.
- Not ported: `stickyHeader` (no page uses it). Narrow screens (≤620px viewport) fold rows into two lines like Arc's table instead of scrolling sideways; in a narrow container on a wide screen the table scrolls sideways (min width 560px).
- Styling hooks: `tbody tr[data-key]`, `[data-selected]`, `[data-skeleton]`; the frame carries `aria-busy` and `data-busy`. There is no `table-actions` / `table-select` class; the look is Arc's on pui's size scale (40px header and footer, 48px rows, a `--pui-radius-panel` frame). Inside a template `Panel`, the frame's border may double the panel's; pass a `className` to drop it if so.
- Headers sort with a real `<button>` inside the `<th>`; a test that clicks the `<th>` element with a synthetic event must click the button.
- Behaviour is checked by `/tmp/scripts/sortable-data-table-grid-test.mjs`, a port of `src/ui/Table.test.tsx` (all 11 cases) plus keyboard navigation and the Examples section.
