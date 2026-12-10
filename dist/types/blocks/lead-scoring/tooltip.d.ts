import { type FocusEvent } from "react";
/**
 * A short label above a trigger, after a hover delay or at once on keyboard focus. Spread `trigger`
 * on the element and render `tooltip` anywhere; it portals to the body so the card's clip can't cut it.
 */
export declare function useTooltip<T extends HTMLElement>(text: string): {
    trigger: {
        ref: import("react").RefObject<T | null>;
        "aria-describedby": string | undefined;
        onPointerEnter: (e: {
            pointerType: string;
        }) => void;
        onPointerLeave: () => void;
        onPointerDown: () => void;
        onFocus: (e: FocusEvent<T>) => void;
        onBlur: () => void;
    };
    tooltip: import("react").ReactPortal | null;
};
