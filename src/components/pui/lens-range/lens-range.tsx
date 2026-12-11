import {
  useLayoutEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import "../lib/pui-foundation.css";
import styles from "./lens-range.module.css";

export type RangeValue = [number, number];

export interface LensRangePreset {
  value: number;
  label: string;
}

export interface LensRangeProps {
  label?: string;
  value?: RangeValue;
  defaultValue?: RangeValue;
  onValueChange?: (value: RangeValue) => void;
  onValueCommit?: (value: RangeValue) => void;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  minStepsBetweenThumbs?: number;
  presets?: readonly LensRangePreset[];
  magnet?: number;
  format?: (value: number) => string;
  thumbLabels?: [string, string];
  accent?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

type Thumb = 0 | 1;
const THUMBS = [0, 1] as const;
const NO_PRESETS: readonly LensRangePreset[] = [];

// Geometry, in px. INSET is the room between the root edge and each end of the scale,
// so thumbs and bubbles at the extremes stay inside the component.
const INSET = 14;
const TICK_GAP = 7;
const PILL_H = 28;
const PILL_PAD = 11;
const LABEL_GAP = 8;

// Lens. Each tick moves by k·d·e^(−d²/2σ²) away from each thumb and grows by a narrower Gaussian.
// The summed strengths stay below ~2.2, where the displacement would start to reorder ticks.
const LENS_REST = 0.35;
const LENS_HOVER = 0.6;
const LENS_DRAG = 0.9;
const SPREAD_SIGMA = 24;
const SWELL_SIGMA = 12;
const SWELL = 2.2;

// Bubbles fuse when the gap between them drops below MERGE_GAP and split past SPLIT_GAP.
const MERGE_GAP = 2;
const SPLIT_GAP = 10;

// Inside a preset's reach the thumb travels HOLD of the reach along a cubic, then lets go.
const HOLD = 0.35;

const DT = 1 / 240;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const px = (v: number) => `${v.toFixed(2)}px`;

function decimals(n: number) {
  const s = String(n);
  const dot = s.indexOf(".");
  return dot < 0 ? 0 : s.length - dot - 1;
}

/** Pushes label centres apart so no two labels overlap, keeping them inside [lo, hi]. */
function spreadLabels(xs: number[], widths: number[], lo: number, hi: number) {
  const order = xs.map((_, k) => k).sort((a, b) => xs[a] - xs[b]);
  const out = xs.slice();
  let edge = lo;
  for (const k of order) {
    out[k] = Math.max(out[k], edge + widths[k] / 2);
    edge = out[k] + widths[k] / 2 + LABEL_GAP;
  }
  edge = hi;
  for (const k of order.reverse()) {
    out[k] = Math.min(out[k], edge - widths[k] / 2);
    edge = out[k] - widths[k] / 2 - LABEL_GAP;
  }
  return out;
}

class Spring {
  v = 0;
  t: number;
  constructor(
    public x: number,
    private readonly k: number,
    private readonly c: number,
    private readonly eps: number,
  ) {
    this.t = x;
  }
  step(dt: number) {
    this.v += (-this.k * (this.x - this.t) - this.c * this.v) * dt;
    this.x += this.v * dt;
  }
  snap() {
    this.x = this.t;
    this.v = 0;
  }
  get resting() {
    return Math.abs(this.x - this.t) < this.eps && Math.abs(this.v) < this.eps;
  }
}

const pair = <T,>(make: () => T): [T, T] => [make(), make()];

/**
 * Owns every moving part. React renders the static structure once; this steps the springs
 * at a fixed 240 Hz inside one requestAnimationFrame loop and writes transforms and opacity
 * straight to the DOM, skipping writes whose value did not change.
 */
class LensEngine {
  width = -1;
  pos = pair(() => new Spring(0, 1100, 66, 0.01)); // thumb x, critically damped glide
  lens = pair(() => new Spring(LENS_REST, 280, 30, 0.001));
  bub = pair(() => new Spring(0, 520, 30, 0.01)); // bubble centre, slightly underdamped trail
  bw = pair(() => new Spring(0, 420, 38, 0.01)); // bubble widths
  mw = new Spring(0, 420, 38, 0.01); // fused bubble width
  merge = new Spring(0, 380, 36, 0.001);
  private springs = [...this.pos, ...this.lens, ...this.bub, ...this.bw, this.mw, this.merge];

  merged = false;
  drag: Thumb | null = null;
  hover: [boolean, boolean] = [false, false];
  focus: [boolean, boolean] = [false, false];
  reduced = false;
  visible = true;

  texts = ["", "", ""];
  textW = [0, 0, 0];
  el = {
    ticks: [] as (HTMLElement | null)[],
    tickOn: [] as (HTMLElement | null)[],
    fill: null as HTMLElement | null,
    knobs: [null, null] as (HTMLElement | null)[],
    caps: [null, null, null, null] as (HTMLElement | null)[],
    mids: [null, null] as (HTMLElement | null)[],
    bridge: null as HTMLElement | null,
    tails: [null, null] as (HTMLElement | null)[],
    texts: [null, null, null] as (HTMLElement | null)[],
  };

  private raf = 0;
  private last = 0;
  private acc = 0;
  private written = new WeakMap<HTMLElement, { t?: string; o?: string }>();

  kick() {
    if (this.raf || !this.visible || document.hidden) return;
    this.last = performance.now();
    this.acc = 0;
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  /** Jumps every spring to its target. */
  settle() {
    for (let pass = 0; pass < 2; pass++) {
      this.aim();
      for (const s of this.springs) s.snap();
    }
  }

  /** Reads text widths, only when a bubble's text changed. */
  measure(texts: string[], force: boolean) {
    if (!force && texts.every((t, i) => t === this.texts[i])) return false;
    this.texts = texts;
    this.textW = this.el.texts.map((e) => e?.offsetWidth ?? 0);
    return true;
  }

  private frame = (now: number) => {
    this.raf = 0;
    if (this.reduced) {
      this.settle();
    } else {
      this.acc += Math.min((now - this.last) / 1000, 0.05);
      while (this.acc >= DT) {
        this.aim();
        for (const s of this.springs) s.step(DT);
        this.acc -= DT;
      }
    }
    this.last = now;
    const moving = this.springs.some((s) => !s.resting);
    if (!moving) this.settle();
    this.render();
    if (moving && this.visible && !document.hidden) this.raf = requestAnimationFrame(this.frame);
  };

  private clampPill(x: number, w: number) {
    const lo = -INSET + w / 2;
    const hi = this.width + INSET - w / 2;
    return lo > hi ? this.width / 2 : clamp(x, lo, hi);
  }

  private aim() {
    for (const i of THUMBS) {
      this.lens[i].t =
        this.drag === i ? LENS_DRAG : this.hover[i] || this.focus[i] ? LENS_HOVER : LENS_REST;
      this.bw[i].t = this.textW[i] + 2 * PILL_PAD;
    }
    this.mw.t = this.textW[2] + 2 * PILL_PAD;
    const w0 = this.bw[0].t;
    const w1 = this.bw[1].t;
    const c0 = this.clampPill(this.pos[0].x, w0);
    const c1 = this.clampPill(this.pos[1].x, w1);
    this.bub[0].t = c0;
    this.bub[1].t = c1;
    const gap = c1 - w1 / 2 - (c0 + w0 / 2);
    this.merged = this.merged ? gap < SPLIT_GAP : gap < MERGE_GAP;
    this.merge.t = this.merged ? 1 : 0;
  }

  private transform(el: HTMLElement | null | undefined, value: string) {
    if (!el) return;
    let w = this.written.get(el);
    if (!w) this.written.set(el, (w = {}));
    if (w.t !== value) el.style.transform = w.t = value;
  }

  private opacity(el: HTMLElement | null | undefined, value: number) {
    if (!el) return;
    const v = value.toFixed(2);
    let w = this.written.get(el);
    if (!w) this.written.set(el, (w = {}));
    if (w.o !== v) el.style.opacity = w.o = v;
  }

  render() {
    const W = this.width;
    if (W <= 0) return;
    const p0 = this.pos[0].x;
    const p1 = this.pos[1].x;
    const k0 = this.lens[0].x;
    const k1 = this.lens[1].x;

    // Ticks: fisheye spread plus swell. The linear correction pins both ends of the scale.
    const { ticks, tickOn } = this.el;
    const n = ticks.length;
    if (n > 1) {
      const a = 1 / (2 * SPREAD_SIGMA ** 2);
      const b = 1 / (2 * SWELL_SIGMA ** 2);
      const shift = (u: number) => {
        const d0 = u - p0;
        const d1 = u - p1;
        return k0 * d0 * Math.exp(-d0 * d0 * a) + k1 * d1 * Math.exp(-d1 * d1 * a);
      };
      const s0 = shift(0);
      const sW = shift(W);
      for (let i = 0; i < n; i++) {
        const u = (i * W) / (n - 1);
        const d0 = u - p0;
        const d1 = u - p1;
        const x = u + shift(u) - (s0 + ((sW - s0) * u) / W);
        const s = 1 + SWELL * (k0 * Math.exp(-d0 * d0 * b) + k1 * Math.exp(-d1 * d1 * b));
        this.transform(ticks[i], `translateX(${px(x)}) scaleY(${s.toFixed(3)})`);
        this.opacity(tickOn[i], clamp01(d0 + 1) * clamp01(1 - d1));
      }
    }

    this.transform(this.el.fill, `translateX(${px(p0)}) scaleX(${(Math.max(0, p1 - p0) / W).toFixed(4)})`);
    this.transform(this.el.knobs[0], `translateX(${px(p0)})`);
    this.transform(this.el.knobs[1], `translateX(${px(p1)})`);

    // Bubbles. Unfused, each pill trails its thumb. Fused, the pills slide to the two ends of
    // one wider pill and a bridge grows between their centres from the centre line.
    const m = clamp01(this.merge.x);
    const w = [this.bw[0].x, this.bw[1].x];
    const wm = this.mw.x;
    const mid = this.clampPill((p0 + p1) / 2, wm);
    const c = [
      lerp(this.bub[0].x, mid - wm / 2 + w[0] / 2, m),
      lerp(this.bub[1].x, mid + wm / 2 - w[1] / 2, m),
    ];
    const left = c[0] - w[0] / 2;
    const right = c[1] + w[1] / 2;
    const { caps, mids, tails, texts } = this.el;
    for (const i of THUMBS) {
      const l = c[i] - w[i] / 2;
      this.transform(caps[2 * i], `translateX(${px(l)})`);
      this.transform(mids[i], `translateX(${px(l + PILL_H / 2)}) scaleX(${(Math.max(0, w[i] - PILL_H) / 100).toFixed(4)})`);
      this.transform(caps[2 * i + 1], `translateX(${px(l + w[i] - PILL_H)})`);

      // The tail stays on the thumb; its top leans toward the lagging pill.
      const lo = lerp(l, left, m) + PILL_H / 2 - 4;
      const hi = lerp(l + w[i], right, m) - PILL_H / 2 + 4;
      const tx = clamp(i === 0 ? p0 : p1, lo, hi);
      const lean = clamp((this.bub[i].x - this.bub[i].t) * 0.6, -5, 5) * (1 - m);
      this.transform(tails[i], `translateX(${px(tx)}) skewX(${Math.atan(-lean / 6).toFixed(3)}rad)`);

      this.transform(texts[i], `translateX(${px(c[i] - this.textW[i] / 2)})`);
      this.opacity(texts[i], clamp01(1 - m * 1.6));
    }
    this.transform(
      this.el.bridge,
      `translateX(${px(c[0])}) scale(${(Math.max(0, c[1] - c[0]) / 100).toFixed(4)}, ${m.toFixed(3)})`,
    );
    this.transform(texts[2], `translateX(${px((left + right) / 2 - this.textW[2] / 2)})`);
    this.opacity(texts[2], clamp01(m * 1.6 - 0.6));
  }
}

export function LensRange({
  label = "Range",
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = 0,
  max = 100,
  step = 1,
  largeStep,
  minStepsBetweenThumbs = 0,
  presets = NO_PRESETS,
  magnet = 16,
  format = String,
  thumbLabels,
  accent,
  name,
  disabled = false,
  className,
  style,
}: LensRangeProps) {
  const span = max - min || 1;
  const precision = Math.max(decimals(step), decimals(min));
  const snap = (v: number) => Number((min + Math.round((v - min) / step) * step).toFixed(precision));
  const big = largeStep ?? Math.max(step, Math.round(span / 10 / step) * step);
  const minGap = minStepsBetweenThumbs * step;

  const [inner, setInner] = useState<RangeValue>(
    () => defaultValue ?? [snap(min + span / 4), snap(max - span / 4)],
  );
  const range = value ?? inner;
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState<Thumb | null>(null);
  const [labelX, setLabelX] = useState<number[] | null>(null);
  const [engine] = useState(() => new LensEngine());

  const rangeRef = useRef(range);
  const rootRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const knobRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const presetRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pulseRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const drag = useRef<{ i: Thumb; grab: number; left: number; held: number } | null>(null);
  const labelId = useId();

  const tickCount = width > 0 ? Math.max(2, Math.round(width / TICK_GAP) + 1) : 0;
  const toX = (v: number) => ((v - min) / span) * width;
  const bounds = (i: Thumb, r: RangeValue): [number, number] =>
    i === 0 ? [min, r[1] - minGap] : [r[0] + minGap, max];
  const texts = [format(range[0]), format(range[1]), `${format(range[0])} – ${format(range[1])}`];
  const names = thumbLabels ?? [`${label}, minimum`, `${label}, maximum`];

  const setRange = (next: RangeValue) => {
    const cur = rangeRef.current;
    if (next[0] === cur[0] && next[1] === cur[1]) return;
    rangeRef.current = next;
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const place = (i: Thumb, v: number, x = toX(v)) => {
    const r = rangeRef.current;
    setRange(i === 0 ? [v, r[1]] : [r[0], v]);
    engine.pos[i].t = x;
    engine.kick();
  };

  const commit = () => onValueCommit?.(rangeRef.current);

  const pulse = (k: number) => {
    if (engine.reduced) return;
    pulseRefs.current[k]?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }],
      { duration: 300, easing: "cubic-bezier(0.3, 0.7, 0.4, 1)" },
    );
    navigator.vibrate?.(8);
  };

  /** Maps a pointer x on the scale to a value and a thumb x, applying the preset detents. */
  const resolve = (i: Thumb, x: number) => {
    const [lo, hi] = bounds(i, rangeRef.current);
    if (magnet > 0) {
      let held = -1;
      let dHeld = 0;
      presets.forEach((p, k) => {
        if (p.value < lo || p.value > hi) return;
        const d = x - toX(p.value);
        if (Math.abs(d) < magnet && (held < 0 || Math.abs(d) < Math.abs(dHeld))) {
          held = k;
          dHeld = d;
        }
      });
      if (held >= 0) {
        const v = presets[held].value;
        const lag = Math.sign(dHeld) * magnet * HOLD * (Math.abs(dHeld) / magnet) ** 3;
        return { v, x: clamp(toX(v) + lag, toX(lo), toX(hi)), held };
      }
    }
    const v = clamp(snap(min + (x / width) * span), lo, hi);
    return { v, x: toX(v), held: -1 };
  };

  const nearest = (x: number, r: RangeValue): Thumb => {
    const x0 = toX(r[0]);
    const x1 = toX(r[1]);
    if (x0 === x1) return x < x0 || r[1] === max ? 0 : 1;
    return Math.abs(x - x0) <= Math.abs(x - x1) ? 0 : 1;
  };

  const moveTo = (clientX: number) => {
    const d = drag.current;
    if (!d) return;
    const r = resolve(d.i, clamp(clientX - d.left - d.grab, 0, width));
    if (r.held >= 0 && r.held !== d.held) pulse(r.held);
    d.held = r.held;
    place(d.i, r.v, r.x);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0 || width <= 0) return;
    const left = e.currentTarget.getBoundingClientRect().left + INSET;
    const x = e.clientX - left;
    const knob = (e.target as HTMLElement).closest<HTMLElement>("[data-index]");
    const r = rangeRef.current;
    const i: Thumb = knob ? (Number(knob.dataset.index) as Thumb) : nearest(x, r);
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    // preventDefault keeps the browser in keyboard modality, so mark pointer focus ourselves:
    // it opens no ring until the next key press.
    const target = knobRefs.current[i];
    if (target && document.activeElement !== target) {
      target.dataset.pointer = "";
      target.focus({ preventScroll: true });
    }
    drag.current = {
      i,
      grab: knob ? x - engine.pos[i].x : 0,
      left,
      held: presets.findIndex((p) => p.value === r[i]),
    };
    engine.drag = i;
    setActive(i);
    moveTo(e.clientX);
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    engine.drag = null;
    setActive(null);
    engine.pos[d.i].t = toX(rangeRef.current[d.i]);
    engine.kick();
    commit();
  };

  const onKeyDown = (i: Thumb) => (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.currentTarget.dataset.pointer !== undefined) {
      delete e.currentTarget.dataset.pointer;
      setLens(i, "focus", true);
    }
    const r = rangeRef.current;
    const [lo, hi] = bounds(i, r);
    const by = e.shiftKey ? big : step;
    let next: number;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = snap(r[i] + by);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next = snap(r[i] - by);
        break;
      case "PageUp":
        next = snap(r[i] + big);
        break;
      case "PageDown":
        next = snap(r[i] - big);
        break;
      case "Home":
        next = lo;
        break;
      case "End":
        next = hi;
        break;
      default:
        return;
    }
    e.preventDefault();
    next = clamp(next, lo, hi);
    if (next === r[i]) return;
    place(i, next);
    commit();
  };

  const choosePreset = (k: number) => {
    if (disabled) return;
    const pv = presets[k].value;
    const r = rangeRef.current;
    const i: Thumb =
      r[0] === r[1] ? (pv < r[0] ? 0 : 1) : Math.abs(pv - r[0]) <= Math.abs(pv - r[1]) ? 0 : 1;
    const [lo, hi] = bounds(i, r);
    place(i, clamp(pv, lo, hi));
    commit();
    pulse(k);
  };

  const setLens = (i: Thumb, key: "hover" | "focus", on: boolean) => {
    engine[key][i] = on;
    engine.kick();
  };

  // Mount: size, visibility, reduced motion.
  useLayoutEffect(() => {
    const scale = scaleRef.current!;
    const measure = () => setWidth(Math.max(0, scale.clientWidth - 2 * INSET));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(scale);
    const io = new IntersectionObserver(([entry]) => {
      engine.visible = entry.isIntersecting;
      if (entry.isIntersecting) engine.kick();
      else engine.stop();
    });
    io.observe(rootRef.current!);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      engine.reduced = motion.matches;
      engine.kick();
    };
    onMotion();
    motion.addEventListener("change", onMotion);
    const onVisibility = () => engine.kick();
    document.addEventListener("visibilitychange", onVisibility);
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive && engine.measure(engine.texts, true)) engine.kick();
    });
    return () => {
      alive = false;
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      engine.stop();
    };
  }, [engine]);

  // Every commit: hand the engine the new value, width and texts.
  useLayoutEffect(() => {
    rangeRef.current = range;
    engine.el.ticks.length = tickCount;
    engine.el.tickOn.length = tickCount;
    const resized = engine.width !== width;
    engine.width = width;
    for (const i of THUMBS) if (engine.drag !== i) engine.pos[i].t = toX(range[i]);
    engine.measure(texts, resized);
    if (resized) engine.settle();
    engine.render();
    engine.kick();
  });

  // Preset labels: measured on resize, nudged apart when they would overlap.
  const presetKey = presets.map((p) => `${p.value}:${p.label}`).join("|");
  useLayoutEffect(() => {
    if (width <= 0 || presets.length === 0) return;
    const widths = presets.map((_, k) => presetRefs.current[k]?.offsetWidth ?? 0);
    const xs = spreadLabels(presets.map((p) => toX(p.value)), widths, -INSET, width + INSET);
    setLabelX((prev) =>
      prev && prev.length === xs.length && prev.every((x, k) => Math.abs(x - xs[k]) < 0.5) ? prev : xs,
    );
    // toX only changes with width, min and max.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, min, max, presetKey]);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-labelledby={labelId}
      aria-disabled={disabled || undefined}
      data-disabled={disabled || undefined}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={{ ...style, ...(accent ? { "--lr-accent": accent } : null) } as CSSProperties}
    >
      <span id={labelId} className={styles.label}>
        {label}
      </span>

      <div className={styles.bubbles} aria-hidden="true">
        <span className={styles.cap} ref={(el) => { engine.el.caps[0] = el; }} />
        <span className={styles.mid} ref={(el) => { engine.el.mids[0] = el; }} />
        <span className={styles.cap} ref={(el) => { engine.el.caps[1] = el; }} />
        <span className={styles.cap} ref={(el) => { engine.el.caps[2] = el; }} />
        <span className={styles.mid} ref={(el) => { engine.el.mids[1] = el; }} />
        <span className={styles.cap} ref={(el) => { engine.el.caps[3] = el; }} />
        <span className={styles.bridge} ref={(el) => { engine.el.bridge = el; }} />
        <span className={styles.tail} ref={(el) => { engine.el.tails[0] = el; }} />
        <span className={styles.tail} ref={(el) => { engine.el.tails[1] = el; }} />
        {texts.map((t, k) => (
          <span key={k} className={styles.text} ref={(el) => { engine.el.texts[k] = el; }}>
            {t}
          </span>
        ))}
      </div>

      <div
        ref={scaleRef}
        className={styles.scale}
        onPointerDown={onPointerDown}
        onPointerMove={(e) => moveTo(e.clientX)}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <div className={styles.ticks} aria-hidden="true">
          {Array.from({ length: tickCount }, (_, i) => (
            <span key={i} className={styles.tick} ref={(el) => { engine.el.ticks[i] = el; }}>
              <span className={styles.tickOn} ref={(el) => { engine.el.tickOn[i] = el; }} />
            </span>
          ))}
        </div>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.fill} ref={(el) => { engine.el.fill = el; }} />
          {presets.map((p) => (
            <span
              key={`${p.value}:${p.label}`}
              className={styles.stop}
              data-held={p.value === range[0] || p.value === range[1] || undefined}
              style={{ left: `${((p.value - min) / span) * 100}%` }}
            />
          ))}
        </span>
        <div className={styles.knobs}>
          {THUMBS.map((i) => {
            const [lo, hi] = bounds(i, range);
            return (
              <div
                key={i}
                ref={(el) => {
                  engine.el.knobs[i] = el;
                  knobRefs.current[i] = el;
                }}
                role="slider"
                data-index={i}
                data-active={active === i || undefined}
                className={styles.knob}
                tabIndex={disabled ? -1 : 0}
                aria-label={names[i]}
                aria-valuemin={lo}
                aria-valuemax={hi}
                aria-valuenow={range[i]}
                aria-valuetext={format(range[i])}
                aria-orientation="horizontal"
                aria-disabled={disabled || undefined}
                onKeyDown={onKeyDown(i)}
                onFocus={(e) =>
                  setLens(
                    i,
                    "focus",
                    e.currentTarget.dataset.pointer === undefined && e.currentTarget.matches(":focus-visible"),
                  )
                }
                onBlur={(e) => {
                  delete e.currentTarget.dataset.pointer;
                  setLens(i, "focus", false);
                }}
                onPointerEnter={() => setLens(i, "hover", true)}
                onPointerLeave={() => setLens(i, "hover", false)}
              >
                <span className={styles.knobFace} />
              </div>
            );
          })}
        </div>
      </div>

      {presets.length > 0 && (
        <div className={styles.presets}>
          {presets.map((p, k) => (
            <button
              key={`${p.value}:${p.label}`}
              ref={(el) => { presetRefs.current[k] = el; }}
              type="button"
              className={styles.preset}
              disabled={disabled}
              data-held={p.value === range[0] || p.value === range[1] || undefined}
              aria-label={`${p.label}, ${format(p.value)}`}
              style={{ left: labelX?.[k] ?? toX(p.value) }}
              onClick={() => choosePreset(k)}
            >
              <span className={styles.presetInner} ref={(el) => { pulseRefs.current[k] = el; }}>
                <span className={styles.presetDot} aria-hidden="true" />
                {p.label}
              </span>
            </button>
          ))}
        </div>
      )}

      {name !== undefined && (
        <>
          <input type="hidden" name={name} value={range[0]} />
          <input type="hidden" name={name} value={range[1]} />
        </>
      )}
    </div>
  );
}
