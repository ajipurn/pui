import { useState } from "react";
import { AgentRun, type PullRequest } from "@/components/pui/blocks/agent-run/agent-run";
import { exampleDoneRun, exampleFailedRun, exampleFailedTask, exampleIdleRun, exampleIdleTask, exampleModel, exampleStartedRun, exampleTask } from "./data/agent-run";

const openPullRequest = () => new Promise<PullRequest>((resolve) => setTimeout(() => resolve({ number: 1207, url: "#" }), 700));

/**
 * A finished run with a long title and a deep path, a run that has not started (Start run hands it the first step), and
 * a run the provider failed (Run again starts it over; Start run fails it again).
 */
export function Examples() {
  const [run, setRun] = useState(exampleIdleRun);
  const [failed, setFailed] = useState(exampleFailedRun);
  return (
    <div style={{ display: "grid", gap: 12, width: "min(523.25px, 100%)" }}>
      <AgentRun task={exampleTask} model={exampleModel} run={exampleDoneRun} onOpenPullRequest={openPullRequest} />
      <AgentRun task={exampleIdleTask} model={exampleModel} run={run} onStart={() => setRun(exampleStartedRun)} onRestart={() => setRun(exampleIdleRun)} />
      <AgentRun task={exampleFailedTask} model={exampleModel} run={failed} onStart={() => setFailed(exampleFailedRun)} onRestart={() => setFailed(exampleIdleRun)} />
    </div>
  );
}
