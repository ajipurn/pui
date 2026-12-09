import { AgentOrchestrator } from "@/components/pui/blocks/agent-orchestrator/agent-orchestrator";

/** The block plays its sample run; the wrapper matches the docs preview's widest frame. */
export function AgentOrchestratorDemo() {
  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <AgentOrchestrator />
    </div>
  );
}
