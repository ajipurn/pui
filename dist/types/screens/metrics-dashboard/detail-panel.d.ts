import { type RefObject } from "react";
import { type BreakdownRow, type Dim, type Filter, type Goal, type MetricsData } from "./model";
/** What the panel shows: a breakdown row or a goal. */
export type DetailTarget = {
    kind: "row";
    dim: Dim;
    row: BreakdownRow;
} | {
    kind: "goal";
    goal: Goal;
};
interface Props {
    target: DetailTarget;
    /** Changes with the target, so the body fades to the new one. */
    detailKey: string;
    data: MetricsData;
    closing: boolean;
    reduced: boolean;
    closeRef: RefObject<HTMLButtonElement | null>;
    onClose: () => void;
    onAddFilter: (filter: Filter) => void;
}
/** A floating panel over the page with one row's trend, figures, a related breakdown and actions. */
export declare function DetailPanel({ target, detailKey, data, closing, reduced, closeRef, onClose, onAddFilter }: Props): import("react").JSX.Element;
export {};
