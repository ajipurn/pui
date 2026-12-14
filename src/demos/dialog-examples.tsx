import { useState, type CSSProperties } from "react";
import { Button } from "@/components/pui/button/button";
import { Checkbox } from "@/components/pui/checkbox/checkbox";
import { ConfirmDialog, Dialog, DialogContent } from "@/components/pui/dialog/dialog";
import { Input } from "@/components/pui/input/input";

const root: CSSProperties = { display: "grid", gap: 14, justifyItems: "center", width: "min(520px, 100%)", letterSpacing: "-0.15px", lineHeight: "var(--pui-leading-compact)" };
const row: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 12 };
const caption: CSSProperties = { minHeight: 18, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", textAlign: "center" };
const form: CSSProperties = { display: "grid", gap: 14 };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * What pui adds: DialogContent's `footer` and `width`, and ConfirmDialog with a sync, an async and a failing confirm.
 * Archive's confirmation has small buttons; Delete's keeps the default medium ones.
 */
export function Examples() {
  const [name, setName] = useState("Northwind launch");
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(name);
  const [deleting, setDeleting] = useState(false);
  const [archiving, setArchiving] = useState(false);
  const [fail, setFail] = useState(false);
  const [status, setStatus] = useState("");

  async function remove() {
    setStatus("Deleting…");
    await wait(1400);
    if (fail) {
      setStatus("Delete failed, so the dialog stayed open. Try again or cancel.");
      throw new Error("Delete failed");
    }
    setStatus(`Deleted ${name}.`);
  }

  return (
    <div style={root}>
      <div style={row}>
        <Button variant="secondary" onClick={() => { setDraft(name); setRenaming(true); }}>Rename</Button>
        <Button variant="secondary" onClick={() => setArchiving(true)}>Archive</Button>
        <Button variant="danger" onClick={() => setDeleting(true)}>Delete project</Button>
      </div>
      <Checkbox label="Make the next delete fail" checked={fail} onCheckedChange={setFail} />
      <p style={caption} role="status">{status}</p>

      <Dialog open={renaming} onOpenChange={setRenaming}>
        <DialogContent
          title="Rename project"
          description="The project URL changes with its name."
          width={400}
          footer={<>
            <Button variant="secondary" onClick={() => setRenaming(false)}>Cancel</Button>
            <Button disabled={!draft.trim()} onClick={() => { setName(draft.trim()); setStatus(`Renamed to ${draft.trim()}.`); setRenaming(false); }}>Save</Button>
          </>}
        >
          <form style={form} onSubmit={(event) => { event.preventDefault(); if (draft.trim()) { setName(draft.trim()); setRenaming(false); } }}>
            <Input label="Project name" value={draft} onChange={(event) => setDraft(event.target.value)} />
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={archiving}
        onOpenChange={setArchiving}
        title={`Archive ${name}?`}
        description="It leaves the project list. You can restore it from Archived."
        confirmLabel="Archive"
        size="sm"
        onConfirm={() => setStatus(`Archived ${name}.`)}
      />
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title={`Delete ${name}?`}
        description="Its files and history go for good. This cannot be undone."
        confirmLabel="Delete project"
        tone="danger"
        onConfirm={remove}
      />
    </div>
  );
}
