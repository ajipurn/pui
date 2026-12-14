import { useRef, useState, type CSSProperties } from "react";
import { IconArchive, IconDownload, IconShare, IconTrash } from "@tabler/icons-react";
import { Checkbox } from "@/components/pui/checkbox/checkbox";
import { SelectionToolbar } from "@/components/pui/blocks/selection-toolbar/selection-toolbar";
import { FILES } from "./data/selection-toolbar";

const root: CSSProperties = { display: "grid", gap: 16, width: "min(520px, 100%)", lineHeight: "var(--pui-leading-compact)" };
const list: CSSProperties = { display: "grid", gap: 4, margin: 0, padding: 0, listStyle: "none" };
const slot: CSSProperties = { display: "flex", minHeight: "calc(var(--pui-control-height-sm) + 2 * var(--pui-space-1) + 2px)", justifyContent: "center" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };
const frame: CSSProperties = { display: "grid", gridTemplateColumns: "120px minmax(0, 1fr)", gap: 12, alignItems: "start" };
const rail: CSSProperties = {
  alignSelf: "stretch", minHeight: 180, border: "1px dashed var(--pui-border)", borderRadius: "var(--pui-radius-panel)",
  padding: 12, color: "var(--pui-text-muted)", fontSize: "var(--pui-text-xs)",
};
const panel: CSSProperties = {
  display: "grid", gap: 2, margin: 0, padding: 8, listStyle: "none", border: "1px solid var(--pui-border)",
  borderRadius: "var(--pui-radius-panel)", background: "var(--pui-surface)",
};

const MODELS = ["gpt-4.1", "gpt-4.1-mini", "o3", "o4-mini", "claude-sonnet-4", "gemini-2.5-pro"];

/** A table panel beside a sidebar: the floating, inverted bar centres under the panel, not the window. */
function FloatingOverTable() {
  const tableRef = useRef<HTMLUListElement>(null);
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const toggle = (id: string, on: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const clear = () => setSelected(new Set());
  return (
    <div style={frame}>
      <div style={rail} aria-hidden="true">Sidebar</div>
      <ul ref={tableRef} style={panel} aria-label="Models" data-testid="st-table">
        {MODELS.map((id) => (
          <li key={id}>
            <Checkbox label={id} checked={selected.has(id)} onCheckedChange={(on) => toggle(id, on)} />
          </li>
        ))}
      </ul>
      <SelectionToolbar
        placement="floating"
        anchor={tableRef}
        appearance="inverted"
        count={selected.size}
        noun="model"
        onClear={clear}
        actions={[
          { label: "Disable", icon: <IconArchive aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onClick: clear },
          { label: "Delete", icon: <IconTrash aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onClick: clear, destructive: true },
        ]}
      />
    </div>
  );
}

/**
 * A file list that starts with nothing selected (the bar stays away), a bar with a large count and long action labels at md,
 * and a table panel whose floating bar centres under it.
 */
export function Examples() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const toggle = (id: string, on: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const clear = () => setSelected(new Set());
  return (
    <div style={root}>
      <p style={caption}>Nothing is selected yet, so the bar is hidden. Check a file to bring it in.</p>
      <ul style={list} aria-label="Files">
        {FILES.map((file) => (
          <li key={file.id}>
            <Checkbox
              label={file.name}
              description={file.meta}
              checked={selected.has(file.id)}
              onCheckedChange={(on) => toggle(file.id, on)}
            />
          </li>
        ))}
      </ul>
      <div style={slot}>
        <SelectionToolbar
          count={selected.size}
          noun="file"
          onClear={clear}
          actions={[
            { label: "Download", icon: <IconDownload aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onClick: clear },
            { label: "Share", icon: <IconShare aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onClick: clear },
            { label: "Delete forever", icon: <IconTrash aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onClick: clear, destructive: true },
          ]}
        />
      </div>
      <p style={caption}>A large count and long action labels, at md.</p>
      <div style={slot}>
        <SelectionToolbar
          size="md"
          count={12480}
          noun="invoice"
          onClear={() => {}}
          actions={[
            { label: "Export to accounting software", onClick: () => {} },
            { label: "Mark as paid", onClick: () => {} },
            { label: "Void", onClick: () => {}, destructive: true },
          ]}
        />
      </div>
      <p style={caption}>Floating: check a model and the dark bar docks at the foot of the window, centred under the table.</p>
      <FloatingOverTable />
    </div>
  );
}
