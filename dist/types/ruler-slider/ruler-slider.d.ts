import "../lib/pui-foundation.css";
export interface RulerSliderProps {
    /** Visible label; it also names the control. */
    label: string;
    /** Hides the label from view; it still names the tape. For a row that shows the name itself. */
    hideLabel?: boolean;
    /** Shows the large readout above the tape. Turn it off for a compact ruler whose needle and tick labels show the value. */
    showValue?: boolean;
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    /** Runs once the tape comes to rest after a drag, a flick, a tap, or a key. */
    onValueCommit?: (value: number) => void;
    min?: number;
    max?: number;
    /** The value of one small tick. The tape always rests on a tick. */
    step?: number;
    /** PageUp, PageDown, and Shift with an arrow move this far. Defaults to one labelled tick. */
    largeStep?: number;
    /** Small ticks between labelled ticks. */
    majorEvery?: number;
    /** Pixels between small ticks. Wider spacing gives finer control. */
    spacing?: number;
    /** Formats the readout, the tick labels, and the spoken value. */
    format?: (value: number) => string;
    /** Unit shown after the readout and spoken with the value, such as "cm". */
    unit?: string;
    /** Submits the value with a form. */
    name?: string;
    disabled?: boolean;
    className?: string;
}
/**
 * A precise value input shaped like a tape measure. A ruler of ticks slides under a fixed needle: drag it 1:1, flick it and it coasts
 * with momentum onto a tick, pull it past either end and it rubber-bands back, or tap a spot to glide it there. The readout rolls each
 * digit as the tape passes. Arrows step one tick, Shift+arrows and PageUp or PageDown move one labelled tick, Home and End go to the ends,
 * and horizontal trackpad scrolling moves the tape.
 */
export declare function RulerSlider({ label, hideLabel, showValue, value, defaultValue, onValueChange, onValueCommit, min, max, step: stepProp, largeStep, majorEvery, spacing, format, unit, name, disabled, className, }: RulerSliderProps): import("react").JSX.Element;
export default RulerSlider;
