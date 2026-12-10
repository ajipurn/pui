import type { EvalFilter, EvalRunRecord, EvalRunner, EvalSuiteData, EvalTriageHandler } from "./types";
export type { EvalCase, EvalCaseResult, EvalFilter, EvalModel, EvalRunRecord, EvalSuiteData, Outcome, TriageAction } from "./types";
export interface EvalSuiteProps {
    suite?: EvalSuiteData;
    runs?: EvalRunRecord[];
    onRun?: EvalRunner;
    onTriage?: EvalTriageHandler;
    defaultFilter?: EvalFilter;
    className?: string;
}
/**
 * One card for running an evaluation suite on a new version of an LLM feature against its baseline: a live grid
 * of graded cases per category, the score against the baseline, cost, time and run history, and a case list that
 * opens into a side by side drilldown with the judge's rubric and triage.
 */
export declare function EvalSuite({ suite, runs, onRun, onTriage, defaultFilter, className }: EvalSuiteProps): import("react").JSX.Element;
