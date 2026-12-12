import "../../lib/pui-foundation.css";
import { Fragment, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatedCounter } from "../../lib/animated-counter";
import { Spring, Ticker } from "../../lib/spring";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import SegmentedControl from "../../segmented-control/segmented-control";
import { MetricChart } from "./metric-chart";
import {
  agoLabel,
  compare,
  dayLabel,
  sparkPoints,
  timelineOf,
  windowChange,
  windowLabel,
  type Comparison,
  type Timeline,
} from "./metric-math";
import { DEFAULT_RANGES, type Metric, type Range } from "./model";
import { OMEGA, useIndicator } from "./motion";
import styles from "./metric-explorer.module.css";

export { DEFAULT_RANGES } from "./model";
export type { Metric, Range } from "./model";

export interface MetricExplorerProps {
  /** The heading over the cards. */
  title: string;
  /** A line under the title, such as the source and when it was updated. */
  subtitle?: string;
  /** The metrics, one card each. Every series holds one value per day and ends on `endDate`; each must reach back twice the longest range. */
  metrics: readonly Metric[];
  /** The UTC day of every series' last value: "today" on the cards and the chart. */
  endDate: Date;
  /** The windows the range control offers. */
  ranges?: readonly Range[];
  /** The selected range's id (controlled). */
  range?: string;
  /** The range the explorer starts on (uncontrolled). Defaults to the first range. */
  defaultRange?: string;
  onRangeChange?: (range: string) => void;
  className?: string;
}

const RADIUS = 16;

const summary = (t: Timeline, metric: Metric, range: Range) =>
  `${metric.label}, last ${range.span}: ${metric.format(metric.series[t.last])}, ${windowChange(t, metric, range).words} from ${agoLabel(range)}`;

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

/** Arrow and figure in the tone's colour; the arrow turns to point the way the number moved. */
function Change({ change, counter, reduced }: { change: Comparison; counter?: boolean; reduced: boolean }) {
  return (
    <span className={styles.change} data-tone={change.tone}>
      <span className={styles.arrow} aria-hidden="true">
        <ArrowUpRight />
      </span>
      <span className={styles.num}>{counter ? <AnimatedCounter value={change.text} reduced={reduced} /> : change.text}</span>
    </span>
  );
}

/** Every option stacked in one cell; the active one is shown, the rest fade out and stay hidden. */
function Layers({ active, children }: { active: number; children: ReactNode[] }) {
  return (
    <span className={styles.layers}>
      {children.map((child, k) => (
        <span key={k} className={styles.layer} data-state={k === active ? "on" : "idle"} aria-hidden={k === active ? undefined : true}>
          {child}
        </span>
      ))}
    </span>
  );
}

