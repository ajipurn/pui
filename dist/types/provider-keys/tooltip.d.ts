import { type FocusEvent, type KeyboardEvent, type PointerEvent, type RefObject } from "react";
/**
 * One tooltip for the whole card. Triggers carry `data-tip="<id>"`; the card delegates pointer and focus
 * events here, and `label(id)` names the current text, so a label that changes while open (Copy key to
 * Copied) crossfades in place. `forced` holds a tooltip open on its trigger, as after a copy.
 */
export declare function useTooltip(root: RefObject<HTMLElement | null>, label: (id: string) => string | null, forced: string | null): {
    handlers: {
        onPointerOver(e: PointerEvent): void;
        onPointerOut(e: PointerEvent): void;
        onPointerDown(e: PointerEvent): void;
        onFocus(e: FocusEvent): void;
        onBlur(e: FocusEvent): void;
        onKeyDown(e: KeyboardEvent): void;
    };
    layer: import("react").JSX.Element;
};
