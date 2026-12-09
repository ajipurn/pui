import type { AgentModel, AgentTask, ChangedFile, ChecksState, Repository, TaskStatus } from "./model";
export declare const sampleRepositories: Repository[];
export declare const sampleModels: AgentModel[];
/** The preview's five tasks, timed relative to `now`: one mid-run, two waiting for review, one failed, one merged. */
export declare function seedTasks(now: number): AgentTask[];
/** One step of a simulated run: the live line while it works, the log line once done, and how long it takes. */
export interface ScriptStep {
    active: string;
    done: string;
    ms: number;
    status: TaskStatus;
}
export interface RunScript {
    /** Time spent queued before the first step; omitted when the run is already under way. */
    queuedMs?: number;
    steps: ScriptStep[];
    files: ChangedFile[];
    checks: ChecksState;
}
/** The rest of the seeded run, picking up at its live step. */
export declare const FLAKY_RUN: RunScript;
/** Every started or retried task in the preview runs this script. */
export declare function standardRun(repo: string, base: string): RunScript;
/** Simulated pull requests count up from here. */
export declare const FIRST_PR = 482;
/** How long the simulated pull request takes to open. */
export declare const PR_MS = 1100;
