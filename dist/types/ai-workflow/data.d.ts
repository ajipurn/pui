import type { ReactNode } from "react";
export type AppId = "gmail" | "slack" | "linear" | "claude" | "notion" | "sheets" | "hubspot" | "zendesk" | "github" | "stripe" | "branch";
export type WorkflowApp = AppId | {
    name: string;
    mark: ReactNode;
};
export type StepKind = "trigger" | "ai" | "action" | "branch";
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
} | {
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
    /** Sample output used by simulated runs. */
    output?: WorkflowOutput;
    durationMs?: number;
    /** A simulated run fails this step on its first attempt with this message. */
    error?: string;
    /** Branches only; a branch must be the last top-level step. */
    paths?: WorkflowPath[];
}
export type WorkflowCatalogItem = Omit<WorkflowStep, "id">;
export declare const workflowSampleSteps: WorkflowStep[];
export declare const workflowSampleCatalog: WorkflowCatalogItem[];
/** The sample flow with Create Linear issue failing on its first attempt. */
export declare const workflowFailingSteps: WorkflowStep[];
