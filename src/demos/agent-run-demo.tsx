import { AgentRun } from "@/components/pui/blocks/agent-run/agent-run";

/** The block plays its own simulated run; the wrapper matches the docs preview's card width. */
export function AgentRunDemo() {
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <AgentRun />
    </div>
  );
}
