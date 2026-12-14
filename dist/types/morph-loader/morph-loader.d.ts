import { type CSSProperties } from "react";
import { type MorphStatus, type MorphVariant } from "./morph-engine";
import "../lib/pui-foundation.css";
export type { MorphStatus, MorphVariant } from "./morph-engine";
export interface MorphLoaderProps {
    /** Loading shape. Changing it while loading morphs the strokes into the new shape. */
    variant?: MorphVariant;
    /** success folds the strokes into a check, error into a cross, loading gathers them back. */
    status?: MorphStatus;
    /** Rendered size in px. The drawing uses a 24 unit grid. */
    size?: number;
    /** Stroke thickness in grid units for ring, square, check, and cross. */
    strokeWidth?: number;
    /** Colors the check with --success and the cross with --danger. Off keeps currentColor. */
    tone?: boolean;
    /** Announced while loading. */
    label?: string;
    /** Announced on success. */
    successLabel?: string;
    /** Announced on error. */
    errorLabel?: string;
    /** Drops the status role and text, for loaders inside a control that announces its own state. */
    decorative?: boolean;
    className?: string;
    style?: CSSProperties;
}
/** A tiny loader drawn from four strokes that morph between shapes, then into a check or a cross. */
export declare function MorphLoader({ variant, status, size, strokeWidth, tone, label, successLabel, errorLabel, decorative, className, style, }: MorphLoaderProps): import("react").JSX.Element;