function Spark({ timeline, metric, range }: { timeline: Timeline; metric: Metric; range: Range }) {
  const points = sparkPoints(timeline, range);
  const values = points.map((i) => metric.series[i]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const y = (v: number) => 30 - ((v - min) / (max - min || 1)) * 28;
  const d = values.map((v, k) => `${k ? "L" : "M"}${((k / (values.length - 1)) * 100).toFixed(2)} ${y(v).toFixed(2)}`).join("");
  return (
    <span className={styles.spark} aria-hidden="true">
      <svg viewBox="0 0 100 32" preserveAspectRatio="none">
        <path d={d} />
      </svg>
      <span className={styles.sparkEnd} style={{ top: `${(y(values[values.length - 1]) / 32) * 100}%` }} />
    </span>
  );
}

/** Where the shared surface and the header were before a layout change, for the morph. */
interface Morph {
  from: DOMRect;
  headerTop: number;
}

/**
 * Metric cards with a sparkline and the change over the chosen window. A card opens a chart of its metric with the
 * previous period dashed behind it, a scrubber, and tabs to the other metrics; the card's surface morphs into the panel.
 */
export function MetricExplorer({
  title,
  subtitle,
  metrics,
  endDate,
  ranges = DEFAULT_RANGES,
  range: rangeProp,
  defaultRange,
  onRangeChange,
  className,
}: MetricExplorerProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [chosen, setActive] = useState(0);
  const [ownRange, setOwnRange] = useState(defaultRange ?? ranges[0].id);
  const [scrub, setScrub] = useState<number | null>(null);
  const [live, setLive] = useState("");
  const rangeId = rangeProp ?? ownRange;
  const range = ranges.find((r) => r.id === rangeId) ?? ranges[0];
  const active = Math.max(0, Math.min(chosen, metrics.length - 1));
  const metric = metrics[active];
  const end = endDate.getTime();
  const length = metrics[0]?.series.length ?? 1;
  const timeline = useMemo(() => timelineOf(new Date(end), length), [end, length]);

  const header = useRef<HTMLElement>(null);
  const panelSurface = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLLIElement | null)[]>([]);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const cardSurfaces = useRef<(HTMLSpanElement | null)[]>([]);
  const tablist = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const morph = useRef<Morph | null>(null);
  const morphing = useRef<{ ticker: Ticker; done: () => void } | null>(null);

  useIndicator(tablist, highlight, '[role="tab"]', active, reduced);

  /** Records where the visible surface is now, transforms included, so a reversed morph starts there. */
  const capture = (surface: HTMLElement | null | undefined) => {
    if (!surface || !header.current) return;
    morph.current = { from: surface.getBoundingClientRect(), headerTop: header.current.getBoundingClientRect().top };
  };

  const openChart = (k: number) => {
    capture(cardSurfaces.current[k]);
    setActive(k);
    setScrub(null);
    setOpen(true);
    setLive(summary(timeline, metrics[k], range));
  };

  const closeChart = () => {
    capture(panelSurface.current);
    setScrub(null);
    setOpen(false);
    setLive(`Chart closed. ${metrics.length} metrics shown.`);
  };

  const selectMetric = (k: number) => {
    setActive(k);
    setScrub(null);
    setLive(summary(timeline, metrics[k], range));
  };

  const selectRange = (id: string) => {
    const next = ranges.find((r) => r.id === id) ?? range;
    if (rangeProp === undefined) setOwnRange(id);
    onRangeChange?.(id);
    setScrub(null);
    setLive(summary(timeline, metric, next));
  };

  // The card's surface and the panel's surface are one shape: after the swap, the new surface
  // starts at the old one's box and springs to its own, keeping its corners round while scaled.
  // Only the swap between cards and panel morphs; the rest of the state is read as it is then.
  useLayoutEffect(() => {
    const m = morph.current;
    morph.current = null;
    if (!m) return;
    if (open) tablist.current?.querySelectorAll<HTMLElement>('[role="tab"]')[active]?.focus({ preventScroll: true });
    else cards.current[active]?.focus({ preventScroll: true });
    morphing.current?.ticker.stop();
    morphing.current?.done();
    const surface = open ? panelSurface.current : cardSurfaces.current[active];
    const cell = open ? null : cells.current[active];
    const head = header.current;
    if (!surface || !head || reduced) return;
    const to = surface.getBoundingClientRect();
    const headerShift = m.headerTop - head.getBoundingClientRect().top;
    const { from } = m;
    const frame = (p: number) => {
      const q = 1 - p;
      const w = to.width + (from.width - to.width) * q;
      const h = to.height + (from.height - to.height) * q;
      const sx = w / to.width;
      const sy = h / to.height;
      surface.style.transform = `translate(${(from.left - to.left) * q}px, ${(from.top - to.top) * q}px) scale(${sx}, ${sy})`;
      surface.style.borderRadius = `${RADIUS / sx}px / ${RADIUS / sy}px`;
      head.style.transform = headerShift ? `translateY(${headerShift * q}px)` : "";
    };
    const done = () => {
      surface.style.transform = "";
      surface.style.borderRadius = "";
      head.style.transform = "";
      cell?.removeAttribute("data-morphing");
      morphing.current = null;
    };
    const p = new Spring(0, { omega: OMEGA, eps: 0.0005 });
    p.target = 1;
    const ticker = new Ticker((dt) => {
      p.step(dt);
      frame(p.x);
      if (!p.resting) return true;
      done();
      return false;
    });
    cell?.setAttribute("data-morphing", "");
    frame(0);
    ticker.kick();
    morphing.current = { ticker, done };
  }, [open]);

  useLayoutEffect(() => () => morphing.current?.ticker.stop(), []);

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = metrics.length;
    const next =
      e.key === "ArrowRight"
        ? (active + 1) % n
        : e.key === "ArrowLeft"
          ? (active - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    selectMetric(next);
    tablist.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  const onPanelKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    if (scrub !== null) setScrub(null);
    else closeChart();
  };

  return (
    <section className={[styles.root, className].filter(Boolean).join(" ")} aria-labelledby={`${id}-title`}>
      <header ref={header} className={styles.header}>
        <h2 id={`${id}-title`}>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </header>

      {open && metric ? (
        <div className={styles.panel} onKeyDown={onPanelKeyDown}>
          <div ref={panelSurface} className={styles.surface} aria-hidden="true" />
          <div className={styles.panelBody}>
            <div ref={tablist} className={styles.tabs} role="tablist" aria-label="Metric" onKeyDown={onTabKeyDown}>
              <span ref={highlight} className={styles.tabHighlight} aria-hidden="true" />
              {metrics.map((m, k) => (
                <button
                  key={m.id}
                  id={`${id}-tab-${m.id}`}
                  type="button"
                  role="tab"
                  className={styles.tab}
                  aria-selected={k === active}
                  aria-controls={`${id}-panel`}
                  tabIndex={k === active ? 0 : -1}
                  onClick={() => selectMetric(k)}
                >
                  <span>{m.tab}</span>
                  <span className={styles.tabValue}>{m.format(m.series[timeline.last])}</span>
                </button>
              ))}
            </div>
            <button type="button" className={styles.close} aria-label="Close chart" aria-keyshortcuts="Escape" onClick={closeChart}>
              <CloseIcon />
            </button>

            <div className={styles.view} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${metric.id}`}>
              <div className={styles.readout}>
                <div className={styles.figures}>
                  <h3 className={styles.panelLabel}>
                    <Layers active={active}>{metrics.map((m) => m.label)}</Layers>
                  </h3>
                  <p className={styles.panelValue}>
                    <Layers active={active}>
                      {metrics.map((m, k) => m.format(m.series[k === active && scrub !== null ? scrub : timeline.last]))}
                    </Layers>
                  </p>
                  <p className={styles.panelChange}>
                    <Layers active={active}>
                      {metrics.map((m, k) => {
                        const scrubbed = k === active && scrub !== null;
                        const change = scrubbed ? compare(m, m.series[scrub], m.series[scrub - range.days]) : windowChange(timeline, m, range);
                        return (
                          <Fragment key={m.id}>
                            <Change change={change} counter={k === active && !scrubbed} reduced={reduced} />
                            <span className={styles.muted}>
                              {scrubbed ? `${dayLabel(timeline, scrub)} vs ${dayLabel(timeline, scrub - range.days)}` : `vs ${agoLabel(range)}`}
                            </span>
                          </Fragment>
                        );
                      })}
                    </Layers>
                  </p>
                </div>
                <div>
                  <SegmentedControl
                    label="Chart range"
                    options={ranges.map((r) => ({ value: r.id, label: r.label }))}
                    value={range.id}
                    onValueChange={selectRange}
                  />
                </div>
              </div>

              <p className={styles.legend} aria-hidden="true">
                <span className={styles.key}>
                  <span className={styles.keyLine} />
                  This period
                </span>
                <span className={styles.key}>
                  <span className={styles.keyDash} />
                  Previous period
                </span>
                <span className={styles.window}>
                  <Layers active={ranges.indexOf(range)}>{ranges.map((r) => windowLabel(timeline, r))}</Layers>
                </span>
              </p>

              <MetricChart timeline={timeline} metric={metric} range={range} scrub={scrub} onScrub={setScrub} reduced={reduced} id={id} />

              <p className={styles.definition}>
                <Layers active={active}>{metrics.map((m) => m.definition)}</Layers>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <ul className={styles.grid}>
          {metrics.map((m, k) => {
            const change = windowChange(timeline, m, range);
            return (
              <li key={m.id} ref={(el) => void (cells.current[k] = el)} className={styles.cell}>
                <button
                  ref={(el) => void (cards.current[k] = el)}
                  type="button"
                  className={styles.card}
                  aria-label={`${m.label}: ${m.format(m.series[timeline.last])}, ${change.words} over ${range.span}. Open chart`}
                  onClick={() => openChart(k)}
                >
                  <span ref={(el) => void (cardSurfaces.current[k] = el)} className={styles.surface} aria-hidden="true" />
                  <span className={styles.cardBody}>
                    <span className={styles.cardLabel}>{m.label}</span>
                    <span className={styles.cardValue}>{m.format(m.series[timeline.last])}</span>
                    <span className={styles.cardChange}>
                      <Change change={change} reduced={reduced} />
                      <span className={styles.muted}>{range.span}</span>
                    </span>
                    <Spark timeline={timeline} metric={m} range={range} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <p className={styles.srOnly} aria-live="polite">
        {live}
      </p>
    </section>
  );
}
