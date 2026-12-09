import { useContext, useEffect, useId, useLayoutEffect, useRef, useState, type InputHTMLAttributes, type Ref } from "react";
import { EASE_OUT } from "./motion";
import { Reduced } from "./parts";
import styles from "./billing-overview.module.css";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  error?: string;
  inputRef?: Ref<HTMLInputElement>;
}

/**
 * A labelled input. Its error opens below it, the slot easing open while the words blur in one after
 * another; a cleared error plays out before the slot closes.
 */
export function Field({ label, error, inputRef, ...input }: FieldProps) {
  const id = useId();
  const reduced = useContext(Reduced);
  const [shown, setShown] = useState(error);
  if (error && error !== shown) setShown(error);
  const slot = useRef<HTMLSpanElement>(null);
  const words = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (error || !shown) return;
    const el = slot.current;
    if (!el || reduced) {
      setShown(undefined);
      return;
    }
    const a = el.animate(
      [
        { height: `${el.offsetHeight}px`, opacity: 1 },
        { height: "0px", opacity: 0 },
      ],
      { duration: 200, easing: EASE_OUT, fill: "forwards" },
    );
    a.onfinish = () => setShown(undefined);
    return () => a.cancel();
  }, [error, shown, reduced]);

  useLayoutEffect(() => {
    const el = slot.current;
    if (!error || !el || reduced) return;
    el.animate(
      [
        { height: "0px", opacity: 0 },
        { height: `${el.offsetHeight}px`, opacity: 1 },
      ],
      { duration: 240, easing: EASE_OUT },
    );
    [...(words.current?.children ?? [])].forEach((w, i) =>
      w.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" },
        ],
        { duration: 260, delay: i * 30, easing: EASE_OUT, fill: "backwards" },
      ),
    );
  }, [error, reduced]);

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        className={styles.input}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      {shown && (
        <span ref={slot} className={styles.messageSlot}>
          <span id={`${id}-error`} className={styles.error} role="alert">
            <span className={styles.srOnly}>{shown}</span>
            <span ref={words} className={styles.words} aria-hidden="true">
              {shown.split(" ").map((w, i, all) => (
                <span key={`${shown}-${i}`} className={styles.word}>
                  {/\d/.test(w)
                    ? [...w].map((c, k) => (
                        <span key={k} className={styles.column}>
                          {c}
                        </span>
                      ))
                    : w}
                  {i < all.length - 1 && " "}
                </span>
              ))}
            </span>
          </span>
        </span>
      )}
    </div>
  );
}
