import { forwardRef, useId, type InputHTMLAttributes } from "react";
import styles from "./input.module.css";

/** A labelled text field. */
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { label: string }>(function Input({ label, id, ...rest }, ref) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <input ref={ref} id={inputId} autoComplete="off" className={styles.input} {...rest} />
    </div>
  );
});
