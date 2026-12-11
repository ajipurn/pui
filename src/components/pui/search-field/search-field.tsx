// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: imports the Arc foundation tokens; the stylesheet's tokens carry the --pui- prefix and give the field and clear button their type and a keyboard focus outline.
// pui: adds hideLabel (the label stays for screen readers), description, error, size (xs, sm, md, lg; md is Arc's field), an uncontrolled mode, and passes onChange through.
// pui: adds rootClassName, a class for the field around the label, search box and messages; className stays on the input.
"use client";
import { forwardRef, useId, useRef, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, X as Xmark } from "lucide-react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./search-field.module.css";
// pui: `size` is the control height, so the native `size` attribute (a width in characters) is not taken.
export interface SearchFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size" | "value" | "defaultValue"
> {
  label: ReactNode;
  /** pui: hides the label visually; screen readers still announce it. */
  hideLabel?: boolean;
  /** pui: helper copy under the field. */
  description?: string;
  /** pui: marks the field invalid and shows this copy under it. */
  error?: string;
  /** pui: field height from --pui-control-height-*. */
  size?: "xs" | "sm" | "md" | "lg";
  value?: string;
  /** pui: starts the field uncontrolled. */
  defaultValue?: string;
  /** Every change, typed or cleared, as the new text. */
  onValueChange?: (value: string) => void;
  /** pui: lands on the field around the label, search box and messages, for layout such as grid placement or width. `className` stays on the input, as in Arc. */
  rootClassName?: string;
}
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
  function SearchField(
    {
      label,
      hideLabel = false,
      description,
      error,
      size = "md",
      value,
      defaultValue = "",
      onValueChange,
      onChange,
      id,
      className,
      rootClassName,
      ...props
    },
    ref,
  ) {
    const generated = useId();
    const controlId = id ?? generated;
    const hintId = description ? `${controlId}-description` : undefined;
    const errorId = error ? `${controlId}-error` : undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const current = value ?? uncontrolledValue;
    const reduced = useReducedMotion();
    const inputRef = useRef<HTMLInputElement | null>(null);
    const setRefs = (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };
    // Clearing returns focus to the field, since the clear button unmounts under the pointer.
    // pui: it empties the input through its own input event, so onChange and onValueChange hear a clear like a keystroke, controlled or not.
    function clear() {
      const input = inputRef.current;
      if (!input) return;
      const setValue = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )?.set;
      setValue?.call(input, "");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    }
    return (
      <div className={[styles.field, rootClassName].filter(Boolean).join(" ")}>
        <label
          htmlFor={controlId}
          className={hideLabel ? styles.srOnly : undefined}
        >
          {label}
        </label>
        <div
          className={[styles.shell, styles[size]].filter(Boolean).join(" ")}
          data-filled={current ? "true" : undefined}
        >
          <Search width={18} height={18} aria-hidden="true" />
          <input
            {...props}
            ref={setRefs}
            id={controlId}
            type="search"
            value={current}
            onChange={(event) => {
              setUncontrolledValue(event.target.value);
              onChange?.(event);
              onValueChange?.(event.target.value);
            }}
            className={[styles.input, className].filter(Boolean).join(" ")}
            aria-invalid={error ? true : props["aria-invalid"]}
            aria-describedby={
              [props["aria-describedby"], hintId, errorId]
                .filter(Boolean)
                .join(" ") || undefined
            }
          />
          {/* The clear button has a reserved slot, so the field never changes width when it appears or leaves. */}
          <span className={styles.clearSlot}>
            <AnimatePresence initial={false}>
              {current ? (
                <motion.button
                  key="clear"
                  type="button"
                  tabIndex={0}
                  onClick={clear}
                  aria-label="Clear search"
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.8,
                          filter: `blur(${motionTokens.blur.subtle}px)`,
                        }
                  }
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: { duration: 0 } }
                      : {
                          opacity: 0,
                          scale: 0.8,
                          filter: `blur(${motionTokens.blur.subtle}px)`,
                          transition: {
                            duration: motionTokens.duration.instant,
                            ease: [...motionTokens.ease.standard],
                          },
                        }
                  }
                  whileTap={
                    reduced
                      ? undefined
                      : {
                          scale: 0.96,
                          transition: {
                            duration: motionTokens.duration.instant,
                            ease: [...motionTokens.ease.standard],
                          },
                        }
                  }
                  transition={
                    reduced
                      ? { duration: motionTokens.duration.instant }
                      : {
                          ...motionTokens.spring.snappy,
                          opacity: { duration: motionTokens.duration.fast },
                          filter: { duration: motionTokens.duration.fast },
                        }
                  }
                >
                  <Xmark width={16} height={16} aria-hidden="true" />
                </motion.button>
              ) : null}
            </AnimatePresence>
          </span>
        </div>
        {description && (
          <span id={hintId} className={styles.hint}>
            {description}
          </span>
        )}
        {error && (
          <span id={errorId} className={styles.error} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  },
);
