import { type ComponentPropsWithRef, type ReactNode } from "react";
import "../lib/pui-foundation.css";
export type BadgeTone = "neutral" | "success" | "info" | "warning" | "danger";
export type BadgeSize = "sm" | "md" | "lg";
export type BadgeColor = "teal" | "sky" | "orchid" | "violet" | "rose" | "amber";
export interface BadgeProps extends ComponentPropsWithRef<"span"> {
    tone?: BadgeTone;
    size?: BadgeSize;
    icon?: ReactNode;
    dot?: boolean;
    color?: BadgeColor;
    outline?: boolean;
    pill?: boolean;
}
export declare function Badge({ tone, size, color, dot, icon, outline, pill, className, children, ...props }: BadgeProps): import("react").JSX.Element;
export default Badge;
