import type { ReactElement, ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface DropdownItem {
    label: string;
    onSelect?: () => void;
    disabled?: boolean;
    icon?: ReactNode;
    destructive?: boolean;
    separatorBefore?: boolean;
}
export type DropdownMenuProps = {
    items: DropdownItem[];
    /** pui: the side of the trigger the menu opens on. Radix flips it when there is no room. */
    side?: "top" | "right" | "bottom" | "left";
    /** pui: how the menu lines up with the trigger along that side. */
    align?: "start" | "center" | "end";
} & ({
    label: string;
    icon?: ReactNode;
    trigger?: never;
} | {
    /** pui: your own trigger in place of Arc's labelled one: a Button, an IconButton, or any element that forwards its ref and props to a focusable DOM element. */
    trigger: ReactElement;
    label?: never;
    icon?: never;
});
export declare function DropdownMenu({ label, items, icon, trigger, side, align, }: DropdownMenuProps): import("react").JSX.Element;
export default DropdownMenu;
