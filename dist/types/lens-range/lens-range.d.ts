import { type CSSProperties } from "react";
import "../lib/pui-foundation.css";
export type RangeValue = [number, number];
export interface LensRangePreset {
    value: number;
    label: string;
}
export interface LensRangeProps {
    label?: string;
    value?: RangeValue;
    defaultValue?: RangeValue;
    onValueChange?: (value: RangeValue) => void;
    onValueCommit?: (value: RangeValue) => void;
    min?: number;
    max?: number;
    step?: number;
    largeStep?: number;
    minStepsBetweenThumbs?: number;
    presets?: readonly LensRangePreset[];
    magnet?: number;
    format?: (value: number) => string;
    thumbLabels?: [string, string];
    accent?: string;
    name?: string;
    disabled?: boolean;
    className?: string;
    style?: CSSProperties;
}
export declare function LensRange({ label, value, defaultValue, onValueChange, onValueCommit, min, max, step, largeStep, minStepsBetweenThumbs, presets, magnet, format, thumbLabels, accent, name, disabled, className, style, }: LensRangeProps): import("react").JSX.Element;
