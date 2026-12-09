import { forwardRef, useLayoutEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { EASE_OUT, POP, Spring, Ticker, useLatest, useReducedMotion } from "./motion";
import styles from "./button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  /** Shows a spinner over the label and blocks presses while an action runs. */
  busy?: boolean;
  /** When this changes, the old label fades away and the new one rises in. Defaults to the text label. */
  labelKey?: string;
  children: ReactNode;
}

/**
 * A small button whose label sits in a slot that springs to the label's width when it changes. While busy a
 * spinner replaces the label without changing the width, then shrinks away when the action finishes.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", busy = false, labelKey, className, children, type = "button", onClick, ...rest },
  ref,
) {
  const button = useRef<HTMLButtonElement | null>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const phase = useRef<HTMLSpanElement>(null);
  const loader = useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();
  const reducedRef = useLatest(reduced);
  const key = labelKey ?? (typeof children === "string" ? children : "");
  const shown = useRef({ key, html: "", busy });

  // The slot follows the label's width on a spring, so a longer label pushes the button open smoothly.
  useLayoutEffect(() => {
    const s = slot.current;
    const c = content.current;
    if (!s || !c) return;
    const width = () => c.getBoundingClientRect().width;
    const spring = new Spring(width(), 0.01);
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
  }, [reducedRef]);

  useLayoutEffect(() => {
    const p = phase.current;
    const c = content.current;
    const old = shown.current;
    shown.current = { key, html: p?.innerHTML ?? "", busy };
    if (reduced) return;
    // The spinner pops in from smaller and shrinks away when the work is done.
    if (busy && !old.busy && loader.current) {
      loader.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: EASE_OUT });
      loader.current.animate([{ transform: "scale(0.7)" }, { transform: "none" }], POP);
    }
    const leaving = loader.current;
    if (!busy && old.busy && leaving && button.current && !leaving.isConnected) {
      button.current.appendChild(leaving);
      leaving.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(0.8)" }], {
        duration: 120,
        easing: EASE_OUT,
        fill: "forwards",
      }).onfinish = () => leaving.remove();
    }
    // A changed label: the old copy fades where it stood while the new one rises in.
    if (!p || !c || old.key === key || !old.html) return;
    const ghost = document.createElement("span");
    ghost.className = `${styles.labelPhase} ${styles.fading}`;
    ghost.setAttribute("aria-hidden", "true");
    ghost.innerHTML = old.html;
    c.appendChild(ghost);
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: EASE_OUT, fill: "forwards" }).onfinish = () =>
      ghost.remove();
    p.animate(
      [
        { opacity: 0, transform: "translateY(2px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 200, easing: EASE_OUT },
    );
  });

  const classes = [styles.button, styles[variant], styles.sm, className].filter(Boolean).join(" ");
  return (
    <button
      ref={(el) => {
        button.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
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
      {...rest}
    >
      {busy && (
        <span
          ref={(el) => {
            if (el) loader.current = el;
          }}
          className={styles.loader}
          aria-hidden="true"
        >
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
