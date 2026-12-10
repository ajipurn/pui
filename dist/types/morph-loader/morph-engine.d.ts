/**
 * The Morph loader's drawing model. Four strokes on a 24-unit grid, each a pose (centre, length,
 * direction, bend, width, opacity) whose every field rides its own spring. A shape is four target
 * poses; a loading loop adds offsets on top of the springs; a group rotation and a pop scale sit
 * above the strokes. Timings were fitted to per-frame traces of the original.
 */
export type MorphVariant = "dots" | "bars" | "ring" | "square";
export type MorphStatus = "loading" | "success" | "error";
/** Direction is in degrees, bend is the curvature 1/radius (0 draws a straight segment). */
export interface Pose {
    cx: number;
    cy: number;
    len: number;
    dir: number;
    bend: number;
    width: number;
    opacity: number;
}
export interface SpringConfig {
    k: number;
    c: number;
}
/** Closed-form unit-mass spring: offset d0 and velocity v0 after t seconds. */
export declare function springStep(d0: number, v0: number, { k, c }: SpringConfig, t: number): [number, number];
type Shape = readonly [Pose, Pose, Pose, Pose];
/** The four target poses for a shape. Ring, square, check and cross take the stroke width prop. */
export declare function shapeOf(variant: MorphVariant, status: MorphStatus, sw: number): Shape;
export interface MorphTarget {
    variant: MorphVariant;
    status: MorphStatus;
    strokeWidth: number;
    reduced: boolean;
}
export interface MorphNodes {
    group: SVGGElement;
    paths: readonly SVGPathElement[];
}
/**
 * Owns the springs and the frame loop. `set` retargets; the loop writes path data, widths, opacity and
 * the group transform straight to the DOM, and stops once the status has settled.
 */
export declare class MorphEngine {
    private strokes;
    private rot;
    private amp;
    private rotMode;
    private rotVel;
    private loopTime;
    private popStart;
    private scale;
    private clock;
    private last;
    private raf;
    private target;
    private nodes;
    private readonly offset;
    private written;
    constructor(initial: MorphTarget);
    attach(nodes: MorphNodes | null): void;
    private now;
    /** Brings every spring up to the present so a new target starts from where the drawing is now. */
    private sync;
    set(next: MorphTarget): void;
    private turnUpright;
    private settleInstantly;
    private kick;
    stop(): void;
    private frame;
    private get settled();
    private step;
    private write;
}
/** Static path data for the server render and the reduced-motion swap. */
export declare function staticPaths(variant: MorphVariant, status: MorphStatus, sw: number): {
    d: string;
    width: number;
    opacity: number;
}[];
export {};
