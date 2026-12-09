import type { AgentTask } from "./model";
import type { RunScript } from "./sample-data";
type Update = (id: string, change: (task: AgentTask) => AgentTask) => void;
/**
 * Walks preview tasks through their scripts. Each task runs on one chained timer, cleared on cancel,
 * retry and unmount; other one-shot timers (the simulated pull request) share the same bookkeeping.
 */
export declare class DemoRunner {
    private readonly update;
    private timers;
    constructor(update: Update);
    later(key: string, ms: number, fn: () => void): void;
    stop(key: string): void;
    stopAll(): void;
    /** Runs from queued when the script has a queue time, otherwise from its first step, already live. */
    run(id: string, script: RunScript): void;
}
export {};
