import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { formatSeconds } from "./model";
import { EASE_IN, EASE_OUT, Spring, Ticker, onClock, useReduced } from "./motion";
import styles from "./agent-orchestrator.module.css";

type Attrs = Record<string, string | undefined>;

interface Layer {
  id: string;
  className: string;
  attrs?: Attrs;
  node: ReactNode;
}

function SwapLayer({ layer, leaving, enter, onDone, as: Tag }: { layer: Layer; leaving?: boolean; enter?: boolean; onDone?: () => void; as: "span" | "div" }) {
  const ref = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (leaving) {
      const out = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: EASE_OUT, fill: "both" });
      out.onfinish = () => onDone?.();
      return () => out.cancel();
    }
    if (!enter) return;
    const fade = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: EASE_IN, fill: "backwards" });
    const rise = el.animate([{ transform: "translateY(2px)" }, { transform: "none" }], { duration: 160, easing: EASE_IN, fill: "backwards" });
    return () => {
      fade.cancel();
      rise.cancel();
    };
    // Each layer animates once, when it mounts or starts leaving.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Tag
      ref={(el: HTMLElement | null) => void (ref.current = el)}
      className={layer.className}
      {...layer.attrs}
      aria-hidden={leaving || undefined}
      data-leaving={leaving || undefined}
    >
      {layer.node}
    </Tag>
  );
}

/**
 * A minimal crossfade: when `id` changes, the old content fades out in 100ms while the new one
 * fades in over 160ms from 2px below, both in one grid cell so the box never jumps.
 */
export function Swap({
  id,
  className,
  attrs,
  as = "span",
  children,
}: {
  id: string;
  className: string;
  attrs?: Attrs;
  as?: "span" | "div";
  children: ReactNode;
}) {
  const reduced = useReduced();
  const current: Layer = { id, className, attrs, node: children };
  const last = useRef<Layer>(current);
  const mounted = useRef(false);
  const [shown, setShown] = useState(id);
  const [leaving, setLeaving] = useState<Layer[]>([]);
  if (shown !== id) {
    setShown(id);
    const old = last.current;
    if (!reduced) setLeaving((ls) => [...ls.filter((l) => l.id !== id && l.id !== old.id), old]);
  }
  useLayoutEffect(() => {
    last.current = current;
    mounted.current = true;
  });
  const Box = as;
  return (
    <Box className={styles.swapBox}>
      {leaving.map((l) => (
        <SwapLayer key={`out:${l.id}`} as={as} layer={l} leaving onDone={() => setLeaving((ls) => ls.filter((x) => x !== l))} />
      ))}
      <SwapLayer key={id} as={as} layer={current} enter={mounted.current && !reduced} />
    </Box>
  );
}

/**
 * Height and opacity on a spring without bounce. Closed content stays mounted and inert unless
 * `unmountClosed`, which drops it once the close has finished.
 */
