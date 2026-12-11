import { AgentTasks } from "@/components/pui/blocks/agent-tasks/agent-tasks";
import { sampleModels, sampleRepositories } from "./data/agent-tasks";
import { useAgentTasksSimulation } from "./agent-tasks-simulation";

/** The preview's agents are simulated: the hook plays their runs and answers every action. The wrapper matches the docs preview's widest frame. */
export function AgentTasksDemo() {
  const simulation = useAgentTasksSimulation();
  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <AgentTasks repositories={sampleRepositories} models={sampleModels} {...simulation} />
    </div>
  );
}
