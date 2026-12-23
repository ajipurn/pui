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
/** How a case was triaged: marked as an expected change, or an issue opened for it. */
export type EvalTriage = {
    kind: "expected";
} | {
    kind: "issue";
    key: string;
};
/** Where Open issue files issues: its name ("Linear") and, optionally, its mark. */
export interface IssueTracker {
    name: string;
    mark?: ReactNode;
}
/** The current run, as the app reports it. */
export interface EvalRun {
    /** Changes for every run, so the numbers jump to a new run's values instead of counting there. */
    id: string;
    status: "running" | "done" | "stopped" | "failed";
    /** Results so far, in the order they arrived. A later result for the same case replaces the earlier one. */
    results: EvalCaseResult[];
    /** Cases being scored right now. */
    inFlight?: string[];
    /** How long the run has taken so far. */
    seconds: number;
    /** Why a failed run stopped. */
    error?: string;
}
