/**
 * The mascot as numbers. Every status is a continuous function of time that returns a Pose; a status
 * change blends two poses; composeFrame turns a pose plus the gaze, lid and shake into SVG attribute
 * strings. The drawing lives in a 120 unit square: the pebble spans x 24..96 and y 28..96, its bounding
 * ellipse is centred at (60, 62), the eyes sit at (47, 60) and (73, 60), the ground at y 104.
 */
export type MascotStatus = "idle" | "listening" | "thinking" | "writing" | "done" | "error";
/** Every value a status sets. A status change blends each one over 420ms. */
export interface Pose {
    /** Body: float offset, tilt in degrees about the base (60, 96), and squash. */
    ty: number;
    rot: number;
    sx: number;
    sy: number;
    /** Eyes: size, openness (1 open pill, -1 happy squint, 0 a closed line), brow opacity and height. */
    eyeScale: number;
    open: number;
    brow: number;
    browY: number;
    /** Gaze target in drawing units, the gaze spring's rate, the weight of idle glances and pointer following. */
    lookX: number;
    lookY: number;
    spring: number;
    glance: number;
    follow: number;
    /** Companion dot: centre, radius, opacity, depth (1 in front of the body, -1 behind it). */
    dotX: number;
    dotY: number;
    dotR: number;
    dotOpacity: number;
    depth: number;
    /** Done sparkle: presence, the two star scales and spins. */
    sparkle: number;
    star0: number;
    star1: number;
    spin0: number;
    spin1: number;
    /** Writing line: its end and opacity. */
    lineX: number;
    lineOpacity: number;
}
export declare const POSE_KEYS: readonly (keyof Pose)[];
interface Rest {
    x: number;
    y: number;
    r: number;
}
/** Below 56px the compact drawing frames tighter and draws bolder eyes and a bigger dot, with no ground. */
export interface Drawing {
    compact: boolean;
    viewBox: readonly [number, number, number, number];
    eyeHalf: number;
    eyeWidth: number;
    squintWidth: number;
    browWidth: number;
    /** Gaze offsets shrink on the compact face. */
    look: readonly [number, number];
    dotR: number;
    /** Where the dot rests (idle floats around its spot), with its radius. */
    rest: Record<"idle" | "listening" | "done" | "error", Rest> & {
        listeningStill: number;
    };
    orbit: {
        cy: number;
        rx: number;
        ry: number;
    };
    pen: {
        x0: number;
        x1: number;
        y: number;
        r: number;
        opacity: number;
    };
    stars: readonly {
        dx: number;
        dy: number;
        scale: number;
        twinkle: number;
        spin: number;
    }[];
}
export declare const DRAWINGS: Record<"full" | "compact", Drawing>;
export declare const PEBBLE = "M60 28C84 28 96 44 96 64C96 84 82 96 60 96C38 96 24 84 24 64C24 44 36 28 60 28Z";
export declare const STAR = "M0 -7C.9 -1.6 1.6 -.9 7 0C1.6 .9 .9 1.6 0 7C-.9 1.6 -1.6 .9 -7 0C-1.6 -.9 -.9 -1.6 0 -7Z";
export declare const SQUINT = "M-6.5 2.5Q0 -5.5 6.5 2.5";
export declare const LINE_DASH = "9 5.5 4.5 5.5 12 5.5 6 5.5 10 5.5";
export declare const n: (v: number) => string;
export declare const easeInOutCubic: (k: number) => number;
/** One writing cycle: three words written in 4/3s, the pen lifts and glides back in 0.41s, a short rest. */
export declare const WRITE_CYCLE = 1.75;
export interface Pen {
    x: number;
    y: number;
    /** End of the drawn line and its opacity. */
    line: number;
    lineOpacity: number;
}
/** The pen at `u` seconds into the cycle: a cursive wobble along the baseline, then an arc back. */
export declare function penAt(u: number, d: Drawing): Pen;
export interface Clock {
    /** Seconds the mascot has been animating, and seconds since the status began. */
    t: number;
    since: number;
}
/**
 * The pose of a status at a moment. `still` freezes every oscillator for the reduced-motion and
 * first-paint pose: eyes up with the dot over the head, two thirds of a line, the squint and sparkle.
 */
export declare function sample(status: MascotStatus, clock: Clock, d: Drawing, still?: boolean): Pose;
export declare const stillPose: (status: MascotStatus, d: Drawing) => Pose;
export declare function mixPose(a: Pose, b: Pose, k: number): Pose;
/** Pointer offset from the body centre (drawing units) to a gaze offset that eases off toward the edges. */
export declare function pointerLook(u: number, v: number, d: Drawing): [number, number];
/** Lid travel for a blink `t` seconds in: shuts over 55ms, holds, opens over 90ms. 0 open, 1 shut. */
export declare function blinkAt(t: number): number;
/** The error shake `t` seconds after the status changed: one decaying side-to-side swing, at rest in ~0.7s. */
export declare function shakeAt(t: number): number;
export interface Frame {
    group: string;
    ground: string;
    lineX: string;
    lineOpacity: string;
    dot: {
        cx: string;
        cy: string;
        r: string;
    };
    back: string;
    front: string;
    glint: string;
    eyes: [string, string];
    squints: [{
        transform: string;
        opacity: string;
    }, {
        transform: string;
        opacity: string;
    }];
    brows: {
        transform: string;
        opacity: string;
    };
    stars: {
        transform: string;
        opacity: string;
    }[];
}
export interface FrameInput {
    pose: Pose;
    drawing: Drawing;
    /** Eye offset after the gaze spring, lid travel 0..1, and the error shake in units. */
    gaze: {
        x: number;
        y: number;
    };
    lid: number;
    shake: number;
}
export declare function composeFrame({ pose: p, drawing: d, gaze, lid, shake }: FrameInput): Frame;
/** Reduced motion and first paint: the still pose with the eyes resting on its gaze. */
export declare function stillFrame(status: MascotStatus, d: Drawing): Frame;
export {};
