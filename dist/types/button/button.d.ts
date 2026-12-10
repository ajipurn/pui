import type { ButtonHTMLAttributes } from "react";
import "../lib/pui-foundation.css";
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragEnd" | "onDragStart" | "onAnimationStart"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
}
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface IconButtonProps extends ButtonProps {
    /** An icon-only button needs an accessible name. */
    "aria-label": string;
}
/** A square Button that holds only an icon: as wide as it is tall at every size. */
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export default Button;
