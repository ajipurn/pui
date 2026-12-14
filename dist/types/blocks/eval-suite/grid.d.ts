import { type CategoryStats, type Tally } from "./eval-math";
import { type Status } from "./summary";
import type { EvalCase, EvalCaseResult, Outcome } from "./types";
/** A small outcome square; empty when the case has not run. A regression is the only solid one. */
export declare function Mini({ outcome, strong }: {
    outcome?: Outcome;
    strong?: boolean;
}): import("react").JSX.Element;
interface GridProps {
    categories: CategoryStats[];
    tally: Tally;
    regressions: number;
    status: Status;
    run: string;
    results: ReadonlyMap<string, EvalCaseResult>;
    inFlight: ReadonlySet<string>;
    /** Cases outside the list's current filter, dimmed once a run has stopped or finished. */
    dimmed: (id: string) => boolean;
    selected: ReadonlySet<string>;
    clickable: (c: EvalCase) => boolean;
    onOpen: (id: string) => void;
    baselineVersion: string;
    candidateVersion: string;
}
/** One image per category: label, a cell per case, the pass rate bar with the baseline tick, percent and change. */
export declare function CategoryGrid(props: GridProps): import("react").JSX.Element;
export {};
