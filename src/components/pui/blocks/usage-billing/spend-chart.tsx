import { isComposing } from "@ui-sdk/core";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { formatMoney } from "../../lib/money";
import { Spring, Ticker } from "../../lib/spring";
import type { BillingPeriod, SpendAlert } from "./model";
import { dayTicks, niceMax, periodDate, type SpendModel } from "./billing-math";
import { EASE, OMEGA } from "./motion";
import styles from "./usage-billing.module.css";

const HEIGHT = 188;
const TOP = 12;
const BOTTOM = 166;
const GUTTER = 56;
const TIP_HALF = 64;

interface SpendChartProps {
  period: BillingPeriod;
  daily: number[];
  model: SpendModel;
  budget: number;
  alerts: SpendAlert[];
  currency: string;
  reduced: boolean;
}

/** Everything that moves while the chart is on screen; geometry is written to the DOM, never rendered. */
interface Engine {
  top: Spring;
  rules: Map<string, Spring>;
  ticker: Ticker;
}

const pt = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

/**
 * Spend so far as a line with its area, the projection dashed to the end of the period, the budget and
 * one rule per alert. The domain and the rules glide on springs while alerts are edited; a cursor follows
 * the pointer or the arrow keys and a tooltip reads out that day.
 */
export function SpendChart({ period, daily, model, budget, alerts, currency, reduced }: SpendChartProps) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [cursor, setCursor] = useState<number | null>(null);
  const els = useRef({
    budgetLine: null as SVGLineElement | null,
    budgetText: null as SVGTextElement | null,
    area: null as SVGPathElement | null,
    line: null as SVGPathElement | null,
    projection: null as SVGPathElement | null,
    today: null as SVGCircleElement | null,
    rules: new Map<string, SVGGElement>(),
  });

  const plotW = Math.max(0, width - GUTTER);
  const plotH = BOTTOM - TOP;
  const { days, today } = period;
  const x = (day: number) => ((day - 1) / Math.max(1, days - 1)) * plotW;
  const top = niceMax([budget, model.projected, ...alerts.map((a) => a.amount)]);

  const engine = useRef<Engine | null>(null);
  if (!engine.current) {
    const e: Engine = {
      top: new Spring(top, { omega: OMEGA, eps: 0.01 }),
      rules: new Map(),
      ticker: new Ticker((dt) => {
        e.top.step(dt);
        let moving = !e.top.resting;
        for (const s of e.rules.values()) {
          s.step(dt);
          moving ||= !s.resting;
        }
        draw.current();
        return moving;
      }),
    };
    engine.current = e;
  }

  // Writes every value-dependent coordinate from the springs' current values.
  const draw = useRef(() => {});
  draw.current = () => {
    const e = engine.current!;
    const el = els.current;
    if (!plotW) return;
    const y = (v: number) => BOTTOM - (v / e.top.x) * plotH;
    const yb = y(budget);
    el.budgetLine?.setAttribute("y1", String(yb));
    el.budgetLine?.setAttribute("y2", String(yb));
    el.budgetText?.setAttribute("y", String(yb + 4));
    const actual = daily.map((_, i) => pt(x(i + 1), y(model.cumulative[i])));
    const line = `M${actual.join("L")}`;
    el.line?.setAttribute("d", line);
    el.area?.setAttribute("d", `${line}L${x(today).toFixed(1)},${BOTTOM}L0,${BOTTOM}Z`);
    const ahead: string[] = [];
    for (let d = today; d <= days; d++) ahead.push(pt(x(d), y(model.at(d))));
    el.projection?.setAttribute("d", today < days ? `M${ahead.join("L")}` : "");
    el.today?.setAttribute("cx", String(x(today)));
    el.today?.setAttribute("cy", String(y(model.spent)));
    for (const [id, g] of el.rules) {
      const s = e.rules.get(id);
      if (s) g.style.transform = `translateY(${+y(s.x).toFixed(3)}px)`;
    }
  };

  // Springs follow the data: a new rule appears in place, an edited one glides, the domain glides.
  useLayoutEffect(() => {
    const e = engine.current!;
    const ids = new Set(alerts.map((a) => a.id));
    for (const id of e.rules.keys()) if (!ids.has(id)) e.rules.delete(id);
    for (const a of alerts) {
      const s = e.rules.get(a.id);
      if (!s) e.rules.set(a.id, new Spring(a.amount, { omega: OMEGA, eps: 0.05 }));
      else s.target = a.amount;
    }
    e.top.target = top;
    if (reduced || !plotW) {
      e.top.snap();
      for (const s of e.rules.values()) s.snap();
    }
    draw.current();
    if (!reduced && plotW) e.ticker.kick();
  });

  useLayoutEffect(() => () => engine.current?.ticker.stop(), []);

  // The SVG is sized from the box; only the cursor and tooltip re-render on hover.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(Math.floor(el.getBoundingClientRect().width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The line draws in once, on the first measured width; the projection, today's dot and the rules follow.
  const drawn = useRef(false);
  useLayoutEffect(() => {
    if (!width || drawn.current) return;
    drawn.current = true;
    const el = els.current;
    const fade = (node: Element | null, delay: number, duration: number) =>
      node?.animate([{ opacity: 0 }, { opacity: 1 }], { duration, delay, easing: EASE, fill: "backwards" });
    if (reduced) {
      for (const node of [el.line, el.area, el.projection, el.today]) fade(node, 0, 160);
      return;
    }
    el.line?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "backwards" });
    fade(el.area, 150, 700);
    fade(el.projection, 750, 360);
    fade(el.today, 750, 360);
    el.rules.forEach((g, id) => {
      const i = alerts.findIndex((a) => a.id === id);
      fade(g, 820 + i * 60, 360);
    });
  }, [width]);

  const dayAt = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    const f = plotW ? (clientX - r.left) / plotW : 0;
    return Math.min(days, Math.max(1, Math.round(f * (days - 1)) + 1));
  };
  const onPointerMove = (e: PointerEvent) => setCursor(dayAt(e.clientX));
  const onKeyDown = (e: KeyboardEvent) => {
    if (isComposing(e)) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const from = cursor ?? today;
      setCursor(Math.min(days, Math.max(1, from + (e.key === "ArrowRight" ? 1 : -1))));
    } else if (e.key === "Escape" && cursor !== null) {
      setCursor(null);
    }
  };

  const yTarget = (v: number) => BOTTOM - (v / top) * plotH;
  const ticks = dayTicks(days, plotW);
  const label = `Spend so far ${formatMoney(model.spent, currency, 2)}, projected ${formatMoney(model.projected, currency, 2)} by ${periodDate(period, days)}, budget ${formatMoney(budget, currency, 2)}.`;
  const cx = cursor === null ? 0 : x(cursor);

  return (
    <div
      ref={box}
      className={styles.chart}
      tabIndex={0}
      role="img"
      aria-label={label}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setCursor(null)}
      onKeyDown={onKeyDown}
      onBlur={() => setCursor(null)}
    >
      {width > 0 && (
        <svg width={width} height={HEIGHT} aria-hidden="true">
          {[1, 2, 3].map((k) => (
            <line key={k} className={styles.gridLine} x1={0} x2={plotW} y1={BOTTOM - (plotH / 4) * k} y2={BOTTOM - (plotH / 4) * k} />
          ))}
          <line className={styles.axis} x1={0} x2={plotW} y1={BOTTOM} y2={BOTTOM} />
          <g className={styles.budget}>
            <line ref={(n) => void (els.current.budgetLine = n)} x1={0} x2={plotW} />
            <text ref={(n) => void (els.current.budgetText = n)} x={plotW + 8}>
              {formatMoney(budget, currency, 0)}
            </text>
          </g>
          {alerts.map((a) => (
            <g
              key={a.id}
              className={styles.alertRule}
              ref={(n) => {
                if (n) els.current.rules.set(a.id, n);
                else els.current.rules.delete(a.id);
              }}
            >
              <line x1={0} x2={plotW} y1={0} y2={0} />
              <circle cx={plotW} cy={0} r={2.5} />
              <text x={plotW + 8} y={4}>
                {formatMoney(a.amount, currency, 0)}
              </text>
            </g>
          ))}
          <path ref={(n) => void (els.current.area = n)} className={styles.area} />
          <path ref={(n) => void (els.current.line = n)} className={styles.line} pathLength={1} strokeDasharray="1 1" strokeDashoffset={0} />
          <path ref={(n) => void (els.current.projection = n)} className={styles.projection} />
          <circle ref={(n) => void (els.current.today = n)} className={styles.today} r={3.5} />
          {cursor !== null && (
            <g className={styles.cursor}>
              <line x1={cx} x2={cx} y1={TOP} y2={BOTTOM} />
              <circle cx={cx} cy={yTarget(model.at(cursor))} r={3.5} />
            </g>
          )}
          {ticks.map((d, i) => (
            <text key={d} className={styles.tick} x={x(d)} y={182} textAnchor={i === 0 ? "start" : i === ticks.length - 1 ? "end" : "middle"}>
              {periodDate(period, d)}
            </text>
          ))}
        </svg>
      )}
      {cursor !== null && width > 0 && (
        <div className={styles.tip} style={{ left: `${+Math.min(plotW - TIP_HALF, Math.max(TIP_HALF, cx)).toFixed(3)}px` }}>
          <span>
            {periodDate(period, cursor)}
            {cursor > today && ", projected"}
          </span>
          <strong>{formatMoney(model.at(cursor), currency, 2)}</strong>
          {cursor <= today && <small>{formatMoney(daily[cursor - 1], currency, 2)} that day</small>}
        </div>
      )}
    </div>
  );
}
