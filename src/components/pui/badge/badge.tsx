import type { ComponentPropsWithRef, ReactNode } from "react";
import "../lib/pui-foundation.css";
import s from "./badge.module.css";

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

export function Badge({ tone = "neutral", size = "md", color, dot, icon, outline, pill, className, children, ...props }: BadgeProps) {
  return (
    <span {...props} data-slot="badge" data-tone={color ?? tone} data-size={size} data-outline={outline || undefined}
      data-pill={pill || undefined} className={[s.badge, className].filter(Boolean).join(" ")}>
      {icon != null ? <span aria-hidden className={s.icon}>{icon}</span> : dot && <span aria-hidden className={s.dot} />}
      {children}
    </span>
  );
}
export default Badge;
