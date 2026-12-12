import type { AgentRunStatus } from "./types";
/**
 * Milliseconds the run has been live. It leaves out time spent paused or failed, so it never jumps on resume, and
 * stops at endedAt (or the moment the run turned done or stopped). It ticks four times a second only while live.
 * Returns the run time and the run's own current time.
 */
export declare function useRunClock(status: AgentRunStatus, startedAt?: number | Date, endedAt?: number | Date): {
    runMs: number;
    at: number;
};
