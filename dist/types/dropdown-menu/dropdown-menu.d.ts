import type { ReactElement, ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface DropdownItem {
    /** pui: optional on a plain item; the other entry kinds name theirs. */
    type?: "item";
    label: string;
    /** pui: a muted second line under the label. The row grows to two lines and reads it as the item's description. */
    description?: ReactNode;
    /** pui: content at the row's end, before any check: a tag, a shortcut, a count. */
    accessory?: ReactNode;
    onSelect?: () => void;
    disabled?: boolean;
    /** The leading icon. In a two-line row it may be a larger mark, such as an avatar or a logo. */
    icon?: ReactNode;
    destructive?: boolean;
    separatorBefore?: boolean;
    /** pui: the item in effect, like the page you are on: it gets `aria-current` and a check at the end of the row. */
    current?: boolean;
}
/** pui: a `menuitemcheckbox` row with a check at its end when on. Toggling it keeps the menu open. */
export interface DropdownCheckboxItem {
    type: "checkbox";
    label: string;
    description?: ReactNode;
    accessory?: ReactNode;
    icon?: ReactNode;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    disabled?: boolean;
    separatorBefore?: boolean;
}
/** pui: one option of a radio group. */
export interface DropdownRadioOption {
    value: string;
    label: string;
    description?: ReactNode;
    accessory?: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
}
/** pui: a group of `menuitemradio` rows; the one whose value matches has a check at its end. Picking one closes the menu and
 *  then calls `onValueChange`, after focus is back on the trigger. */
export interface DropdownRadioGroup {
    type: "radio";
    /** A heading over the options, which also names the group. */
    label?: string;
    value: string;
    onValueChange: (value: string) => void;
    options: readonly DropdownRadioOption[];
    separatorBefore?: boolean;
}
/** pui: a heading row that is not an item: a group title, or a header with a mark and a second line (an account's name and email). */
export interface DropdownLabel {
    type: "label";
    label: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    separatorBefore?: boolean;
}
/** pui: a row that opens another menu beside it, holding its own entries. */
export interface DropdownSubmenu {
    type: "submenu";
    label: string;
    description?: ReactNode;
    /** Content before the chevron, such as the submenu's current choice. */
    accessory?: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
    separatorBefore?: boolean;
    items: DropdownEntry[];
}
/** pui: any row of the menu. A plain object without `type` is an item. */
export type DropdownEntry = DropdownItem | DropdownCheckboxItem | DropdownRadioGroup | DropdownLabel | DropdownSubmenu;
export type DropdownMenuProps = {
    items: DropdownEntry[];
    /** pui: the side of the trigger the menu opens on. Radix flips it when there is no room. */
    side?: "top" | "right" | "bottom" | "left";
    /** pui: how the menu lines up with the trigger along that side. */
    align?: "start" | "center" | "end";
    /** pui: `false` keeps the rest of the page live while the menu is open (hover, tooltips, scrolling, and a click outside lands as it closes the menu). */
    modal?: boolean;
    /** pui: whether the menu is open (controlled); pair it with `onOpenChange`. */
    open?: boolean;
    /** pui: whether the menu starts open (uncontrolled). */
    defaultOpen?: boolean;
    /** pui: called when the menu opens or closes. */
    onOpenChange?: (open: boolean) => void;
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
export declare function DropdownMenu({ label, items, icon, trigger, side, align, modal, open, defaultOpen, onOpenChange, }: DropdownMenuProps): import("react").JSX.Element;
export default DropdownMenu;
