import "../../lib/pui-foundation.css";
import type { EvalFilter, EvalRun, EvalRunRecord, EvalSuiteData, EvalTriage, IssueTracker, TriageAction } from "./types";
export type { EvalCase, EvalCaseResult, EvalFilter, EvalModel, EvalRun, EvalRunRecord, EvalSuiteData, EvalTriage, IssueTracker, Outcome, TriageAction, } from "./types";
export interface EvalSuiteProps {
    suite: EvalSuiteData;
    /** Earlier runs, oldest first; the last seven draw the history line. */
    runs: EvalRunRecord[];
    /** The current run. Leave it out before the first run. */
    run?: EvalRun;
    /** Shows Run, Run again or Try again. Start a run and report it through `run`. A returned Promise keeps the button busy until it settles. */
    onRun?: () => void | Promise<void>;
    /** Turns the button into Stop while a run is going. */
    onStop?: () => void;
    /** How each case was triaged, by case id. */
    triage?: Record<string, EvalTriage>;
    /** Shows Mark as expected and Open issue on cases that ran. Busy while the returned Promise runs; the result comes back through `triage`. */
    onTriage?: (caseId: string, action: TriageAction) => void | Promise<void>;
    /** Shows Undo on a case marked as expected. */
    onUndoTriage?: (caseId: string) => void;
    /** Where Open issue files issues. Names it in the confirmation and shows its mark. */
    tracker?: IssueTracker;
    /** The case list's filter, when the app owns it. */
    filter?: EvalFilter;
    defaultFilter?: EvalFilter;
    onFilterChange?: (filter: EvalFilter) => void;
    className?: string;
}
/**
 * One card for running an evaluation suite on a new version of an LLM feature against its baseline: a live grid
 * of graded cases per category, the score against the baseline, cost, time and run history, and a case list that
 * opens into a side by side drilldown with the judge's rubric and triage. The app runs the suite and reports the
 * run through `run`; the block draws and animates it.
 */
export declare function EvalSuite({ suite, runs, run, onRun, onStop, triage, onTriage, onUndoTriage, tracker, filter: filterProp, defaultFilter, onFilterChange, className, }: EvalSuiteProps): import("react").JSX.Element;
