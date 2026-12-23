import { type ComponentPropsWithRef, type ReactNode, type ReactElement } from "react";
import * as Hint from "@radix-ui/react-tooltip";
import "../lib/pui-foundation.css";
export interface TooltipProps extends Omit<ComponentPropsWithRef<typeof Hint.Trigger>, "children" | "asChild" | "content"> {
    children: ReactElement;
    content: ReactNode;
    disabled?: boolean;
    closeOnClick?: boolean;
    side?: "top" | "bottom" | "left" | "right";
    delayDuration?: number;
    contentClassName?: string;
}
export declare function Tooltip({ children, content, disabled, closeOnClick, side, delayDuration, onPointerDown, onPointerMove, onClick, onFocus, contentClassName, ...props }: TooltipProps): import("react").JSX.Element;
export default Tooltip;
