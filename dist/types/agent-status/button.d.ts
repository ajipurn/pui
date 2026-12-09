import { type ButtonHTMLAttributes, type Ref } from "react";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant: "primary" | "secondary" | "ghost";
    /** Changes when the button turns into another action (Pause into Resume): the label crossfades, focus stays. */
    labelKey?: string;
    ref?: Ref<HTMLButtonElement>;
}
/** A small button. One element carries successive actions so keyboard focus stays in place. */
export declare function Button({ variant, labelKey, className, children, ref, ...rest }: ButtonProps): import("react").JSX.Element;
export {};
