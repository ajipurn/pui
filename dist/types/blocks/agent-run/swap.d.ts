import { type ReactNode } from "react";
/**
 * Crossfades a label when `swapKey` changes: the old one fades out in 100ms while the new one fades in from 2px
 * below in 160ms, and the slot's width follows the new label on the spring.
 */
export declare function Swap({ swapKey, children, className }: {
    swapKey: string;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
