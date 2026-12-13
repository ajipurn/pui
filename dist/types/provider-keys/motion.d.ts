import { type ReactNode } from "react";
/**
 * Text or controls that crossfade in one shared grid cell when `id` changes: the old copy fades out
 * in 100ms while the new one fades in over 160ms with a 2px rise, so the cell never resizes mid-swap.
 * Under reduced motion it still crossfades, without the rise.
 */
export declare function Swap({ id, children, className }: {
    id: string;
    children: ReactNode;
    className?: string;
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
