import { useState, type CSSProperties } from "react";
import { AiWorkflow, type WorkflowStep } from "@/components/pui/ai-workflow/ai-workflow";
import { BILLING_RUN, BILLING_STEPS, WORKFLOW_CATALOG } from "./data/ai-workflow";

const root: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 24, width: "min(520px, 100%)", fontSize: "var(--pui-text-md)", lineHeight: "var(--pui-leading-compact)", letterSpacing: "-0.15px" };

/** A read-only flow showing a run the app reported, then an empty flow that starts from the catalog. */
export function Examples() {
  const [draft, setDraft] = useState<WorkflowStep[]>([]);
  return (
    <div style={root}>
      <AiWorkflow title="Recover failed payments" description="Runs on every failed charge" defaultSteps={BILLING_STEPS} run={BILLING_RUN} editable={false} />
      <AiWorkflow title="New workflow" steps={draft} onStepsChange={setDraft} catalog={WORKFLOW_CATALOG} />
    </div>
  );
}
