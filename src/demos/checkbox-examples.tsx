import { useState, type CSSProperties } from "react";
import { Checkbox } from "@/components/pui/checkbox/checkbox";

const root: CSSProperties = {
  display: "grid",
  gap: 24,
  width: "min(360px, 100%)",
  letterSpacing: "var(--pui-tracking-body)",
  lineHeight: "var(--pui-leading-compact)",
};
const group: CSSProperties = { display: "grid", justifyItems: "start" };
const nested: CSSProperties = { display: "grid", justifyItems: "start", paddingLeft: 24 };
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

const FILES = [
  { id: "brief", name: "Brief.pdf" },
  { id: "budget", name: "Budget.xlsx" },
  { id: "notes", name: "Notes.md" },
];

/** PUI Checkbox examples include the indeterminate prop, a boolean onCheckedChange, and rich labels. */
export function Examples() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set(["brief"]));
  const all = selected.size === FILES.length;
  const toggle = (id: string, on: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  return (
    <div style={root}>
      <div style={group}>
        <Checkbox
          label="Select all files"
          description={`${selected.size} of ${FILES.length} selected`}
          checked={all}
          indeterminate={selected.size > 0 && !all}
          onCheckedChange={(on) => setSelected(new Set(on ? FILES.map((file) => file.id) : []))}
        />
        <div style={nested}>
          {FILES.map((file) => (
            <Checkbox
              key={file.id}
              label={file.name}
              checked={selected.has(file.id)}
              onCheckedChange={(on) => toggle(file.id, on)}
            />
          ))}
        </div>
      </div>

      <div style={group}>
        <Checkbox
          defaultChecked
          label={
            <>
              Email me about <strong>mentions</strong>
            </>
          }
          description="A label can hold any content."
        />
        <Checkbox indeterminate disabled label="Mixed and disabled" />
      </div>
      <span style={caption}>indeterminate, boolean onCheckedChange, rich labels</span>
    </div>
  );
}
