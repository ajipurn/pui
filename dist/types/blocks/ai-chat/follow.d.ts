import { type RefObject } from "react";
/**
 * Keeps the thread stuck to its bottom while it grows, gliding there on a soft lerp instead of jumping a line at a time.
 * Scrolling up releases it; `away` then asks for the jump-to-latest button. Also publishes the scroller's height as
 * `--chat-viewport`, so the last turn can fill the view and a new question starts at its top.
 */
export declare function useFollow(scroller: RefObject<HTMLElement | null>, content: RefObject<HTMLElement | null>, reduced: boolean): {
    away: boolean;
    stick: () => void;
    place: (top: number | null) => void;
    position: () => number | null;
};
