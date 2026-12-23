import { type ReactNode } from "react";
/** Whether the reader asked for reduced motion; the root provides it once for every part. */
export declare const Reduced: import("react").Context<boolean>;
/** Text that crossfades when it changes: the old copy lifts away 0.3em in 150ms while the new one rises 0.35em in 220ms. */
export declare function Swap({ text, className }: {
    text: string;
    className?: string;
}): import("react").JSX.Element;
/**
 * A region whose height springs to whatever it holds. When `view` changes, the old content lifts out of the
 * flow and fades while the new content rises in.
 */
export declare function Region({ view, children }: {
    view: string;
    children: ReactNode;
}): import("react").JSX.Element;
/** Keeps children mounted while they play out, then removes them. */
export declare function Presence({ show, className, exitMs, children }: {
    show: boolean;
    className?: string;
    exitMs?: number;
    children: ReactNode;
}): import("react").JSX.Element | null;
/**
 * A usage bar that fills once when 30% of it scrolls into view (staggered by `index`), and glides to a new
 * share when the plan changes.
 */
export declare function Fill({ percent, index }: {
    percent: number;
    index: number;
}): import("react").JSX.Element;
/** Card digits that turn one column at a time, each old glyph lifting away as the new one rises in. */
export declare function Digits({ text, offset }: {
    text: string;
    offset?: number;
}): import("react").JSX.Element;
