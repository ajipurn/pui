import type { ReactNode } from "react";
export type AppId = "gmail" | "slack" | "linear" | "claude" | "notion" | "sheets" | "hubspot" | "zendesk" | "github" | "stripe" | "branch";
/** A built-in app mark, or your own name and mark. */
export type WorkflowApp = AppId | {
    name: string;
    mark: ReactNode;
};
export type StepKind = "trigger" | "ai" | "action" | "branch";
/** What a step produced, drawn under it once it is done. */
export type WorkflowOutput = {
    type: "email";
    from: string;
    address?: string;
    subject: string;
    preview: string;
} | {
    type: "label";
    label: string;
    confidence?: number;
    reason?: string;
}
/** A branch's decision: the path the run took. */
 | {
    type: "route";
    pathId: string;
    note?: string;
} | {
    type: "message";
    channel: string;
    author: string;
    text: string;
} | {
    type: "record";
    id: string;
    title: string;
    meta?: string;
} | {
    type: "text";
    text: string;
};
export interface WorkflowPath {
    id: string;
    label: string;
    steps: WorkflowStep[];
}
export interface WorkflowStep {
    id: string;
    kind: StepKind;
    app: WorkflowApp;
    title: string;
    detail?: string;
    /** The shimmering line shown while the step runs. */
    activity?: string;
    /** Branches only; a branch must be the last top-level step. */
    paths?: WorkflowPath[];
}
/** A step the add menu offers. The card gives it an id when the user adds it. */
export type WorkflowCatalogItem = Omit<WorkflowStep, "id">;
export type StepStatus = "idle" | "running" | "done" | "error" | "skipped";
export interface StepRun {
    status: StepStatus;
    /** How long the step took; shown once it is done. */
    durationMs?: number;
    output?: WorkflowOutput;
    /** Why the step failed. */
    error?: string;
}
export type RunStatus = "idle" | "running" | "passed" | "failed" | "stopped";
/** A test run as the app reports it. Steps missing from `steps` are idle. */
export interface WorkflowRun {
    status: RunStatus;
    steps: Record<string, StepRun>;
}
