import { type RefObject } from "react";
export declare class Spring {
    x: number;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, eps?: number);
    snap(to?: number): void;
    /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
    step(dt: number): void;
    get resting(): boolean;
}
/** A requestAnimationFrame loop that runs while `frame` returns true. */
export declare class Ticker {
    private readonly frame;
    private raf;
    private last;
    constructor(frame: (dt: number) => boolean);
    kick(): void;
    stop(): void;
    private run;
}
/** The ring count's curve: fast start, long settle, done at x = 1. */
export declare const easeOutExpo: (x: number) => number;
export declare function useReducedMotion(): boolean;
/**
 * Slides an absolutely positioned indicator under the selected child of a track. The first placement
 * and every resize snap; a change of selection springs x and width together.
 */
export declare function useIndicator(track: RefObject<HTMLElement | null>, indicator: RefObject<HTMLElement | null>, selector: string, selected: number, reduced: boolean): void;
