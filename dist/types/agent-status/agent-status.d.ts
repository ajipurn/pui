import type { AgentStatusProps } from "./types";
export { useAgentRunSimulation, type AgentScenarioId } from "./simulation";
export type * from "./types";
/**
 * A compact live status pill for a running AI agent: the agent's mark in a live ring, the current activity and an
 * elapsed timer, opening in place into the latest steps and the run's controls. With no `status` it plays the
 * simulated coding run.
 */
export declare function AgentStatus(props: AgentStatusProps): import("react").JSX.Element;
