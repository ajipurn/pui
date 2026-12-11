import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import styles from "./agent-orchestrator.module.css";

/** Measured connector geometry in the flow's own coordinates. */
interface Geometry {
  width: number;
  height: number;
  trunk: string;
  lanes: { top: string; bottom: string | null; ports: [number, number][]; down: string; up: string }[];
}

export interface WiresHandle {
  pulse: (lane: number, direction: "down" | "up") => void;
}

const R = 8;
const PACKET = 18;
/** How long a packet takes to run down or up a connector. */
export const PULSE_MS = 460;

function measure(flow: HTMLElement, mark: HTMLElement, summary: HTMLElement, lanes: HTMLElement[]): Geometry | null {
  if (!lanes.length) return null;
  const f = flow.getBoundingClientRect();
  const rel = (el: HTMLElement) => {
    const b = el.getBoundingClientRect();
    return { left: b.left - f.left, top: b.top - f.top, right: b.right - f.left, bottom: b.bottom - f.top, width: b.width };
  };
  const m = rel(mark);
  const tx = Math.floor(m.left + m.width / 2) + 0.5;
  const top = m.bottom + 6;
  const end = rel(summary).top - 6;
  const boxes = lanes.map(rel);
  const wide = getComputedStyle(flow).getPropertyValue("--ao-layout").trim() === "wide";

  if (!wide) {
    return {
      width: f.width,
      height: f.height,
      trunk: `M${tx} ${top}V${end}`,
      lanes: boxes.map((b) => {
        const y = b.top + 21.5;
        return {
          top: `M${tx} ${y}H${b.left}`,
          bottom: null,
          ports: [[b.left + 0.5, y]],
          down: `M${tx} ${top}V${y}H${b.left}`,
          up: `M${b.left} ${y}H${tx}V${end}`,
        };
      }),
    };
  }

  const bus = Math.min(...boxes.map((b) => b.top)) - 19.5;
  const bus2 = Math.max(...boxes.map((b) => b.bottom)) + 20.5;
  const xs = boxes.map((b) => Math.floor(b.left + b.width / 2) + 0.5);
  const last = xs[xs.length - 1];
  const intoBus = `M${tx} ${top}V${bus - R}Q${tx} ${bus} ${tx + R} ${bus}`;
  const outOfBus = `H${tx + R}Q${tx} ${bus2} ${tx} ${bus2 + R}V${end}`;
  return {
    width: f.width,
    height: f.height,
    trunk: `${intoBus}H${last - R}M${last - R} ${bus2}${outOfBus}`,
    lanes: boxes.map((b, k) => {
      const x = xs[k];
      const isLast = k === xs.length - 1;
      const corner = isLast ? `H${x - R}Q${x} ${bus} ${x} ${bus + R}V${b.top}` : `H${x}V${b.top}`;
      const rise = isLast ? `V${bus2 - R}Q${x} ${bus2} ${x - R} ${bus2}` : `V${bus2}`;
      return {
        top: isLast ? `M${x - R} ${bus}Q${x} ${bus} ${x} ${bus + R}V${b.top}` : `M${x} ${bus}V${b.top}`,
        bottom: `M${x} ${b.bottom}${rise}`,
        ports: [
          [x, b.top + 0.5],
          [x, b.bottom - 0.5],
        ],
        down: `${intoBus}${corner}`,
        up: `M${x} ${b.bottom}${rise}${outOfBus}`,
      };
    }),
  };
}

/**
 * Connectors from the lead to each lane and from each lane to the summary, measured from the
 * rendered layout so they follow either arrangement, wrapping text and opened transcripts.
 */
export function Wires({
  mark,
  summary,
  lanes,
  colors,
  on,
  handle,
  reduced,
}: {
  mark: RefObject<HTMLElement | null>;
  summary: RefObject<HTMLElement | null>;
  lanes: RefObject<(HTMLElement | null)[]>;
  colors: string[];
  on: { top: boolean; bottom: boolean }[];
  handle: RefObject<WiresHandle | null>;
  reduced: boolean;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const geoRef = useRef<Geometry | null>(null);
  const key = useRef("");

  useLayoutEffect(() => {
    // The svg sits inside the flow it measures; the parent's own ref is not attached yet here.
    const f = svg.current?.parentElement;
    if (!f) return;
    const update = () => {
      const els = (lanes.current ?? []).filter((x): x is HTMLElement => !!x);
      if (!mark.current || !summary.current) return;
      const g = measure(f, mark.current, summary.current, els);
      const k = JSON.stringify(g);
      if (k === key.current) return;
      key.current = k;
      geoRef.current = g;
      setGeo(g);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(f);
    for (const el of lanes.current ?? []) if (el) ro.observe(el);
    if (mark.current) ro.observe(mark.current);
    if (summary.current) ro.observe(summary.current);
    return () => ro.disconnect();
  }, [mark, summary, lanes, colors.length]);

  useLayoutEffect(() => {
    handle.current = {
      pulse(lane, direction) {
        const g = geoRef.current;
        const host = svg.current;
        if (reduced || !g || !host || !g.lanes[lane]) return;
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", direction === "down" ? g.lanes[lane].down : g.lanes[lane].up);
        path.setAttribute("class", styles.pulse);
        host.appendChild(path);
        const length = path.getTotalLength();
        path.style.stroke = colors[lane];
        path.style.strokeDasharray = `${PACKET}, ${length + PACKET}`;
        path.style.strokeDashoffset = String(PACKET);
        const a = path.animate([{ strokeDashoffset: PACKET }, { strokeDashoffset: -length }], {
          duration: PULSE_MS,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards",
        });
        const remove = () => path.remove();
        a.onfinish = remove;
        a.oncancel = remove;
      },
    };
  });

  return (
    <svg
      ref={svg}
      className={styles.wires}
      width={geo?.width ?? 0}
      height={geo?.height ?? 0}
      viewBox={geo ? `0 0 ${geo.width} ${geo.height}` : undefined}
      aria-hidden="true"
      data-ao-wires=""
    >
      {geo && (
        <>
          <path d={geo.trunk} className={styles.trunk} />
          {geo.lanes.map((l, k) => (
            <g key={k} style={{ ["--wire" as string]: colors[k] }}>
              <path d={l.top} className={styles.branch} data-on={on[k]?.top || undefined} />
              {l.bottom && <path d={l.bottom} className={styles.branch} data-on={on[k]?.bottom || undefined} />}
            </g>
          ))}
          {geo.lanes.map((l, k) => (
            <g key={k} style={{ ["--wire" as string]: colors[k] }}>
              {l.ports.map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={3.5} className={styles.port} data-on={(i === 0 ? on[k]?.top : on[k]?.bottom) || undefined} />
              ))}
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
