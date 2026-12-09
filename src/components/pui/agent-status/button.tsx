import { useRef, type ButtonHTMLAttributes, type Ref } from "react";
import styles from "./button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: "primary" | "secondary" | "ghost";
  /** Changes when the button turns into another action (Pause into Resume): the label crossfades, focus stays. */
  labelKey?: string;
  ref?: Ref<HTMLButtonElement>;
}

/** A small button. One element carries successive actions so keyboard focus stays in place. */
export function Button({ variant, labelKey, className, children, ref, ...rest }: ButtonProps) {
  const firstKey = useRef(labelKey);
  return (
    <button ref={ref} type="button" className={[styles.button, styles[variant], className].filter(Boolean).join(" ")} {...rest}>
      <span key={labelKey} className={styles.label} data-morph={labelKey !== firstKey.current || undefined}>
        {children}
      </span>
    </button>
  );
}
