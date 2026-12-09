import { forwardRef, useLayoutEffect, useRef, type ButtonHTMLAttributes, type PointerEvent } from "react";
import { Spring, Ticker, useLatest, useReducedMotion } from "./motion";
import styles from "./button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "secondary" | "ghost";
  /** Shows a spinner over the label and keeps the button from being pressed again. */
  loading?: boolean;
}

/**
 * A small button whose label sits in a slot that springs to the label's width when it changes. Presses scale
 * the button down a touch; while loading a spinner replaces the label.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", loading = false, className, children, type = "button", onClick, onPointerDown, onPointerUp, onPointerLeave, ...rest },
  ref,
) {
  const slot = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const reducedRef = useLatest(reduced);

  useLayoutEffect(() => {
    const s = slot.current;
    const c = content.current;
    if (!s || !c) return;
    const width = () => c.getBoundingClientRect().width;
    const spring = new Spring(width(), 26);
    s.style.width = `${spring.x}px`;
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      s.style.width = `${spring.x}px`;
      return !spring.resting;
    });
    const ro = new ResizeObserver(() => {
      const w = width();
      if (Math.abs(w - spring.target) < 0.25) return;
      if (reducedRef.current) {
        spring.snap(w);
        s.style.width = `${w}px`;
      } else {
        spring.target = w;
        ticker.kick();
      }
    });
    ro.observe(c);
    return () => {
      ro.disconnect();
      ticker.stop();
    };
  }, []);

  const press = (e: PointerEvent<HTMLButtonElement>, down: boolean) => {
    const el = e.currentTarget;
    if (reducedRef.current || el.disabled || loading) return;
    el.animate([{ transform: down ? "scale(0.97)" : "none" }], {
      duration: down ? 120 : 260,
      easing: down ? "cubic-bezier(0.22, 1, 0.36, 1)" : "cubic-bezier(0.34, 1.4, 0.64, 1)",
      fill: "forwards",
    });
  };

  const classes = [styles.button, styles[variant], styles.sm, className].filter(Boolean).join(" ");
  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={(e) => {
        if (loading) return;
        onClick?.(e);
      }}
      onPointerDown={(e) => {
        press(e, true);
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        press(e, false);
        onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        if (e.buttons) press(e, false);
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {loading && (
        <span className={styles.loader} aria-hidden="true">
          <span className={styles.spinner} />
        </span>
      )}
      <span ref={slot} className={[styles.labelSlot, loading && styles.loadingLabel].filter(Boolean).join(" ")}>
        <span ref={content} className={styles.labelContent}>
          <span className={styles.labelPhase}>{children}</span>
        </span>
      </span>
    </button>
  );
});
