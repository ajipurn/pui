import { useRef, useState } from "react";
import { AiWorkflow, type WorkflowStep } from "@/components/pui/ai-workflow/ai-workflow";
import { SegmentedControl, type Segment } from "@/components/pui/segmented-control/segmented-control";
import { WORKFLOW_CATALOG, WORKFLOW_DESCRIPTION, WORKFLOW_FAILING_STEPS, WORKFLOW_STEPS, WORKFLOW_TITLE } from "./data/ai-workflow";
import { useWorkflowSimulation } from "./ai-workflow-simulation";

const STATES: Segment<State>[] = [
  { value: "passes", label: "Passes" },
  { value: "fails", label: "Fails" },
  { value: "loading", label: "Loading" },
  { value: "empty", label: "Empty" },
];

type State = "passes" | "fails" | "loading" | "empty";

/** One preview state: the flow the card edits, and a simulated run that autoplays until someone presses inside the card. */
function Preview({ state }: { state: State }) {
  const [steps, setSteps] = useState<WorkflowStep[]>(() => (state === "fails" ? WORKFLOW_FAILING_STEPS : state === "empty" ? [] : WORKFLOW_STEPS));
  const root = useRef<HTMLDivElement>(null);
  const loading = state === "loading";
  const simulation = useWorkflowSimulation(steps, { root, enabled: !loading });
  return (
    <div ref={root} style={{ display: "flex", justifyContent: "center", width: "100%" }} onPointerDownCapture={simulation.stopAutoplay} onKeyDownCapture={simulation.stopAutoplay}>
      <AiWorkflow
        title={WORKFLOW_TITLE}
        description={WORKFLOW_DESCRIPTION}
        steps={steps}
        onStepsChange={setSteps}
        catalog={WORKFLOW_CATALOG}
        run={simulation.run}
        onRun={simulation.start}
        onStop={simulation.stop}
        onRetry={simulation.retry}
        loading={loading}
      />
    </div>
  );
}

/** The docs preview: a preview-state switch over the card, which remounts for each state and autoplays a simulated run. */
export function AiWorkflowDemo() {
  const [state, setState] = useState<State>("passes");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: "min(744px, 100%)", fontSize: "var(--pui-text-md)", lineHeight: "var(--pui-leading-compact)", letterSpacing: "-0.15px" }}>
      <SegmentedControl label="Preview state" options={STATES} value={state} onValueChange={setState} />
      <Preview key={state} state={state} />
    </div>
  );
}
