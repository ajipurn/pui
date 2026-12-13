import { type RefObject } from "react";
import { type Bar, type Model } from "./model";
interface SpanCardProps {
    model: Model;
    /** The span to describe, or null to hide the card. */
    bar: Bar | null;
    axis: number;
    /** Changes when the plot scrolls or resizes, so the card re-anchors. */
    layoutKey: number;
    reduced: boolean;
    rootRef: RefObject<HTMLElement | null>;
    plotRef: RefObject<HTMLDivElement | null>;
}
/**
 * The card for the hovered, focused or pinned span. It sits above the span, or below when there is no room above,
 * glides between spans on the morph spring, springs to its new height and fades its content across.
 * It repeats the span's accessible name, so it is hidden from assistive technology.
 */
export declare function SpanCard({ model, bar, axis, layoutKey, reduced, rootRef, plotRef }: SpanCardProps): import("react").JSX.Element | null;
export {};
