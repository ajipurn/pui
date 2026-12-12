import { type ComponentPropsWithRef, type ReactNode } from "react";
import type { ControlSize } from "../lib/field";
import "../lib/pui-foundation.css";
export interface ComboboxOption {
    value: string;
    label: string;
    disabled?: boolean;
    keywords?: string[];
}
export interface ComboboxOptionState {
    active: boolean;
    selected: boolean;
}
export type ComboboxSize = ControlSize;
export interface ComboboxProps<T extends ComboboxOption = ComboboxOption> extends Omit<ComponentPropsWithRef<"input">, "value" | "defaultValue" | "onChange" | "size"> {
    label: string;
    options: readonly T[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    description?: string;
    emptyMessage?: string;
    hideLabel?: boolean;
    error?: string;
    size?: ComboboxSize;
    clearLabel?: string;
    rootClassName?: string;
    contentClassName?: string;
    renderOption?: (option: T, state: ComboboxOptionState) => ReactNode;
}
export declare function Combobox<T extends ComboboxOption = ComboboxOption>({ ref, label, options, value, defaultValue, onValueChange, size, renderOption, placeholder, emptyMessage, clearLabel, contentClassName, onKeyDown, onFocus, onBlur, onClick, disabled, readOnly, name, ...props }: ComboboxProps<T>): import("react").JSX.Element;
