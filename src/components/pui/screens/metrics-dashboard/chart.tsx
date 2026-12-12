import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Spring, Ticker } from "../../lib/spring";
import { addDays, dayLabel, fmtMetric, fmtTick, isCount, METRICS, monotonePath, weekdayLabel, xTicks, yTicks, type Metric, type MetricsData } from "./model";
import styles from "./metrics-dashboard.module.css";

const VW = 1000;
const VH = 240;
/** One critically damped spring for the y-domain: ω = 17.5 rad/s settles in about 0.6 s without overshoot. */
const OMEGA = 17.5;

interface Props {
  id: string;
  data: MetricsData;
  metric: Metric;
  compare: boolean;
  /** Changes whenever the data itself changes (site, range, metric, filters): the plot crossfades. */
  dataKey: string;
  reduced: boolean;
  /** Inclusive ISO dates of the days dragged or selected across. */
  onZoom: (from: string, to: string) => void;
}

/**
 * The overview chart: one metric by day with an optional dashed previous period. Hover or arrow keys inspect a
 * day; dragging or Shift with the arrows selects days, and Enter (or releasing the drag) zooms into them.
 */
export function MainChart({ id, data, metric, compare, dataKey, reduced, onZoom }: Props) {
  const cur = data.metrics[metric].daily;
  const prev = data.metrics[metric].previousDaily;
  const n = cur.length;
  const day = (i: number) => addDays(data.from, i);
  const ticks = yTicks(metric, compare ? [...cur, ...prev] : cur);
  const lo = ticks[0];
  const hi = ticks[3];

  const areaRef = useRef<HTMLDivElement>(null);
  const svgRefs = useRef<{ area: SVGPathElement | null; line: SVGPathElement | null; prev: SVGPathElement | null }>({ area: null, line: null, prev: null });
  const [box, setBox] = useState({ width: 0, height: 0 });
  const { width } = box;
  const [hover, setHover] = useState<number | null>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const [anchor, setAnchor] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  const drag = useRef<{ from: number; moved: boolean } | null>(null);
  const label = METRICS.find((x) => x.key === metric)!.label;

  // The y-domain springs between scales when Compare rescales the axis; the paths are redrawn per frame.
  const domain = useRef<{ lo: Spring; hi: Spring; ticker: Ticker; key: string } | null>(null);
  const draw = useRef<() => void>(() => {});
  if (!domain.current) {
    const dlo = new Spring(lo, { omega: OMEGA, eps: 0.0005 });
    const dhi = new Spring(hi, { omega: OMEGA, eps: 0.0005 });
    const ticker = new Ticker((dt) => {
      dlo.step(dt);
      dhi.step(dt);
      draw.current();
      return !(dlo.resting && dhi.resting);
    });
    domain.current = { lo: dlo, hi: dhi, ticker, key: dataKey };
  }

  const xs = cur.map((_, i) => (n > 1 ? (i / (n - 1)) * VW : VW / 2));
  const yOf = (v: number, a: number, b: number) => VH * (1 - (v - a) / (b - a || 1));
  const paths = (a: number, b: number) => {
    const line = monotonePath(xs, cur.map((v) => yOf(v, a, b)));
    return { line, area: `${line} L${VW} ${VH} L0 ${VH} Z`, prev: monotonePath(xs, prev.map((v) => yOf(v, a, b))) };
  };
  draw.current = () => {
    const d = domain.current!;
    const p = paths(d.lo.x, d.hi.x);
    const r = svgRefs.current;
    r.line?.setAttribute("d", p.line);
    r.area?.setAttribute("d", p.area);
    r.prev?.setAttribute("d", p.prev);
  };

  useLayoutEffect(() => {
    const d = domain.current!;
    const sameData = d.key === dataKey;
    d.key = dataKey;
    if (!sameData || reduced) {
      d.ticker.stop();
      d.lo.snap(lo);
      d.hi.snap(hi);
      draw.current();
      return;
    }
    d.lo.target = lo;
    d.hi.target = hi;
    draw.current();
    d.ticker.kick();
  }, [lo, hi, dataKey, reduced]);
  useLayoutEffect(() => () => domain.current?.ticker.stop(), []);

  useLayoutEffect(() => {
    const el = areaRef.current!;
    const measure = () => setBox({ width: el.clientWidth, height: el.clientHeight });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);

  // A new range, metric, site or filter set starts a fresh inspection.
  useLayoutEffect(() => {
    setHover(null);
    setCursor(null);
    setAnchor(null);
    setStatus("");
  }, [dataKey]);

  const indexAt = (clientX: number) => {
    const r = areaRef.current!.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (clientX - r.left) / (r.width || 1)));
    return Math.round(f * (n - 1));
  };
  const announce = (i: number) => {
    const v = fmtMetric(metric, cur[i]);
    setStatus(`${weekdayLabel(day(i))}: ${v}${compare ? `, previous ${fmtMetric(metric, prev[i])}` : ""}`);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !n) return;
    const i = indexAt(e.clientX);
    drag.current = { from: i, moved: false };
    areaRef.current!.setPointerCapture(e.pointerId);
    setAnchor(null);
    setHover(i);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const i = indexAt(e.clientX);
    setHover(i);
    const dr = drag.current;
    if (dr && i !== dr.from) {
      dr.moved = true;
      setAnchor(dr.from);
      setCursor(i);
    }
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const dr = drag.current;
    drag.current = null;
    if (!dr) return;
    const i = indexAt(e.clientX);
    setAnchor(null);
    setCursor(null);
    if (dr.moved && i !== dr.from) onZoom(day(Math.min(i, dr.from)), day(Math.max(i, dr.from)));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!n) return;
    const at = cursor ?? n - 1;
    let next: number | null = null;
    if (e.key === "ArrowLeft") next = Math.max(0, at - 1);
    else if (e.key === "ArrowRight") next = Math.min(n - 1, cursor === null ? n - 1 : at + 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else if (e.key === "Enter" && anchor !== null && cursor !== null && anchor !== cursor) {
      e.preventDefault();
      onZoom(day(Math.min(anchor, cursor)), day(Math.max(anchor, cursor)));
      return;
    } else if (e.key === "Escape" && anchor !== null) {
      e.preventDefault();
      e.stopPropagation();
      setAnchor(null);
      return;
    }
    if (next === null) return;
    e.preventDefault();
    if (e.shiftKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      if (anchor === null) setAnchor(at);
    } else setAnchor(null);
    setCursor(next);
    announce(next);
  };

  const at = hover ?? cursor;
  const shown = at !== null && at >= 0 && at < n ? at : null;
  const d = domain.current!;
  const pxX = (i: number) => (n > 1 ? (i / (n - 1)) * width : width / 2);
  const pxY = (v: number) => (yOf(v, d.lo.target, d.hi.target) / VH) * box.height;
  const band = anchor !== null && cursor !== null && Math.max(anchor, cursor) < n ? [Math.min(anchor, cursor), Math.max(anchor, cursor)] : null;
  const tipLeft = shown === null ? 0 : pxX(shown) + 12 + 168 > width ? pxX(shown) - 12 - 168 : pxX(shown) + 12;
  const delta = shown !== null && compare && isCount(metric) && prev[shown] ? cur[shown] / prev[shown] - 1 : null;
  const initial = paths(lo, hi);

  return (
    <div className={styles.plot}>
      <div className={styles.yAxis} aria-hidden="true">
        {[...ticks].reverse().map((t, k) => (
          <span key={k}>{fmtTick(metric, t)}</span>
        ))}
      </div>
      <div
        ref={areaRef}
        className={styles.chartArea}
        tabIndex={0}
        role="img"
        aria-describedby={`${id}-status`}
        aria-label={`${label} by day. Arrow keys inspect a day; hold Shift to select days, then Enter to zoom.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => !drag.current && setHover(null)}
        onKeyDown={onKeyDown}
        onBlur={() => {
          setCursor(null);
          setAnchor(null);
        }}
      >
        <div className={styles.grid} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        {band && <span className={styles.band} style={{ left: pxX(band[0]), width: pxX(band[1]) - pxX(band[0]) }} aria-hidden="true" />}
        <svg key={dataKey} className={styles.svg} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" aria-hidden="true">
          <path ref={(el) => void (svgRefs.current.area = el)} className={styles.area} d={initial.area} />
          <path ref={(el) => void (svgRefs.current.prev = el)} className={styles.previous} d={initial.prev} style={{ opacity: compare ? 1 : 0 }} />
          <path ref={(el) => void (svgRefs.current.line = el)} className={styles.line} d={initial.line} />
        </svg>
        {shown !== null && (
          <>
            <span className={styles.crosshair} style={{ left: pxX(shown) }} aria-hidden="true" />
            {compare && <span className={styles.dotPrevious} style={{ left: pxX(shown), top: pxY(prev[shown]) }} aria-hidden="true" />}
            <span className={styles.dot} style={{ left: pxX(shown), top: pxY(cur[shown]) }} aria-hidden="true" />
            <div className={styles.tooltip} style={{ left: tipLeft }} aria-hidden="true">
              <span className={styles.tooltipDate}>{weekdayLabel(day(shown))}</span>
              <span className={styles.tooltipRow}>
                <i className={styles.swatch} />
                <span className={styles.tooltipLabel}>{label}</span>
                <b className={styles.tooltipValue}>{fmtMetric(metric, cur[shown])}</b>
              </span>
              {compare && (
                <span className={styles.tooltipRow}>
                  <i className={styles.swatchPrevious} />
                  <span className={styles.tooltipLabel}>Previous</span>
                  <b className={styles.tooltipValue}>{fmtMetric(metric, prev[shown])}</b>
                </span>
              )}
              {delta !== null && (
                <span className={styles.tooltipDelta} data-bad={delta < 0 ? "" : undefined}>
                  {`${delta >= 0 ? "+" : "-"}${(Math.round(Math.abs(delta) * 1000) / 10).toFixed(1)}% on the previous period`}
                </span>
              )}
            </div>
          </>
        )}
        <span className={styles.srOnly} id={`${id}-status`} role="status">
          {status}
        </span>
      </div>
      <div className={styles.xAxis} aria-hidden="true">
        {xTicks(n, width ? Math.min(7, Math.floor(width / 72)) : 7).map((i, k, all) => (
          <span
            key={i}
            style={{ left: `${n > 1 ? (i / (n - 1)) * 100 : 50}%`, transform: `translateX(${k === 0 ? "0%" : k === all.length - 1 ? "-100%" : "-50%"})` }}
          >
            {dayLabel(day(i))}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The detail panel's sparkline: the row's daily visitors across the range. */
export function Spark({ values, label }: { values: number[]; label: string }) {
  const W = 300;
  const H = 72;
  const n = values.length;
  const max = Math.max(...values, 1);
  const xs = values.map((_, i) => (n > 1 ? (i / (n - 1)) * W : W / 2));
  const ys = values.map((v) => 8 + (H - 8) * (1 - v / max));
  const line = monotonePath(xs, ys);
  return (
    <svg className={styles.spark} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={label}>
      <path className={styles.sparkArea} d={`${line} L${W} ${H} L0 ${H} Z`} />
      <path className={styles.sparkLine} d={line} />
    </svg>
  );
}
