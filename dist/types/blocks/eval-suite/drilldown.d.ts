import type { EvalCase, EvalCaseResult, EvalSuiteData, EvalTriage, IssueTracker, TriageAction } from "./types";
interface DrilldownProps {
    suite: EvalSuiteData;
    evalCase: EvalCase;
    result?: EvalCaseResult;
    triage?: EvalTriage;
    /** The triage action waiting on the app. */
    busy?: TriageAction;
    onTriage?: (action: TriageAction) => void;
    onUndo?: () => void;
    tracker?: IssueTracker;
}
/**
 * Input and expected behavior, both replies in one frame with a word diff, the judge's rubric and rationale, and
 * the triage buttons, which a confirmation replaces once the case is triaged.
 */
export declare function Drilldown({ suite, evalCase: c, result: r, triage, busy, onTriage, onUndo, tracker }: DrilldownProps): import("react").JSX.Element;
export {};
