import type { ReactNode } from "react";
export interface OrchestratorSubtask {
    id: string;
    title: string;
    instruction?: string;
    workerId?: string;
}
export interface OrchestratorWorker {
    id: string;
    name: string;
    mark?: ReactNode;
}
export interface OrchestratorLead {
    name: string;
    mark?: ReactNode;
}
export type OrchestratorEvent = {
    type: "plan";
    subtask: OrchestratorSubtask;
} | {
    type: "dispatch";
    subtaskId: string;
} | {
    type: "tool";
    subtaskId: string;
    tool: string;
    target?: string;
} | {
    type: "toolResult";
    subtaskId: string;
    detail?: string;
} | {
    type: "output";
    subtaskId: string;
    delta: string;
    newLine?: boolean;
} | {
    type: "usage";
    subtaskId?: string;
    tokens: number;
    cost: number;
} | {
    type: "error";
    subtaskId: string;
    message: string;
    retryInMs?: number;
} | {
    type: "retry";
    subtaskId: string;
} | {
    type: "result";
    subtaskId: string;
    text: string;
} | {
    type: "fail";
    subtaskId: string;
    message: string;
} | {
    type: "summary";
    delta: string;
} | {
    type: "done";
};
export interface OrchestratorRunContext {
    goal: string;
    plan: OrchestratorSubtask[];
    workers: OrchestratorWorker[];
    concurrency: () => number;
    signal: AbortSignal;
}
export type OrchestratorRun = (context: OrchestratorRunContext) => AsyncIterable<OrchestratorEvent>;
export interface OrchestratorLaneResult {
    subtask: OrchestratorSubtask;
    worker: OrchestratorWorker;
    status: "returned" | "failed" | "stopped";
    text: string;
    tokens: number;
    cost: number;
    ms: number;
}
export interface OrchestratorResult {
    summary: string;
    tokens: number;
    cost: number;
    wallMs: number;
    sequentialMs: number;
    speedup: number;
    lanes: OrchestratorLaneResult[];
}
/** Where a lane is in its life. Queued is not stored: it is a planned lane while every slot is taken. */
export type LanePhase = "waiting" | "planned" | "starting" | "working" | "error" | "done" | "failed" | "stopped";
export type LogRow = {
    kind: "tool";
    tool: string;
    target?: string;
    detail?: string;
    start: number;
    end: number | null;
    failed: boolean;
} | {
    kind: "retry";
    attempt: number;
} | {
    kind: "result";
    text: string;
} | {
    kind: "fail";
    message: string;
};
/** One streamed line of output; a new key restarts the stream. */
export interface Line {
    key: number;
    text: string;
}
export interface LaneState {
    worker: OrchestratorWorker;
    subtask: OrchestratorSubtask | null;
    phase: LanePhase;
    dispatchedAt: number | null;
    endedAt: number | null;
    /** Work reached the lane: its connector and port take the lane colour. */
    reached: boolean;
    tool: {
        name: string;
        target?: string;
        attempt: number;
    } | null;
    /** The attempt the next tool call belongs to, set by a retry. */
    attempt: number;
    toolCalls: number;
    log: LogRow[];
    line: Line | null;
    error: {
        message: string;
        retryAt: number | null;
    } | null;
    result: string | null;
    tokens: number;
    cost: number;
}
export type RunStatus = "idle" | "planning" | "running" | "merging" | "summarizing" | "done" | "stopped";
export interface RunState {
    /** Counts runs, so a new run's rows never reuse the old run's keys. */
    run: number;
    status: RunStatus;
    simulated: boolean;
    startedAt: number | null;
    endedAt: number | null;
    plan: OrchestratorSubtask[];
    dispatching: boolean;
    lanes: LaneState[];
    leadTokens: number;
    leadCost: number;
    summary: string;
    firstDispatchAt: number | null;
    lastReturnAt: number | null;
    nextKey: number;
    announcement: string;
}
export type Action = {
    type: "start";
    at: number;
    simulated: boolean;
    workers: OrchestratorWorker[];
} | {
    type: "event";
    at: number;
    event: OrchestratorEvent;
} | {
    type: "stop";
    at: number;
};
export declare const initialState: (workers: OrchestratorWorker[]) => RunState;
export declare const isActive: (lane: LaneState) => boolean;
declare const formatSeconds: (ms: number) => string;
export declare const totals: (s: RunState) => {
    tokens: number;
    cost: number;
    wallMs: number;
    sequentialMs: number;
    speedup: number;
};
export declare const speedText: (s: RunState) => string;
export declare function reduce(s: RunState, a: Action): RunState;
/** A planned lane waits in the queue while every slot is taken; its place counts from one. */
export declare function queuePlace(s: RunState, lane: LaneState, limit: number): number | null;
export declare const ordinal: (n: number) => string;
export declare const formatTokens: (n: number) => string;
export declare const formatLaneCost: (n: number) => string;
export declare const formatTotalCost: (n: number) => string;
export { formatSeconds };
export declare function result(s: RunState): OrchestratorResult;
