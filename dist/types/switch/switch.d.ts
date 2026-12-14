import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as Toggle from "@radix-ui/react-switch";
import "../lib/pui-foundation.css";
export interface SwitchProps extends ComponentPropsWithoutRef<typeof Toggle.Root> {
    label?: ReactNode;
    size?: "sm" | "md" | "lg";
}
export declare const Switch: import("react").ForwardRefExoticComponent<SwitchProps & import("react").RefAttributes<HTMLButtonElement>>;
export default Switch;
