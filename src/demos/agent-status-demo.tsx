import { useState } from "react";
import { AgentStatus, useAgentRunSimulation, type AgentScenarioId } from "@/components/pui/agent-status/agent-status";
import { Button } from "@/components/pui/agent-status/button";
import { RotateCcwIcon } from "@/components/pui/agent-status/icons";
import { useReducedMotion } from "@/components/pui/agent-status/motion";
import { SegmentedControl } from "@/components/pui/agent-status/segmented-control";
import styles from "@/components/pui/agent-status/demo.module.css";

const SCENARIOS = [
  { value: "coding", label: "Coding agent" },
  { value: "research", label: "Research agent" },
] as const;

/** The docs preview: the simulated run on a stage, with a scenario switch and Replay below. */
export function AgentStatusDemo() {
  const [scenarioId, setScenarioId] = useState<AgentScenarioId>("coding");
  const { replay, ...run } = useAgentRunSimulation({ scenarioId });
  const reduced = useReducedMotion();
  return (
    <div className={styles.demo} style={{ width: "min(521.625px, 100%)" }}>
      <div className={styles.stage}>
        <AgentStatus {...run} />
      </div>
      <div className={styles.controls}>
        <SegmentedControl label="Scenario" options={SCENARIOS} value={scenarioId} onValueChange={setScenarioId} reduced={reduced} />
        <Button variant="secondary" onClick={replay}>
          <RotateCcwIcon />
          Replay
        </Button>
      </div>
    </div>
  );
}
