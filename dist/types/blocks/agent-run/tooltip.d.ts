import { type FocusEvent, type PointerEvent } from "react";
/**
 * A text tooltip for an icon button. Opens 250ms after the pointer arrives, at once on keyboard focus, and sits
 * above the trigger in a portal so the card's clipping never cuts it.
 */
export declare function useTooltip(label: string): {
    triggerProps: {
        ref: (el: HTMLElement | null) => void;
        "data-state": "closed" | "delayed-open" | "instant-open";
        "aria-describedby": string | undefined;
        onPointerEnter: (e: PointerEvent) => void;
        onPointerLeave: () => void;
        onPointerDown: () => void;
        onFocus: (e: FocusEvent<HTMLElement>) => void;
        onBlur: () => void;
    };
    tooltip: import("react").ReactPortal | null;
};
