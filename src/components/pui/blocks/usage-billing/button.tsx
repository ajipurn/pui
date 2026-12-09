import { useEffect, useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { Spring, Ticker } from "./motion";
import styles from "./button.module.css";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends Omit<ComponentPropsWithRef<"button">, "children"> {
  variant: Variant;
  label: ReactNode;
  /** Identity of the label. A new key cross-fades the label and springs the button to its new width. */
  labelKey: string;
  /** Shows a spinner in place of the label; the label keeps its width so the button stays put. */
  loading?: boolean;
  reduced: boolean;
}

interface Phase {
  key: string;
  node: ReactNode;
}

const FADE_OUT_MS = 160;

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** A button whose label morphs: the old label fades out, the new one rises in, the width springs between them. */
export function Button({ variant, label, labelKey, loading = false, reduced, className, ...rest }: ButtonProps) {
  // `shown` snapshots the label under its key, so it can play out after the key moves on.
  const [shown, setShown] = useState<Phase>({ key: labelKey, node: label });
  const [leaving, setLeaving] = useState<Phase | null>(null);
  if (shown.key !== labelKey) {
    setLeaving(shown);
    setShown({ key: labelKey, node: label });
  }

  const slot = useRef<HTMLSpanElement>(null);
  const incoming = useRef<HTMLSpanElement>(null);
  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);

  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(() => setLeaving(null), reduced ? 0 : FADE_OUT_MS);
    return () => clearTimeout(id);
  }, [leaving, reduced]);

  /** The label's width as last laid out: the slot's own width already includes the incoming label. */
  const settled = useRef<number | null>(null);
  useLayoutEffect(() => {
    const el = slot.current;
    const next = incoming.current;
    if (!el || !next) return;
    const to = next.getBoundingClientRect().width;
    const moving = width.current && !width.current.spring.resting;
    const from = moving ? width.current!.spring.x : (settled.current ?? to);
    settled.current = to;
    if (reduced || Math.abs(to - from) < 0.5) {
      width.current?.ticker.stop();
      el.style.width = "";
      return;
    }
    if (!width.current) {
      const spring = new Spring(from, 0.05);
      const ticker = new Ticker((dt) => {
        spring.step(dt);
        if (slot.current) slot.current.style.width = spring.resting ? "" : `${spring.x}px`;
        return !spring.resting;
      });
      width.current = { spring, ticker };
    }
    const { spring, ticker } = width.current;
    if (!moving) spring.snap(from);
    spring.target = to;
    el.style.width = `${spring.x}px`;
    ticker.kick();
  }, [labelKey, reduced]);

  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  return (
    <button type="button" className={cx(styles.button, styles[variant], className)} aria-busy={loading || undefined} {...rest}>
      <span className={styles.loader} data-on={loading || undefined} aria-hidden="true">
        <span className={styles.spinner} />
      </span>
      <span ref={slot} className={cx(styles.labelSlot, loading && styles.loadingLabel)}>
        <span className={styles.labelContent}>
          {leaving && (
            <span key={`out-${leaving.key}`} className={styles.labelPhase} data-phase="out" aria-hidden="true">
              {leaving.node}
            </span>
          )}
          <span key={labelKey} ref={incoming} className={styles.labelPhase} data-phase={leaving ? "in" : undefined}>
            {label}
          </span>
        </span>
      </span>
    </button>
  );
}
