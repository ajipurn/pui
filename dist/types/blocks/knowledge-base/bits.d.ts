import { type ReactNode } from "react";
/**
 * Crossfades content when `swapKey` changes: the old copy fades out in place while the new one fades in,
 * so a meta line or status never jumps. Reduced motion swaps at once.
 */
export declare function Swap({ swapKey, children, className, itemClassName }: {
    swapKey: string;
    children: ReactNode;
    className?: string;
    itemClassName?: string;
}): import("react").JSX.Element;
/**
 * Mounts its content when `open` turns on and springs the height open from zero; closing springs it shut and
 * unmounts it afterwards, so hidden content never lingers in the page.
 */
export declare function Collapse({ open, className, children }: {
    open: boolean;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element | null;
/**
 * A working label: a brighter band sweeps across the muted text while the work runs. The band fades in, and
 * stops when the label unmounts or motion is reduced.
 */
export declare function TextShimmer({ children }: {
    children: string;
}): import("react").JSX.Element;
/** A count that rolls to each new value on the smooth spring, written straight into its text node. */
export declare function RollingCount({ value, className }: {
    value: number;
    className?: string;
}): import("react").JSX.Element;
/** Copies the chunk text; the icon and label swap to "Copied" for two seconds and the result is announced. */
export declare function CopyButton({ text }: {
    text: string;
}): import("react").JSX.Element;
