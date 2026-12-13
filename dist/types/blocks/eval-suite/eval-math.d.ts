import type { EvalCase, EvalCaseResult, EvalFilter, EvalRunRecord, EvalSuiteData, Outcome } from "./types";
/** What happened to one case between the baseline and this run. */
export type Change = "regression" | "improved" | "same";
export interface Tally {
    passed: number;
    failed: number;
    errors: number;
    /** Cases with a result. */
    scored: number;
    total: number;
    baselinePassed: number;
}
export interface CategoryStats {
    name: string;
    cases: EvalCase[];
    tally: Tally;
}
/** Everything the card shows about a run, derived from one results map. */
export interface RunStats {
    categories: CategoryStats[];
    tally: Tally;
    regressions: string[];
    improved: string[];
    failed: string[];
    costUsd: number;
}
export declare const percent: (part: number, whole: number) => number;
export declare function changeOf(c: EvalCase, r: EvalCaseResult | undefined): Change;
/** Categories in row order: the suite's own order, then any category only the cases mention. */
export declare function categoryNames(suite: EvalSuiteData): string[];
/** `order` is the arrival order of results; the change lists keep it. */
export declare function runStats(suite: EvalSuiteData, results: ReadonlyMap<string, EvalCaseResult>, order: readonly string[]): RunStats;
/** Case ids the list shows for a filter: suite order for All, arrival order for the rest. */
export declare function filterIds(filter: EvalFilter, stats: RunStats): string[];
export declare const hasDrilldown: (c: EvalCase) => boolean;
export declare const fixed1: (n: number) => string;
export declare const money: (n: number) => string;
export declare function duration(seconds: number): string;
export declare function aboutDuration(seconds: number): string;
export declare const plural: (n: number, one: string, many: string) => string;
export declare const outcomeWord: Record<Outcome, string>;
/** Each run's readout: version, a baseline mark on the last one, score and date. */
export declare function runText(run: EvalRunRecord, baseline: boolean): string;
/** y in a 0..100 box, top down, over the shown scores padded by two points either way. */
export declare function sparkScale(scores: number[]): (score: number) => number;
export interface DiffSegment {
    kind: "same" | "del" | "ins";
    text: string;
}
/**
 * A word diff of the baseline reply against the new one, each side as segments to render. A single shared word
 * between two changes folds into them, so a change reads as one phrase. Returns null when the replies share too
 * little wording to be worth highlighting.
 */
export declare function wordDiff(before: string, after: string): {
    before: DiffSegment[];
    after: DiffSegment[];
} | null;
