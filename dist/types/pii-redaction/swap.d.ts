import type { ReactNode } from "react";
/**
 * Crossfades content in place when `swapKey` changes: the old item fades out in 100ms on top while the new one
 * fades in over 150ms in the flow, so the slot takes the new size at once and nothing slides.
 */
export declare function Swap({ swapKey, children, className }: {
    swapKey: string;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
