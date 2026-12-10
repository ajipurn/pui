import type { ReactNode, TextareaHTMLAttributes } from "react";
import "../lib/pui-foundation.css";
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: ReactNode;
    /** pui: hides the label visually; screen readers still announce it. */
    hideLabel?: boolean;
    description?: string;
    error?: string;
}
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
