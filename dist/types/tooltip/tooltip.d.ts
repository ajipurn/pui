import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import "../lib/pui-foundation.css";
export interface TooltipProps extends Omit<ComponentPropsWithRef<typeof TooltipPrimitive.Trigger>, "content" | "children" | "asChild"> {
    content: ReactNode;
    children: ReactElement;
    side?: "top" | "bottom" | "left" | "right";
    /** pui: keeps the bubble shut, and closes it if it is open. The trigger stays mounted, so it keeps its focus when this flips. */
    disabled?: boolean;
    /** pui: `false` keeps the bubble open when its trigger is pressed, so new content (say "Copied") shows in it. Defaults to `true`. */
    closeOnClick?: boolean;
}
export declare function Tooltip({ content, children, side, disabled, closeOnClick, onPointerDown, onClick, onFocus, ...triggerProps }: TooltipProps): import("react").JSX.Element;
export default Tooltip;
