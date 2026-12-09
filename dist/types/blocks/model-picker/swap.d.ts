import { type ReactNode } from "react";
interface SwapProps {
    /** Content identity: a new id crossfades the old content out and the new one in. */
    id: string;
    children: ReactNode;
    as?: "span" | "p";
    className?: string;
    /** Where the entering content starts, e.g. "translateY(3px)". */
    from: string;
    reduced: boolean;
}
/**
 * Crossfades content in place. The outgoing layer stays mounted (marked data-phase="exit" so CSS can
 * take it out of flow or stack it) while it fades in 100 ms; the incoming one fades in over 150 ms
 * and settles from `from`. Layers with no content render nothing.
 */
export declare function Swap({ id, children, as: Tag, className, from, reduced }: SwapProps): import("react").JSX.Element;
export {};
