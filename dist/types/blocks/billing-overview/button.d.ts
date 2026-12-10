import { type ButtonHTMLAttributes } from "react";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost";
    /** Shows a spinner over the label and blocks presses while an action runs. */
    busy?: boolean;
    /** When this changes, the old label fades away and the new one pops in. Defaults to the text label. */
    labelKey?: string;
}
/**
 * A small button whose label sits in a slot that springs to the label's width when it changes. Presses scale
 * the button down a touch; while busy a spinner replaces the label without changing the width.
 */
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
