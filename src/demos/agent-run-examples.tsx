import { useState } from "react";
import { AgentRun, type PullRequest } from "@/components/pui/blocks/agent-run/agent-run";
import { exampleDoneRun, exampleIdleRun, exampleIdleTask, exampleModel, exampleStartedRun, exampleTask } from "./data/agent-run";

const openPullRequest = () => new Promise<PullRequest>((resolve) => setTimeout(() => resolve({ number: 1207, url: "#" }), 700));

/** A finished run with a long title and a deep path, and a run that has not started: Start run hands it the first step. */
export function Examples() {
  const [run, setRun] = useState(exampleIdleRun);
  return (
    <div style={{ display: "grid", gap: 12, width: "min(523.25px, 100%)" }}>
      <AgentRun task={exampleTask} model={exampleModel} run={exampleDoneRun} onOpenPullRequest={openPullRequest} />
      <AgentRun task={exampleIdleTask} model={exampleModel} run={run} onStart={() => setRun(exampleStartedRun)} onRestart={() => setRun(exampleIdleRun)} />
    </div>
  );
}
