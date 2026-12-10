import { type ReactNode } from "react";
import type { AgentActivity, AgentRunStatus, AgentStep } from "./types";
export type AgentScenarioId = "coding" | "research";
/**
 * The scripted runs behind the preview. Returns every AgentStatus prop for a run plus replay(). Nothing runs for
 * real: approvals, pushes, searches and Open run only update local state and say so through notice.
 */
export declare function useAgentRunSimulation({ scenarioId, startDelay }?: {
    scenarioId?: AgentScenarioId;
    startDelay?: number;
}): {
    agent: {
        name: string;
        mark: ReactNode;
    };
    onPause: () => void;
    onResume: () => void;
    onStop: () => void;
    onApprove: () => void;
    onDeny: () => void;
    onRetry: () => void;
    onOpenRun: () => void;
    /** Starts the run over after a short Ready. */
    replay: () => void;
    status: AgentRunStatus;
    activity?: AgentActivity;
    steps: AgentStep[];
    startedAt?: number;
    notice?: string;
};
