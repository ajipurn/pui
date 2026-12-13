/**
 * The effect as functions of its progress T (0 to 1). A swallow plays T forward; a release plays the same path
 * backwards. Sizes are CSS px; multiply by the device pixel ratio for the canvas. Curves fitted to the original's
 * per-frame uniforms.
 */
/** Length of a swallow in seconds; the release runs a little faster. */
export declare const DURATION = 1.3;
export declare const RELEASE_SPEED: number;
/** Spin of the logarithmic spiral the targets fall along (the mesh turns 0.55 × this many radians per e-fold of radius). */
export declare const SPIN = 1.6;
export interface HoleState {
    core: number;
    lens: number;
    wave: number;
    waveAlpha: number;
}
/** Opens with an overshoot (T 0 to 0.16), grows while eating (0.2 to 0.8), collapses (0.82 to 0.92), then one soft shockwave (0.88 to 1). */
export declare function holeAt(t: number): HoleState;
