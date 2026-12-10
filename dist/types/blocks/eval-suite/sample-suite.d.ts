import type { EvalCaseResult, EvalRunRecord, EvalSuiteData } from "./types";
export declare const sampleSuite: EvalSuiteData;
export declare const sampleRuns: EvalRunRecord[];
/** What the candidate scores on each sample case when the run is simulated. */
export declare const sampleResults: Record<string, Omit<EvalCaseResult, "caseId">>;
/** How long each sample case takes to score in the simulation, in ms, measured from the docs preview. */
export declare const sampleDurations: Record<string, number>;
