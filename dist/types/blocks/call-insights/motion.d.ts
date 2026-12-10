import { type RefObject } from "react";
export declare function useReducedMotion(): boolean;
/** Whether the element is on screen; `seen` latches the first time it is. */
export declare function useInView(ref: RefObject<Element | null>): {
    inView: boolean;
    seen: boolean;
};
/**
 * Drives a critically damped spring from `from` to `to`, calling `frame` with the value each
 * animation frame. Returns a cancel function. ω = 24 settles in about 350ms.
 */
export declare function springTo(from: number, to: number, frame: (x: number) => void, omega?: number): () => void;
