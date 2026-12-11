import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Spring } from "../../lib/spring";
import { crossing, dayOf, formatRange, formatValue, unitLabel, type Calendar, type Metric, type Projection } from "./forecast";
import { DT, easeOut } from "./motion";
import { Counter, Rise } from "./text-motion";
import styles from "./usage-forecast.module.css";

const LEFT = 52;
const RIGHT_PAD = 10;
const TOP = 30;
const BOTTOM_PAD = 30;
const PANEL_W = 176;
const PANEL_GAP = 14;
const MORPH_MS = 560;
/** A date every week from the first day. */
const AXIS_STEP = 7;
/** The date chip keeps its centre this far inside the plot. */
const CHIP_INSET = 22;
/** Axis dates fade out over this band of distance from the chip's centre as it slides over them. */
const CHIP_CLEAR = [28, 40];
/** About half an axis date's width: where a right-pinned date's centre sits. */
const LABEL_HALF = 18;

interface Frame {
  w: number;
  h: number;
  right: number;
  bottom: number;
  step: number;
  today: number;
  days: number;
}

function frameFor(width: number, today: number, days: number): Frame {
  const w = Math.max(LEFT + RIGHT_PAD + 30, Math.round(width));
  const h = w >= 520 ? 264 : 232;
  const right = w - RIGHT_PAD;
  return { w, h, right, bottom: h - BOTTOM_PAD, step: (right - LEFT) / days, today, days };
}

const xAt = (f: Frame, i: number) => LEFT + i * f.step;
const crisp = (v: number) => Math.round(v) + 0.5;
const n2 = (v: number) => v.toFixed(2);

/** Pixel rows for a projection: values 0..days, then upper and lower from today to the close. */
function shapeOf(f: Frame, m: Metric, p: Projection) {
  const y = (v: number) => f.bottom - ((v - m.axis.min) / (m.axis.max - m.axis.min)) * (f.bottom - TOP);
  const out = new Float64Array(p.days + 1 + 2 * (p.days - p.today + 1));
  let k = 0;
  for (const v of p.values) out[k++] = y(v);
  for (let d = p.today; d <= p.days; d++) out[k++] = y(p.upper[d]);
  for (let d = p.today; d <= p.days; d++) out[k++] = y(p.lower[d]);
  return out;
}

type Point = { x: number; y: number; shown: boolean };

interface Targets {
  frame: Frame;
  shape: Float64Array;
  budgetY: number;
  marker: Point;
  ticks: Point[];
  panelX: number | null;
}

/**
 * Owns everything that moves on its own: the data paths morph between metrics, the budget
 * line settles on a snappy spring, crossing marks and the inspection panel trail on softer
 * ones. React renders the structure; this writes path data and transforms straight to the DOM.
 */
class ChartEngine {
  reduced = false;
  dragY: number | null = null;
  el = {
    clipOver: null as SVGPathElement | null,
    clipUnder: null as SVGPathElement | null,
    paths: [] as (SVGPathElement | null)[], // band, bandOver, forecast, forecastOver, actual, actualOver
    budget: null as SVGGElement | null,
    zone: null as HTMLDivElement | null,
    todayDot: null as SVGCircleElement | null,
    drop: null as SVGPathElement | null,
    marker: null as SVGCircleElement | null,
    chip: null as HTMLDivElement | null,
    ticks: [] as (SVGGElement | null)[],
    axis: [] as (SVGGElement | null)[],
    panel: null as HTMLDivElement | null,
  };