export function Collapse({
  open,
  appear = false,
  delay = 0,
  unmountClosed = false,
  as: Tag = "div",
  className,
  id,
  style,
  children,
}: {
  open: boolean;
  appear?: boolean;
  delay?: number;
  unmountClosed?: boolean;
  as?: "div" | "li" | "p";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const reduced = useReduced();
  const ref = useRef<HTMLElement | null>(null);
  const spring = useRef<{ s: Spring; t: Ticker } | null>(null);
  const first = useRef(true);
  const done = useRef<() => void>(() => {});
  const [present, setPresent] = useState(open || !unmountClosed);
  if (open && !present) setPresent(true);

  const fade = useRef<Animation | null>(null);
  const shownOpen = useRef<boolean | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const isFirst = first.current;
    first.current = false;
    // Runs once per change of `open`, so a repeated effect never restarts the motion.
    if (shownOpen.current === open) return;
    shownOpen.current = open;
    const settle = () => {
      el.style.height = open ? "auto" : "0px";
      el.style.opacity = open ? "1" : "0";
      if (!open && unmountClosed) setPresent(false);
    };
    fade.current?.cancel();
    if ((isFirst && !(appear && open)) || reduced) {
      spring.current?.t.stop();
      settle();
      return;
    }
    const from = isFirst ? 0 : el.getBoundingClientRect().height;
    el.style.height = "auto";
    const to = open ? el.scrollHeight : 0;
    el.style.height = `${from}px`;
    if (!spring.current) {
      const s = new Spring(from);
      const t = new Ticker((dt) => {
        s.step(dt);
        if (ref.current) ref.current.style.height = `${s.x}px`;
        if (!s.resting) return true;
        done.current();
        return false;
      });
      spring.current = { s, t };
    }
    const { s, t } = spring.current;
    if (isFirst) s.snap(from);
    s.target = to;
    done.current = settle;
    const fromOpacity = isFirst ? 0 : Number(getComputedStyle(el).opacity);
    el.style.opacity = open ? "1" : "0";
    fade.current = el.animate([{ opacity: fromOpacity }, { opacity: open ? 1 : 0 }], {
      duration: open ? 150 : 100,
      delay: open ? delay : 0,
      easing: open ? EASE_IN : EASE_OUT,
      fill: "backwards",
    });
    t.kick();
    // The spring follows `open`; the rest is read when it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, reduced]);

  useLayoutEffect(
    () => () => {
      // Stopped mid-motion (or remounted by StrictMode): the next run of the effect must settle again.
      spring.current?.t.stop();
      shownOpen.current = null;
    },
    [],
  );

  if (!present) return null;
  return (
    <Tag
      ref={(el: HTMLElement | null) => void (ref.current = el)}
      id={id}
      className={className}
      style={{ overflow: "hidden", ...style }}
      inert={!open || undefined}
    >
      {children}
    </Tag>
  );
}

const CHUNK_SIZES = [4, 3, 5, 4, 6, 4];
export const CHUNK_MS = 31;

/** Splits text into runs of a few words, the unit that streams in. */
export function chunkWords(text: string): string[] {
  const words = text.match(/\S+\s*/g) ?? [];
  const chunks: string[] = [];
  for (let k = 0, i = 0; i < words.length; k++) {
    const n = CHUNK_SIZES[k % CHUNK_SIZES.length];
    chunks.push(words.slice(i, i + n).join(""));
    i += n;
  }
  return chunks;
}

/** Reveals `total` items one per chunk tick; everything at once when not streaming. */
export function useReveal(total: number, streaming: boolean) {
  const reduced = useReduced();
  const instant = !streaming || reduced;
  const [shown, setShown] = useState(instant ? total : Math.min(1, total));
  const target = instant ? total : shown;
  useLayoutEffect(() => {
    if (instant || shown >= total) return;
    const id = setTimeout(() => setShown((n) => Math.min(total, n + 1)), CHUNK_MS);
    return () => clearTimeout(id);
  }, [instant, shown, total]);
  return Math.min(total, instant ? target : shown);
}

/** Text that streams in chunks which only fade in. */
export function ChunkText({ text, streaming }: { text: string; streaming: boolean }) {
  const chunks = useMemo(() => chunkWords(text), [text]);
  const shown = useReveal(chunks.length, streaming);
  return (
    <>
      {chunks.slice(0, shown).map((c, k) => (
        <span key={k} className={styles.chunk}>
          {c}
        </span>
      ))}
    </>
  );
}

/**
 * One line of output. While it streams it glides left under a soft edge so the newest words stay
 * in view; a settled line rests at the start with an ellipsis.
 */
export function OutputLine({ text, streaming, settled }: { text: string; streaming: boolean; settled: boolean }) {
  const reduced = useReduced();
  const chunks = useMemo(() => chunkWords(text), [text]);
  const shown = useReveal(chunks.length, streaming && !settled);
  const box = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState(0);
  const [still, setStill] = useState(true);

  useLayoutEffect(() => {
    const el = inner.current;
    const outer = box.current;
    if (!el || !outer || settled) return;
    const over = Math.max(0, Math.ceil(el.scrollWidth - outer.clientWidth));
    if (over === shift) return;
    setStill(reduced);
    setShift(over);
  }, [shown, settled, shift, reduced]);

  return (
    <span ref={box} className={styles.ticker} data-settled={settled || undefined} data-shifted={!settled && shift > 0 ? "" : undefined}>
      <span
        ref={inner}
        className={styles.tickerText}
        data-still={still || undefined}
        style={!settled && shift > 0 ? { transform: `translateX(-${shift}px)` } : undefined}
        onTransitionEnd={() => setStill(true)}
      >
        {chunks.slice(0, shown).map((c, k) => (
          <span key={k}>{c}</span>
        ))}
      </span>
    </span>
  );
}

/** A number that counts to each new value with tabular digits; it writes its own text. */
export function Counter({ value, format, className }: { value: number; format: (n: number) => string; className?: string }) {
  const reduced = useReduced();
  const ref = useRef<HTMLSpanElement>(null);
  const anim = useRef({ shown: value, target: value, raf: 0, last: 0 });
  const fmt = useRef(format);
  fmt.current = format;

  useLayoutEffect(() => {
    const a = anim.current;
    const el = ref.current;
    if (!el) return;
    a.target = value;
    if (reduced || a.shown === value || value < a.shown) {
      cancelAnimationFrame(a.raf);
      a.raf = 0;
      a.shown = value;
      el.textContent = fmt.current(value);
      return;
    }
    if (a.raf) return;
    a.last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, now - a.last);
      a.last = now;
      a.shown += (a.target - a.shown) * (1 - Math.exp(-dt / 75));
      if (Math.abs(a.target - a.shown) <= Math.max(Math.abs(a.target) * 2e-4, 1e-7)) a.shown = a.target;
      el.textContent = fmt.current(a.shown);
      a.raf = a.shown === a.target ? 0 : requestAnimationFrame(tick);
    };
    a.raf = requestAnimationFrame(tick);
  }, [value, reduced]);

  useLayoutEffect(() => {
    if (ref.current) ref.current.textContent = fmt.current(anim.current.shown);
    const a = anim.current;
    return () => cancelAnimationFrame(a.raf);
  }, []);

  return <span ref={ref} className={className} />;
}

