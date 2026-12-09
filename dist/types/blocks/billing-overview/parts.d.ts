import { type ReactNode } from "react";
/** Whether the reader asked for reduced motion; the root provides it once for every part. */
export declare const Reduced: import("react").Context<boolean>;
/** Copy that rises into place while the old line lifts away above it. */
export declare function Swap({ text, className }: {
    text: string;
    className?: string;
}): import("react").JSX.Element;
/** A word whose letters blur away and settle back in as the new word, while the frame eases between widths. */
export declare function TextMorph({ text }: {
    text: string;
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
export type Tone = "success" | "danger" | "warning";
/** A small status badge; a new status blurs in over the old one while the badge eases to its width. */
export declare function Badge({ tone, label, icon }: {
    tone: Tone;
    label: string;
    icon?: "alert";
}): import("react").JSX.Element;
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
