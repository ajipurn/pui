import { type ReactNode } from "react";
/**
 * Text or controls that crossfade in one shared grid cell when `id` changes: the old copy fades out
 * in 100ms while the new one fades in over 160ms with a 2px rise, so the cell never resizes mid-swap.
 * `wait` holds the new copy until the old one has gone, as a button label does.
 */
export declare function Swap({ id, children, className, wait, kind, }: {
    id: string;
    children: ReactNode;
    className?: string;
    wait?: boolean;
    /** `icon` swaps scale and fade (160ms) inside a 16px slot. */
    kind?: "text" | "icon";
}): import("react").JSX.Element;
/**
 * Opens and closes its children on a measured height spring with a short fade. Per-frame heights are
 * written straight to the wrapper; React only learns when the close has finished.
 */
export declare function Collapse({ open, children, className }: {
    open: boolean;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element | null;
