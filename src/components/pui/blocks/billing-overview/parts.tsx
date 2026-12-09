import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AlertCircleIcon, AlertTriangleIcon, CheckIcon, ClockIcon } from "./icons";
import { EASE_OUT, Spring, Ticker } from "./motion";
import styles from "./billing-overview.module.css";

/** Whether the reader asked for reduced motion; the root provides it once for every part. */
export const Reduced = createContext(false);

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** Copy that rises into place while the old line lifts away above it. */
export function Swap({ text, className }: { text: string; className?: string }) {
  const reduced = useContext(Reduced);
  const inner = useRef<HTMLSpanElement>(null);
  const prev = useRef(text);
  useLayoutEffect(() => {
    const old = prev.current;
    prev.current = text;
    const el = inner.current;
    if (!el || old === text || reduced) return;
    const ghost = document.createElement("span");
    ghost.className = cx(styles.swapText, styles.swapOut);
    ghost.setAttribute("aria-hidden", "true");
    ghost.textContent = old;
    el.parentElement!.appendChild(ghost);
    ghost.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-0.3em)" },
      ],
      { duration: 150, easing: EASE_OUT, fill: "forwards" },
    ).onfinish = () => ghost.remove();
    el.animate(
      [
        { opacity: 0, transform: "translateY(0.35em)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 220, easing: EASE_OUT },
    );
  }, [text, reduced]);
  return (
    <span className={cx(styles.swap, className)}>
      <span ref={inner} className={styles.swapText}>
        {text}
      </span>
    </span>
  );
}

/** A word whose letters blur away and settle back in as the new word, while the frame eases between widths. */
export function TextMorph({ text }: { text: string }) {
  const reduced = useContext(Reduced);
  const frame = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLSpanElement>(null);
  const prev = useRef({ text, width: 0 });

  useLayoutEffect(() => {
    const el = frame.current;
    const tr = track.current;
    const old = prev.current;
    const width = tr?.offsetWidth ?? 0;
    prev.current = { text, width };
    if (!el || !tr || old.text === text || reduced) return;
    tr.animate([{ width: `${old.width}px` }, { width: `${width}px` }], { duration: 420, easing: EASE_OUT });
    [...tr.children].forEach((glyph, i) =>
      glyph.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(0.1em) scale(0.86)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" },
        ],
        { duration: 340, delay: 110 + i * 14, easing: EASE_OUT, fill: "backwards" },
      ),
    );
    const ghost = document.createElement("span");
    ghost.className = styles.morphGhost;
    for (const c of old.text) {
      const g = document.createElement("span");
      g.className = styles.morphGlyph;
      g.textContent = c;
      ghost.appendChild(g);
    }
    tr.appendChild(ghost);
    for (const g of ghost.children)
      g.animate(
        [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-0.1em) scale(0.86)" },
        ],
        { duration: 130, easing: EASE_OUT, fill: "forwards" },
      );
    const done = setTimeout(() => ghost.remove(), 160);
    return () => {
      clearTimeout(done);
      ghost.remove();
    };
  }, [text, reduced]);

  return (
    <>
      <span className={styles.srOnly}>{text}</span>
      <span ref={frame} className={styles.morphFrame} aria-hidden="true">
        <span ref={track} className={styles.morphTrack}>
          {[...text].map((c, i) => (
            <span key={`${i}${c}`} className={styles.morphGlyph}>
              {c}
            </span>
          ))}
        </span>
      </span>
    </>
  );
}

/**
 * A region whose height springs to whatever it holds. When `view` changes, the old content lifts out of the
 * flow and fades while the new content rises in.
 */
export function Region({ view, children }: { view: string; children: ReactNode }) {
  const reduced = useContext(Reduced);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const current = useRef<HTMLDivElement>(null);
  const leavingEl = useRef<HTMLDivElement>(null);
  // The last committed content, so the leaving view shows what was on screen, not what it first opened with.
  const committed = useRef<ReactNode>(children);
  const [s, setS] = useState<{ view: string; n: number; leaving: { node: ReactNode; n: number } | null }>({ view, n: 0, leaving: null });
  if (s.view !== view) setS({ view, n: s.n + 1, leaving: reduced ? null : { node: committed.current, n: s.n + 1 } });
  useLayoutEffect(() => {
    committed.current = children;
  });

  const height = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!height.current) {
    const spring = new Spring(0);
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      if (outer.current) outer.current.style.height = `${spring.x}px`;
      return !spring.resting;
    });
    height.current = { spring, ticker };
  }

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    const h = height.current!;
    if (!o || !i) return;
    h.spring.snap(i.offsetHeight);
    o.style.height = `${h.spring.x}px`;
    const ro = new ResizeObserver(() => {
      const target = i.offsetHeight;
      if (Math.abs(target - h.spring.target) < 0.5) return;
      if (reducedRef.current) {
        h.ticker.stop();
        h.spring.snap(target);
        o.style.height = `${target}px`;
        return;
      }
      h.spring.target = target;
      h.ticker.kick();
    });
    ro.observe(i);
    return () => {
      ro.disconnect();
      h.ticker.stop();
    };
  }, []);

  const { n } = s;
  useLayoutEffect(() => {
    if (!n || reduced) return;
    current.current?.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 260, delay: 50, easing: EASE_OUT, fill: "backwards" },
    );
    const out = leavingEl.current?.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-4px)" },
      ],
      { duration: 120, easing: EASE_OUT, fill: "forwards" },
    );
    if (out) out.onfinish = () => setS((cur) => (cur.leaving?.n === n ? { ...cur, leaving: null } : cur));
  }, [n, reduced]);

  return (
    <div ref={outer} className={styles.region}>
      <div ref={inner} className={styles.regionInner}>
        <div key={`in-${n}`} ref={current} className={styles.regionView}>
          {children}
        </div>
        {s.leaving && (
          <div key={`out-${s.leaving.n}`} ref={leavingEl} className={cx(styles.regionView, styles.regionLeaving)} aria-hidden="true" inert>
            {s.leaving.node}
          </div>
        )}
      </div>
    </div>
  );
}