  private t: Targets | null = null;
  private from = new Float64Array(0);
  private cur = new Float64Array(0);
  private morphStart = 0;
  private morphing = false;
  private budget = new Spring(0, { stiffness: 620, damping: 50, eps: 0.01, restSpeed: 0.01 });
  private marker = [new Spring(0, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 }), new Spring(0, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 })];
  private ticks: Spring[][] = [];
  private panel = new Spring(0, { stiffness: 420, damping: 40, eps: 0.01, restSpeed: 0.01 });
  private panelShown = false;
  private raf = 0;
  private last = 0;
  private acc = 0;
  private written = new WeakMap<Element, Record<string, string>>();

  private springs() {
    return [this.budget, ...this.marker, ...this.ticks.flat(), this.panel];
  }

  /** Takes the latest targets; `resize` or a first call jumps everything into place. */
  sync(t: Targets, animateShape: boolean) {
    const first = this.t === null;
    const resized = !first && (t.frame.w !== this.t!.frame.w || t.frame.h !== this.t!.frame.h);
    const reshaped = !first && this.t!.shape !== t.shape;
    const relaid = !first && (t.frame.days !== this.t!.frame.days || t.frame.today !== this.t!.frame.today);
    if (first || resized || relaid || this.reduced || (reshaped && !animateShape)) {
      this.cur = t.shape.slice();
      this.morphing = false;
    } else if (reshaped) {
      this.from = this.cur.slice();
      this.morphStart = performance.now();
      this.morphing = true;
    }
    this.t = t;
    this.budget.target = t.budgetY;
    this.marker[0].target = t.marker.x;
    this.marker[1].target = t.marker.y;
    while (this.ticks.length < t.ticks.length) this.ticks.push([new Spring(t.ticks[this.ticks.length].x, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 }), new Spring(t.ticks[this.ticks.length].y, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 })]);
    t.ticks.forEach((p, i) => {
      this.ticks[i][0].target = p.x;
      this.ticks[i][1].target = p.y;
    });
    if (t.panelX !== null) {
      this.panel.target = t.panelX;
      if (!this.panelShown) this.panel.snap();
    }
    this.panelShown = t.panelX !== null;
    if (first || resized || this.reduced) for (const s of this.springs()) s.snap();
    this.render(t);
    this.kick();
  }

  kick() {
    if (this.raf) return;
    this.last = performance.now();
    this.acc = 0;
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private frame = (now: number) => {
    this.raf = 0;
    const t = this.t;
    if (!t) return;
    if (this.reduced) {
      for (const s of this.springs()) s.snap();
      this.morphing = false;
      this.cur = t.shape.slice();
    } else {
      this.acc += Math.min((now - this.last) / 1000, 0.05);
      while (this.acc >= DT) {
        for (const s of this.springs()) s.step(DT);
        this.acc -= DT;
      }
      if (this.morphing) {
        const k = easeOut((now - this.morphStart) / MORPH_MS);
        for (let i = 0; i < this.cur.length; i++) this.cur[i] = this.from[i] + (t.shape[i] - this.from[i]) * k;
        if (k >= 1) this.morphing = false;
      }
    }
    this.last = now;
    if (this.dragY !== null) this.budget.snap(this.dragY);
    const moving = this.morphing || this.springs().some((s) => !s.resting);
    if (!moving) for (const s of this.springs()) s.snap();
    this.render(t);
    if (moving && !document.hidden) this.raf = requestAnimationFrame(this.frame);
  };

  private set(el: Element | null, name: string, value: string) {
    if (!el) return;
    let cache = this.written.get(el);
    if (!cache) this.written.set(el, (cache = {}));
    if (cache[name] === value) return;
    cache[name] = value;
    if (name === "transform" || name === "opacity") (el as HTMLElement).style[name] = value;
    else el.setAttribute(name, value);
  }

  private render(t: Targets) {
    const f = t.frame;
    const c = this.cur;
    const { today, days } = f;
    const n = days - today + 1;
    const pt = (i: number, y: number) => `${n2(xAt(f, i))},${n2(y)}`;
    let actual = `M${pt(0, c[0])}`;
    for (let i = 1; i <= today; i++) actual += `L${pt(i, c[i])}`;
    let ahead = `M${pt(today, c[today])}`;
    for (let i = today + 1; i <= days; i++) ahead += `L${pt(i, c[i])}`;
    const up = days + 1;
    const lo = up + n;
    let band = `M${pt(today, c[up])}`;
    for (let k = 1; k < n; k++) band += `L${pt(today + k, c[up + k])}`;
    for (let k = n - 1; k >= 0; k--) band += `L${pt(today + k, c[lo + k])}`;
    band += "Z";
    const p = this.el.paths;
    this.set(p[0], "d", band);
    this.set(p[1], "d", band);
    this.set(p[2], "d", ahead);
    this.set(p[3], "d", ahead);
    this.set(p[4], "d", actual);
    this.set(p[5], "d", actual);
    this.set(this.el.todayDot, "cy", String(c[today]));

    const by = this.budget.x;
    this.set(this.el.clipOver, "d", `M0,-60H${f.w}V${n2(by)}H0Z`);
    this.set(this.el.clipUnder, "d", `M0,${n2(by)}H${f.w}V${f.h + 60}H0Z`);
    this.set(this.el.budget, "transform", `translateY(${Math.round(by)}px)`);
    this.set(this.el.zone, "transform", `translateY(${Math.round(by) - 16}px)`);

    const [mx, my] = this.marker.map((s) => s.x);
    this.set(this.el.drop, "d", `M${n2(mx)},${n2(my)}V${f.bottom}`);
    this.set(this.el.marker, "cx", String(mx));
    this.set(this.el.marker, "cy", String(my));
    const chipX = Math.min(f.right - CHIP_INSET, Math.max(LEFT + CHIP_INSET, mx));
    this.set(this.el.chip, "transform", `translateX(${+chipX.toFixed(3)}px)`);
    for (const g of this.el.axis) {
      const text = g?.firstElementChild as SVGTextElement | null;
      if (!g || !text) continue;
      const x = Number(text.getAttribute("x"));
      const centre = text.getAttribute("text-anchor") === "end" ? x - LABEL_HALF : x;
      const [near, far] = CHIP_CLEAR;
      const o = t.marker.shown ? Math.min(1, Math.max(0, (Math.abs(chipX - centre) - near) / (far - near))) : 1;
      this.set(g, "opacity", String(+o.toFixed(3)));
    }
    this.ticks.forEach(([sx, sy], i) =>
      this.set(this.el.ticks[i], "transform", `translateX(${+sx.x.toFixed(3)}px) translateY(${+sy.x.toFixed(3)}px)`),
    );
    if (this.panelShown) this.set(this.el.panel, "transform", `translateX(${+this.panel.x.toFixed(3)}px)`);
  }
}

