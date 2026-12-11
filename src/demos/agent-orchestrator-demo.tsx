import { AgentOrchestrator } from "@/components/pui/blocks/agent-orchestrator/agent-orchestrator";
import { simulatedRun } from "./agent-orchestrator-simulation";
import { sampleGoal, sampleLead, samplePlan, sampleRunScript, sampleWorkers } from "./data/agent-orchestrator";

const run = simulatedRun(sampleRunScript);

/** The simulation plays the sample run once the block scrolls into view; the wrapper matches the docs preview's widest frame. */
export function AgentOrchestratorDemo() {
  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <AgentOrchestrator goal={sampleGoal} lead={sampleLead} workers={sampleWorkers} plan={samplePlan} run={run} autoStart />
    </div>
  );
}
