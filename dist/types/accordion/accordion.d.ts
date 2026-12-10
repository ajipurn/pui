import type { ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface AccordionItem {
    title: string;
    content: ReactNode;
}
export interface AccordionProps {
    items: AccordionItem[];
    defaultOpen?: number;
    /** "lg" suits page-level FAQs: questions at the large text size, answers at body size. */
    size?: "md" | "lg";
}
export declare function Accordion({ items, defaultOpen, size }: AccordionProps): import("react").JSX.Element;
export interface DisclosureProps {
    /** The trigger's label; any content, such as an icon, a name and a status chip. */
    title: ReactNode;
    children: ReactNode;
    /** Controlled open state; pair with onOpenChange. */
    open?: boolean;
    /** Uncontrolled start state. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
}
/** pui: one collapsible section, drawn as a one-row Accordion with the same height spring and reduced-motion behaviour. */
export declare function Disclosure({ title, children, open, defaultOpen, onOpenChange, className }: DisclosureProps): import("react").JSX.Element;
export default Accordion;
