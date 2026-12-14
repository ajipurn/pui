import { type RefObject } from "react";
/**
 * Opens and closes an element's height on the spring while it fades. At rest an open element is `height: auto`
 * and a closed one `height: 0px`, so content can change freely. `appear` animates the first open from zero.
 */
export declare function useCollapse<T extends HTMLElement>(open: boolean, opts?: {
    appear?: boolean;
    onClosed?: () => void;
}): RefObject<T | null>;
/** Keeps `outer` as tall as `inner`, following changes on the spring. */
export declare function useAutoHeight(outer: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>): void;
