/**
 * The padlock's moving parts. One requestAnimationFrame loop steps every part as a spring at 240 Hz and writes
 * transforms and opacity straight to the DOM through a cache that skips unchanged values. Locking is choreographed
 * by the physics: the shackle rests on the body until its short leg swings into line, drops, and its impact on
 * the floor dips the body, nods the lock and lights the keyhole. Every constant is fitted to per-frame traces of
 * the original.
 */
/** Shackle height in % of its own box: open, and the collar it clacks against on the way out. */
export declare const OPEN_Y = -19.643;
export declare const OPEN_SWIVEL = -36;
export declare const OPEN_LEAN = -7;
/** A mass-1 spring whose stiffness and damping can change with the phase of the motion. */
declare class Spring {
    x: number;
    target: number;
    k: number;
    c: number;
    v: number;
    constructor(x: number, target: number, k: number, c: number);
    tune(k: number, c: number): void;
    step(h: number): void;
    get resting(): boolean;
}
export interface Pointer {
    /** Pointer position across the pad, 0..1. */
    x: number;
    y: number;
}
export declare class PadlockEngine {
    private parts;
    private cache;
    private raf;
    private last;
    private time;
    private visible;
    locked: boolean;
    reduced: boolean;
    hover: Pointer | null;
    focused: boolean;
    pressed: boolean;
    /** While dragging: where the finger wants the shackle, in % of its box. */
    drag: number | null;
    y: Spring;
    swivel: Spring;
    lean: Spring;
    dip: Spring;
    squash: Spring;
    nod: Spring;
    tiltX: Spring;
    tiltY: Spring;
    press: Spring;
    glow: Spring;
    spill: Spring;
    bloom: Spring;
    sheenX: Spring;
    sheenO: Spring;
    /** One drag asks for one change. */
    requested: boolean;
    private swivelAt;
    private leanAt;
    private igniteAt;
    private landed;
    private lastRest;
    private lit;
    private collared;
    /** The shackle landed in the body (true) or hit its collar on the way out (false). */
    onSnap: (locked: boolean) => void;
    /** A drag asked to lock or unlock. */
    onRequest: (locked: boolean) => void;
    attach(root: HTMLElement): void;
    detach(): void;
    setVisible(v: boolean): void;
    /** Snaps every part to the resting pose of a state, for first paint and reduced motion. */
    pose(locked: boolean): void;
    setLocked(locked: boolean): void;
    /** Steps from the last frame to now, so a change shows in the very next paint. */
    private catchUp;
    /** Presses the padlock down (a held Space or pointer); the leg starts to turn a beat later. */
    setPressed(pressed: boolean): void;
    kick(): void;
    private frame;
    /** Where the short leg rests on the top plate while it is out of line with its hole. */
    private rest;
    private step;
    private request;
    /** The shackle hits the floor of the body. */
    private land;
    private set;
    private write;
}
export {};
