import { type ButtonHTMLAttributes, type ReactNode } from "react";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    /** Shows a spinner over the label and blocks presses while an action runs. */
    busy?: boolean;
    /** When this changes, the old label fades away and the new one rises in. Defaults to the text label. */
    labelKey?: string;
    children: ReactNode;
}
/**
 * A small button whose label sits in a slot that springs to the label's width when it changes. While busy a
 * spinner replaces the label without changing the width, then shrinks away when the action finishes.
 */
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
