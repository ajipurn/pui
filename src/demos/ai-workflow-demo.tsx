import { useState } from "react";
import { AiWorkflow, workflowFailingSteps } from "@/components/pui/ai-workflow/ai-workflow";
import { SegmentedControl } from "@/components/pui/ai-workflow/segmented-control";

const STATES = [
  { value: "passes", label: "Passes" },
  { value: "fails", label: "Fails" },
  { value: "loading", label: "Loading" },
  { value: "empty", label: "Empty" },
] as const;

type State = (typeof STATES)[number]["value"];

/** The docs preview: a preview-state switch over the card, which remounts for each state and autoplays a simulated run. */
export function AiWorkflowDemo() {
  const [state, setState] = useState<State>("passes");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: "min(744px, 100%)", fontSize: 15, lineHeight: "21px", letterSpacing: "-0.15px" }}>
      <SegmentedControl label="Preview state" options={[...STATES]} value={state} onChange={setState} />
      <AiWorkflow
        key={state}
        loading={state === "loading"}
        defaultSteps={state === "fails" ? workflowFailingSteps : state === "empty" ? [] : undefined}
      />
    </div>
  );
}
