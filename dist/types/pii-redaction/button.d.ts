import { type ButtonHTMLAttributes, type ReactNode, type Ref } from "react";
interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
    variant: "primary" | "secondary" | "ghost";
    /** Changes when the button turns into another action (Scan into Stop): the label crossfades, focus stays. */
    labelKey?: string;
    children: ReactNode;
    ref?: Ref<HTMLButtonElement>;
}
/**
 * A small button. One element carries successive actions, so keyboard focus stays put: the old label fades out in
 * 100ms, the new one in over 200ms, and the label slot springs to the new width.
 */
export declare function Button({ variant, labelKey, className, children, ref, ...rest }: ButtonProps): import("react").JSX.Element;
export {};
