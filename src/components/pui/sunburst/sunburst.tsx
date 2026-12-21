"use client";

import { isComposing } from "@ui-sdk/core";
import {
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import "../lib/pui-foundation.css";
import styles from "./sunburst.module.css";

export interface SunburstNode {
  id: string;
  label: string;
  value?: number;
  children?: SunburstNode[];
}

export interface SunburstProps {
  data: SunburstNode;
  label: string;
  formatValue?: (value: number) => string;
  depth?: number;
  size?: number;
  focus?: string;
  defaultFocus?: string;
  onFocusChange?: (id: string) => void;
  legend?: boolean;
  emptyLabel?: string;
  className?: string;
}

/** A node after partitioning: its value is summed and its slice of the full circle fixed. */
interface Part {
  id: string;
  label: string;
  value: number;
  depth: number;
  height: number;
  x0: number;
  x1: number;
  parent: Part | null;
  children: Part[];
  /** Index of the top level branch it belongs to, -1 for the root. Picks the hue. */
  branch: number;
  /** Position in depth-first order; also the index of its DOM nodes. */
  order: number;
}

interface Tree {
  root: Part;
  parts: Part[];
  byId: Map<string, Part>;
}

type Highlight = { id: string; via: "pointer" | "keyboard" | "legend" };

const TAU = Math.PI * 2;
const OUTER = 0.9868; // ring edges as a share of the radius
const INNER = 0.3544;
const HOLE = 0.3322; // the centre button
const LABEL_SIZE = 11;
const LABEL_PAD = 20; // room a label needs along its arc beyond its own width
const SERIES = 4; // branches past this fall back to ink
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const defaultFormat = (v: number) => v.toLocaleString();

function percent(part: number, whole: number) {
  return `${whole > 0 ? Number(((part / whole) * 100).toFixed(1)) : 0}%`;
}

function partition(data: SunburstNode): Tree {
  const parts: Part[] = [];
  const byId = new Map<string, Part>();
  const build = (
    n: SunburstNode,
    parent: Part | null,
    depth: number,
    branch: number,
  ): Part => {
    const p: Part = {
      id: n.id,
      label: n.label,
      value: 0,
      depth,
      height: 0,
      x0: 0,
      x1: 0,
      parent,
      children: [],
      branch,
      order: parts.length,
    };
    parts.push(p);
    byId.set(p.id, p);
    p.children = (n.children ?? []).map((c, i) =>
      build(c, p, depth + 1, depth === 0 ? i : branch),
    );
    p.value = p.children.length
      ? p.children.reduce((s, c) => s + c.value, 0)
      : Math.max(0, n.value ?? 0);
    p.height = p.children.length
      ? 1 + Math.max(...p.children.map((c) => c.height))
      : 0;
    return p;
  };
  const place = (p: Part, x0: number, x1: number) => {
    p.x0 = x0;
    p.x1 = x1;
    let x = x0;
    for (const c of p.children) {
      const w = p.value > 0 ? (c.value / p.value) * (x1 - x0) : 0;
      place(c, x, x + w);
      x += w;
    }
  };
  const root = build(data, null, 0, -1);
  place(root, 0, 1);
  return { root, parts, byId };
}

/**
 * Where every arc sits with `focus` in the centre, as [a0, a1, r0, r1] per part.
 * Parts outside the focus squeeze to zero width at the nearest edge, ancestors collapse
 * onto the inner edge and levels past the visible depth onto the outer edge, so one
 * interpolation between two layouts is the whole zoom.
 */
function layout(parts: Part[], focus: Part, levels: number, radius: number) {
  const out = new Float64Array(parts.length * 4);
  const inner = radius * INNER;
  const ring = (radius * OUTER - inner) / Math.max(1, levels);
  const span = focus.x1 - focus.x0 || 1;
  for (const p of parts) {
    const k = p.depth - focus.depth;
    const i = p.order * 4;
    out[i] = Math.min(1, Math.max(0, (p.x0 - focus.x0) / span)) * TAU;
    out[i + 1] = Math.min(1, Math.max(0, (p.x1 - focus.x0) / span)) * TAU;
    out[i + 2] = inner + Math.min(levels, Math.max(0, k - 1)) * ring;
    out[i + 3] = inner + Math.min(levels, Math.max(0, k)) * ring;
  }
  return out;
}

const n2 = (v: number) => v.toFixed(2);

function point(c: number, a: number, r: number) {
  return `${n2(c + r * Math.sin(a))},${n2(c - r * Math.cos(a))}`;
}

function sector(c: number, a0: number, a1: number, r0: number, r1: number) {
  if (a1 - a0 >= TAU - 1e-6) {
    const ring = (r: number, sweep: 0 | 1) =>
      `M${n2(c)},${n2(c - r)}A${n2(r)},${n2(r)} 0 1 ${sweep} ${n2(c)},${n2(c + r)}A${n2(r)},${n2(r)} 0 1 ${sweep} ${n2(c)},${n2(c - r)}Z`;
    return ring(r1, 1) + (r0 > 0.01 ? ring(r0, 0) : "");
  }
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const outer = `M${point(c, a0, r1)}A${n2(r1)},${n2(r1)} 0 ${large} 1 ${point(c, a1, r1)}`;
  if (r0 < 0.01) return `${outer}L${n2(c)},${n2(c)}Z`;
  return `${outer}L${point(c, a1, r0)}A${n2(r0)},${n2(r0)} 0 ${large} 0 ${point(c, a0, r0)}Z`;
}

/** The guide a label rides on: along the ring's middle, flipped on the lower half to stay upright. */
function labelGuide(c: number, a0: number, a1: number, rm: number) {
  const mid = (a0 + a1) / 2;
  const span = Math.min(a1 - a0, TAU - 0.02);
  const s = mid - span / 2;
  const e = mid + span / 2;
  const flip = mid > Math.PI / 2 && mid < Math.PI * 1.5;
  const r = flip ? rm + LABEL_SIZE * 0.35 : rm - LABEL_SIZE * 0.35;
  const large = span > Math.PI ? 1 : 0;
  return flip
    ? `M${point(c, e, r)}A${n2(r)},${n2(r)} 0 ${large} 0 ${point(c, s, r)}`
    : `M${point(c, s, r)}A${n2(r)},${n2(r)} 0 ${large} 1 ${point(c, e, r)}`;
}

/**
 * Paints the arcs. React renders one path and one label per part; this steps a single
 * spring from 0 to 1 at 240 Hz, interpolates every arc between where it was on screen
 * and its new place, and writes path data straight to the DOM.
 */
class SunburstEngine {
  size = 340;
  parts: Part[] = [];
  arcs: (SVGPathElement | null)[] = [];
  labels: (SVGTextElement | null)[] = [];
  guides: (SVGPathElement | null)[] = [];
  textW: number[] = [];
  reduced = false;
  visible = true;

  private from: Float64Array = new Float64Array(0);
  private to: Float64Array = new Float64Array(0);
  private cur: Float64Array = new Float64Array(0);
  private emphasis: Set<number> | null = null;
  private p = 1;
  private v = 0;
  private acc = 0;
  private last = 0;
  private raf = 0;
  private written = new WeakMap<Element, string>();

  /** Moves every arc from where it is now to `to`. Arcs new to the chart grow from their start angle. */
  retarget(parts: Part[], to: Float64Array, animate: boolean) {
    const was = new Map(this.parts.map((p) => [p.id, p.order]));
    const from = new Float64Array(to.length);
    for (const p of parts) {
      const i = p.order * 4;
      const j = was.get(p.id);
      if (j !== undefined) from.set(this.cur.subarray(j * 4, j * 4 + 4), i);
      else from.set([to[i], to[i], to[i + 2], to[i + 3]], i);
    }
    this.parts = parts;
    this.from = from;
    this.to = to;
    this.cur = from.slice();
    this.p = animate && !this.reduced ? 0 : 1;
    this.v = 0;
    this.blend();
    this.paint();
    this.kick();
  }

  /** Arcs on the highlighted path keep their labels; the rest hide theirs. */
  emphasize(part: Part | null) {
    const set = new Set<number>();
    for (let p = part; p; p = p.parent) set.add(p.order);
    this.emphasis = part ? set : null;
    this.paint();
  }

  /** Where a part will settle, for anchoring the keyboard tooltip. */
  centroid(order: number) {
    const i = order * 4;
    const a = (this.to[i] + this.to[i + 1]) / 2;
    const r = (this.to[i + 2] + this.to[i + 3]) / 2;
    const c = this.size / 2;
    return { x: c + r * Math.sin(a), y: c - r * Math.cos(a) };
  }

  kick() {
    if (this.raf || this.p >= 1 || !this.visible || document.hidden) return;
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
    const DT = 1 / 240;
    const K = 150;
    const C = 2 * Math.sqrt(K); // critically damped: one sweep, no overshoot past the target
    this.acc += Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    while (this.acc >= DT) {
      this.v += (K * (1 - this.p) - C * this.v) * DT;
      this.p += this.v * DT;
      this.acc -= DT;
    }
    if (this.reduced || (1 - this.p < 1e-4 && Math.abs(this.v) < 1e-3))
      this.p = 1;
    this.blend();
    this.paint();
    if (this.p < 1 && this.visible && !document.hidden)
      this.raf = requestAnimationFrame(this.frame);
  };

  private blend() {
    const t = Math.min(1, this.p);
    for (let i = 0; i < this.cur.length; i++)
      this.cur[i] = this.from[i] + (this.to[i] - this.from[i]) * t;
  }

  private attr(el: Element | null | undefined, name: string, value: string) {
    if (!el) return;
    const key = `${name}=${value}`;
    if (this.written.get(el) === key) return;
    this.written.set(el, key);
    el.setAttribute(name, value);
  }

  private paint() {
    const c = this.size / 2;
    for (const p of this.parts) {
      if (p.depth === 0) continue;
      const i = p.order * 4;
      const [a0, a1, r0, r1] = [
        this.cur[i],
        this.cur[i + 1],
        this.cur[i + 2],
        this.cur[i + 3],
      ];
      const shown = (a1 - a0) * r1 > 0.4 && r1 - r0 > 0.4;
      this.attr(
        this.arcs[p.order],
        "d",
        shown ? sector(c, a0, a1, r0, r1) : "",
      );

      const label = this.labels[p.order];
      if (!label) continue;
      const rm = (r0 + r1) / 2;
      const fits =
        shown &&
        r1 - r0 >= LABEL_SIZE + 4 &&
        (a1 - a0) * rm >= (this.textW[p.order] ?? Infinity) + LABEL_PAD;
      // A label that stops fitting keeps its last guide so it fades out in place.
      if (fits) this.attr(this.guides[p.order], "d", labelGuide(c, a0, a1, rm));
      const on = fits && (!this.emphasis || this.emphasis.has(p.order));
      this.attr(label, "data-on", on ? "true" : "false");
    }
  }
}

/** Text that rises in from a soft blur whenever it changes. */
function Swap({ text, reduced }: { text: string; reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ref.current?.animate(
      reduced
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, filter: "blur(4px)", transform: "translateY(35%)" },
            { opacity: 1, filter: "blur(0px)", transform: "none" },
          ],
      { duration: reduced ? 120 : 320, easing: EASE },
    );
  }, [text, reduced]);
  return (
    <span className={styles.swap}>
      <span ref={ref} className={styles.swapText}>
        {text}
      </span>
    </span>
  );
}

