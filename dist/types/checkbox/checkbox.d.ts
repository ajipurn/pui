import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import "../lib/pui-foundation.css";
export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, "onCheckedChange"> {
    /** pui: any content, not only text. */
    label?: ReactNode;
    description?: ReactNode;
    /** pui: shows the dash and reports aria-checked="mixed" whatever `checked` is, as on a native checkbox: a "select all" box over a partial selection.
     *  It only changes the look; a click still toggles `checked`. */
    indeterminate?: boolean;
    /** pui: called with the new state after a click. `checked="indeterminate"` becomes checked; under the `indeterminate` prop `checked` toggles. */
    onCheckedChange?: (checked: boolean) => void;
}
export declare const Checkbox: import("react").ForwardRefExoticComponent<CheckboxProps & import("react").RefAttributes<HTMLButtonElement>>;
