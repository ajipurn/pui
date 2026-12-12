import { type TextareaHTMLAttributes } from "react";
import { type FieldProps } from "../lib/field";
import "../lib/pui-foundation.css";
export interface TextareaProps extends FieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
    resize?: "none" | "vertical" | "both";
}
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
