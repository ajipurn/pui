import { type RefObject } from "react";
export declare class Spring {
    x: number;
    private readonly omega;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, omega?: number, eps?: number);
    snap(to?: number): void;
    step(dt: number): void;
    get resting(): boolean;
}
/** A requestAnimationFrame loop that runs while `frame` returns true. */
export declare class Ticker {
    private readonly frame;
    private raf;
    private last;
    constructor(frame: (dt: number) => boolean);
    get running(): boolean;
    kick(): void;
    stop(): void;
    private run;
}
export declare function useReducedMotion(): boolean;
/** Mirrors a value into a ref so long-lived callbacks read the latest one. */
export declare function useLatest<T>(value: T): RefObject<T>;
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
/**
 * Springs `el`'s width to the width of `content`, which is measured as it changes. The first placement snaps.
 */
export declare function useWidthFollow(el: RefObject<HTMLElement | null>, content: RefObject<HTMLElement | null>, key: unknown): void;
/**
 * Slides an absolutely positioned indicator under the selected child of a track. The first placement and every
 * resize snap; a change of selection springs x and width together.
 */
export declare function useIndicator(track: RefObject<HTMLElement | null>, indicator: RefObject<HTMLElement | null>, selector: string, selected: number): void;
