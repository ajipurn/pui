"use client";

import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as Box from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import "../lib/pui-foundation.css";
import control from "../lib/control.module.css";
import styles from "./checkbox.module.css";

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof Box.Root>, "onCheckedChange"> {
  label?: ReactNode;
  description?: ReactNode;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: "sm" | "md" | "lg";
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { label, description, indeterminate, onCheckedChange, size = "md", className, id, ...props }, ref,
) {
  const generated = useId();
  const key = id ?? generated;
  const hint = description != null ? key + "-hint" : undefined;
  // A mixed summary can represent either underlying boolean. Let Radix toggle that boolean.
  const box = (
    <Box.Root
      {...props}
      id={key}
      ref={ref}
      data-size={size}
      data-slot="checkbox"
      aria-describedby={[props["aria-describedby"], hint].filter(Boolean).join(" ") || undefined}
      {...(indeterminate && { "aria-checked": "mixed" as const, "data-state": "indeterminate" })}
      onCheckedChange={(next) => onCheckedChange?.(next === true)}
      className={[styles.box, control.focus, className].filter(Boolean).join(" ")}
    >
      <Check aria-hidden strokeWidth={3} />
      <Minus aria-hidden strokeWidth={3} />
    </Box.Root>
  );
  if (label == null && !hint) return box;
  return (
    <span className={styles.row} data-slot="checkbox-row">
      {box}
      <span className={styles.copy}>
        {label != null && <label htmlFor={key}>{label}</label>}
        {hint && <span className={styles.hint} id={hint}>{description}</span>}
      </span>
    </span>
  );
});
