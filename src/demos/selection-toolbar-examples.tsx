import { useState, type CSSProperties } from "react";
import { Download, Share2, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/pui/checkbox/checkbox";
import { SelectionToolbar } from "@/components/pui/blocks/selection-toolbar/selection-toolbar";
import { FILES } from "./data/selection-toolbar";

const root: CSSProperties = { display: "grid", gap: 16, width: "min(520px, 100%)", lineHeight: 1.4 };
const list: CSSProperties = { display: "grid", gap: 4, margin: 0, padding: 0, listStyle: "none" };
const slot: CSSProperties = { display: "flex", minHeight: "calc(var(--pui-control-height-sm) + 2 * var(--pui-space-1) + 2px)", justifyContent: "center" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

/** A file list that starts with nothing selected (the bar stays away), then a bar with a large count and long action labels. */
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
            { label: "Download", icon: <Download size={16} strokeWidth={1.75} />, onClick: clear },
            { label: "Share", icon: <Share2 size={16} strokeWidth={1.75} />, onClick: clear },
            { label: "Delete forever", icon: <Trash2 size={16} strokeWidth={1.75} />, onClick: clear, destructive: true },
          ]}
        />
      </div>
      <p style={caption}>A large count and long action labels.</p>
      <div style={slot}>
        <SelectionToolbar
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
    </div>
  );
}
