import { type ButtonHTMLAttributes } from "react";
import { type PuiLinkProps } from "../lib/pui-provider";
import type { ControlSize } from "../lib/field";
import "../lib/pui-foundation.css";
export type ButtonSize = ControlSize;
export type ButtonVariant = "primary" | "secondary" | "ghost" | "ghost-danger" | "danger";
interface ButtonStyle {
    size?: ButtonSize;
    variant?: ButtonVariant;
    className?: string;
    icon?: boolean;
}
export declare function buttonClass({ size, variant, icon, className }?: ButtonStyle): string;
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    size?: ButtonSize;
    variant?: ButtonVariant;
    loading?: boolean;
}
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface IconButtonProps extends ButtonProps {
    "aria-label": string;
}
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface ButtonLinkProps extends PuiLinkProps, ButtonStyle {
}
export declare function ButtonLink({ icon, variant, size, className, ...props }: ButtonLinkProps): import("react").JSX.Element;
export default Button;
