import { AgentTimeline } from "@/components/pui/agent-timeline/agent-timeline";
import { sampleRun } from "./data/agent-timeline";

/** The sample incident run, replaying; the wrapper matches the docs preview width. */
export function AgentTimelineDemo() {
  return (
    <div style={{ width: "min(744px, 100%)" }}>
      <AgentTimeline run={sampleRun} autoPlay />
    </div>
  );
}
