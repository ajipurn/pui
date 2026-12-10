import type { AgentRunState, RunScript } from "./types";
/**
 * The hook behind the simulation. Plays a RunScript on one requestAnimationFrame clock that only ticks while
 * `running` is true and the tab is visible, and never while a change waits for a decision.
 */
export declare function useSimulatedRun(script: RunScript, options: {
    running: boolean;
}): {
    state: AgentRunState;
    start: () => void;
    restart: () => void;
    approve: () => void;
    reject: (reason: string) => void;
};
