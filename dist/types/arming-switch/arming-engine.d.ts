/**
 * The arming switch's moving parts. One requestAnimationFrame loop steps every part at 240 Hz and
 * writes transforms, opacity and SVG attributes straight to the DOM through a write cache; it sleeps
 * when everything is at rest. Constants are fitted to the reference drawing's motion.
 */
export type Hue = "amber" | "green" | "red";
/** Lever angles (rotateX) at its two stops, and the cover's open stop, in degrees. */
export declare const LEVER_SAFE = -122;
export declare const LEVER_ARMED = -58;
export declare const COVER_OPEN = 96;
/** Under-damped jolt: an impulse on the panel's tilt that rings out in about a quarter second. */
declare class Jolt {
    x: number;
    v: number;
    kick(v: number): void;
    step(h: number): void;
    get resting(): boolean;
}
export interface EngineTargets {
    open: boolean;
    armed: boolean;
    holding: boolean;
    running: boolean;
    /** Which lamp colour shows when the switch is not armed and idle: the result of the last run. */
    result: "none" | "done" | "failed";
    holdMs: number;
    hover: boolean;
    reduced: boolean;
}
export declare class ArmingEngine {
    private nodes;
    private cache;
    private raf;
    private last;
    private visible;
    t: EngineTargets;
    cover: {
        a: number;
        v: number;
        drag: number | null;
        wobbleAt: number;
    };
    lever: {
        a: number;
        v: number;
        drag: number | null;
    };
    lean: {
        x: number;
        y: number;
        vx: number;
        vy: number;
        tx: number;
        ty: number;
    };
    jolt: Jolt;
    glow: Record<Hue, number>;
    lens: {
        s: number;
        v: number;
    };
    ring: {
        p: number;
        rate: number;
        opacity: number;
        green: number;
        greenAt: number;
    };
    spin: {
        a: number;
        o: number;
    };
    flickerAt: number;
    completeAt: number;
    failedAt: number;
    time: number;
    /** Called when the hold fills completely; and when a closing cover throws the switch to safe. */
    onComplete: () => void;
    onCoverThrow: () => void;
    attach(root: HTMLElement): void;
    setVisible(v: boolean): void;
    update(next: Partial<EngineTargets>): void;
    /** Reduced motion: every part jumps to its pose for the current targets. */
    settle(): void;
    setLean(x: number, y: number): void;
    hop(v?: number): void;
    burst(hue: "accent" | Hue, scale: number): void;
    private sweep;
    kick(): void;
    stop(): void;
    private tick;
    private glowTarget;
    private stepReduced;
    private step;
    private wobbleAmp;
    private landCover;
    private complete;
    private awake;
    private set;
    paint(): void;
}
export {};
