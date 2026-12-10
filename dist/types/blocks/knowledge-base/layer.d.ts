import { type RefObject } from "react";
/** Places a fixed layer `gap` px under its anchor (over it when there is no room), aligned to the anchor's start or end edge. */
export declare function place(layer: HTMLElement, anchor: HTMLElement, align: "start" | "end", gap?: number): void;
/** Keeps an open layer placed against its anchor while the page scrolls or resizes. */
export declare function usePlacement(open: boolean, layer: RefObject<HTMLElement | null>, anchor: RefObject<HTMLElement | null>, align: "start" | "end", gap?: number): void;
/** Calls `onOutside` for a pointer press outside every given element while `open`. */
export declare function useOutsidePress(open: boolean, refs: RefObject<HTMLElement | null>[], onOutside: () => void): void;
