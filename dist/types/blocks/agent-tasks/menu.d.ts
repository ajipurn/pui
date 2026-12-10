import { type FocusEvent as ReactFocusEvent, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
export interface ChipOption {
    value: string;
    label: string;
    icon: ReactNode;
}
interface ChipMenuProps {
    /** Names the menu and prefixes the chip's label, as in "Repository: pui/web". */
    label: string;
    value: string;
    options: ChipOption[];
    onValueChange: (value: string) => void;
    reduced: boolean;
}
/**
 * A composer chip that opens a menu of radio items, behaving like a Radix dropdown: Enter, Space or
 * Arrow down open it on the first item, arrows move, Enter picks, Escape closes and refocuses the chip.
 */
export declare function ChipMenu({ label, value, options, onValueChange, reduced }: ChipMenuProps): import("react").JSX.Element;
/**
 * A tooltip for an icon button: opens after a short hover delay or at once on keyboard focus, sits
 * above its trigger, and describes it while shown.
 */
export declare function useTooltip(text: string): {
    props: {
        "aria-describedby": string | undefined;
        "data-state": string;
        onPointerEnter: (e: ReactPointerEvent<HTMLElement>) => void;
        onPointerLeave: () => void;
        onPointerDown: () => void;
        onFocus: (e: ReactFocusEvent<HTMLElement>) => void;
        onBlur: () => void;
        onKeyDown: (e: KeyboardEvent) => false | void;
    };
    node: import("react").ReactPortal | null;
};
export {};
