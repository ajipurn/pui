import { useState, type CSSProperties } from "react";
import { Button } from "@/components/pui/button/button";
import { DialogTrigger } from "@/components/pui/dialog/dialog";
import {
  ProviderConnectionDialog, type ConnectionDraft, type StoredConnection,
} from "@/components/pui/blocks/provider-connection/provider-connection";
import { KINDS, PRICING, STORED, sampleTest } from "./data/provider-connection";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(560px, 100%)" };
const list: CSSProperties = { display: "grid", gap: 8, margin: 0, padding: 0, listStyle: "none" };
const row: CSSProperties = {
  display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", border: "1px solid var(--pui-border)",
  borderRadius: "var(--pui-radius-panel)", background: "var(--pui-surface)", fontSize: "var(--pui-text-sm)",
};
const muted: CSSProperties = { color: "var(--pui-text-secondary)" };

/** The app's connections table: Edit opens a small dialog with stored secrets, Add a new one, and a save can be made to fail. */
export function Examples() {
  const [connections, setConnections] = useState(STORED);
  const [failNext, setFailNext] = useState(false);
  const [status, setStatus] = useState("");

  async function save(draft: ConnectionDraft, index?: number) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (failNext) {
      setFailNext(false);
      throw new Error("The server refused the change: a connection with this name already exists.");
    }
    const kept = index === undefined ? undefined : connections[index];
    const secrets = Object.fromEntries(KINDS.find((k) => k.id === draft.kind)!.fields
      .filter((field) => field.type === "secret" && (draft.keep.includes(field.id) || draft.values[field.id]))
      .map((field) => [field.id, draft.keep.includes(field.id) ? kept?.secrets?.[field.id] ?? "" : `…${String(draft.values[field.id]).slice(-4)}`]));
    const values = Object.fromEntries(Object.entries(draft.values).filter(([id]) => !(id in secrets)));
    const next: StoredConnection = { kind: draft.kind, name: draft.name, enabled: draft.enabled, values, secrets, models: draft.models };
    setConnections((old) => (index === undefined ? [...old, next] : old.map((c, i) => (i === index ? next : c))));
    setStatus(`Saved ${draft.name}.`);
  }

  return (
    <div style={root}>
      <ul style={list}>
        {connections.map((connection, index) => (
          <li key={connection.name + index} style={row}>
            <span style={{ fontWeight: 600 }}>{connection.name}</span>
            <span style={muted}>{KINDS.find((k) => k.id === connection.kind)?.label}</span>
            <span style={{ ...muted, marginInlineStart: "auto" }}>{connection.enabled ? "Enabled" : "Disabled"}</span>
            <ProviderConnectionDialog size="sm" kinds={KINDS} extraFields={[PRICING]} connection={connection}
              onTest={sampleTest} onSave={(draft) => save(draft, index)}
              trigger={<DialogTrigger asChild><Button variant="secondary" size="sm">Edit</Button></DialogTrigger>} />
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <ProviderConnectionDialog size="sm" kinds={KINDS} defaultKind="bedrock" extraFields={[PRICING]}
          onTest={sampleTest} onSave={(draft) => save(draft)}
          trigger={<DialogTrigger asChild><Button size="sm">Add connection</Button></DialogTrigger>} />
        <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "var(--pui-text-sm)" }}>
          <input type="checkbox" checked={failNext} onChange={(event) => setFailNext(event.target.checked)} />
          Make the next save fail
        </label>
      </div>
      <p style={{ ...muted, margin: 0, fontSize: "var(--pui-text-sm)" }} role="status">{status}</p>
    </div>
  );
}