/** Elapsed time in tenths, ticking from `from` until `to` is set. */
export function Elapsed({ from, to, className }: { from: number | null; to: number | null; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const write = (now: number) => {
      el.textContent = formatSeconds(from === null ? 0 : (to ?? now) - from);
    };
    if (from === null || to !== null) return write(performance.now());
    return onClock(write);
  }, [from, to]);
  return <span ref={ref} className={className} />;
}

/** Whole seconds left until `at`. */
export function Countdown({ at, className }: { at: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    return onClock((now) => {
      el.textContent = `${Math.max(1, Math.ceil((at - now) / 1000))}s`;
    });
  }, [at]);
  return <span ref={ref} className={className} />;
}

/** A calm highlight that sweeps across a running label; plain text with reduced motion. */
export function Shimmer({ children }: { children: string }) {
  const reduced = useReduced();
  if (reduced) return <>{children}</>;
  return (
    <span className={styles.shimmer} data-state="active" aria-busy="true">
      <span className={styles.shimmerStage}>
        <span className={styles.shimmerLabel}>{children}</span>
      </span>
    </span>
  );
}

export type GlyphKind = "idle" | "spin" | "done" | "error" | "queued" | "stop";

function DoneInk() {
  const reduced = useReduced();
  const ref = useRef<SVGPathElement>(null);
  useLayoutEffect(() => {
    if (reduced) return;
    const a = ref.current?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 260, delay: 60, easing: EASE_OUT, fill: "backwards" });
    return () => a?.cancel();
    // Draws once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <path ref={ref} d="M5 8.25 7.1 10.3 11 6" className={styles.gInk} pathLength={1} strokeDashoffset={0} strokeDasharray="1 1" />;
}

/** Status glyphs; each pairs with a word, so state never rests on colour alone. */
export function Glyph({ kind }: { kind: GlyphKind }) {
  switch (kind) {
    case "idle":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" className={styles.gIdle} />
        </svg>
      );
    case "spin":
      return (
        <svg viewBox="0 0 16 16" className={styles.spin} aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" className={styles.gTrack} />
          <path d="M8 1.75a6.25 6.25 0 0 1 6.25 6.25" className={styles.gArc} />
        </svg>
      );
    case "done":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7" className={styles.gDone} />
          <DoneInk />
        </svg>
      );
    case "error":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7" className={styles.gError} />
          <path d="M8 4.9v3.6" className={styles.gInk} />
          <circle cx="8" cy="11.1" r=".95" className={styles.gInkDot} />
        </svg>
      );
    case "queued":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" className={styles.gQueued} />
          <path d="M8 5v3.2l2 1.3" className={styles.gHands} />
        </svg>
      );
    case "stop":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" className={styles.gIdle} />
          <rect x="5.6" y="5.6" width="4.8" height="4.8" rx="1" className={styles.gStop} />
        </svg>
      );
  }
}
