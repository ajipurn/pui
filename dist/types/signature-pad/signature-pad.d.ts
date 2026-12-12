import "../lib/pui-foundation.css";
/** A sampled point: position in pad units, pen pressure between 0 and 1 (or -1 when the device has none), and ms since the stroke began. */
export interface InkPoint {
    x: number;
    y: number;
    p: number;
    t: number;
}
export type InkColor = "black" | "blue" | "violet";
export type InkWidth = "fine" | "medium" | "bold";
export interface InkStroke {
    id: string;
    points: InkPoint[];
    color: InkColor;
    width: InkWidth;
    /** When the stroke began, in ms. Replay keeps the real rhythm between strokes. */
    at: number;
}
export interface OutlineOptions {
    /** Diameter of the stroke at half pressure, in pad units. */
    size: number;
    /** How much pressure changes the width, from 0 to 1. */
    thinning?: number;
    /** How far each point trails the pointer, from 0 to 1. Higher is smoother but lags more. */
    streamline?: number;
    /** Derive pressure from speed when the device reports none: fast is thin, slow is full. */
    simulatePressure?: boolean;
    /** Length over which the start and the end taper, in pad units. */
    taperStart?: number;
    taperEnd?: number;
    /** False while the stroke is still being drawn, so the end does not taper yet. */
    last?: boolean;
}
/** Pad coordinates. Strokes are stored in this space and scale with the pad. */
export declare const PAD_WIDTH = 600, PAD_HEIGHT = 260;
type Vec = [number, number];
/**
 * Turns sampled points into the outline of a variable width stroke, in the spirit of perfect-freehand. Points are streamlined
 * toward the pointer, width follows pen pressure or, for a mouse or finger, speed, the ends taper, sharp turns get round joins,
 * and both ends get round caps. Returns the outline polygon; pass it to `outlineToPath` for SVG.
 */
export declare function getStrokeOutline(input: InkPoint[], options: OutlineOptions): Vec[];
/** Draws an outline as one smooth closed path, with quadratic curves through the midpoints of its edges. */
export declare function outlineToPath(points: Vec[]): string;
/** The SVG path of a stroke, or of its first `upTo` ms while it is replayed. */
export declare function strokePath(stroke: Pick<InkStroke, "width" | "points">, upTo?: number): string;
/** A standalone SVG of the signature, cropped to the ink, with print ink colors. */
export declare function signatureToSvg(strokes: InkStroke[]): string;
/** A transparent PNG of the signature, cropped to the ink, at `scale` times pad resolution. */
export declare function signatureToPng(strokes: InkStroke[], scale?: number): Promise<Blob>;
/**
 * A signature field with real ink. Width follows pen pressure, or speed for a mouse or finger, and the ends taper like a nib
 * lifting off. It keeps undo and redo, clears with a wipe across the pad, replays the signature in its original rhythm,
 * and exports a cropped PNG or SVG. A "Sign here" hint rests on the baseline until the first stroke.
 * Keyboard: Mod+Z undoes, Shift+Mod+Z or Mod+Y redoes, and Delete clears.
 */
export interface SignaturePadProps {
    /** Printed under the baseline, such as the signer's name. */
    signer?: string;
    /** Resting hint on the baseline before the first stroke. */
    hint?: string;
    defaultColor?: InkColor;
    defaultWidth?: InkWidth;
    /** Receives the strokes after every change. */
    onChange?: (strokes: InkStroke[]) => void;
    /** File name for exports, without extension. */
    fileName?: string;
    /** Accessible name of the drawing surface. */
    label?: string;
    className?: string;
}
export declare function SignaturePad({ signer, hint, defaultColor, defaultWidth, onChange, fileName, label, className, }: SignaturePadProps): import("react").JSX.Element;
export default SignaturePad;