/** A value whose changed characters roll in one after another, aligned from the right. */
function Roll({ text, reduced }: { text: string; reduced: boolean }) {
  const chars = [...text];
  const prev = useRef(text);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  useLayoutEffect(() => {
    const before = [...prev.current];
    prev.current = text;
    if (before.join("") === text) return;
    const shift = chars.length - before.length;
    chars.forEach((ch, i) => {
      if (before[i - shift] === ch) return;
      refs.current[i]?.animate(
        reduced
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, filter: "blur(3px)", transform: "translateY(45%)" },
              { opacity: 1, filter: "blur(0px)", transform: "none" },
            ],
        {
          duration: reduced ? 120 : 360,
          delay: reduced ? 0 : i * 22,
          easing: EASE,
          fill: "backwards",
        },
      );
    });
    // chars derives from text
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, reduced]);
  return (
    <span className={styles.roll}>
      {chars.map((ch, i) => (
        <span
          key={chars.length - i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={styles.digit}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

function Crumb({
  appear,
  reduced,
  children,
}: {
  appear: boolean;
  reduced: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  useLayoutEffect(() => {
    if (!appear) return;
    ref.current?.animate(
      reduced
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: "translateX(-6px)", filter: "blur(3px)" },
            { opacity: 1, transform: "none", filter: "blur(0px)" },
          ],
      { duration: reduced ? 120 : 300, easing: EASE },
    );
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <li ref={ref} className={styles.crumb}>
      {children}
    </li>
  );
}

function hueOf(p: Part) {
  return p.branch >= 0 && p.branch < SERIES
    ? `var(--sb-series-${p.branch + 1})`
    : "var(--sb-ink)";
}

function paintVars(p: Part) {
  const mix = Number((100 * 0.7 ** Math.max(0, p.depth - 1)).toFixed(1));
  const hue = hueOf(p);
  return {
    "--hue": hue,
    "--fill": `color-mix(in oklab, ${hue} ${mix}%, var(--pui-surface))`,
  } as CSSProperties;
}

export function Sunburst({
  data,
  label,
  formatValue = defaultFormat,
  depth = 3,
  size = 340,
  focus,
  defaultFocus,
  onFocusChange,
  legend = true,
  emptyLabel = "No data yet",
  className,
}: SunburstProps) {
  const tree = useMemo(() => partition(data), [data]);
  const [innerFocus, setInnerFocus] = useState(defaultFocus ?? data.id);
  const [highlight, setHighlight] = useState<Highlight | null>(null);
  const [engine] = useState(() => new SunburstEngine());
  const [reduced, setReduced] = useState(false);

  const uid = useId();
  const ringRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const legendRef = useRef<HTMLDivElement>(null);
  const legendHeight = useRef(-1);
  const mounted = useRef(false);

  const { root, parts, byId } = tree;
  let centre = byId.get(focus ?? innerFocus) ?? root;
  if (!centre.children.length && centre.parent) centre = centre.parent;
  const levels = Math.max(1, Math.min(depth, centre.height));

  /** True for parts drawn as rings around the current centre. */
  const within = (p: Part) => {
    if (p === centre || p.depth - centre.depth > levels) return false;
    for (let q = p.parent; q; q = q.parent) if (q === centre) return true;
    return false;
  };

  // A highlight only counts while its part is on screen, so one left behind by a zoom or a removed row is inert.
  const candidate = highlight ? byId.get(highlight.id) : undefined;
  const lit = candidate && within(candidate) ? candidate : null;
  const shown = lit ?? centre;
  const empty = root.value <= 0;

  const zoomTo = (p: Part | null | undefined) => {
    if (!p || p === centre) return;
    setHighlight(null);
    if (focus === undefined) setInnerFocus(p.id);
    onFocusChange?.(p.id);
  };

  const shareOf = (p: Part, of: Part) =>
    `${percent(p.value, of.value)} of ${of === root ? "total" : of.label}`;
  const pathOf = (p: Part) => {
    const names: string[] = [];
    for (let q: Part | null = p; q && q !== root; q = q.parent)
      names.unshift(q.label);
    return names;
  };

  // Mount: visibility and reduced motion.
  useLayoutEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      engine.visible = entry.isIntersecting;
      if (entry.isIntersecting) engine.kick();
      else engine.stop();
    });
    io.observe(figureRef.current!);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      engine.reduced = motion.matches;
      setReduced(motion.matches);
    };
    onMotion();
    motion.addEventListener("change", onMotion);
    const onVisibility = () => engine.kick();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      engine.stop();
    };
  }, [engine]);

  // Label widths: measured once per dataset, and again when web fonts arrive.
  useLayoutEffect(() => {
    let alive = true;
    const measure = () => {
      const sample = engine.labels.find(Boolean);
      const ctx = document.createElement("canvas").getContext("2d");
      if (!sample || !ctx) return;
      const cs = getComputedStyle(sample);
      ctx.font = `${cs.fontWeight} ${LABEL_SIZE}px ${cs.fontFamily}`;
      const spacing = parseFloat(cs.letterSpacing) || 0;
      engine.textW = parts.map(
        (p) => ctx.measureText(p.label).width + spacing * p.label.length,
      );
    };
    measure();
    document.fonts?.ready.then(() => {
      if (!alive) return;
      measure();
      engine.emphasize(lit);
    });
    return () => {
      alive = false;
    };
    // lit is read only to repaint with the current emphasis.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine, parts]);

  // Zoom and dataset changes: every arc swings to its place around the centre.
  useLayoutEffect(() => {
    engine.size = size;
    engine.retarget(
      parts,
      layout(parts, centre, levels, size / 2),
      mounted.current,
    );
  }, [engine, parts, centre, levels, size]);

  useLayoutEffect(() => {
    engine.emphasize(lit);
  }, [engine, lit, parts]);

  // The legend reflows to the new centre's children.
  useLayoutEffect(() => {
    const box = legendRef.current;
    if (!box) return;
    const from = legendHeight.current;
    const to = box.offsetHeight;
    legendHeight.current = to;
    if (!mounted.current || reduced) return;
    if (from >= 0 && from !== to) {
      box.animate([{ height: `${from}px` }, { height: `${to}px` }], {
        duration: 420,
        easing: EASE,
      });
    }
    box.querySelectorAll("li").forEach((li, i) =>
      li.animate(
        [
          { opacity: 0, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 320, delay: i * 28, easing: EASE, fill: "backwards" },
      ),
    );
  }, [centre, reduced]);

  useLayoutEffect(() => {
    mounted.current = true;
  }, []);

  // Tooltip placement, written straight to the element: above the point, on the side facing the centre.
  const placeTip = (x: number, y: number) => {
    const tip = tipRef.current;
    const ring = ringRef.current;
    if (!tip || !ring) return;
    const side = x > ring.clientWidth / 2 ? "calc(-100% - 14px)" : "14px";
    tip.style.transform = `translate(${n2(x)}px, ${n2(y)}px) translate(${side}, calc(-100% - 14px))`;
  };

  const placeTipAt = (p: Part) => {
    const ring = ringRef.current;
    if (!ring) return;
    const k = ring.clientWidth / size;
    const { x, y } = engine.centroid(p.order);
    placeTip(x * k, y * k);
  };

  const partAt = (target: EventTarget | null) => {
    const el = (target as Element | null)?.closest?.("[data-order]");
    return el ? parts[Number(el.getAttribute("data-order"))] : null;
  };

  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "touch") return;
    const p = partAt(e.target);
    if (!p) {
      if (highlight?.via === "pointer") setHighlight(null);
      return;
    }
    if (highlight?.id !== p.id || highlight.via !== "pointer")
      setHighlight({ id: p.id, via: "pointer" });
    const box = ringRef.current!.getBoundingClientRect();
    placeTip(e.clientX - box.left, e.clientY - box.top);
  };

  const onPointerLeave = () => {
    if (highlight?.via === "pointer") setHighlight(null);
  };

  const onArcClick = (e: ReactMouseEvent<SVGSVGElement>) => {
    const p = partAt(e.target);
    if (p) zoomTo(p.children.length ? p : p.parent);
  };

  const zoomOut = () => zoomTo(centre.parent);

  const firstChild = (p: Part) => p.children.find((c) => c.value > 0) ?? null;

  const keyTo = (p: Part | null) => {
    if (!p) return;
    setHighlight({ id: p.id, via: "keyboard" });
    placeTipAt(p);
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (isComposing(e)) return;
    if (e.target !== e.currentTarget || empty) return;
    const cur = lit && highlight?.via === "keyboard" ? lit : null;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowLeft": {
        if (!cur) {
          keyTo(firstChild(centre));
          break;
        }
        const siblings = cur.parent!.children.filter((c) => c.value > 0);
        const i = siblings.indexOf(cur);
        const step = e.key === "ArrowRight" ? 1 : -1;
        keyTo(siblings[(i + step + siblings.length) % siblings.length]);
        break;
      }
      case "ArrowDown":
        if (!cur) keyTo(firstChild(centre));
        else if (cur.depth - centre.depth < levels) keyTo(firstChild(cur));
        break;
      case "ArrowUp":
        if (cur?.parent && cur.parent !== centre) keyTo(cur.parent);
        break;
      case "Enter":
      case " ":
        if (cur?.children.length) {
          zoomTo(cur);
          const next = firstChild(cur);
          if (next) setHighlight({ id: next.id, via: "keyboard" });
        }
        break;
      case "Escape":
      case "Backspace":
        if (centre.parent) {
          zoomTo(centre.parent);
          setHighlight({ id: centre.id, via: "keyboard" });
        }
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  // Keyboard highlights follow their arc as it settles after a zoom.
  useLayoutEffect(() => {
    if (lit && highlight?.via === "keyboard") placeTipAt(lit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lit, highlight?.via, centre, size]);

  const onRingFocus = (e: ReactFocusEvent<HTMLDivElement>) => {
    if (
      e.target === e.currentTarget &&
      e.currentTarget.matches(":focus-visible") &&
      !lit
    )
      keyTo(firstChild(centre));
  };

  const onRingBlur = () => {
    if (highlight?.via === "keyboard") setHighlight(null);
  };

  const activeRow = (() => {
    for (let p = lit; p; p = p.parent) if (p.parent === centre) return p;
    return null;
  })();

  const tip = lit && highlight?.via !== "legend" ? lit : null;
  const tipParent = tip?.parent ?? null;
  const announce =
    lit && highlight?.via === "keyboard" && lit.parent
      ? `${pathOf(lit).join(", ")}, ${formatValue(lit.value)}, ${shareOf(lit, lit.parent)}`
      : "";

  const count = centre.children.length;
  const centreMeta = empty
    ? ""
    : lit
      ? shareOf(lit, centre)
      : centre === root
        ? `${count} ${count === 1 ? "group" : "groups"}`
        : `${percent(centre.value, root.value)} of total`;

  const crumbs: Part[] = [];
  for (let p: Part | null = centre; p; p = p.parent) crumbs.unshift(p);

  return (
    <figure
      ref={figureRef}
      className={className ? `${styles.figure} ${className}` : styles.figure}
      aria-label={label}
      data-legend={legend || undefined}
    >
      <nav className={styles.crumbs} aria-label={`${label} path`}>
        <ol className={styles.crumbList}>
          {crumbs.map((p, i) => (
            <Crumb key={p.id} appear={mounted.current} reduced={reduced}>
              {i > 0 && (
                <span className={styles.crumbSep} aria-hidden="true">
                  /
                </span>
              )}
              {p === centre ? (
                <span className={styles.crumbCurrent} aria-current="location">
                  {p.label}
                </span>
              ) : (
                <button
                  type="button"
                  className={styles.crumbButton}
                  onClick={() => zoomTo(p)}
                >
                  {p.label}
                </button>
              )}
            </Crumb>
          ))}
        </ol>
      </nav>

      <div className={styles.body}>
        <div
          ref={ringRef}
          className={styles.ring}
          style={{ width: size }}
          role="group"
          tabIndex={0}
          aria-roledescription="sunburst"
          aria-label={`${label}, ${centre.label}. Arrow keys move between segments, Enter zooms in, Escape zooms out.`}
          onKeyDown={onKeyDown}
          onFocus={onRingFocus}
          onBlur={onRingBlur}
        >
          <svg
            className={styles.svg}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            data-lit={lit ? "true" : undefined}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            onClick={onArcClick}
          >
            <circle
              className={styles.track}
              cx={size / 2}
              cy={size / 2}
              r={((OUTER + INNER) / 2) * (size / 2)}
              strokeWidth={(OUTER - INNER) * (size / 2)}
            />
            {parts.map((p) =>
              p.depth === 0 ? null : (
                <path
                  key={p.id}
                  ref={(el) => {
                    engine.arcs[p.order] = el;
                  }}
                  className={styles.arc}
                  data-order={p.order}
                  data-state={
                    !lit
                      ? undefined
                      : p === lit
                        ? "active"
                        : isAncestor(p, lit)
                          ? "path"
                          : "dim"
                  }
                  style={paintVars(p)}
                />
              ),
            )}
            <defs>
              {parts.map((p) =>
                p.depth === 0 ? null : (
                  <path
                    key={p.id}
                    id={`${uid}-g${p.order}`}
                    ref={(el) => {
                      engine.guides[p.order] = el;
                    }}
                  />
                ),
              )}
            </defs>
            {parts.map((p) =>
              p.depth === 0 ? null : (
                <text
                  key={p.id}
                  ref={(el) => {
                    engine.labels[p.order] = el;
                  }}
                  className={styles.arcLabel}
                  fontSize={LABEL_SIZE}
                  textAnchor="middle"
                  data-on="false"
                >
                  <textPath href={`#${uid}-g${p.order}`} startOffset="50%">
                    {p.label}
                  </textPath>
                </text>
              ),
            )}
          </svg>

          <button
            type="button"
            className={styles.center}
            style={{ width: `${HOLE * 100}%` }}
            tabIndex={-1}
            aria-label={
              centre.parent
                ? `${centre.label}, zoom out to ${centre.parent.label}`
                : centre.label
            }
            data-out={centre.parent ? "true" : undefined}
            onClick={zoomOut}
          >
            <span className={styles.centerLabel}>
              <Swap text={empty ? emptyLabel : shown.label} reduced={reduced} />
            </span>
            {!empty && (
              <span className={styles.centerValue}>
                <Roll text={formatValue(shown.value)} reduced={reduced} />
              </span>
            )}
            {centreMeta && (
              <span className={styles.centerMeta}>
                <Swap text={centreMeta} reduced={reduced} />
              </span>
            )}
          </button>

          <div
            ref={tipRef}
            className={styles.tooltip}
            aria-hidden="true"
            data-show={tip ? "true" : undefined}
          >
            {tip && tipParent && (
              <>
                <p className={styles.tipTitle}>
                  {tipParent === root
                    ? root.label
                    : pathOf(tipParent).join(" / ")}
                </p>
                <p className={styles.tipValue}>
                  <span>{tip.label}</span>
                  <span className={styles.tipAmount}>
                    {formatValue(tip.value)}
                  </span>
                </p>
                <p className={styles.tipNote}>
                  {shareOf(tip, tipParent)}
                  {tipParent !== root &&
                    `, ${percent(tip.value, root.value)} of total`}
                </p>
              </>
            )}
          </div>
        </div>

        {legend && (
          <div ref={legendRef} className={styles.legendBox}>
            <ul
              className={styles.legend}
              aria-label={`${centre.label}, parts`}
              data-lit={activeRow ? "true" : undefined}
            >
              {centre.children.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={styles.row}
                    style={paintVars(c)}
                    data-active={c === activeRow || undefined}
                    aria-label={`${c.label}, ${formatValue(c.value)}, ${percent(c.value, centre.value)} of ${centre.label}${c.children.length ? ". Zoom in" : ""}`}
                    onClick={() => c.children.length && zoomTo(c)}
                    onPointerEnter={() =>
                      setHighlight({ id: c.id, via: "legend" })
                    }
                    onPointerLeave={() =>
                      highlight?.via === "legend" && setHighlight(null)
                    }
                    onFocus={() => setHighlight({ id: c.id, via: "legend" })}
                    onBlur={() => setHighlight(null)}
                  >
                    <span className={styles.dot} aria-hidden="true" />
                    <span className={styles.rowLabel}>{c.label}</span>
                    <span className={styles.rowValue} aria-hidden="true">
                      <Roll text={formatValue(c.value)} reduced={reduced} />
                    </span>
                    <span className={styles.rowShare} aria-hidden="true">
                      {percent(c.value, centre.value)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className={styles.srOnly} aria-live="polite">
        {announce}
      </p>
      {/* A table ignores width: 1px, so the hiding box wraps it; otherwise it widens the page on phones. */}
      <div className={styles.srOnly}>
        <table>
          <caption>{label}</caption>
          <thead>
            <tr>
              <th scope="col">Path</th>
              <th scope="col">Value</th>
              <th scope="col">Share of parent</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((p) =>
              p.parent ? (
                <tr key={p.id}>
                  <th scope="row">{pathOf(p).join(" / ")}</th>
                  <td>{formatValue(p.value)}</td>
                  <td>{percent(p.value, p.parent.value)}</td>
                </tr>
              ) : null,
            )}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function isAncestor(a: Part, b: Part) {
  for (let p = b.parent; p; p = p.parent) if (p === a) return true;
  return false;
}
