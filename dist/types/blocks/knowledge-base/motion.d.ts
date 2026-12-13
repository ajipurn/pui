/**
 * Critically damped springs. ω in rad/s: the smooth spring opens heights and rolls the chunk count, the
 * morph spring moves the view switch and widths, the snappy spring rolls scores and settles reranked rows.
 */
export declare const SMOOTH = 16;
export declare const MORPH = 24;
export declare const SNAPPY = 25;
/** Springs `from` to `to`, calling `frame` with each value; returns a cancel function. */
export declare function springTo(from: number, to: number, omega: number, frame: (x: number) => void, done?: () => void): () => void;
interface HeightOptions {
    reduced: boolean;
    onDone?: () => void;
}
/**
 * Opens or closes an element's height (and opacity) on the smooth spring, starting from wherever it is
 * now, so a reversal mid-way never jumps. Open ends at height auto, closed at 0.
 */
export declare function slideHeight(el: HTMLElement, open: boolean, { reduced, onDone }: HeightOptions): void;
export interface PresenceEntry<T> {
    key: string;
    item: T;
    exiting: boolean;
}
/**
 * Keeps removed items rendered, in place, until their exit animation reports done. `items` must be
 * referentially stable between renders that do not change it.
 */
export declare function usePresence<T>(items: T[], keyOf: (item: T) => string): readonly [{
    key: string;
    item: T;
    exiting: boolean;
}[], (key: string) => void];
export {};
