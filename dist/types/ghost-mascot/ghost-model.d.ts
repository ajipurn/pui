/**
 * The ghost as numbers: the pose each status sets, and pure builders that turn a pose and the loop
 * phases into SVG attribute strings. The drawing lives in a 120 unit square: head centre (60, 46),
 * radius 28, hem near y 90, ground at y 112, writing line from x 77 to 106 at y ~107.
 */
export type GhostStatus = "idle" | "listening" | "thinking" | "writing" | "done" | "error";
/** Every value a status sets. A status change blends each one from the frame on screen over 400ms. */
export interface Pose {
    /** Float centre offset (down is positive), float amplitude, and float phase rate in π rad/s. */
    y: number;
    bob: number;
    float: number;
    /** Head tilt in degrees, and the slow sway around it. */
    tilt: number;
    sway: number;
    scale: number;
    /** Hem: phase rate of the travelling waves (π rad/s), short wave amplitude, half width at rest. */
    ripple: number;
    hem: number;
    width: number;
    /** Sheet opacity and resting ground shadow opacity. */
    opacity: number;
    ground: number;
    /** Gaze target, weight of random idle glances, and the gaze spring's ω. */
    lookX: number;
    lookY: number;
    glance: number;
    spring: number;
    /** Eye shape as multiples of the base eye: spacing, width, top (outer and inner), bottom, slant, lift. */
    spread: number;
    eyeW: number;
    lidOuter: number;
    lidInner: number;
    lower: number;
    slant: number;
    lift: number;
    /** Blink depth as a share of a full blink. */
    blink: number;
    /** Marks: the thinking swirl, the done sparkle, and the writing pen with its lean. */
    swirl: number;
    sparkle: number;
    pen: number;
    /** Lean toward the pen (writing only, follows the pen tip). */
    x: number;
}
export declare const POSES: Record<GhostStatus, Pose>;
export declare const POSE_KEYS: (keyof Pose)[];
/** Below 56px the compact drawing frames tighter and draws bigger eyes and heavier marks. */
export interface Drawing {
    compact: boolean;
    viewBox: string;
    eyeW: number;
    eyeH: number;
    eyeSpread: number;
    markScale: number;
    swirlWidth: number;
    lineWidth: number;
}
export declare const DRAWINGS: Record<"full" | "compact", Drawing>;
export declare const n: (v: number) => string;
export interface Sheet {
    /** Half width at the hem corners, hem baseline, short wave amplitude. */
    width: number;
    base: number;
    hem: number;
    /** Hem phase θ: the long wave runs left at 0.43θ, the short wave right at θ, and the hem sways with the long one. */
    theta: number;
}
/** The sheet outline: a round head, sides that flare to rounded corners, and a hem of two travelling sines. */
export declare function sheetPath({ width, base, hem, theta }: Sheet): string;
export interface EyeShape {
    cx: number;
    cy: number;
    w: number;
    outer: number;
    inner: number;
    lower: number;
    slant: number;
}
/** One eye as two cubics; `left` puts the outer corner on the left. Slant drops the outer corner. */
export declare function eyePath({ cx, cy, w, outer, inner, lower, slant }: EyeShape, left: boolean): string;
/** Blink lid travel: closes over 59ms on a sine, opens over 98ms on a cosine. 0 open, 1 shut. */
export declare function blinkAt(t: number): number;
export declare const WRITE_CYCLE = 2.3;
export interface Pen {
    x: number;
    y: number;
    /** Drawn span of the line: erased up to `from`, drawn up to `to`. */
    from: number;
    to: number;
    /** Writing progress 0 to 1, which the lean and the eyes follow. */
    progress: number;
}
/**
 * One 2.3s writing cycle: the pen writes three words in 1.42s, holds, then glides back over an arc
 * while the line erases from its start. The line is empty when the cycle wraps.
 */
