import { forwardRef, useLayoutEffect, useRef, type ButtonHTMLAttributes, type PointerEvent } from "react";
import { EASE_OUT, Spring, Ticker, useLatest, useReducedMotion } from "./motion";
import styles from "./button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  /** Shows a spinner over the label and blocks presses while an action runs. */
  busy?: boolean;
  /** When this changes, the old label fades away and the new one pops in. Defaults to the text label. */
  labelKey?: string;
}

/**
 * A small button whose label sits in a slot that springs to the label's width when it changes. Presses scale
 * the button down a touch; while busy a spinner replaces the label without changing the width.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", busy = false, labelKey, className, children, type = "button", onClick, onPointerDown, onPointerUp, onPointerLeave, ...rest },
  ref,
) {
  const slot = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const phase = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const reducedRef = useLatest(reduced);
  const key = labelKey ?? (typeof children === "string" ? children : "");
  const shown = useRef({ key, html: "" });

  useLayoutEffect(() => {
    const s = slot.current;
    const c = content.current;
    if (!s || !c) return;
    const spring = new Spring(c.offsetWidth);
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

  // A changed label: the old copy fades where it stood while the new one pops in from a little smaller.
  useLayoutEffect(() => {
    const p = phase.current;
    const c = content.current;
    const old = shown.current;
    shown.current = { key, html: p?.innerHTML ?? "" };
    if (!p || !c || old.key === key || !old.html || reduced) return;
    const ghost = document.createElement("span");
    ghost.className = `${styles.labelPhase} ${styles.fading}`;
    ghost.setAttribute("aria-hidden", "true");
    ghost.innerHTML = old.html;
    c.appendChild(ghost);
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: EASE_OUT, fill: "forwards" }).onfinish = () => ghost.remove();
    p.animate(
      [
        { opacity: 0, transform: "scale(0.85)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 260, easing: EASE_OUT },
    );
  });

  // The press runs on the compositor; it never shows up in the button's transition list.
  const press = (e: PointerEvent<HTMLButtonElement>, down: boolean) => {
    const el = e.currentTarget;
    if (reducedRef.current || el.disabled || busy) return;
    el.animate([{ transform: down ? "scale(0.97)" : "none" }], {
      duration: down ? 120 : 260,
      easing: down ? EASE_OUT : "cubic-bezier(0.34, 1.4, 0.64, 1)",
      fill: "forwards",
    });
  };

  const classes = [styles.button, styles[variant], styles.sm, className].filter(Boolean).join(" ");
  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      onClick={(e) => {
        if (busy) {
          e.preventDefault();
          return;
        }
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
      {busy && (
        <span className={styles.loader} aria-hidden="true">
          <span className={styles.spinner} />
        </span>
      )}
      <span ref={slot} className={busy ? `${styles.labelSlot} ${styles.loadingLabel}` : styles.labelSlot}>
        <span ref={content} className={styles.labelContent}>
          <span ref={phase} className={styles.labelPhase}>
            {children}
          </span>
        </span>
      </span>
    </button>
  );
});
