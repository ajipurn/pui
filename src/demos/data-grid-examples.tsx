import type { CSSProperties } from "react";
import { DataGrid } from "@/components/pui/data-grid/data-grid";
import { RENEWAL_COLUMNS, RENEWALS } from "./data-grid-data";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(640px, 100%)", minWidth: 0 };
const note: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

/** Nothing here edits, so the grid shows no fill handle, no undo and no status bar, and draws a cell only for the keyboard. */
const READ_ONLY = RENEWAL_COLUMNS.map((column) => ({ ...column, editable: false }));

/** A read-only grid, then a grid of rows to read and tick that selects no cell at all. */
export function Examples() {
  return (
    <div style={{ display: "grid", gap: 32 }}>
      <div style={root}>
        <p style={note}>
          A read-only grid. Tick rows with the boxes, and shift-click a second box to tick every row between.
        </p>
        <DataGrid label="Renewals, read-only" columns={READ_ONLY} rows={RENEWALS.slice(0, 12)} selectionStats={false}
          rowNumbers={false} totals={false} canDeleteRows={false} maxHeight={360} />
      </div>
      <div style={root}>
        <p style={note}>
          Rows to read and tick, with no cell selection. ↑/↓ move between rows, Space ticks the row, Shift+Space ticks
          back to the last one ticked, and ⌘C copies the row.
        </p>
        <DataGrid label="Renewals to review" columns={RENEWAL_COLUMNS} rows={RENEWALS.slice(0, 12)} cellSelection={false}
          rowNumbers={false} totals={false} canDeleteRows={false} maxHeight={360} />
      </div>
    </div>
  );
}
