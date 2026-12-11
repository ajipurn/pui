import { type ReactNode, type RefObject } from "react";
export declare const cx: (...names: (string | false | null | undefined)[]) => string;
/**
 * A label that crossfades when `value` changes: the old copy fades out in 100ms while the new one
 * rises 2px into place over 160ms, and the box springs to the new width.
 */
export declare function Swap({ value, children, className, reduced }: {
    value: string;
    children: ReactNode;
    className?: string;
    reduced: boolean;
}): import("react").JSX.Element;
/** A count whose digits roll in a fixed tabular slot. Columns are keyed from the right so units stay put. */
export declare function Roll({ value }: {
    value: number;
}): import("react").JSX.Element;
/**
 * A box that follows its content's height on the smooth spring. While `hold` is set it never
 * shrinks below the height it had when the hold began.
 */
export declare function AutoHeight({ children, className, hold, reduced }: {
    children: ReactNode;
    className?: string;
    hold?: boolean;
    reduced: boolean;
}): import("react").JSX.Element;
/** Arrow keys move a selection along a row, wrapping; Home and End jump to the ends. */
export declare function stepKey(key: string, index: number, count: number): number | null;
/**
 * A non-modal popover anchored under a chip, in a portal layer that carries the block's tokens.
 * Escape closes it and returns focus to the chip; a press or focus outside closes it in place.
 */
export declare function Popover({ open, anchor, align, label, className, onClose, initialFocus, reduced, children, }: {
    open: boolean;
    anchor: RefObject<HTMLElement | null>;
    align: "start" | "end";
    label: string;
    className?: string;
    onClose: () => void;
    initialFocus: () => HTMLElement | null | undefined;
    reduced: boolean;
    children: ReactNode;
}): import("react").ReactPortal | null;
