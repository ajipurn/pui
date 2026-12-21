"use client";

import "../lib/pui-foundation.css";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { Engine, emptyParts } from "./engine";
import { computeLayout, type Layout, type NodeBox } from "./layout";
import { buildModel, type ServiceNode, type TraceLabels, type TraceModel, type TraceService, type TraceSpan } from "./model";
import { cues } from "./story";
import styles from "./observability-trace.module.css";

export type { TraceLabels, TraceService, TraceSpan } from "./model";

export interface ObservabilityTraceProps {
  /** The trace: one entry per span, times in milliseconds. */
  spans: TraceSpan[];
  /** Labels, icons and hover text for the services the spans name. A service left out shows its id. */
  services?: TraceService[];
  title?: string;
  labels?: TraceLabels;
  /** Multiplies the pace. At 1 the trace builds in about 4.6 seconds and the loop takes about 9.5. 0 holds still; mounted at 0 or paused, it holds the settled trace. */
  speed?: number;
  paused?: boolean;
  accent?: string;
  hideMap?: boolean;
  label?: string;
  caption?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

type Hover = { kind: "row" | "node"; index: number };

const NO_SERVICES: TraceService[] = [];

const isPathData = (s: string) => /^\s*[Mm][\d\s.,-]/.test(s) && !/[/:]/.test(s);

function Mark({ node, box }: { node: ServiceNode; box: NodeBox }) {
  const size = box.r + 1;
  const { icon, color } = node;
  if (typeof icon === "string" && isPathData(icon))
    return (
      <g transform={`translate(${box.cx.toFixed(2)} ${box.cy.toFixed(2)}) scale(${(size / 24).toFixed(4)}) translate(-12 -12)`}>
        <path className={styles.markInk} d={icon} style={color ? { fill: color } : undefined} />
      </g>
    );
  return (
    <g transform={`translate(${box.cx.toFixed(2)} ${box.cy.toFixed(2)})`}>
      {typeof icon === "string" ? (
        <image href={icon} x={-size / 2} y={-size / 2} width={size} height={size} />
      ) : icon != null ? (
        <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
          <div className={styles.markNode} style={color ? { color } : undefined}>
            {icon}
          </div>
        </foreignObject>
      ) : (
        <circle className={styles.core} r={3} />
      )}
    </g>
  );
}

/** What a hovered span or service lights up: its rows, its service, and the calls that reached it. */
function litBy(model: TraceModel, hover: Hover | null) {
  if (!hover) return null;
  const node = hover.kind === "row" ? model.rows[hover.index].service : hover.index;
  const rows = new Set(hover.kind === "row" ? [hover.index] : model.nodes[node].rows);
  const edges = new Set<number>();
  const trail = new Set<number>();
  for (let n = node; n >= 0 && !trail.has(n); n = model.nodes[n].parent) {
    trail.add(n);
    if (model.nodes[n].inbound >= 0) edges.add(model.nodes[n].inbound);
  }
  return { node, rows, edges };
}

/**
 * An animated distributed trace illustration: a playhead sweeps the trace and the waterfall builds itself span by
 * span, while a small service map lights each service as a packet carries the request to it.
 */
export function ObservabilityTrace({
  spans,
  services = NO_SERVICES,
  title,
  labels,
  speed = 1,
  paused = false,
  accent,
  hideMap = false,
  label,
  caption,
  className,
  style,
}: ObservabilityTraceProps) {
  const model = useMemo(() => buildModel(spans, services, title, labels, hideMap), [spans, services, title, labels, hideMap]);
  const cue = useMemo(() => cues(model), [model]);
  const rootRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  const layout: Layout | null = useMemo(() => (width > 0 ? computeLayout(model, width, hideMap) : null), [model, width, hideMap]);
  const reduced = useReducedMotion();
  const [hover, setHover] = useState<Hover | null>(null);
  const lit = litBy(model, hover);

  const parts = useRef(emptyParts()).current;
  const engineRef = useRef<Engine | null>(null);
  engineRef.current ??= new Engine(parts);
  const engine = engineRef.current;

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    engine.setScene(layout ? { model, layout, cue } : null);
  }, [engine, model, layout, cue]);

  useLayoutEffect(() => {
    engine.setReduced(reduced);
  }, [engine, reduced]);

  const target = paused ? 0 : Math.max(0, speed) * (hover ? 0.5 : 1);
  const first = useRef(true);
  useEffect(() => {
    engine.setTarget(target, first.current);
    first.current = false;
  }, [engine, target]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => engine.setVisible(entry.isIntersecting));
    io.observe(el);
    const onVisibility = () => engine.kick();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      engine.setVisible(false);
      engine.stop();
    };
  }, [engine]);

  const enter = (h: Hover) => (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") setHover(h);
  };
  const leave = () => setHover(null);
  const rootStyle = accent ? ({ ...style, "--ot-accent": accent } as CSSProperties) : style;
  const on = (yes: boolean | undefined) => (yes ? "true" : undefined);

  return (
    <figure
      ref={rootRef}
      className={[styles.root, className].filter(Boolean).join(" ")}
      style={rootStyle}
      data-ready={layout ? "true" : undefined}
      data-layout={layout?.kind}
    >
      <div className={styles.frame} role="img" aria-label={label ?? model.ariaLabel}>
        <div className={styles.header} aria-hidden="true">
          <span className={styles.title}>
            <span ref={(el) => void (parts.live = el)} className={styles.live} />
            <span className={styles.name}>{model.title}</span>
            <span className={styles.meta}>
              {model.rows.length} {model.labels.spans}, {model.nodes.length} {model.labels.services}
            </span>
          </span>
          <span ref={(el) => void (parts.count = el)} className={styles.count} />
        </div>
        <div className={styles.stage} data-map={layout?.map || (!layout && !hideMap) ? "true" : undefined} style={layout ? { height: layout.H } : undefined}>
          {layout && (
            <svg className={styles.layer} viewBox={`0 0 ${layout.W} ${layout.H}`} width={layout.W} height={layout.H} aria-hidden="true">
              {layout.divider && (
                <line className={styles.divider} x1={layout.divider[0]} y1={layout.divider[1]} x2={layout.divider[2]} y2={layout.divider[3]} />
              )}
              {layout.ticks.map((t) => (
                <g key={t.label}>
                  <line className={styles.grid} x1={t.x.toFixed(2)} y1={layout.gridY[0]} x2={t.x.toFixed(2)} y2={layout.gridY[1]} />
                  <text className={styles.tick} x={t.x.toFixed(2)} y={20} textAnchor={t.anchor} dominantBaseline="middle">
                    {t.label}
                  </text>
                </g>
              ))}
              {layout.rows.map((box, i) => (
                <rect
                  key={i}
                  className={styles.band}
                  x={box.band.x}
                  y={box.band.y}
                  width={box.band.w}
                  height={box.band.h}
                  rx={9}
                  data-on={on(lit?.rows.has(i))}
                />
              ))}
              {layout.rows.map((box, i) => {
                const row = model.rows[i];
                const bar = { x: box.barX.toFixed(2), y: box.barY, height: 10, rx: 3 };
                return (
                  <g key={i} ref={(el) => void (parts.groups[i] = el)}>
                    {box.elbow && <path className={styles.elbow} d={box.elbow} />}
                    <rect className={styles.bar} {...bar} ref={(el) => void (parts.bars[i] = el)} />
                    <rect className={styles.barOn} {...bar} ref={(el) => void (parts.ons[i] = el)} />
                    {row.error && <rect className={styles.barBad} {...bar} ref={(el) => void (parts.bads[i] = el)} />}
                    {!box.chip && (
                      <text
                        ref={(el) => void (parts.durs[i] = el)}
                        className={styles.dur}
                        x={box.durX.toFixed(2)}
                        y={box.durY}
                        textAnchor={box.durAnchor}
                        dominantBaseline="middle"
                      >
                        {Math.round(row.duration)} ms
                      </text>
                    )}
                    {box.chip && (
                      <g
                        ref={(el) => void (parts.chips[i] = el)}
                        className={box.chip.kind === "slow" ? styles.slowChip : styles.errorChip}
                        data-inside={box.chip.inside ? "true" : undefined}
                      >
                        <rect x={-box.chip.w / 2} y={-10} width={box.chip.w} height={20} rx={10} />
                        {box.chip.kind === "error" && <circle className={styles.errorDot} cx={-box.chip.w / 2 + 11} cy={0} r={3} />}
                        <text x={box.chip.kind === "error" ? 5 : 0} y={0.5} textAnchor="middle" dominantBaseline="middle">
                          {box.chip.text}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
              <g ref={(el) => void (parts.head = el)}>
                <line className={styles.head} x1={0} y1={layout.headY[0]} x2={0} y2={layout.headY[1]} />
                <circle className={styles.headCap} cx={0} cy={layout.headY[0]} r={3} />
              </g>
              {layout.map && (
                <>
                  {layout.edges.map((edge, j) => (
                    <g key={j}>
                      <path ref={(el) => void (parts.edges[j] = el)} className={styles.edge} d={edge.d} data-on={on(lit?.edges.has(j))} />
                      <path ref={(el) => void (parts.draws[j] = el)} className={styles.edgeOn} d={edge.d} pathLength={1} />
                    </g>
                  ))}
                  {layout.edges.map((_, j) => (
                    <circle key={j} ref={(el) => void (parts.packets[j] = el)} className={styles.packet} r={3.5} />
                  ))}
                  {layout.nodes.map((box, k) => {
                    const node = model.nodes[k];
                    return (
                      <g key={k}>
                        <g ref={(el) => void (parts.nodes[k] = el)} className={styles.node} data-on={on(lit?.node === k)}>
                          <circle className={styles.disc} cx={box.cx} cy={box.cy} r={box.r} />
                          <g ref={(el) => void (parts.discs[k] = el)}>
                            <circle className={styles.discOn} cx={box.cx} cy={box.cy} r={box.r} />
                          </g>
                          <Mark node={node} box={box} />
                          <text className={styles.nodeLabel} x={box.cx} y={box.labelY} textAnchor="middle" dominantBaseline="middle">
                            {node.label}
                          </text>
                        </g>
                        <g ref={(el) => void (parts.badges[k] = el)} className={styles.nodeBad}>
                          <circle r={5} className={styles.nodeBadRing} />
                          <circle r={3.25} />
                        </g>
                      </g>
                    );
                  })}
                </>
              )}
            </svg>
          )}
          {layout?.rows.map((box, i) => (
            <div
              key={i}
              ref={(el) => void (parts.rows[i] = el)}
              className={styles.row}
              data-on={on(lit?.rows.has(i))}
              style={{ top: box.top, left: box.left, width: box.width, height: box.height }}
              onPointerEnter={enter({ kind: "row", index: i })}
              onPointerLeave={leave}
            >
              <span className={styles.rowLabel} style={{ maxWidth: box.labelMax }}>
                <span className={styles.rowDot} />
                <span className={styles.rowName}>{model.rows[i].span.name}</span>
              </span>
            </div>
          ))}
          {layout?.map &&
            layout.nodes.map((box, k) => (
              <div
                key={k}
                className={styles.hit}
                data-align={box.hit.align ?? undefined}
                data-on={on(lit?.node === k)}
                style={{ left: box.hit.left, top: box.hit.top, width: box.hit.size, height: box.hit.size }}
                onPointerEnter={enter({ kind: "node", index: k })}
                onPointerLeave={leave}
              >
                <span className={styles.tag} aria-hidden="true">
                  {model.nodes[k].tag}
                </span>
              </div>
            ))}
        </div>
      </div>
      {caption !== undefined && caption !== null && <figcaption className={styles.figcaption}>{caption}</figcaption>}
    </figure>
  );
}
