import type { ButtonHTMLAttributes } from "react";
import "../lib/pui-foundation.css";
import { type PuiLinkProps } from "../lib/pui-provider";
/** pui: `ghost-danger` is a ghost button in the danger color, for a destructive action in a toolbar or menu row. */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "ghost-danger";
export type ButtonSize = "xs" | "sm" | "md" | "lg";
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragEnd" | "onDragStart" | "onAnimationStart"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
}
/** pui: the Button's class list, for anything that should look like one: a router link, a download anchor, a file input's label.
 *  It carries the look and the color press feedback; ButtonLink adds the press scale. */
export declare function buttonClass({ variant, size, icon, className, }?: {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Square, as wide as it is tall, for content that is only an icon. */
    icon?: boolean;
    className?: string;
}): string;
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface IconButtonProps extends ButtonProps {
    /** An icon-only button needs an accessible name. */
    "aria-label": string;
}
/** A square Button that holds only an icon: as wide as it is tall at every size. */
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface ButtonLinkProps extends PuiLinkProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Square, for a link that holds only an icon. Give it an aria-label. */
    icon?: boolean;
}
/** pui: a link that looks and presses like a Button. It renders the link component from the nearest PuiProvider
 *  (a router's Link, say), or a plain anchor, and scales on press the way Button does. */
export declare function ButtonLink({ variant, size, icon, className, onPointerDown, ...props }: ButtonLinkProps): import("react").JSX.Element;
export default Button;
