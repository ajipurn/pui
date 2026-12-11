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
    /** pui: `quiet` drops the trigger's border and fill until hover, for a select inside a row or a toolbar. */
    variant?: "default" | "quiet";
    /** Shown while no option's value matches the value. An option may use the value "". */
    placeholder?: string;
    id?: string;
    /** Lands on the trigger, as in Arc. */
    className?: string;
    /** pui: lands on the field around the label, trigger and messages, for layout such as grid placement or width. */
    rootClassName?: string;
    options: SelectOption[];
}
export declare const Select: import("react").ForwardRefExoticComponent<SelectProps & import("react").RefAttributes<HTMLButtonElement>>;