/** Keeps children mounted while they play out, then removes them. */
export function Presence({ show, className, exitMs = 160, children }: { show: boolean; className?: string; exitMs?: number; children: ReactNode }) {
  const [mounted, setMounted] = useState(show);
  const last = useRef(children);
  if (show) last.current = children;
  if (show && !mounted) setMounted(true);
  useEffect(() => {
    if (show) return;
    const id = setTimeout(() => setMounted(false), exitMs);
    return () => clearTimeout(id);
  }, [show, exitMs]);
  if (!mounted) return null;
  return (
    <span className={className} data-state={show ? "in" : "out"} aria-hidden={show ? undefined : true} inert={!show}>
      {last.current}
    </span>
  );
}

export type Tone = "success" | "danger" | "warning";
const BADGE_ICON: Record<Tone, () => ReactNode> = { success: () => <CheckIcon />, danger: AlertCircleIcon, warning: ClockIcon };

/** A small status badge; a new status blurs in over the old one while the badge eases to its width. */
export function Badge({ tone, label, icon }: { tone: Tone; label: string; icon?: "alert" }) {
  const reduced = useContext(Reduced);
  const el = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const prev = useRef({ label, width: 0 });
  useLayoutEffect(() => {
    const b = el.current;
    const old = prev.current;
    const width = b?.offsetWidth ?? 0;
    prev.current = { label, width };
    if (!b || old.label === label || reduced) return;
    b.animate([{ width: `${old.width}px` }, { width: `${width}px` }], { duration: 360, easing: EASE_OUT });
    content.current?.animate(
      [
        { opacity: 0, filter: "blur(4px)", transform: "translateY(3.3px)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" },
      ],
      { duration: 300, easing: EASE_OUT },
    );
  }, [label, reduced]);
  const Glyph = icon === "alert" ? AlertTriangleIcon : BADGE_ICON[tone];
  return (
    <span ref={el} className={styles.badge} data-tone={tone}>
      <span ref={content} className={styles.badgeContent}>
        <span className={styles.badgeIcon} aria-hidden="true">
          <Glyph />
        </span>
        <span className={styles.badgeText}>{label}</span>
      </span>
    </span>
  );
}

/**
 * A usage bar that fills once when 30% of it scrolls into view (staggered by `index`), and glides to a new
 * share when the plan changes.
 */
export function Fill({ percent, index }: { percent: number; index: number }) {
  const reduced = useContext(Reduced);
  const el = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  const anim = useRef<{ spring: Spring; ticker: Ticker; timer: number } | null>(null);
  if (!anim.current) {
    const spring = new Spring(0, 0.005);
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      if (el.current) el.current.style.width = `${spring.x}%`;
      return !spring.resting;
    });
    anim.current = { spring, ticker, timer: 0 };
  }

  useEffect(() => {
    const track = el.current?.parentElement;
    if (!track) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setSeen(true);
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(track);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const a = anim.current!;
    const target = seen ? percent : 0;
    if (reduced || !el.current) {
      a.ticker.stop();
      a.spring.snap(target);
      if (el.current) el.current.style.width = `${target}%`;
      return;
    }
    const first = a.spring.x === 0 && a.spring.target === 0 && target > 0;
    a.spring.target = target;
    window.clearTimeout(a.timer);
    if (first && index > 0) a.timer = window.setTimeout(() => a.ticker.kick(), index * 60);
    else a.ticker.kick();
  }, [seen, percent, reduced, index]);

  useEffect(
    () => () => {
      anim.current?.ticker.stop();
      window.clearTimeout(anim.current?.timer);
    },
    [],
  );

  return <span ref={el} className={styles.fill} />;
}

/** Card digits that turn one column at a time, each old glyph lifting away as the new one rises in. */
export function Digits({ text, offset = 0 }: { text: string; offset?: number }) {
  const reduced = useContext(Reduced);
  const cols = useRef<(HTMLSpanElement | null)[]>([]);
  const prev = useRef(text);
  useLayoutEffect(() => {
    const old = prev.current;
    prev.current = text;
    if (old === text || reduced) return;
    let turn = 0;
    [...text].forEach((c, i) => {
      const col = cols.current[i];
      if (!col || old[i] === c) return;
      const delay = (offset + turn++) * 45;
      const glyph = col.firstElementChild as HTMLElement | null;
      if (old[i] !== undefined) {
        const ghost = document.createElement("span");
        ghost.className = styles.digitGhost;
        ghost.textContent = old[i];
        col.appendChild(ghost);
        ghost.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "translateY(-0.7em)" },
          ],
          { duration: 160, delay, easing: EASE_OUT, fill: "both" },
        ).onfinish = () => ghost.remove();
      }
      glyph?.animate(
        [
          { opacity: 0, transform: "translateY(0.7em)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 280, delay: delay + 40, easing: EASE_OUT, fill: "backwards" },
      );
    });
  }, [text, reduced, offset]);
  return (
    <span className={styles.digits}>
      {[...text].map((c, i) => (
        <span
          key={i}
          className={styles.digit}
          ref={(e) => {
            cols.current[i] = e;
          }}
        >
          <span>{c}</span>
        </span>
      ))}
    </span>
  );
}
