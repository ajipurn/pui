import { type ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface ElasticSliderMark {
    value: number;
    label?: string;
}
export interface ElasticSliderProps {
    /** Visible label; it also names the thumb. */
    label: string;
    /** Hides the header, label and readout, from view; the label still names the thumb. For a row that shows the name itself. */
    hideLabel?: boolean;
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    /** Runs once a drag is released or a key changes the value. */
    onValueCommit?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    /** PageUp, PageDown, and Shift with an arrow move this far. Defaults to a tenth of the range. */
    largeStep?: number;
    /** Detents. A dragged thumb clicks into each one and holds for a few pixels before letting go. Labels print under the track. */
    marks?: (number | ElasticSliderMark)[];
    /** Formats the readout, the bubble, and the spoken value. */
    format?: (value: number) => string;
    /** Show the value beside the label. The bubble over the thumb still appears while dragging or using keys. */
    showValue?: boolean;
    /** Icons at either end. The one on the side being pulled past its limit is pushed outward with the track. */
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    /** Submits the value with a form. */
    name?: string;
    disabled?: boolean;
    className?: string;
}
/**
 * A single value slider made of something that gives. The thumb swells under the finger, the track stretches like rubber past either
 * end and springs back with the release velocity, a value tag hangs off the thumb and sways with its speed, and marks act as detents
 * the thumb clicks into. Arrows, Shift+arrows, PageUp, PageDown, Home, and End work as in a native range input.
 */
export declare function ElasticSlider({ label, hideLabel, value, defaultValue, onValueChange, onValueCommit, min, max, step: stepProp, largeStep, marks, format, showValue, startIcon, endIcon, name, disabled, className, }: ElasticSliderProps): import("react").JSX.Element;
export default ElasticSlider;
