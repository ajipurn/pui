import "../lib/pui-foundation.css";
export interface RatingProps {
    label: string;
    value?: number;
    defaultValue?: number;
    /** Receives the committed value; 0 means the rating was cleared. */
    onChange?: (value: number) => void;
    max?: number;
    readOnly?: boolean;
    disabled?: boolean;
    description?: string;
    size?: "sm" | "md" | "lg";
    className?: string;
    /** Pointer, touch, and arrow keys move in half stars. */
    allowHalf?: boolean;
    /** Choosing the current value again clears it; Backspace and Delete clear from the keyboard. */
    allowClear?: boolean;
    /** Show the word or number for the previewed value beside the stars. */
    showValue?: boolean;
    /** One word per whole star. Five whole stars default to "Poor" through "Excellent"; anything else reads "4 out of 5". */
    valueLabels?: readonly string[];
    /** Shown beside empty stars. */
    emptyLabel?: string;
    /** Submits the value with a surrounding form. */
    name?: string;
}
export declare function Rating({ label, value, defaultValue, onChange, max, readOnly, disabled, description, size, className, allowHalf, allowClear, showValue, valueLabels, emptyLabel, name, }: RatingProps): import("react").JSX.Element;
