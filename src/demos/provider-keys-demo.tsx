import { useRef, useState } from "react";
import { ProviderKeys, type ProviderKey } from "@/components/pui/provider-keys/provider-keys";
import { sampleKey, workspaceKeys } from "./data/provider-keys";
import { simulateTest } from "./provider-keys-simulation";

const shield = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

/** The docs preview: the sample workspace, with every test simulated, at the card's widest frame. */
export function ProviderKeysDemo() {
  const [keys, setKeys] = useState<ProviderKey[]>(() => workspaceKeys());
  const latest = useRef(keys);
  latest.current = keys;
  return (
    <div style={{ display: "flex", width: "min(680px, 100%)" }}>
      <ProviderKeys
        keys={keys}
        onKeysChange={setKeys}
        onTest={(request) => simulateTest(request, latest.current.find((key) => key.provider === request.provider))}
        onSave={() => {}}
        onRemove={() => {}}
        sampleKey={sampleKey}
        description="Your own keys, encrypted at rest and only used by this workspace."
        footer={
          <>
            {shield}
            <span>Keys are encrypted with AES-256 and never written to logs.</span>
          </>
        }
      />
    </div>
  );
}
