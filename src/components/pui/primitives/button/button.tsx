import { useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type PointerEvent, type ReactNode } from "react";
import { Spring, Ticker } from "../internal/spring";
import { useReducedMotion } from "../internal/use-reduced-motion";
import "../internal/tokens.css";
import styles from "./button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface ButtonProps extends Omit<ComponentPropsWithRef<"button">, "children"> {
  /** Defaults to "secondary". */
  variant?: ButtonVariant;
  /** Shows a spinner over the label and blocks presses; the button keeps its width. */
  loading?: boolean;
  /** When this changes, the old label fades out, the new one rises in, and the width springs between them. */
  labelKey?: string | number;
  children?: ReactNode;
}

export interface IconButtonProps extends Omit<ButtonProps, "children" | "labelKey"> {
  /** An icon-only button needs an accessible name. */
  "aria-label": string;
  /** The icon. */
  children: ReactNode;
}

interface Label {
  key: string | number | undefined;
  /** The label that showed before the key changed, while it fades out. */
  leaving: ReactNode;
  /** Counts key changes. Each one remounts the incoming label and springs the width. */
  n: number;
}

const PRESS = { duration: 120, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" } as const;
const RELEASE = { duration: 260, easing: "cubic-bezier(0.34, 1.4, 0.64, 1)", fill: "forwards" } as const;

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/**
 * A button that keeps one element across successive actions, so focus stays put. A new `labelKey` swaps the
 * label in place, `loading` holds the width under a spinner, and presses scale the button down a touch.
 */
export function Button({
  variant = "secondary",
  loading = false,
  labelKey,
  type = "button",
  className,
  children,
  onClick,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  "aria-disabled": ariaDisabled,
  ...rest
}: ButtonProps) {
  const reduced = useReducedMotion();
  const slot = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const exiting = useRef<HTMLSpanElement>(null);
  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);

  // The label as last committed, so a key change can play it out.
  const shown = useRef<ReactNode>(children);
  useLayoutEffect(() => {
    shown.current = children;
  });

  const [label, setLabel] = useState<Label>({ key: labelKey, leaving: null, n: 0 });
  let current = label;
  if (label.key !== labelKey) {
    current = { key: labelKey, leaving: reduced ? null : shown.current, n: label.n + 1 };
    setLabel(current);
  }

  // The slot springs from the old label's width to the new one's, then returns to auto.
  useLayoutEffect(() => {
    const s = slot.current!;
    const to = content.current!.offsetWidth;
    let w = width.current;
    const from = w && !w.spring.resting ? w.spring.x : exiting.current?.offsetWidth;
    if (from === undefined || reduced || Math.abs(to - from) < 0.5) {
      w?.ticker.stop();
      w?.spring.snap(to);
      s.style.width = "";
      return;
    }
    if (!w) {
      const spring = new Spring(from);
      const ticker = new Ticker((dt) => {
        spring.step(dt);
        if (slot.current) slot.current.style.width = spring.resting ? "" : `${spring.x}px`;
        return !spring.resting;
      });
      w = width.current = { spring, ticker };
    } else if (w.spring.resting) {
      w.spring.snap(from);
    }
    w.spring.target = to;
    s.style.width = `${w.spring.x}px`;
    w.ticker.kick();
  }, [current.n]);

  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  // The press runs on the compositor, outside the transition list. Release always runs, so a button that
  // turns disabled mid-press still springs back.
  const press = (e: PointerEvent<HTMLButtonElement>, down: boolean) => {
    const el = e.currentTarget;
    if (reduced || (down && (el.disabled || el.getAttribute("aria-disabled") === "true"))) return;
    el.animate([{ transform: down ? "scale(0.97)" : "none" }], down ? PRESS : RELEASE);
  };

  return (
    <button
      type={type}
      className={cx(styles.button, styles[variant], className)}
      aria-busy={loading || undefined}
      aria-disabled={loading || ariaDisabled}
      onClick={(e) => {
        if (loading) {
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
      onPointerCancel={(e) => {
        press(e, false);
        onPointerCancel?.(e);
      }}
      {...rest}
    >
      <span className={styles.loader} aria-hidden="true">
        <span className={styles.spinner} />
      </span>
      <span ref={slot} className={styles.slot}>
        {current.leaving != null && (
          <span
            key={`out-${current.n}`}
            ref={exiting}
            className={styles.phase}
            data-exit=""
            aria-hidden="true"
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget) setLabel((l) => (l.n === current.n ? { ...l, leaving: null } : l));
            }}
          >
            {current.leaving}
          </span>
        )}
        <span key={current.n} ref={content} className={styles.phase} data-enter={current.n > 0 && !reduced ? "" : undefined}>
          {children}
        </span>
      </span>
    </button>
  );
}

/** A square button holding only an icon, the same height as a Button. */
export function IconButton({ className, ...props }: IconButtonProps) {
  return <Button {...props} className={cx(styles.icon, className)} />;
}
