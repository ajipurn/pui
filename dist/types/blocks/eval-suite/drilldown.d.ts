import type { EvalCase, EvalCaseResult, EvalSuiteData, TriageAction } from "./types";
export type TriageState = {
    kind: "busy";
    action: TriageAction;
} | {
    kind: "expected";
} | {
    kind: "issue";
    key: string;
    simulated: boolean;
};
interface DrilldownProps {
    suite: EvalSuiteData;
    evalCase: EvalCase;
    result?: EvalCaseResult;
    triage?: TriageState;
    onTriage: (action: TriageAction) => void;
    onUndo: () => void;
}
/**
 * Input and expected behavior, both replies in one frame with a word diff, the judge's rubric and rationale, and
 * the triage buttons, which a confirmation replaces once the case is triaged.
 */
export declare function Drilldown({ suite, evalCase: c, result: r, triage, onTriage, onUndo }: DrilldownProps): import("react").JSX.Element;
export {};
