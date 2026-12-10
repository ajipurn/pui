import type { InputHTMLAttributes } from "react";
import "../lib/pui-foundation.css";
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    description?: string;
    error?: string;
}
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
