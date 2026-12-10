/** Public data shapes of the Agent tasks block and the pure helpers derived from them. */
export type Provider = "anthropic" | "openai" | "google";
export interface AgentModel {
    id: string;
    name: string;
    short: string;
    provider: Provider;
}
export interface Repository {
    name: string;
    branches: string[];
    defaultBranch: string;
}
export type TaskStatus = "queued" | "setting-up" | "running" | "ready" | "merged" | "failed" | "cancelled";
export type StepState = "done" | "active" | "failed" | "stopped";
export interface TaskStep {
    text: string;
    state: StepState;
    /** How long a finished step took. */
    seconds?: number;
    /** A longer note under the step, such as the failing assertion. */
    detail?: string;
}
export type FileChange = "added" | "modified" | "deleted";
export interface ChangedFile {
    path: string;
    change: FileChange;
    additions: number;
    deletions: number;
}
export type ChecksState = "passed" | "failed" | "pending";
export interface PullRequest {
    number: number;
    url?: string;
    state?: "open" | "merged" | "closed";
}
export interface AgentTask {
    id: string;
    title: string;
    repo: string;
    branch: string;
    baseBranch?: string;
    /** An id from `models`. */
    model: string;
    status: TaskStatus;
    /** Epoch ms. */
    startedAt: number;
    finishedAt?: number;
    /** The live line while the agent works. */
    step?: string;
    steps?: TaskStep[];
    files?: ChangedFile[];
    checks?: ChecksState;
    pullRequest?: PullRequest;
    /** Why a failed run stopped. */
    error?: string;
}
export interface StartRequest {
    prompt: string;
    repo: string;
    branch: string;
    model: string;
}
export type Filter = "all" | "running" | "review" | "merged";
export declare const FILTERS: {
    value: Filter;
    label: string;
    empty: [string, string];
}[];
export declare const isActive: (status: TaskStatus) => status is "running" | "queued" | "setting-up";
export declare function inFilter(task: AgentTask, filter: Filter): boolean;
export declare const STATUS_LABEL: Record<TaskStatus, string>;
export declare const STEP_WORD: Record<StepState, string>;
export declare const CHANGE_WORD: Record<FileChange, string>;
/** Compact duration: 52s, 1m 52s, 9m, 1h 4m. */
export declare function compactDuration(totalSeconds: number): string;
/** Spoken duration: 1 minute 52 seconds, 9 minutes, 0 seconds. */
export declare function spokenDuration(totalSeconds: number): string;
export interface DiffStat {
    additions: number;
    deletions: number;
    files: number;
}
/** Totals are always summed from the files, never passed in. */
export declare function diffStat(files: ChangedFile[]): DiffStat;
/** Share of added lines, as whole percent for the bar. */
export declare function addShare({ additions, deletions }: DiffStat): number;
/** A branch name from the prompt: agent/ plus its first four meaningful words. */
export declare function branchFor(prompt: string): string;
export declare function splitPath(path: string): {
    dir: string;
    base: string;
};
