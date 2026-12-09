import { useId, useLayoutEffect, useRef } from "react";
import { Search, X } from "./icons";
import { EASE_OUT } from "./motion";
import styles from "./search-field.module.css";

interface SearchFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
  reduced: boolean;
}

/** A search input with a visually hidden label; Escape or the clear button empties it. */
export function SearchField({ label, placeholder, value, onValueChange, reduced }: SearchFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const clear = useRef<HTMLButtonElement>(null);
  const filled = value !== "";
  const wasFilled = useRef(filled);

  useLayoutEffect(() => {
    if (filled && !wasFilled.current && !reduced) {
      clear.current?.animate(
        [
          { opacity: 0, transform: "scale(0.6)", filter: "blur(2px)" },
          { opacity: 1, transform: "none", filter: "blur(0px)" },
        ],
        { duration: 200, easing: EASE_OUT },
      );
    }
    wasFilled.current = filled;
  }, [filled, reduced]);

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.shell} data-filled={filled || undefined}>
        <Search />
        <input
          ref={input}
          id={id}
          type="search"
          className={styles.input}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && value) {
              e.preventDefault();
              onValueChange("");
            }
          }}
        />
        <span className={styles.clearSlot}>
          {filled && (
            <button
              ref={clear}
              type="button"
              aria-label="Clear search"
              onClick={() => {
                onValueChange("");
                input.current?.focus();
              }}
            >
              <X size={16} />
            </button>
          )}
        </span>
      </div>
    </div>
  );
}
