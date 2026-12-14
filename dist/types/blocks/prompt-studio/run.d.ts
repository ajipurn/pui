import { type RefObject } from "react";
import type { PromptRunHandler, PromptRunRequest, PromptRunStats } from "./model";
export type RunStatus = "thinking" | "streaming" | "done" | "stopped" | "error";
/** One run as the output panel shows it. Idle is `null`. */
export interface RunView {
    id: number;
    status: RunStatus;
    /** The test case the run used, or an empty string. */
    caseLabel: string;
    /** The reply as far as it was shown, kept for Copy. */
    text: string;
    error?: string;
    /** What `onRun` reported for a finished reply. */
    stats?: PromptRunStats;
}
export interface RunJob {
    request: PromptRunRequest;
    caseLabel: string;
    onRun: PromptRunHandler;
}
/**
 * Runs prompts one at a time. The reply streams into `reply` on a 40ms requestAnimationFrame clock,
 * three to six whole words a tick, wider when a backlog builds; earlier chunks are never touched.
 */
export declare function useRunner(reply: RefObject<HTMLDivElement | null>, announce: (message: string) => void): {
    run: RunView | null;
    start: (job: RunJob) => void;
    stop: () => void;
};
