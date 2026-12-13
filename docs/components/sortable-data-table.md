# Sortable tables

`pui/sortable-data-table` provides a native table and a keyboard-navigable grid. Both use PUI checkboxes, common sorting rules and the same theme tokens.

## SortableDataTable

```tsx
import { SortableDataTable } from "pui/sortable-data-table";

<SortableDataTable
  caption="Storage by folder"
  rows={folders}
  rowKey="id"
  selectable
  defaultSort={{ key: "size", direction: "desc" }}
  columns={[
    { key: "name", label: "Folder" },
    { key: "size", label: "Storage", numeric: true, render: (value) => String(value) + " MB" },
  ]}
/>
```

The default export is `SortableDataTable`. Give each row a stable ID using a property key or `rowKey(row)` callback. Each column accepts `key`, `label`, `width`, `numeric`, `render(value, row)` and `sortable`. Sorting is enabled by default. `onSortChange` receives a new sort state. Use `emptyMessage` when there are no rows.

`selectable` enables row clicks, shift-click ranges, a select-all checkbox and the selection count. Set `itemName` to an object with `one` and `other` for custom count nouns. Pass an array of string IDs through `selectedKeys` and `onSelectionChange`, or use `defaultSelectedKeys` for initial selection. Interactions with controls inside cells stay local.

## DataTable

Use `DataTable` for row actions, keyboard navigation, asynchronous data and server sorting. Selection uses a set of string IDs that can include other pages.

### Imports

```ts
import { DataTable, type DataTableColumn, type DataTableProps, type SortState, type SortValue } from "pui/sortable-data-table";
```

`SortState` is `{ key: string; direction: "asc" | "desc" }` (shared with `SortableDataTable`). `SortValue` is `string | number | boolean | Date | null | undefined`.

### `DataTable<T>` props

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

### `DataTableColumn<T>`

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
| `pinned` | `boolean` | Stays at the start, after the checkbox column, while the table scrolls sideways. Pin leading columns only. |

### Keyboard and pointer

- Rows are one tab stop (the last one focused). ↑/↓, Home, End move between rows; typing jumps to a row; ↑ from the first row reaches the header controls (←/→ between them, ↓ back to the rows).
- Enter opens a row (`onRowAction`), or ticks it when there is no row action. Space ticks.
- Shift-click (on a box, or on a row once a click there ticks) sets every row from the last one clicked the way the clicked one went. Shift+↑/↓ starts a range at the focused row, grows it, and shrinks it when heading back toward its start.
- Escape clears the rows shown and stops there (an enclosing dialog stays open) only when something shown is ticked. ⌘A or Ctrl+A ticks the rows shown. The header box ticks or clears the rows shown.
- Rows that open or tick can't be drag-selected (`user-select: none`), so values people copy belong in the row's detail.

### Usage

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


## Theming and layout

The outer frames expose `data-slot="sortable-table"` and `data-slot="data-table"`. Both accept `className`. Use `--pui-table-min-width` to reserve space for columns and `--pui-table-row-height` to adjust row height. When the columns need more room, the frame scrolls horizontally. The grid exposes `tbody tr[data-key]`, `[data-selected]` and `[data-skeleton]`. Pinned cells carry `data-pinned`, the last one `data-pin-edge`, and it casts a shadow once the scroller scrolls (`data-scrolled`). The frame carries `aria-busy` and `data-busy` while refreshing stale rows.

`bun run check:ui` tests numeric sorting, partial selection, shift-click, keyboard selection and disabled rows.
