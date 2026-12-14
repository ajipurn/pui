import type { ReactNode } from "react";
import { type CostBreakdown } from "./model";
/** A latency reading: a settled value, or a live count from an epoch origin. */
export interface Timing {
    value: number | null;
    clock: number | null;
}
interface BreakdownProps {
    ttft: Timing;
    generation: Timing;
    total: Timing;
    /** Settled or current widths of the two latency segments, in ms. */
    bar: {
        ttft: number;
        generation: number;
    };
    costs: CostBreakdown;
    note?: ReactNode;
    copyText: string;
    onCopy: () => void;
}
/** The opened breakdown: a decorative latency bar with its values beside it, then the token table with rates and cost. */
export declare function Breakdown({ ttft, generation, total, bar, costs, note, copyText, onCopy }: BreakdownProps): import("react").JSX.Element;
export {};
