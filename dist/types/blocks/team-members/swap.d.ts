import { type RefObject } from "react";
interface SwapOptions {
    rise?: number;
    fall?: number;
    blurOut?: number;
    settle?: "ease" | "spring";
}
/**
 * Cross-fades a holder's content whenever `swapKey` changes. The live child is marked `data-swap`; the node
 * React just removed comes back as an inert ghost at the spot it left and lifts away, while the new one rises
 * in. Nothing waits on the exit, so the new layout settles at once.
 */
export declare function useSwap(holder: RefObject<HTMLElement | null>, swapKey: string, reduced: boolean, opts?: SwapOptions): void;
/** Text that swaps with a rise-and-blur whenever it changes. */
export declare function TextSwap({ text, reduced, className, fadeBlur }: {
    text: string;
    reduced: boolean;
    className?: string;
    fadeBlur?: number;
}): import("react").JSX.Element;
/**
 * Lets `outer` follow `inner`'s height on the spring: a ResizeObserver catches every change (a message that
 * wraps, chips that spill onto a new line) and morphs from wherever the height stands.
 */
export declare function useAutoHeight(outer: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>, reduced: boolean): void;
export {};
