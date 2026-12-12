import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as Box from "@radix-ui/react-checkbox";
import "../lib/pui-foundation.css";
export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof Box.Root>, "onCheckedChange"> {
    label?: ReactNode;
    description?: ReactNode;
    indeterminate?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    size?: "sm" | "md" | "lg";
}
export declare const Checkbox: import("react").ForwardRefExoticComponent<CheckboxProps & import("react").RefAttributes<HTMLButtonElement>>;
