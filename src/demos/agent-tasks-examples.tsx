import { useState } from "react";
import { AgentTasks, type AgentTask, type Filter, type StartRequest } from "@/components/pui/blocks/agent-tasks/agent-tasks";
import { exampleModels, exampleRepositories, exampleTasks, sampleModels, sampleRepositories } from "./data/agent-tasks";

/** A second team's tasks, held in plain state: the handlers change it the way an app's would. */
function SecondTeam() {
  const [tasks, setTasks] = useState<AgentTask[]>(() => exampleTasks(Date.now()));
  const [filter, setFilter] = useState<Filter>("all");
  const update = (id: string, change: Partial<AgentTask>) => setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, ...change } : t)));
  const start = ({ prompt, repo, branch, model }: StartRequest) =>
    setTasks((ts) => [{ id: `nw-${Date.now().toString(36)}`, title: prompt, repo, branch: `agent/${Date.now().toString(36)}`, baseBranch: branch, model, status: "queued", startedAt: Date.now() }, ...ts]);
  return (
    <AgentTasks
      tasks={tasks}
      repositories={exampleRepositories}
      models={exampleModels}
      filter={filter}
      onFilterChange={setFilter}
      onStart={start}
      onCancel={(t) => update(t.id, { status: "cancelled", finishedAt: Date.now() })}
      onRetry={(t) => update(t.id, { status: "queued", startedAt: Date.now(), finishedAt: undefined })}
      onArchive={(t) => setTasks((ts) => ts.filter((x) => x.id !== t.id))}
    />
  );
}

export function Examples() {
  return (
    <div style={{ display: "grid", gap: 24, justifyItems: "center", width: "min(784px, 100%)" }}>
      <div style={{ width: "min(560px, 100%)" }}>
        <SecondTeam />
      </div>
      <div style={{ width: "min(380px, 100%)" }}>
        <AgentTasks tasks={[]} repositories={sampleRepositories} models={sampleModels} onStart={() => {}} />
      </div>
    </div>
  );
}
