/**
 * The spring engine pui's animated entries share. A `Spring` chases its target on fixed 240 Hz substeps, so the motion is
 * the same at any frame rate; a `Ticker` runs a requestAnimationFrame loop only while something still moves; and
 * `springStep` is the closed form for engines that jump straight to any moment.
 */
/** A unit-mass spring, by angular frequency ω (rad/s) and damping ratio ζ (1, the default, is critical), or by stiffness and damping. */
export type SpringConfig = {
    omega: number;
    zeta?: number;
} | {
    stiffness: number;
    damping: number;
};
export type SpringOptions = SpringConfig & {
    /** The spring rests, and snaps onto its target, once it is within `eps` of it... */
    eps?: number;
    /** ...and moving slower than `restSpeed` (default `eps * 10`). */
    restSpeed?: number;
};
export declare class Spring {
    v: number;
    target: number;
    private k;
    private c;
    private readonly eps;
    private readonly restSpeed;
    x: number;
    constructor(x: number, options: SpringOptions);
    /** Changes the physics mid-flight; position, velocity and target carry over. */
    tune(config: SpringConfig): void;
    snap(to?: number): void;
    /** Advances `dt` seconds (at most 64 ms, so a stalled tab resumes rather than jumps) in 240 Hz substeps. */
    step(dt: number): void;
    get resting(): boolean;
}
/** A requestAnimationFrame loop that runs while `frame` returns true; `dt` is in seconds since the previous frame. */
export declare class Ticker {
    private raf;
    private last;
    private readonly frame;
    constructor(frame: (dt: number, now: number) => boolean);
    get running(): boolean;
    kick(): void;
    stop(): void;
    private run;
}
/** Closed-form step: offset `d0` and velocity `v0` after `t` seconds, exact for any frame length. */
export declare function springStep(d0: number, v0: number, config: SpringConfig, t: number): [d: number, v: number];
/**
 * A spring solved in closed form, so a frame of any length lands exactly where the motion would be, and a retarget
 * keeps the velocity. It snaps onto its target once within the rest threshold for the distance it set out to travel.
 */
export declare class ExactSpring {
    v: number;
    target: number;
    private rest;
    x: number;
    config: SpringConfig;
    constructor(x: number, config: SpringConfig);
    /** Sends the spring to `target`, switching to `config` when one is given. */
    set(target: number, config?: SpringConfig): void;
    snap(to?: number): void;
    step(dt: number): void;
    get resting(): boolean;
}
