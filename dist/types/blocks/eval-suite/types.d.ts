import type { ReactNode } from "react";
export type Outcome = "pass" | "fail" | "error";
export interface EvalModel {
    name: string;
    brand?: "claude" | "openai";
    /** Any inline SVG to use as the model's mark instead of a built-in one. */
    mark?: ReactNode;
}
export interface EvalCase {
    id: string;
    category: string;
    title: string;
    /** How the baseline version did on this case. */
    baseline: Outcome;
    input?: string;
    expected?: string;
    baselineOutput?: string;
    /** One 1 to 5 score per rubric criterion. */
    baselineScores?: number[];
}
export interface EvalSuiteData {
    name: string;
    candidate: {
        version: string;
        model: EvalModel;
    };
    baseline: {
        version: string;
        model: EvalModel;
    };
    judge: EvalModel;
    /** Row order of the categories; defaults to the order cases first mention them. */
    categories?: string[];
    /** The criteria the judge scores from 1 to 5. */
    rubric: string[];
    cases: EvalCase[];
    /** Shown before the first run. */
    estimate?: {
        costUsd: number;
        seconds: number;
    };
}
export interface EvalRunRecord {
    id: string;
    label: string;
    /** Pass rate in percent. */
    score: number;
    date?: string;
}
export interface EvalCaseResult {
    caseId: string;
    outcome: Outcome;
    output?: string;
    scores?: number[];
    rationale?: string;
    error?: string;
    costUsd?: number;
}
export type EvalFilter = "all" | "failed" | "regressions" | "improved";
export type TriageAction = "expected" | "issue";
export interface EvalRunContext {
    signal: AbortSignal;
    started: (caseId: string) => void;
}
export type EvalRunner = (suite: EvalSuiteData, context: EvalRunContext) => AsyncIterable<EvalCaseResult> | Promise<EvalCaseResult[]>;
export type EvalTriageHandler = (caseId: string, action: TriageAction) => void | string | Promise<void | string>;
