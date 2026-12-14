import { useState, type CSSProperties } from "react";
import { IconDownload, IconTrash } from "@tabler/icons-react";
import { Button } from "@/components/pui/button/button";
import { ConfirmDialog } from "@/components/pui/dialog/dialog";
import { Drawer, DrawerContent, useDrawerItem } from "@/components/pui/drawer/drawer";

type Recording = { id: string; name: string; source: string; length: string; size: string; created: string };

const RECORDINGS: Recording[] = [
  { id: "r1", name: "Weekly sync", source: "Upload", length: "42:18", size: "38.4 MB", created: "Oct 14, 09:02" },
  { id: "r2", name: "Customer call: Northwind", source: "Microphone", length: "17:45", size: "16.1 MB", created: "Oct 13, 15:30" },
  { id: "r3", name: "Design review", source: "Upload", length: "58:03", size: "52.9 MB", created: "Oct 12, 11:15" },
];

const root: CSSProperties = { display: "grid", gap: 12, width: "min(460px, 100%)", letterSpacing: "-0.15px", lineHeight: "var(--pui-leading-compact)" };
const list: CSSProperties = { display: "grid", margin: 0, padding: 4, border: "1px solid var(--pui-border)", borderRadius: "var(--pui-radius-panel)", background: "var(--pui-surface)", listStyle: "none" };
const rowStyle: CSSProperties = { display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "10px 12px", border: 0, borderRadius: "max(0px, var(--pui-radius-panel) - 5px)", background: "transparent", color: "var(--pui-foreground)", font: "inherit", fontSize: "var(--pui-text-sm)", letterSpacing: "inherit", textAlign: "left", cursor: "pointer" };
const meta: CSSProperties = { color: "var(--pui-text-secondary)", fontVariantNumeric: "tabular-nums" };
const caption: CSSProperties = { minHeight: 18, margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", textAlign: "center" };
const facts: CSSProperties = { display: "grid", gap: 12, margin: 0 };
const fact: CSSProperties = { display: "flex", justifyContent: "space-between", gap: 16 };

/**
 * What pui adds: a drawer opened from state (a row, no DrawerTrigger) that hands focus back to the row when it closes,
 * `width` for a wider sheet, and `actions` in the header, here with a ConfirmDialog stacked on top.
 */
export function Examples() {
  const [recordings, setRecordings] = useState(RECORDINGS);
  const [selected, setSelected] = useState<Recording | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [status, setStatus] = useState("");
  const shown = useDrawerItem(selected);

  return (
    <div style={root}>
      <ul style={list}>
        {recordings.map((recording) => (
          <li key={recording.id}>
            <button type="button" style={rowStyle} onClick={() => setSelected(recording)}>
              <span>{recording.name}</span>
              <span style={meta}>{recording.length}</span>
            </button>
          </li>
        ))}
      </ul>
      <p style={caption} role="status">{status}</p>

      <Drawer open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DrawerContent
          title={shown?.name ?? "Recording"}
          description={shown ? `${shown.source} · ${shown.length} · ${shown.size}` : undefined}
          width="36rem"
          actions={<>
            <Button size="sm" variant="ghost" onClick={() => setStatus(`Downloading ${shown?.name}…`)}><IconDownload size={15} aria-hidden="true" />Download</Button>
            <Button size="sm" variant="ghost" onClick={() => setDeleting(true)}><IconTrash size={15} aria-hidden="true" />Delete</Button>
          </>}
        >
          {shown ? (
            <dl style={facts}>
              {[["Source", shown.source], ["Length", shown.length], ["Size", shown.size], ["Created", shown.created]].map(([term, value]) => (
                <div key={term} style={fact}><dt style={meta}>{term}</dt><dd style={{ margin: 0, fontWeight: 500 }}>{value}</dd></div>
              ))}
            </dl>
          ) : null}
          {shown ? (
            <ConfirmDialog
              open={deleting}
              onOpenChange={setDeleting}
              title={`Delete ${shown.name}?`}
              description="Its audio and transcripts go for good."
              confirmLabel="Delete recording"
              tone="danger"
              onConfirm={async () => {
                await new Promise((resolve) => setTimeout(resolve, 900));
                setRecordings((all) => all.filter((recording) => recording.id !== shown.id));
                setStatus(`Deleted ${shown.name}.`);
                setSelected(null);
              }}
            />
          ) : null}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
