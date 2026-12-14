import { useState, type CSSProperties } from "react";
import { Button } from "@/components/pui/button/button";
import { NumberField } from "@/components/pui/number-field/number-field";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(420px, 100%)" };
const panel: CSSProperties = {
  display: "grid",
  gap: 10,
  padding: 16,
  border: "1px solid var(--pui-border)",
  borderRadius: "var(--pui-radius-panel)",
  background: "var(--pui-surface)",
};
const row: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, minWidth: 0 };
const name: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };
const body: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontFamily: "var(--pui-font-mono)", fontSize: "var(--pui-text-xs)", whiteSpace: "pre-wrap" };

/**
 * Model settings in a playground panel: each row names its setting on the left, so the fields hide their own labels.
 * Temperature and Max tokens may be left unset, in which case the request leaves them out and the model uses its
 * default; the first step on an unset field starts from a value that suits it.
 */
export function Examples() {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [maxTokens, setMaxTokens] = useState<number | null>(null);
  const [retries, setRetries] = useState(2);
  const request = {
    ...(temperature !== null && { temperature }),
    ...(maxTokens !== null && { max_tokens: maxTokens }),
    retries,
  };

  return (
    <div style={root}>
      <div style={panel}>
        <div style={row}>
          <span style={name} aria-hidden="true">Temperature</span>
          <NumberField
            label="Temperature"
            hideLabel
            size="sm"
            allowEmpty
            value={temperature}
            onValueChange={setTemperature}
            placeholder="Default"
            emptyStart={1}
            min={0}
            max={2}
            step={0.1}
          />
        </div>
        <div style={row}>
          <span style={name} aria-hidden="true">Max tokens</span>
          <NumberField
            label="Max tokens"
            hideLabel
            size="sm"
            allowEmpty
            value={maxTokens}
            onValueChange={setMaxTokens}
            placeholder="Default"
            emptyStart={4096}
            min={1}
            max={128000}
            largeStep={1024}
          />
        </div>
        <div style={row}>
          <span style={name} aria-hidden="true">Retries</span>
          <NumberField label="Retries" hideLabel size="sm" value={retries} onValueChange={setRetries} min={0} max={5} />
        </div>
      </div>
      <div style={row}>
        <pre style={body}>{JSON.stringify(request)}</pre>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setTemperature(null);
            setMaxTokens(null);
          }}
        >
          Use defaults
        </Button>
      </div>
    </div>
  );
}
