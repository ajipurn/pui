import type { InputHTMLAttributes, ReactElement, ReactNode, RefAttributes } from "react";
import "../lib/pui-foundation.css";
export interface ComboboxOption {
    value: string;
    label: string;
    disabled?: boolean;
    keywords?: string[];
}
/** pui: what a custom option row is told about itself. */
export interface ComboboxOptionState {
    /** Highlighted by the pointer or the arrow keys. */
    active: boolean;
    selected: boolean;
}
/** pui: control heights from the shared scale (--pui-control-height-xs|sm|md|lg). */
export type ComboboxSize = "xs" | "sm" | "md" | "lg";
export interface ComboboxProps<T extends ComboboxOption = ComboboxOption> extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "placeholder" | "size"> {
    label: string;
    options: T[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    description?: string;
    placeholder?: string;
    emptyMessage?: string;
    className?: string;
    /** pui: hides the label from view; screen readers still read it. */
    hideLabel?: boolean;
    /** pui: an error under the field; marks the input invalid and is announced when it appears. */
    error?: string;
    /** pui: the control's height from --pui-control-height-*, with type and icons to match. md is Arc's. */
    size?: ComboboxSize;
    /** pui: draws an option row's content in place of its label. Filtering still matches the label and keywords. In a long list every row must render at the same height. */
    renderOption?: (option: T, state: ComboboxOptionState) => ReactNode;
}
/** pui: generic over the option type, so renderOption receives the fields you add to each option. */
export declare const Combobox: <T extends ComboboxOption = ComboboxOption>(props: ComboboxProps<T> & RefAttributes<HTMLInputElement>) => ReactElement | null;
