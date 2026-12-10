import type { EvalCaseResult, EvalRunContext, EvalSuiteData } from "./types";
export declare const simulatedSeconds: (elapsedMs: number) => number;
/**
 * Runs the suite on eight simulated workers: each takes the next case, marks it started, and yields its result
 * when its time is up. Aborting clears every timer.
 */
export declare function simulateRun(suite: EvalSuiteData, { signal, started }: EvalRunContext): AsyncGenerator<EvalCaseResult>;
