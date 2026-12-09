/**
 * A small DOM motion engine: named numeric values per element, driven by springs or tweens on one shared
 * requestAnimationFrame loop. Every retarget starts from the current value and velocity, so motion is
 * interruptible, and each frame writes the element's style once through its render callback.
 */
export interface SpringOptions {
    type: "spring";
    stiffness: number;
    damping: number;
    /** Seconds before the value starts moving. */
    delay?: number;
    /** Added to the current velocity, in units per second. */
    velocity?: number;
}
export interface TweenOptions {
    type: "tween";
    /** Seconds. */
    duration: number;
    ease: (t: number) => number;
    delay?: number;
}
export type Transition = SpringOptions | TweenOptions;
/** Springs measured from the original, named as its docs name them. */
export declare const SMOOTH: SpringOptions;
export declare const MORPH: SpringOptions;
export declare const SNAPPY: SpringOptions;
export declare function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number;
export declare const EASE_ENTER: (x: number) => number;
export declare const EASE_EXIT: (x: number) => number;
export declare const EASE_STANDARD: (x: number) => number;
/** CSS ease-out, which the original's blur tweens follow. */
export declare const EASE_OUT: (x: number) => number;
export declare const LINEAR: (t: number) => number;
export declare const tween: (duration: number, ease: (t: number) => number, delay?: number) => TweenOptions;
/** Blur clears or gathers on a short tween while the transforms ride their spring. */
export declare const blurTween: (delay?: number) => TweenOptions;
export type Values<K extends string> = Record<K, number>;
/** A group of values that render together onto one element. */
export declare class Animator<K extends string> {
    private readonly render;
    private tracks;
    constructor(initial: Values<K>, render: (v: Values<K>) => void);
    get(key: K): number;
    values(): Values<K>;
    /** Jumps to values with no motion and renders once. */
    set(values: Partial<Values<K>>): void;
    /** Animates to values; resolves true when every value arrives, false when any was retargeted first. */
    to(values: Partial<Values<K>>, transition: Transition | Partial<Record<K, Transition>>): Promise<boolean>;
    stop(): void;
    /** @internal Steps every track; returns true while any is moving. */
    tick(now: number): boolean;
}
export declare function useReducedMotion(): boolean;
/** A blur filter value, with "blur(0px)" kept as the original writes it. */
export declare const blur: (px: number) => string;
