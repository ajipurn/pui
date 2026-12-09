export type Variant = "wave" | "spiral" | "rain" | "ripple" | "snake" | "scan";
export type LoaderState = "loading" | "success" | "error";
export interface EngineInput {
    variant: Variant;
    state: LoaderState;
    /** 0..1, or undefined while the amount of work is unknown. */
    progress: number | undefined;
    reduced: boolean;
}
export declare const DOT_COUNT: number;
/** Radius and opacity of a dot at intensity v, in the 70 unit viewBox. */
export declare const dotRadius: (v: number) => number;
export declare const dotOpacity: (v: number) => number;
/** Writes the stateless part of a pattern at time t. The scan's afterglow is added by the engine. */
export declare function writePattern(variant: Variant, t: number, out: Float64Array): void;
/** The representative pose shown with reduced motion: each pattern at 1.35 s. */
export declare const FROZEN_T = 1.35;
/** Writes the reduced-motion still of a pattern. */
export declare function writeStill(variant: Variant, out: Float64Array): void;
/** Constants fitted against the original's frames. Exported so a replay harness can explore them. */
export declare const TUNING: {
    breathPeriod: number;
    breathDepth: number;
    fillLevel: number;
    trace: number;
    blendOmega: number;
    progressOmega: number;
    leadGain: number;
    leadCenter: number;
    leadWidth: number;
    resolveDelay: number;
    strokeStep: number;
    fadeSpread: number;
    fadeTime: number;
    releaseStiffness: number;
    releaseDamping: number;
    checkOnset: number;
    checkStiffness: number;
    checkDamping: number;
    crossOnset: number;
    crossStiffness: number;
    crossDamping: number;
    reducedRate: number;
    shakeDelay: number;
    shakeAmp: number;
    shakeDecay: number;
    shakeFreq: number;
};
export interface Engine {
    readonly values: Float64Array;
    /** Horizontal shake of the whole grid in viewBox units, or null when the grid is at rest. */
    shake: number | null;
    set(input: EngineInput, now: number): void;
    /** Advances to `now` (ms). Returns false once nothing will change until the next input. */
    frame(now: number): boolean;
}
export declare function createEngine(initial: EngineInput, nowMs: number): Engine;
