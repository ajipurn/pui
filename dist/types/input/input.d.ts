import { type InputHTMLAttributes, type ReactNode } from "react";
import { type FieldProps } from "../lib/field";
import "../lib/pui-foundation.css";
export interface InputProps extends FieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    startAdornment?: ReactNode;
    endAdornment?: ReactNode;
    /** Native character count, independent of the control's size. */
    htmlSize?: number;
}
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
