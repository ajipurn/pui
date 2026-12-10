import { type KeyboardEvent, type ReactNode, type RefObject } from "react";
import type { Dim, Site } from "./metrics-dashboard-data";
import { type Filter, type RangeKey } from "./model";
/** Closes a popup on Escape or a press outside it, returning focus to its trigger on Escape. */
export declare function useDismiss(open: boolean, close: (restore: boolean) => void, refs: RefObject<HTMLElement | null>[]): void;
/** Up, Down, Home and End move focus through a menu's items. */
export declare function menuKeys(e: KeyboardEvent<HTMLElement>, selector: string): void;
/** The date range: Arc's dropdown menu with a check on the current range. */
export declare function DateMenu({ value, label, short, onChange }: {
    value: RangeKey | null;
    label: string;
    short: string;
    onChange: (key: RangeKey) => void;
}): import("react").JSX.Element;
/** Arc's popover holding a combobox over a listbox of filter values, grouped by dimension. */
export declare function FilterPopover({ site, filters, onAdd, children }: {
    site: Site;
    filters: Filter[];
    onAdd: (dim: Dim, id: string) => void;
    children?: ReactNode;
}): import("react").JSX.Element;