const stepDecimals = (step: number) => (String(step).split(".")[1] ?? "").length;

export function ForecastChart({
  metric,
  projection,
  budget,
  onBudget,
  rules,
  calendar,
  label,
  tableId,
  noteId,
  reduced,
}: {
  metric: Metric;
  projection: Projection;
  budget: number;
  onBudget: (value: number) => void;
  rules: { share: number; on: boolean }[];
  calendar: Calendar;
  label: string;
  tableId: string;
  noteId: string;
  reduced: boolean;
}) {
  const id = useId();
  const chartRef = useRef<HTMLDivElement>(null);
  const hitRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [inspect, setInspect] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const engine = useMemo(() => new ChartEngine(), []);
  const drag = useRef<{ pointer: number; y: number; from: number } | null>(null);

  useLayoutEffect(() => {
    const el = chartRef.current!;
    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    // The loop pauses in background tabs; pick up where it left off on return.
    const resume = () => engine.kick();
    document.addEventListener("visibilitychange", resume);
    return () => {
      ro.disconnect();
      document.removeEventListener("visibilitychange", resume);
      engine.stop();
    };
  }, [engine]);

  const { today, days } = projection;
  const f = useMemo(() => frameFor(width ?? 489, today, days), [width, today, days]);
  const dateLabel = calendar.label;
  const { min, max } = metric.axis;
  const y = (v: number) => f.bottom - ((v - min) / (max - min)) * (f.bottom - TOP);
  const shape = useMemo(() => shapeOf(f, metric, projection), [f, metric, projection]);
  const values = projection.values;
  const axisDays = useMemo(() => Array.from({ length: Math.ceil(days / AXIS_STEP) }, (_, i) => 1 + i * AXIS_STEP), [days]);

  // Where each alert threshold is met, hidden when it was met before the period or never is.
  const ticks: Point[] = rules.map((r) => {
    const at = crossing(values, budget * r.share);
    if (at === null) return { x: f.right, y: y(values[days]), shown: false };
    if (at === 0) return { x: LEFT, y: y(values[0]), shown: false };
    return { x: xAt(f, at), y: y(budget * r.share), shown: true };
  });
  const at = crossing(values, budget);
  const marker: Point = at === null ? { x: f.right, y: y(values[days]), shown: false } : { x: xAt(f, at), y: y(budget), shown: true };
  const chipDay = at === null ? null : dayOf(at);
  // The chip keeps its last date while it fades out.
  const [chipText, setChipText] = useState(chipDay === null ? "" : dateLabel(chipDay));
  if (chipDay !== null && dateLabel(chipDay) !== chipText) setChipText(dateLabel(chipDay));

  // The panel keeps its last day while it fades out.
  const [panelDay, setPanelDay] = useState<number | null>(null);
  if (inspect !== null && inspect !== panelDay) setPanelDay(inspect);
  const panelX =
    inspect === null ? null : xAt(f, inspect) + PANEL_GAP + PANEL_W <= f.w ? xAt(f, inspect) + PANEL_GAP : xAt(f, inspect) - PANEL_GAP - PANEL_W;

  useLayoutEffect(() => {
    engine.reduced = reduced;
    engine.sync({ frame: f, shape, budgetY: y(budget), marker, ticks, panelX }, width !== null);
  });

  // Inspection: the plot is a slider over days.
  const day = inspect ?? today;
  const inspectText =
    day <= today
      ? `${dateLabel(day)}: ${formatValue(metric, values[day])} used, ${Math.round((values[day] / budget) * 100)}% of budget`
      : `${dateLabel(day)} forecast: ${formatValue(metric, values[day])}, likely ${formatRange(metric, projection.lower[day], projection.upper[day], " to ")}`;

  const dayAt = (clientX: number) => {
    const r = hitRef.current!.getBoundingClientRect();
    return Math.min(days, Math.max(1, Math.round(((clientX - r.left) / r.width) * days)));
  };
  // Anywhere over the chart scrubs: the plot, the budget line, the axes.
  const onHover = (e: ReactPointerEvent) => {
    if (drag.current) return;
    if (e.pointerType === "mouse" || e.buttons) setInspect(dayAt(e.clientX));
  };
  const onLeave = (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse" && !drag.current) setInspect(null);
  };
  const onHitKey = (e: ReactKeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 7, PageDown: -7 };
    let next: number | null = null;
    if (e.key in keys) next = Math.min(days, Math.max(1, day + keys[e.key]));
    else if (e.key === "Home") next = 1;
    else if (e.key === "End") next = days;
    else if (e.key === "Escape" && inspect !== null) {
      e.preventDefault();
      setInspect(null);
      return;
    } else return;
    e.preventDefault();
    setInspect(next);
  };

  // Budget: a vertical slider on the line itself.
  const b = metric.budget;
  const snap = (v: number) => {
    const s = Math.round((v - b.min) / b.step) * b.step + b.min;
    return Number(Math.min(b.max, Math.max(b.min, s)).toFixed(stepDecimals(b.step)));
  };
  const perPx = (max - min) / (f.bottom - TOP);
  const onZoneKey = (e: ReactKeyboardEvent) => {
    const steps: Record<string, number> = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 };
    let next: number;
    if (e.key in steps) next = snap(budget + steps[e.key] * b.step);
    else if (e.key === "Home") next = b.min;
    else if (e.key === "End") next = b.max;
    else return;
    e.preventDefault();
    if (next !== budget) onBudget(next);
  };
  const onZoneDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.focus();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { pointer: e.pointerId, y: e.clientY, from: budget };
    engine.dragY = y(budget);
    setDragging(true);
    setInspect(null);
  };
  const onZoneMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    if (e.pointerId !== d.pointer) return;
    const raw = d.from + (d.y - e.clientY) * perPx;
    // Past either end the line gives a little, then stops.
    const edge = Math.min(b.max, Math.max(b.min, raw));
    const over = Math.abs(raw - edge) / perPx;
    const give = Math.sign(raw - edge) * 14 * (1 - Math.exp(-over / 48)) * perPx;
    engine.dragY = y(edge + give);
    engine.kick();
    const next = snap(raw);
    if (next !== budget) onBudget(next);
  };
  const onZoneUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current || e.pointerId !== drag.current.pointer) return;
    drag.current = null;
    engine.dragY = null;
    engine.kick();
    setDragging(false);
  };

  useEffect(() => {
    if (!dragging) return;
    const end = () => {
      drag.current = null;
      engine.dragY = null;
      engine.kick();
      setDragging(false);
    };
    window.addEventListener("blur", end);
    return () => window.removeEventListener("blur", end);
  }, [dragging, engine]);

  const yTicks: number[] = [];
  for (let v = min; v <= max + 1e-9; v += metric.axis.step) yTicks.push(Number(v.toFixed(4)));
  const lineX = inspect === null ? 0 : crisp(xAt(f, inspect));
  const ahead = inspect !== null && inspect > today;
  const todayX = crisp(xAt(f, today));
  const clipOver = `${id}-over`;
  const clipUnder = `${id}-under`;

  return (
    <div
      ref={chartRef}
      className={styles.chart}
      style={{ height: f.h }}
      onPointerDown={(e) => !engine.el.zone?.contains(e.target as Node) && setInspect(dayAt(e.clientX))}
      onPointerMove={onHover}
      onPointerLeave={onLeave}
      onPointerCancel={() => setInspect(null)}
    >
      <svg
        className={styles.svg}
        viewBox={`0 0 ${f.w} ${f.h}`}
        width="100%"
        height={f.h}
        role="img"
        aria-label={label}
        aria-describedby={tableId}
      >
        <defs>
          <clipPath id={clipOver}>
            <path ref={(el) => void (engine.el.clipOver = el)} />
          </clipPath>
          <clipPath id={clipUnder}>
            <path ref={(el) => void (engine.el.clipUnder = el)} />
          </clipPath>
        </defs>
        <g aria-hidden="true">
          <rect className={styles.future} x={todayX} y={TOP} width={f.right - todayX} height={f.bottom - TOP} />
          {yTicks.map((v, i) => (
            <line
              key={v}
              className={i === 0 ? styles.baseline : styles.grid}
              x1={LEFT}
              x2={f.right}
              y1={crisp(y(v))}
              y2={crisp(y(v))}
            />
          ))}
          {axisDays.map((d, i) => {
            // The last date pins to the right edge when centring it would spill over.
            const last = i === axisDays.length - 1 && xAt(f, d) + 22 > f.w;
            return (
              <g key={d} ref={(el) => void (engine.el.axis[i] = el)}>
                <text className={styles.axis} x={last ? f.w - 1 : xAt(f, d)} y={f.bottom + 20} textAnchor={last ? "end" : "middle"}>
                  {dateLabel(d)}
                </text>
              </g>
            );
          })}
          <line className={styles.todayLine} x1={todayX} x2={todayX} y1={TOP - 8} y2={f.bottom} />
          <text className={styles.todayLabel} x={todayX} y={TOP - 14} textAnchor="middle">
            Today
          </text>
          {(["band", "forecast", "actual"] as const).map((kind, i) => (
            <g key={kind}>
              <path ref={(el) => void (engine.el.paths[i * 2] = el)} className={styles[kind]} clipPath={`url(#${clipUnder})`} />
              <path
                ref={(el) => void (engine.el.paths[i * 2 + 1] = el)}
                className={`${styles[kind]} ${styles.over}`}
                clipPath={`url(#${clipOver})`}
              />
            </g>
          ))}
          <g ref={(el) => void (engine.el.budget = el)}>
            <line className={styles.budget} x1={LEFT} x2={f.right} y1={0.5} y2={0.5} />
          </g>
          {rules.map((r, i) => (
            <g
              key={r.share}
              ref={(el) => void (engine.el.ticks[i] = el)}
              className={styles.fade}
              style={{ opacity: ticks[i].shown ? 1 : 0 }}
            >
              <path
                className={styles.tick}
                d="M0,7V-7"
                pathLength={1}
                style={{ strokeDasharray: r.on ? "1 1" : "0 1", opacity: r.on ? 1 : 0 }}
              />
              <g className={styles.fade} style={{ opacity: r.on ? 1 : 0 }}>
                <text className={styles.tickLabel} x={-6} y={-6} textAnchor="end">
                  {Math.round(r.share * 100)}%
                </text>
              </g>
            </g>
          ))}
          <g className={styles.fade} style={{ opacity: marker.shown ? 1 : 0 }}>
            <path ref={(el) => void (engine.el.drop = el)} className={styles.drop} />
            <circle ref={(el) => void (engine.el.marker = el)} className={styles.marker} r={5} />
          </g>
          <circle ref={(el) => void (engine.el.todayDot = el)} className={styles.todayDot} r={4} cx={todayX} />
          <g className={styles.hover} style={{ opacity: inspect === null ? 0 : 1 }}>
            <line className={styles.hoverLine} x1={lineX} x2={lineX} y1={TOP} y2={f.bottom} />
            <g style={{ transform: inspect === null ? "none" : `translateX(${lineX}px)` }}>
              <path
                className={styles.hoverRange}
                d={ahead ? `M0,${n2(y(projection.upper[inspect!]))}V${n2(y(projection.lower[inspect!]))}` : "M0,0"}
              />
            </g>
            <circle
              className={styles.hoverDot}
              r={4}
              cx={lineX}
              cy={inspect === null ? 0 : y(values[inspect])}
              data-forecast={ahead || undefined}
            />
          </g>
        </g>
      </svg>

      <div className={styles.yLabels} aria-hidden="true">
        {yTicks.map((v, i) => (
          <span key={i} className={styles.yLabel} style={{ top: Math.round(y(v)) }}>
            <Rise text={metric.axis.label(v)} />
          </span>
        ))}
      </div>

      <div
        ref={hitRef}
        className={styles.hit}
        style={{ left: LEFT, right: RIGHT_PAD, bottom: BOTTOM_PAD }}
        tabIndex={0}
        role="slider"
        aria-label="Inspect a day"
        aria-orientation="horizontal"
        aria-valuemin={1}
        aria-valuemax={days}
        aria-valuenow={day}
        aria-valuetext={inspectText}
        onFocus={() => setInspect((d) => d ?? today)}
        onBlur={() => setInspect(null)}
        onKeyDown={onHitKey}
      />

      <div
        ref={(el) => void (engine.el.zone = el)}
        className={styles.zone}
        style={{ left: LEFT, right: RIGHT_PAD }}
        tabIndex={0}
        role="slider"
        aria-label={`${metric.label} budget`}
        aria-orientation="vertical"
        aria-describedby={noteId}
        aria-valuemin={b.min}
        aria-valuemax={b.max}
        aria-valuenow={budget}
        aria-valuetext={formatValue(metric, budget)}
        data-dragging={dragging || undefined}
        onKeyDown={onZoneKey}
        onPointerDown={onZoneDown}
        onPointerMove={onZoneMove}
        onPointerUp={onZoneUp}
        onPointerCancel={onZoneUp}
      >
        <span className={styles.handle}>
          <svg className={styles.grip} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="9" r="1" />
            <circle cx="19" cy="9" r="1" />
            <circle cx="5" cy="9" r="1" />
            <circle cx="12" cy="15" r="1" />
            <circle cx="19" cy="15" r="1" />
            <circle cx="5" cy="15" r="1" />
          </svg>
          <span className={styles.handleLabel}>Budget</span>
          <span className={styles.handleValue}>
            <span className={styles.num}>
              <Counter value={budget.toFixed(stepDecimals(b.step))} />
            </span>
            <Rise text={unitLabel(metric)} />
          </span>
        </span>
      </div>

      <div
        ref={(el) => void (engine.el.chip = el)}
        className={styles.when}
        style={{ top: f.bottom + 6, opacity: marker.shown ? 1 : 0 }}
        aria-hidden="true"
      >
        <span className={styles.whenInner}>
          <Rise text={chipText} />
        </span>
      </div>

      {panelDay !== null && (
        <div
          ref={(el) => void (engine.el.panel = el)}
          className={styles.panel}
          style={{ top: TOP, width: PANEL_W, opacity: inspect === null ? 0 : 1 }}
          aria-hidden="true"
        >
          <p className={styles.panelHead}>
            <span>{dateLabel(panelDay)}</span>
            <span className={styles.panelTag}>{panelDay === today ? "Today" : panelDay < today ? "Actual" : "Forecast"}</span>
          </p>
          <p className={styles.panelValue}>
            {formatValue(metric, values[panelDay])}
          </p>
          <p className={styles.panelNote}>
            {panelDay <= today
              ? `${Math.round((values[panelDay] / budget) * 100)}% of budget`
              : `Likely ${formatRange(metric, projection.lower[panelDay], projection.upper[panelDay], "–")}`}
          </p>
        </div>
      )}
    </div>
  );
}
