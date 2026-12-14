import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as List from "@radix-ui/react-select";
import { type FieldProps } from "../lib/field";
import "../lib/pui-foundation.css";
export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
    description?: ReactNode;
}
export interface SelectProps extends FieldProps, Omit<ComponentPropsWithoutRef<typeof List.Root>, "children"> {
    options: SelectOption[];
    id?: string;
    placeholder?: string;
    variant?: "default" | "quiet";
    className?: string;
    contentClassName?: string;
}
export declare const Select: import("react").ForwardRefExoticComponent<SelectProps & import("react").RefAttributes<HTMLButtonElement>>;
