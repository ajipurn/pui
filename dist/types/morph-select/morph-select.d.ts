import type { ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface MorphSelectOption {
    value: string;
    label: string;
    /** A 20px mark shown before the label, in the list and in the trigger. An avatar or a plain icon. */
    icon?: ReactNode;
    /** Short trailing detail such as an offset or a count. Rendered with tabular numerals. */
    meta?: string;
    /** Extra words that match this option when searching. */
    keywords?: string;
    disabled?: boolean;
}
/** A labelled run of options. */
export interface MorphSelectGroup {
    label: string;
    options: MorphSelectOption[];
}
export type MorphSelectItem = MorphSelectOption | MorphSelectGroup;
/**
 * A select whose trigger is the list. Opening grows the trigger itself into the options surface, a highlight glides between options,
 * and the chosen option's label lifts out of the list and settles into the trigger while the trigger springs to its new width.
 * Supports groups, type-ahead, search for long lists, and the full listbox keyboard model.
 * Use it for compact property pickers and form fields with up to a few hundred options. Prefer a combobox when people mostly type free text.
 */
export interface MorphSelectProps {
    /** Visible label, also the accessible name of the trigger and the list. */
    label: string;
    /** Keeps the label for assistive technology only. */
    hideLabel?: boolean;
    items: MorphSelectItem[];
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string, option: MorphSelectOption) => void;
    placeholder?: string;
    /** Shows a search field in place of the trigger when open. "auto" turns it on above eight options. */
    searchable?: boolean | "auto";
    searchPlaceholder?: string;
    /** Width of the open surface in px. It never gets narrower than the trigger. Defaults to 272. */
    panelWidth?: number;
    /** Tallest the option list gets before it scrolls, in px. Defaults to 296. */
    maxListHeight?: number;
    /** Which edge of the trigger stays put while the surface grows. */
    align?: "start" | "end";
    /** Adds a hidden input for native form submission. */
    name?: string;
    disabled?: boolean;
    className?: string;
}
export declare function MorphSelect({ label, hideLabel, items, value, defaultValue, onValueChange, placeholder, searchable, searchPlaceholder, panelWidth, maxListHeight, align, name, disabled, className, }: MorphSelectProps): import("react").JSX.Element;
export default MorphSelect;
