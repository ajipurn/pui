import { AgentOrchestrator } from "@/components/pui/blocks/agent-orchestrator/agent-orchestrator";
import { simulatedRun } from "./agent-orchestrator-simulation";
import { exampleGoal, exampleLead, examplePlan, exampleRunScript, exampleWorkers } from "./data/agent-orchestrator";

const run = simulatedRun(exampleRunScript);

/** Two lanes with a long goal and a long worker name, waiting for Run; one lane at a time, so the second queues. */
export function Examples() {
  return (
    <div style={{ width: "min(560px, 100%)" }}>
      <AgentOrchestrator goal={exampleGoal} lead={exampleLead} workers={exampleWorkers} plan={examplePlan} run={run} defaultConcurrency={1} />
    </div>
  );
}