export declare function penAt(phase: number): Pen;
/** Reduced motion: half a written line, the pen resting at its tip. */
export declare const STILL_PEN: Pen;
/** The drawn part of the line, each word sampled at even steps no longer than 0.522. */
export declare function linePath(from: number, to: number): string;
/** Writing lean and gaze follow the pen. */
export declare const penLean: (progress: number) => number;
export declare const penLookX: (pen: Pen) => number;
export declare const penLookY: (pen: Pen) => number;
export declare const SWIRL_CYCLE = 1.7;
/** The swirl draws in from its outer end and erases behind itself; it is empty when the cycle wraps. */
export declare function swirlAt(phase: number): {
    length: number;
    tail: number;
    alpha: number;
};
/** Reduced motion: a half drawn swirl. */
export declare const STILL_SWIRL: {
    length: number;
    tail: number;
    alpha: number;
};
export declare const SWIRL_D = "M0 -6.2L0.92 -6.05L1.8 -5.76L2.61 -5.35L3.34 -4.83L3.98 -4.21L4.5 -3.51L4.91 -2.75L5.19 -1.95L5.34 -1.13L5.37 -0.3L5.27 0.5L5.06 1.27L4.73 1.99L4.31 2.64L3.8 3.21L3.21 3.68L2.58 4.05L1.9 4.32L1.21 4.48L0.51 4.53L-0.18 4.47L-0.83 4.31L-1.45 4.06L-2 3.72L-2.49 3.31L-2.91 2.84L-3.23 2.32L-3.47 1.77L-3.62 1.2L-3.68 0.63L-3.65 0.06L-3.54 -0.48L-3.35 -0.98L-3.09 -1.44L-2.76 -1.85L-2.39 -2.19L-1.98 -2.46L-1.55 -2.66L-1.1 -2.79L-0.65 -2.84L-0.21 -2.82L0.22 -2.74L0.61 -2.6L0.96 -2.4L1.27 -2.16L1.53 -1.88L1.74 -1.57L1.88 -1.24L1.98 -0.91L2.01 -0.58L1.99 -0.26L1.93 0.04L1.82 0.32L1.67 0.56L1.49 0.77L1.29 0.94";
export declare const STAR_D = "M0 -1C.1 -.28 .28 -.1 1 0C.28 .1 .1 .28 0 1C-.1 .28 -.28 .1 -1 0C-.28 -.1 -.1 -.28 0 -1Z";
export declare const easeInOutCubic: (r: number) => number;
export interface Clock {
    /** Seconds the ghost has been animating, and the integrated float and hem phases. */
    time: number;
    float: number;
    ripple: number;
}
export interface FrameInput {
    pose: Pose;
    clock: Clock;
    drawing: Drawing;
    /** Current gaze (after its spring), lid travel 0 to 1, the pen, the swirl. */
    gaze: {
        x: number;
        y: number;
    };
    lid: number;
    pen: Pen;
    swirl: {
        length: number;
        tail: number;
        alpha: number;
    };
    /** Error wobble (degrees and units) and the done sparkle pop for each star, 0 to 1. */
    wobble: {
        tilt: number;
        x: number;
    };
    pop: [number, number];
    /** Reduced motion freezes the twinkle and spin at phase 0. */
    still: boolean;
}
export interface Frame {
    group: string;
    opacity: string;
    sheet: string;
    eyes: [string, string];
    ground: {
        transform: string;
        opacity: string;
    };
    swirl: {
        transform: string;
        dash: string;
        offset: string;
        opacity: string;
    };
    stars: [{
        transform: string;
        opacity: string;
    }, {
        transform: string;
        opacity: string;
    }];
    pen: {
        transform: string;
        opacity: string;
    };
    line: {
        d: string;
        opacity: string;
    };
}
export declare function composeFrame(f: FrameInput): Frame;
/** The resting pose of a status with writing's lean and gaze resolved from the pen. */
export declare function poseFor(status: GhostStatus, pen: Pen): Pose;
/** Reduced motion: a still, representative frame for a status. */
export declare function stillFrame(status: GhostStatus, drawing: Drawing): Frame;
