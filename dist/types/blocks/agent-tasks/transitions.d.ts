import { type ReactNode } from "react";
interface FadeProps {
    /** Changing the key crossfades the old content out and the new content in. */
    k: string;
    reduced: boolean;
    /** The live step rises 3px; state lines rise 2px. */
    rise?: "live" | "state";
    className?: string;
    itemClassName?: string;
    /** A title on the current item, for a line that may be cut off. */
    title?: string;
    children: ReactNode;
}
/** Old and new content stacked in one grid cell while they crossfade. */
export declare function Fade({ k, reduced, rise, className, itemClassName, title, children }: FadeProps): import("react").JSX.Element;
interface SwapProps {
    k: string;
    reduced: boolean;
    align?: "start" | "end";
    className?: string;
    children: ReactNode;
}
/** Crossfades keyed content while the slot's width follows the new content on the morph spring. */
export declare function Swap({ k, reduced, align, className, children }: SwapProps): import("react").JSX.Element;
/** A count whose digits roll up when it grows and down when it shrinks, on the snappy spring. */
export declare function RollingCount({ value, reduced }: {
    value: number;
    reduced: boolean;
}): import("react").JSX.Element;
export {};
