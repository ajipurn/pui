import { type ReactElement, type Ref } from "react";
interface TooltipProps {
    label: string;
    /** Only shows while true, so a full-width row with a visible label skips its tooltip. */
    enabled?: boolean;
    side?: "right" | "top";
    offset?: number;
    children: ReactElement<{
        ref?: Ref<HTMLElement>;
        "aria-describedby"?: string;
    }>;
}
/** A short label beside a trigger, shown on hover and keyboard focus, portalled above every clip. */
export declare function Tooltip({ label, enabled, side, offset, children }: TooltipProps): import("react").JSX.Element;
export {};
