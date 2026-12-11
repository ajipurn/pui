import type { ComponentPropsWithoutRef } from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import "../lib/pui-foundation.css";
export interface SwitchProps extends ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
    label?: string;
    /** pui: `sm` is a smaller track (34 by 20) on a --pui-control-height-sm row, for dense lists and toolbars. Defaults to md, Arc's switch. */
    size?: "sm" | "md";
}
export declare const Switch: import("react").ForwardRefExoticComponent<SwitchProps & import("react").RefAttributes<HTMLButtonElement>>;
export default Switch;
