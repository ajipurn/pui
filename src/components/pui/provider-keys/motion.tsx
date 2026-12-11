import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import styles from "./provider-keys.module.css";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/**
 * Text or controls that crossfade in one shared grid cell when `id` changes: the old copy fades out
 * in 100ms while the new one fades in over 160ms with a 2px rise, so the cell never resizes mid-swap.
 */
export function Swap({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  const last = useRef(children);
  const [s, setS] = useState({ id, prev: null as ReactNode, n: 0 });
  if (s.id !== id) setS({ id, prev: last.current, n: s.n + 1 });
  useLayoutEffect(() => {
    last.current = children;
  });
  useEffect(() => {
    if (s.prev === null) return;
    const t = setTimeout(() => setS((cur) => (cur.n === s.n ? { ...cur, prev: null } : cur)), 110);
    return () => clearTimeout(t);
  }, [s.n, s.prev]);
  return (
    <span className={cx(styles.swap, className)}>
      {s.prev !== null && (
        <span key={`out${s.n}`} className={cx(styles.swapItem, styles.swapOut)} aria-hidden="true" inert>
          {s.prev}
        </span>
      )}
      <span key={s.n} className={cx(styles.swapItem, s.n > 0 && styles.swapIn)}>
        {children}
      </span>
    </span>
  );
}

/** No bounce: critically damped. ω = 18 rad/s is fitted to the original's sampled heights (settles in ~.4s). */
const OMEGA = 18;

/**
 * Opens and closes its children on a measured height spring with a short fade. Per-frame heights are
 * written straight to the wrapper; React only learns when the close has finished.
 */
export function Collapse({ open, children, className }: { open: boolean; children: ReactNode; className?: string }) {
  const [mounted, setMounted] = useState(open);
  const wrap = useRef<HTMLDivElement>(null);
  const motion = useRef({ x: 0, v: 0, raf: 0 });
  if (open && !mounted) setMounted(true);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const m = motion.current;
    const target = open ? el.scrollHeight : 0;
    if (open && !m.raf && m.x === 0) el.style.height = "0px";
    el.dataset.state = open ? "open" : "closed";
    let last = performance.now();
    cancelAnimationFrame(m.raf);
    const tick = (now: number) => {
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      // Exact step of a critically damped spring toward `target`.
      const x0 = m.x - target;
      const e = Math.exp(-OMEGA * dt);
      const c = m.v + OMEGA * x0;
      m.x = target + (x0 + c * dt) * e;
      m.v = (c - OMEGA * (x0 + c * dt)) * e;
      if (Math.abs(m.x - target) < 0.3 && Math.abs(m.v) < 3) {
        m.x = target;
        m.v = 0;
        m.raf = 0;
        el.style.height = open ? "auto" : "0px";
        if (!open) setMounted(false);
        return;
      }
      el.style.height = `${m.x}px`;
      m.raf = requestAnimationFrame(tick);
    };
    if (!open) m.x = el.getBoundingClientRect().height;
    m.raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(m.raf);
      m.raf = 0;
    };
  }, [open, mounted]);

  useEffect(() => () => cancelAnimationFrame(motion.current.raf), []);

  if (!mounted) return null;
  return (
    <div ref={wrap} className={cx(styles.collapse, className)} data-state={open ? "open" : "closed"} inert={!open}>
      {children}
    </div>
  );
}
