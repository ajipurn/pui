import { useState, type CSSProperties } from "react";
import { DataGrid, type DataGridRow } from "@/components/pui/data-grid/data-grid";
import { Icon } from "@/components/pui/data-grid/icons";
import { RENEWAL_COLUMNS, RENEWALS } from "./data-grid-data";

const stage: CSSProperties = { display: "grid", gap: 12, width: "min(522px, 100%)", fontSize: "var(--pui-text-md)", lineHeight: "var(--pui-leading-compact)", letterSpacing: "-0.01em" };
const header: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px 16px", height: "var(--pui-control-height-sm)", padding: "0 4px" };
const title: CSSProperties = { margin: 0, fontFamily: "var(--pui-font-display)", fontSize: "var(--pui-text-md)", fontWeight: 600, lineHeight: "var(--pui-leading-tight)", letterSpacing: "-0.01em" };
const reset = (on: boolean): CSSProperties => ({
  display: "flex",
  flex: "none",
  alignItems: "center",
  gap: 6,
  height: "var(--pui-control-height-sm)",
  minHeight: "var(--pui-control-height-sm)",
  padding: "0 14px",
  border: 0,
  borderRadius: "var(--pui-radius-sm)",
  background: "none",
  boxShadow: "inset 0 0 0 1px light-dark(oklch(0.935 0 0), oklch(0.29 0 0))",
  color: "light-dark(oklch(0.46 0 0), oklch(0.77 0 0))",
  font: "inherit",
  fontSize: "var(--pui-text-sm)",
  fontWeight: 500,
  lineHeight: "var(--pui-leading-compact)",
  letterSpacing: "inherit",
  opacity: on ? 1 : 0.45,
  cursor: on ? "pointer" : "default",
  transition: "opacity 150ms cubic-bezier(0.22, 1, 0.36, 1)",
});

export function DataGridDemo() {
  const [rows, setRows] = useState<DataGridRow[]>(RENEWALS);
  const [version, setVersion] = useState(0);
  const [dirty, setDirty] = useState(false);

  return (
    <section data-dg-stage="" style={stage} aria-labelledby="data-grid-title">
      <div style={header}>
        <h3 id="data-grid-title" style={title}>
          Renewals
        </h3>
        <button
          type="button"
          data-dg-reset=""
          style={reset(dirty)}
          disabled={!dirty}
          onClick={() => {
            setRows(RENEWALS);
            setVersion((v) => v + 1);
            setDirty(false);
          }}
        >
          <Icon name="rotate-ccw" />
          Reset
        </button>
      </div>
      <DataGrid
        key={version}
        label="Renewals"
        columns={RENEWAL_COLUMNS}
        rows={rows}
        onRowsChange={(next) => {
          setRows(next);
          setDirty(true);
        }}
        maxHeight={440}
        exportFormats={["csv", "xlsx"]}
      />
    </section>
  );
}
