import type { ButtonHTMLAttributes, Ref } from "react";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant: "secondary" | "ghost";
    ref?: Ref<HTMLButtonElement>;
}
/** A small square icon button. */
export declare function IconButton({ variant, className, children, ref, ...rest }: ButtonProps): import("react").JSX.Element;
export {};
