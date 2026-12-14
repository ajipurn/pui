import { useState, type CSSProperties } from "react";
import { ProviderConnection } from "@/components/pui/blocks/provider-connection/provider-connection";
import { KINDS, PRICING, sampleTest } from "./data/provider-connection";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(640px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

/** A new connection on a card: pick a kind, fill its fields, load the models, save. A key containing "wrong" fails the test. */
export function ProviderConnectionDemo() {
  const [status, setStatus] = useState("");
  return (
    <div style={root}>
      <ProviderConnection
        kinds={KINDS}
        defaultKind="openai"
        extraFields={[PRICING]}
        onTest={sampleTest}
        onSave={async (draft) => {
          await new Promise((resolve) => setTimeout(resolve, 700));
          setStatus(`Saved ${draft.name}: ${draft.kind}, ${draft.models.length} models, ${draft.enabled ? "enabled" : "disabled"}.`);
        }}
        onCancel={() => setStatus("Cancelled.")}
      />
      <p style={caption} role="status">{status}</p>
    </div>
  );
}
