import { type RefObject } from "react";
/**
 * Opens and closes an element's height on the spring while it fades over 160ms. At rest an open element is
 * `height: auto` and a closed one `height: 0px`. The first open animates from zero.
 */
export declare function useCollapse<T extends HTMLElement>(open: boolean, onClosed: () => void): RefObject<T | null>;
/** True while the element is on screen (or before the observer has reported). */
export declare function useOnScreen(ref: RefObject<HTMLElement | null>): boolean;
