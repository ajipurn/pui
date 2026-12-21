# Data Grid

```tsx
import { DataGrid, type DataGridColumn } from "@/components/pui/data-grid/data-grid";

const columns: DataGridColumn[] = [
  { key: "account", label: "Account", pinned: true },
  { key: "seats", label: "Seats", type: "number" },
];

<DataGrid label="Renewals" columns={columns} maxHeight={440}
  defaultRows={[{ id: "a1", account: "Atlas", seats: 12 }]} />
```

Give each row a stable, unique string `id`. Use `rows` with `onRowsChange` to store edits in application state. Arrow keys move between cells. F2 opens an editable cell and Escape cancels the edit.

The grid renders the visible rows with a buffer of six rows on either side. Active cells and open editors stay mounted when you scroll away. Changing density updates the row height. Try the 10,000 rows in the Renewals preview.

In a select cell, Alt+Down opens the options. Arrow keys change the highlighted option and Enter accepts it. Escape closes the list first. A second Escape cancels the edit. The [shared option window](../ui-sdk.md) keeps long lists small and the highlighted option mounted.

Use Ctrl or Command with Z to undo an edit and add Shift to redo. Drag a column divider to resize. Escape or loss of window focus restores its original width.

Shift-click a row's checkbox to set every row from the last one you clicked to match it.

The status bar shows only when it has something to say: selection stats (`selectionStats`) or a `status` message.

## Read-only grids

A grid is read-only when no column is editable, when it has `rows` without `onRowsChange`, or when it has a `dataSource`. A read-only grid leaves out the fill handle and Undo/Redo. It hides the active-cell outline and the range highlight until someone uses the keyboard in it, so a grid used only for reading doesn't show a stray outline. The root carries `data-locked`.

## Rows without cell selection

Set `cellSelection={false}` for a grid of rows to read and tick. Nothing selects, marks or edits a cell: no wash, no outline, no lit column header or gutter, no selection stats, and a plain cursor. Editing turns off with it.

- ↑/↓, Page Up/Down, Home and End move between rows. The active row is outlined only while the grid is used from the keyboard, and moving it scrolls the grid only up or down.
- Space ticks the active row. Shift+Space ticks every row from the last one ticked. ⌘A or Ctrl+A ticks every row, and Escape clears them.
- ⌘C or Ctrl+C copies the active row.

The root carries `data-cell-selection="false"`, and the active row carries `data-active`.

```tsx
<DataGrid label="Renewals to review" columns={columns} rows={renewals} cellSelection={false} />
```

## Remote rows

Pass a stable `dataSource` for a read-only grid backed by a server. The grid requests blocks of 100 rows by default.

```tsx
import type { DataGridDataSource } from "@/components/pui/data-grid/data-grid";

const source: DataGridDataSource = {
  async getRows({ start, end, sort, filters, search, signal }) {
    const response = await fetch("/api/renewals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ start, end, sort, filters, search }),
      signal,
    });
    if (!response.ok) throw new Error("Could not load renewals");
    return response.json();
  },
};

<DataGrid label="Renewals" columns={columns} dataSource={source} maxHeight={440} />
```

Return `{ rows, rowCount }` for the requested query. The zero-based `start` is inclusive, `end` is exclusive and `rowCount` is the total matching count. Forward the abort signal so changing the query can cancel obsolete requests. A distant active row stays in the DOM without forcing the grid to fetch every block between it and the viewport.
