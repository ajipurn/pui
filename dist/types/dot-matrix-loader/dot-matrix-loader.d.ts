import "../lib/pui-foundation.css";
import { type CSSProperties } from "react";
import { type LoaderState, type Variant } from "./dot-matrix-engine";
export type { LoaderState as DotMatrixLoaderState, Variant as DotMatrixLoaderVariant } from "./dot-matrix-engine";
export interface DotMatrixLoaderProps {
    /** Pattern the dots play while loading, and the order they fill in once progress arrives. */
    variant?: Variant;
    /** "success" draws a check in dots, "error" a cross with a short shake; "loading" releases the glyph. */
    state?: LoaderState;
    /** Progress from 0 to 1. Leave undefined while the amount of work is unknown. */
    progress?: number;
    /** Rendered width and height in px. */
    size?: number;
    /** Any CSS color for the dots while loading. */
    accent?: string;
    /** Accessible name of the progress bar while loading. */
    label?: string;
    /** Announced politely, and the accessible name, when the state becomes success. */
    successLabel?: string;
    /** Announced politely, and the accessible name, when the state becomes error. */
    errorLabel?: string;
    /** Hides the loader and its live region from assistive technology. */
    decorative?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * A 7 by 7 grid of dots that plays a pattern while the amount of work is unknown, fills in the pattern's
 * own order once progress arrives and resolves into a check or a cross drawn in dots.
 */
export declare function DotMatrixLoader({ variant, state, progress, size, accent, label, successLabel, errorLabel, decorative, className, style, }: DotMatrixLoaderProps): import("react").JSX.Element;
