import { type RefObject } from "react";
import { type Effort, type PromptModel, type PromptRunRequest } from "./prompt-data";
export type RunFn = (request: PromptRunRequest, signal: AbortSignal) => Promise<string | AsyncIterable<string>> | AsyncIterable<string>;
export type RunStatus = "thinking" | "streaming" | "done" | "stopped" | "error";
/** One run as the output panel shows it. Idle is `null`. */
export interface RunView {
    id: number;
    status: RunStatus;
    caseLabel: string;
    model: PromptModel;
    effort: Effort;
    simulated: boolean;
    /** The reply as far as it was shown, kept for Copy. */
    text: string;
    error?: string;
    /** Latency, token count and cost of a finished reply. */
    stats?: {
        seconds: string;
        tokens: number;
        cost: string;
    };
}
export interface RunJob {
    request: PromptRunRequest;
    caseLabel: string;
    model: PromptModel;
    effort: Effort;
    inputTokens: number;
    /** Runs the prompt for real; without it the run is simulated from `simulated`. */
    onRun?: RunFn;
    simulated: {
        text: string;
        fail: boolean;
    };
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
