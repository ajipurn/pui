import { type ButtonHTMLAttributes } from "react";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "secondary" | "ghost";
    /** Shows a spinner over the label and keeps the button from being pressed again. */
    loading?: boolean;
}
/**
 * A small button whose label sits in a slot that springs to the label's width when it changes. Presses scale
 * the button down a touch; while loading a spinner replaces the label.
 */
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
