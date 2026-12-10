/**
 * The confetti engine. Pieces leave from points on the button's pill outline, aimed away from a point near the
 * bottom of the pill's spine (so side pieces lean upward), then fall under gravity with air drag and a sideways
 * flutter. Every constant was fitted to per-frame traces of the original's canvas.
 */
/** Canvas reach around the button, in CSS pixels. */
export declare const REACH: {
    side: number;
    top: number;
    bottom: number;
};
export declare class Confetti {
    private pieces;
    /** Frame time of the last step; null right after a burst into an empty sky. */
    private last;
    private spawnedAt;
    get alive(): boolean;
    burst(count: number, w: number, h: number, colors: string[], now: number): void;
    /**
     * Advances every piece to the frame time and drops the ones whose life ran out. The first step after a burst
     * covers the wall time since the spawn, which can fall after the frame began.
     */
    step(frameTime: number): void;
    /** Draws in CSS pixels with the origin at the button's top-left corner. */
    draw(ctx: CanvasRenderingContext2D, width: number, height: number, dpr: number): void;
}
