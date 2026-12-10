import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import "../lib/pui-foundation.css";
export interface SelectOption {
    value: string;
    /** The option's name, its typeahead text, and what the trigger shows. */
    label: string;
    /** pui: a muted second line under the label in the list, read as the option's description. */
    description?: ReactNode;
    disabled?: boolean;
}
export interface SelectProps extends Omit<ComponentPropsWithoutRef<typeof SelectPrimitive.Root>, "children"> {
    label: ReactNode;
    /** pui: hides the label visually; screen readers still announce it. */
    hideLabel?: boolean;
    description?: string;
    /** pui: marks the trigger invalid and shows this copy under it. */
    error?: string;
    /** pui: trigger height from --pui-control-height-*. */
    size?: "xs" | "sm" | "md" | "lg";
    placeholder?: string;
    id?: string;
    className?: string;
    options: SelectOption[];
}
export declare const Select: import("react").ForwardRefExoticComponent<SelectProps & import("react").RefAttributes<HTMLButtonElement>>;
