import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import styles from "./ai-workflow.module.css";

export const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

const REDUCE = "(prefers-reduced-motion: reduce)";
export const prefersReducedMotion = () => typeof matchMedia === "function" && matchMedia(REDUCE).matches;

/**
 * Content that crossfades when `id` changes: the old copy fades out in 100ms while the new one fades in
 * over 160ms, both in one grid cell so nothing shifts.
 */
export function Swap({ id, children, className, itemClassName }: { id: string; children: ReactNode; className?: string; itemClassName?: string }) {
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
        <span key={`out${s.n}`} className={cx(styles.swapItem, itemClassName, styles.swapOut)} aria-hidden="true" inert>
          {s.prev}
        </span>
      )}
      <span key={s.n} className={cx(styles.swapItem, itemClassName, s.n > 0 && styles.swapIn)}>
        {children}
      </span>
    </span>
  );
}

/** Critically damped, visualDuration .22: ω fitted the same way as the measured .24 spring, scaled by .24/.22. */
const OMEGA = 18 * (0.24 / 0.22);

/**
 * Follows its content's measured height on a critically damped spring, writing heights straight to the
 * element. `open={false}` springs to zero and unmounts the children once closed. Content that mounts open
 * takes its height at once unless `appear` is set.
 */
export function Fold({ open = true, appear = false, children, className }: { open?: boolean; appear?: boolean; children: ReactNode; className?: string }) {
  const [mounted, setMounted] = useState(open);
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const m = useRef({ x: -1, v: 0, raf: 0, target: 0 });
  // Content that mounts already open (a path switched back in) only springs when `appear` asks for it.
  const bornOpen = useRef(open);
  if (open && !mounted) setMounted(true);

  useLayoutEffect(() => {
    const el = outer.current;
    const content = inner.current;
    if (!el || !content) return;
    const s = m.current;
    const settle = () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.v = 0;
      s.x = s.target;
      el.style.height = open ? "auto" : "0px";
      el.style.opacity = open ? "" : "0";
      if (!open) setMounted(false);
    };
    const go = (target: number) => {
      s.target = target;
      if (prefersReducedMotion()) return settle();
      // First measure after mount: grow from zero, or take the height at once when `appear` is off.
      if (s.x < 0) {
        if (open && (appear || !bornOpen.current)) s.x = 0;
        else return settle();
      }
      if (s.raf) return;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.064, (now - last) / 1000);
        last = now;
        const x0 = s.x - s.target;
        const e = Math.exp(-OMEGA * dt);
        const c = s.v + OMEGA * x0;
        s.x = s.target + (x0 + c * dt) * e;
        s.v = (c - OMEGA * (x0 + c * dt)) * e;
        if (Math.abs(s.x - s.target) < 0.3 && Math.abs(s.v) < 3) return settle();
        el.style.height = `${s.x}px`;
        s.raf = requestAnimationFrame(tick);
      };
      el.style.height = `${s.x}px`;
      s.raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
    if (!open) {
      s.x = el.getBoundingClientRect().height;
      el.style.opacity = "0";
      go(0);
      return stop;
    }
    el.style.opacity = "";
    go(content.offsetHeight);
    const ro = new ResizeObserver(() => {
      const h = content.offsetHeight;
      if (Math.abs(h - s.target) < 0.5) return;
      s.x = el.getBoundingClientRect().height;
      go(h);
    });
    ro.observe(content);
    return () => {
      ro.disconnect();
      stop();
    };
  }, [open, mounted]);

  if (!mounted) return null;
  return (
    <div ref={outer} className={cx(styles.fold, className)} data-state={open ? "open" : "closed"}>
      <div ref={inner}>{children}</div>
    </div>
  );
}

/**
 * Streams text five words every 34ms. The whole text renders from the first frame so the layout is
 * reserved; each chunk only fades in.
 */
export function Stream({ text, className }: { text: string; className?: string }) {
  const chunks = text.match(/(\S+\s*){1,5}/g) ?? [];
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? chunks.length : 0));
  useEffect(() => {
    if (shown >= chunks.length) return;
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 0 : 34);
    return () => clearTimeout(t);
  }, [shown, chunks.length]);
  return (
    <p className={className}>
      {chunks.map((c, i) => (
        <span key={i} className={styles.chunk} data-shown={i < shown}>
          {c}
        </span>
      ))}
    </p>
  );
}
