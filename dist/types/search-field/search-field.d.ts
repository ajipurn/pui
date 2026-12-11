import type { InputHTMLAttributes, ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue"> {
    label: ReactNode;
    /** pui: hides the label visually; screen readers still announce it. */
    hideLabel?: boolean;
    /** pui: helper copy under the field. */
    description?: string;
    /** pui: marks the field invalid and shows this copy under it. */
    error?: string;
    /** pui: field height from --pui-control-height-*. */
    size?: "xs" | "sm" | "md" | "lg";
    value?: string;
    /** pui: starts the field uncontrolled. */
    defaultValue?: string;
    /** Every change, typed or cleared, as the new text. */
    onValueChange?: (value: string) => void;
    /** pui: lands on the field around the label, search box and messages, for layout such as grid placement or width. `className` stays on the input, as in Arc. */
    rootClassName?: string;
}
export declare const SearchField: import("react").ForwardRefExoticComponent<SearchFieldProps & import("react").RefAttributes<HTMLInputElement>>;
