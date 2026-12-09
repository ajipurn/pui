import { forwardRef, useLayoutEffect, useRef, type ButtonHTMLAttributes, type PointerEvent } from "react";
import { Spring, Ticker, useReducedMotion } from "./motion";
import styles from "./button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

/**
 * A small button whose label sits in a slot that springs to the label's width when it changes. Presses scale
 * the button down a touch.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", className, children, type = "button", onPointerDown, onPointerUp, onPointerLeave, ...rest },
  ref,
) {
  const slot = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useLayoutEffect(() => {
    const s = slot.current;
    const c = content.current;
    if (!s || !c) return;
    const spring = new Spring(c.offsetWidth, 26);
    s.style.width = `${spring.x}px`;
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      s.style.width = `${spring.x}px`;
      return !spring.resting;
    });
    const ro = new ResizeObserver(() => {
      const w = c.offsetWidth;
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

  // The press runs on the compositor; it never shows up in the button's transition list.
  const press = (e: PointerEvent<HTMLButtonElement>, down: boolean) => {
    const el = e.currentTarget;
    if (reducedRef.current || el.disabled || el.getAttribute("aria-disabled") === "true") return;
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
      <span ref={slot} className={styles.labelSlot}>
        <span ref={content} className={styles.labelContent}>
          <span className={styles.labelPhase}>{children}</span>
        </span>
      </span>
    </button>
  );
});
