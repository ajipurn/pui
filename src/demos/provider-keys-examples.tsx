import { useRef, useState, type CSSProperties } from "react";
import { ProviderKeys, type ProviderKey, type ProviderKeysProps } from "@/components/pui/provider-keys/provider-keys";
import { TEAM_KEYS } from "./data/provider-keys";
import { simulateTest } from "./provider-keys-simulation";

const root: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 24, width: "min(520px, 100%)" };

/** A card fed by the simulated provider check, owning its own list. */
function Card({ initial, onSave = () => {}, ...props }: { initial: ProviderKey[]; onSave?: ProviderKeysProps["onSave"] } & Pick<ProviderKeysProps, "providers" | "title" | "description">) {
  const [keys, setKeys] = useState(initial);
  const latest = useRef(keys);
  latest.current = keys;
  return (
    <ProviderKeys
      keys={keys}
      onKeysChange={setKeys}
      onTest={(request) => simulateTest(request, latest.current.find((key) => key.provider === request.provider))}
      onSave={onSave}
      onRemove={() => {}}
      {...props}
    />
  );
}

/** A server that returns only the last four characters and a long rejection, then an empty workspace whose saves fail. */
export function Examples() {
  return (
    <div style={root}>
      <Card initial={TEAM_KEYS} providers={["openai", "xai", "anthropic"]} title="Team keys" description="Shared by everyone in Northwind Research." />
      <Card
        initial={[]}
        providers={["anthropic", "google"]}
        title="Personal keys"
        onSave={() => new Promise((_, reject) => setTimeout(() => reject(new Error("Personal keys are turned off for this workspace")), 600))}
      />
    </div>
  );
}
