/** One frame of the orb: every shape parameter after its spring, plus the resolved colours. */
export interface OrbFrame {
    /** Fluid clock in shader units; it runs faster while the orb is excited. */
    time: number;
    /** Accumulated swirl angle of the fluid, in turns. */
    swirl: number;
    /** Sphere radius multiplier (1 fills 60% of the canvas). */
    scale: number;
    /** Rim wobble as a fraction of the radius. */
    wobble: number;
    /** Live audio level, 0 to 1. */
    voice: number;
    /** Ripple ring strength while listening. */
    ring: number;
    /** Ripple phase, 0 to 1, wrapping. */
    ringPhase: number;
    /** Thinking band of light around the rim, 0 to 1. */
    shimmer: number;
    /** Angle of that band in radians, counter-clockwise from +x. */
    shimmerAngle: number;
    /** Strength of the soft light (or shadow) around the sphere. */
    halo: number;
    /** Muted desaturation, 0 to 1. */
    mute: number;
    /** Extra inner light from the voice. */
    bright: number;
    /** 1 on a dark theme. */
    dark: number;
    /** Body colour, inner light and highlight, as sRGB 0 to 1. */
    c1: Rgb;
    c2: Rgb;
    c3: Rgb;
}
export type Rgb = readonly [number, number, number];
export interface OrbRenderer {
    draw(frame: OrbFrame): void;
    dispose(): void;
}
/**
 * WebGL renderer for the orb, or null when WebGL is unavailable. Disposing frees the program and buffer but keeps
 * the context: a remount (StrictMode, a size change) gets the same context back from the same canvas.
 */
export declare function createGlRenderer(canvas: HTMLCanvasElement): OrbRenderer | null;
/** Canvas 2D fallback without WebGL: the same halo, rings and lit sphere as radial gradients, without the fluid. */
export declare function createCanvasRenderer(canvas: HTMLCanvasElement): OrbRenderer | null;
