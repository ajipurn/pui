import type { CSSProperties } from "react";
import { Input } from "@/components/pui/input/input";
import { TagInput } from "@/components/pui/tag-input/tag-input";

const root: CSSProperties = { display: "grid", gap: 24, width: "min(560px, 100%)" };
const row: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12, alignItems: "start" };

/** Sizes on the control ramp: a small tag field lines up with a small input beside it, and an extra-small one shrinks its tags. */
export function Examples() {
  return (
    <div style={root}>
      <div style={row}>
        <Input size="sm" label="Deployment" placeholder="gpt-4o-prod" />
        <TagInput size="sm" label="Model names" defaultValue={["gpt-4o"]} />
      </div>
      <TagInput size="xs" label="Labels" defaultValue={["beta"]} />
    </div>
  );
}
