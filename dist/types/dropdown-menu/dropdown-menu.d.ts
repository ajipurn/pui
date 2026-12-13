import { type ReactElement, type ReactNode } from "react";
import "../lib/pui-foundation.css";
interface Row {
    label: string;
    description?: ReactNode;
    icon?: ReactNode;
    accessory?: ReactNode;
    disabled?: boolean;
}
interface Divided {
    separatorBefore?: boolean;
}
export interface DropdownItem extends Row, Divided {
    type?: "item";
    onSelect?: () => void;
    destructive?: boolean;
    current?: boolean;
}
export interface DropdownCheckboxItem extends Row, Divided {
    type: "checkbox";
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}
export interface DropdownRadioOption extends Row {
    value: string;
}
export interface DropdownRadioGroup extends Divided {
    type: "radio";
    label?: string;
    options: readonly DropdownRadioOption[];
    value: string;
    onValueChange: (value: string) => void;
}
export interface DropdownLabel extends Divided {
    type: "label";
    label: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
}
export interface DropdownSubmenu extends Row, Divided {
    type: "submenu";
    items: DropdownEntry[];
}
export type DropdownEntry = DropdownItem | DropdownCheckboxItem | DropdownRadioGroup | DropdownLabel | DropdownSubmenu;
/** A field above the rows. The app filters `items` by its value. */
export interface DropdownSearch {
    /** The field's accessible name. */
    label: string;
    placeholder?: string;
    value: string;
    onValueChange: (value: string) => void;
}
export type DropdownMenuProps = {
    items: DropdownEntry[];
    search?: DropdownSearch;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    side?: "left" | "right" | "bottom" | "top";
    align?: "start" | "center" | "end";
    modal?: boolean;
    /** The trigger can't be focused or opened. */
    disabled?: boolean;
    contentClassName?: string;
    dir?: "ltr" | "rtl";
} & ({
    trigger: ReactElement;
    label?: never;
    icon?: never;
} | {
    label: string;
    icon?: ReactNode;
    trigger?: never;
});
export declare function DropdownMenu({ items, search, label, icon, trigger, contentClassName, disabled, side, align, ...root }: DropdownMenuProps): import("react").JSX.Element;
export default DropdownMenu;
