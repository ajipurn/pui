import { ProviderKeys } from "@/components/pui/provider-keys/provider-keys";

/** The docs preview: the sample workspace with every test simulated, at the card's widest frame. */
export function ProviderKeysDemo() {
  return (
    <div style={{ display: "flex", width: "min(680px, 100%)" }}>
      <ProviderKeys description="Your own keys, encrypted at rest and only used by this workspace." />
    </div>
  );
}
