import "../lib/pui-foundation.css";
import type { AgentStatusProps } from "./types";
export type * from "./types";
/**
 * A compact live status pill for a running AI agent: the agent's mark in a live ring, the current activity and an
 * elapsed timer, opening in place into the latest steps and the run's controls. The app reports the run through
 * props; every control calls back.
 */
export declare function AgentStatus(props: AgentStatusProps): import("react").JSX.Element;
