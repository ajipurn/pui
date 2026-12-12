import type { ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface AccordionItem {
    title: string;
    content: ReactNode;
    disabled?: boolean;
}
export interface AccordionProps {
    items: AccordionItem[];
    defaultOpen?: number;
    /** Index of the expanded row. -1 closes every row. */
    open?: number;
    onOpenChange?: (index: number) => void;
    size?: "sm" | "md" | "lg";
    className?: string;
}
export declare function Accordion({ items, size, defaultOpen, open, onOpenChange, className }: AccordionProps): import("react").JSX.Element;
export interface DisclosureProps {
    title: ReactNode;
    children: ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
    size?: AccordionProps["size"];
    disabled?: boolean;
}
export declare function Disclosure({ title, children, open, defaultOpen, onOpenChange, className, size, disabled }: DisclosureProps): import("react").JSX.Element;
export default Accordion;
