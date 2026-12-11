export type GrainState = "home" | "pouring" | "flying" | "loose";
export interface Grain {
    state: GrainState;
    /** Position in cells; settled grains sit on whole cells. */
    x: number;
    y: number;
    vx: number;
    vy: number;
    /** Target cell while pouring. */
    tx: number;
    ty: number;
    /** Palette entry and shade step (-2..2) chosen when the grain is made. */
    tone: number;
    shade: number;
    /** Seconds a loose grain has rested; resting grains outside the letters drift away. */
    rest: number;
}
export interface Sand {
    readonly width: number;
    readonly height: number;
    readonly grains: Grain[];
    /** Forms new letters: "pour" from above, "swap" collapses the old word first, "instant" places them. */
    setTarget(mask: Uint8Array, mode: "pour" | "swap" | "instant"): void;
    /** Pointer at (x, y) in cells moving at (vx, vy) cells/s; digs a radius of `r` cells. */
    dig(x: number, y: number, vx: number, vy: number, r: number, now: number): void;
    /** The pointer left or lifted. */
    release(now: number): void;
    /** Advances by dt seconds; returns false once every grain has settled and nothing is pending. */
    step(dt: number, now: number): boolean;
    /** Writes RGBA pixels, one per cell, using the palette's base colours. */
    paint(out: Uint32Array, palette: readonly (readonly [number, number, number])[]): void;
}
export declare function createSand(width: number, height: number, tones: number): Sand;
