import { type ReactNode } from "react";
/** Staggers the entrance of every `[data-swap-item]` inside `root`, in document order. */
export declare function enterItems(root: HTMLElement | null, stagger?: number): void;
interface SwapProps {
    /** Changing the key swaps the content: the old copy lifts away while the new one settles in. */
    swapKey: string;
    reduced: boolean;
    className?: string;
    children: ReactNode;
}
/**
 * Cross-fades content when its key changes. The outgoing copy stays mounted on top, out of flow and
 * inert, until its exit finishes, so the incoming layout never waits.
 */
export declare function Swap({ swapKey, reduced, className, children }: SwapProps): import("react").JSX.Element;
/**
 * Text that rises into its new value: the old words lift and blur away above while the new ones
 * come up from below. The outgoing copy is lifted out of React's tree and placed where it stood in the parent.
 */
export declare function TextSwap({ text, reduced, className }: {
    text: string;
    reduced: boolean;
    className?: string;
}): import("react").JSX.Element;
export {};
