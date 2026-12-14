import { useRef, useState } from "react";
import { IconShieldCheck } from "@tabler/icons-react";
import { ProviderKeys, type ProviderKey } from "@/components/pui/provider-keys/provider-keys";
import { sampleKey, workspaceKeys } from "./data/provider-keys";
import { simulateTest } from "./provider-keys-simulation";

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
            <IconShieldCheck aria-hidden="true" />
            <span>Keys are encrypted with AES-256 and never written to logs.</span>
          </>
        }
      />
    </div>
  );
}
