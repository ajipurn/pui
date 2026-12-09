import { AgentTasks } from "@/components/pui/blocks/agent-tasks/agent-tasks";

/** The block is its own demo: with no props it simulates its runs. The wrapper matches the docs preview's widest frame. */
export function AgentTasksDemo() {
  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <AgentTasks />
    </div>
  );
}
