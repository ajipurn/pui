import type { ReactNode } from "react";
/** The icon on a step. think, read, search, edit, terminal and review are line icons; the rest are brand marks. */
export type StepMark = "think" | "read" | "search" | "edit" | "terminal" | "review" | "npm" | "typescript" | "github";
/** One row of a unified diff. `old` and `new` are line numbers in the old and new file. */
export interface DiffLine {
    type: "add" | "del" | "ctx";
    old?: number;
    new?: number;
    text: string;
}
export interface ChangedFile {
    path: string;
    status: "added" | "modified" | "deleted";
    lines: DiffLine[];
}
export type ChangeOutcome = {
    decision: "approved";
} | {
    decision: "rejected";
    reason: string;
};
/** A change the agent wants to write, waiting for a person to approve or send it back. */
export interface ProposedChange {
    id: string;
    summary: string;
    files: ChangedFile[];
    outcome?: ChangeOutcome;
}
/** A tool call's input line and output lines, shown in mono when the step opens. */
export interface StepIO {
    input: string;
    output: string[];
}
export type StepStatus = "running" | "waiting" | "done" | "rejected";
export interface RunStep {
    id: string;
    mark: StepMark;
    /** Your own icon, in place of the mark's. */
    icon?: ReactNode;
    verb: string;
    doneVerb: string;
    target?: string;
    doneTarget?: string;
    status: StepStatus;
    /** Time the step took, shown once it finishes. */
    elapsedMs?: number;
    progress?: {
        value: number;
        total: number;
    };
    io?: StepIO;
    text?: string;
    change?: ProposedChange;
}
export interface ResultFile {
    path: string;
    additions: number;
    deletions: number;
}
export interface RunResult {
    summary: string;
    files: ResultFile[];
    tests?: {
        passed: number;
        total: number;
    };
    checks?: string[];
}
export type RunStatus = "idle" | "working" | "waiting" | "done" | "stopped";
export interface AgentRunState {
    status: RunStatus;
    /** Time the agent worked; waiting for a person does not count. */
    elapsedMs: number;
    steps: RunStep[];
    result?: RunResult;
}
export interface PullRequest {
    number: number;
    url: string;
}
/** A step of a simulated run. `ms` is how long it runs; a step with a change stops for approval. */
export interface ScriptStep extends Omit<RunStep, "status" | "elapsedMs" | "progress" | "text"> {
    ms: number;
    /** Counts up to this total while the step runs, as in "3 of 12". */
    total?: number;
    /** Static text, or text written from the reviewer's note when it follows a rejection. */
    text?: string | ((reason: string) => string);
    /** Played once after the first rejection; its summary replaces the result's when its change is approved. */
    revise?: {
        steps: ScriptStep[];
        summary: string;
    };
}
export interface RunScript {
    steps: ScriptStep[];
    result: {
        summary: string;
        tests?: {
            passed: number;
            total: number;
        };
        checks?: string[];
    };
}
