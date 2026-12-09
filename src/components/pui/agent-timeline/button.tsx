import type { ButtonHTMLAttributes, Ref } from "react";
import styles from "./button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: "secondary" | "ghost";
  ref?: Ref<HTMLButtonElement>;
}

/** A small square icon button. */
export function IconButton({ variant, className, children, ref, ...rest }: ButtonProps) {
  return (
    <button ref={ref} type="button" className={[styles.button, styles[variant], className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </button>
  );
}
