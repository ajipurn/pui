import "../lib/pui-foundation.css";
/** Text shown beside the number. A function receives the value, so a unit can follow it: `n => n === 1 ? " seat" : " seats"`. */
export type NumberFieldAffix = string | ((value: number) => string);
interface NumberFieldBaseProps {
    label: string;
    /** Hides the label row from view; the label still names the field for assistive tech. Scrubbing needs the label shown. */
    hideLabel?: boolean;
    min?: number;
    max?: number;
    step?: number;
    /** PageUp, PageDown, and Shift with an arrow move this far. Defaults to ten steps. */
    largeStep?: number;
    description?: string;
    disabled?: boolean;
    id?: string;
    /** Text before the number, such as "$". */
    prefix?: NumberFieldAffix;
    /** Text after the number, such as " seats". */
    suffix?: NumberFieldAffix;
    /** Drag the label sideways to scrub the value, one step every few pixels. */
    scrub?: boolean;
    /** Formatting locale. Fixed by default so server and client render the same digits. */
    locale?: string;
    /** Fraction digits and grouping. Fraction digits follow the precision of `step` by default. */
    formatOptions?: {
        minimumFractionDigits?: number;
        maximumFractionDigits?: number;
        useGrouping?: boolean;
    };
    /** Control height, type size, and default width. */
    size?: NumberFieldSize;
    /** A short note beside the label when a press meets a limit or a typed value passes one. `false` hides it; a function writes the copy. */
    limitHint?: boolean | ((edge: "min" | "max", limit: number) => string);
}
/** A field that always holds a number. */
interface NumberFieldFilledProps {
    allowEmpty?: false;
    value?: number;
    /** Defaults to 0. */
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    placeholder?: never;
    emptyStart?: never;
}
/** A field that may be empty: `null` means unset, such as a setting left to its default. */
interface NumberFieldEmptyProps {
    allowEmpty: true;
    value?: number | null;
    /** Defaults to null. */
    defaultValue?: number | null;
    /** Gets null when the text is cleared. */
    onValueChange?: (value: number | null) => void;
    /** Shown in place of the number while the value is null, such as "Default". */
    placeholder?: string;
    /** The value the first step, arrow key or scrub sets on an empty field. Defaults to `min`, or 0 without a finite `min`. */
    emptyStart?: number;
}
export type NumberFieldProps = NumberFieldBaseProps & (NumberFieldFilledProps | NumberFieldEmptyProps);
export type NumberFieldSize = "sm" | "md" | "lg";
/**
 * A bounded number with odometer digits. Buttons and arrow keys repeat and speed up while held, PageUp and PageDown take
 * large steps, Home and End jump to the limits, and `scrub` lets the label be dragged. Typing edits a plain draft that
 * applies live while valid; the rolling digits return once it commits on Enter, blur, or the next step.
 */
export declare function NumberField(props: NumberFieldProps): import("react").JSX.Element;
export {};
