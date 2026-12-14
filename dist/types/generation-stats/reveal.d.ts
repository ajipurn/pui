import { type HTMLAttributes, type ReactNode } from "react";
interface RevealProps extends HTMLAttributes<HTMLDivElement> {
    open: boolean;
    children: ReactNode;
}
/**
 * Mounts its children when it opens, springs their height open, and unmounts them once closed. Closing content
 * keeps what it showed when it began to close.
 */
export declare function Reveal({ open, children, ...rest }: RevealProps): import("react").JSX.Element | null;
export {};
