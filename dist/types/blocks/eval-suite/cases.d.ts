import type { Status } from "./summary";
import type { EvalCaseResult, EvalFilter, EvalSuiteData, EvalTriage, IssueTracker, TriageAction } from "./types";
export declare const FILTERS: {
    value: EvalFilter;
    label: string;
}[];
/** Rows shown before Show more. */
export declare const PAGE = 8;
interface CasesProps {
    uid: string;
    suite: EvalSuiteData;
    status: Status;
    filter: EvalFilter;
    onFilter: (f: EvalFilter) => void;
    counts: Record<EvalFilter, number>;
    ids: string[];
    results: ReadonlyMap<string, EvalCaseResult>;
    open: ReadonlySet<string>;
    onToggle: (id: string) => void;
    expanded: boolean;
    onExpanded: (v: boolean) => void;
    triage: Record<string, EvalTriage>;
    /** Triage actions waiting on the app, by case id. */
    busy: ReadonlyMap<string, TriageAction>;
    onTriage?: (id: string, action: TriageAction) => void;
    onUndo?: (id: string) => void;
    tracker?: IssueTracker;
    /** Regressions triaged so far, shown on the Regressions filter once the run is done. */
    triaged: number;
}
export declare function Cases(props: CasesProps): import("react").JSX.Element;
export {};
