import type { InputHTMLAttributes, ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    label: ReactNode;
    /** pui: hides the label visually; screen readers still announce it. */
    hideLabel?: boolean;
    description?: string;
    error?: string;
    /** pui: control height from --pui-control-height-*. */
    size?: "xs" | "sm" | "md" | "lg";
    /** pui: lands on the field around the label, input and messages, for layout such as grid placement or width. `className` stays on the input, as in Arc. */
    rootClassName?: string;
}
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
