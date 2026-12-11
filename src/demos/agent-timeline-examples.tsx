import { AgentTimeline } from "@/components/pui/agent-timeline/agent-timeline";
import { triageRun } from "./data/agent-timeline";

/** A smaller finished run with a failed lookup, a long title and a very long agent name; Play replays it. */
export function Examples() {
  return (
    <div style={{ width: "min(560px, 100%)" }}>
      <AgentTimeline run={triageRun} speeds={[1, 2, 4]} />
    </div>
  );
}
