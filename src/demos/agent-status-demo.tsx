import { useState } from "react";
import { AgentStatus } from "@/components/pui/agent-status/agent-status";
import { RotateCcwIcon } from "@/components/pui/agent-status/icons";
import { Button } from "@/components/pui/button/button";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import { useAgentRunSimulation, type AgentScenarioId } from "./agent-status-simulation";
import styles from "./agent-status-demo.module.css";

const SCENARIOS: { value: AgentScenarioId; label: string }[] = [
  { value: "coding", label: "Coding agent" },
  { value: "research", label: "Research agent" },
];

/** The docs preview: the simulated run on a stage, with a scenario switch and Replay below. */
export function AgentStatusDemo() {
  const [scenarioId, setScenarioId] = useState<AgentScenarioId>("coding");
  const { replay, ...run } = useAgentRunSimulation({ scenarioId });
  return (
    <div className={styles.demo} style={{ width: "min(521.625px, 100%)" }}>
      <div className={styles.stage}>
        <AgentStatus {...run} />
      </div>
      <div className={styles.controls}>
        <SegmentedControl label="Scenario" options={SCENARIOS} value={scenarioId} onValueChange={(value) => setScenarioId(value as AgentScenarioId)} />
        <Button variant="secondary" onClick={replay}>
          <RotateCcwIcon />
          Replay
        </Button>
      </div>
    </div>
  );
}
