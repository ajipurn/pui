import type { TraceModel } from "./model";

/** From this root width the service map sits beside the waterfall. */
const WIDE_FROM = 640;

export interface Chip {
  kind: "slow" | "error";
  text: string;
  w: number;
  cx: number;
  cy: number;
  inside: boolean;
}

export interface RowBox {
  top: number;
  left: number;
  width: number;
  height: number;
  labelMax: number;
  band: { x: number; y: number; w: number; h: number };
  barX: number;
  barY: number;
  barW: number;
  durX: number;
  durY: number;
  durAnchor: "start" | "end";
  chip: Chip | null;
  elbow: string | null;
}

export interface NodeBox {
  cx: number;
  cy: number;
  r: number;
  labelY: number;
  hit: { left: number; top: number; size: number; align: "start" | "end" | null };
}

export interface EdgeBox {
  d: string;
  x0: number;
  y0: number;
  /** x, y and running length per sample, for placing a packet by distance travelled. */
  lut: Float64Array;
}

export interface Layout {
  kind: "wide" | "narrow";
  W: number;
  H: number;
  map: boolean;
  divider: [number, number, number, number] | null;
  x0: number;
  /** Pixels per millisecond of trace time. */
  scale: number;
  ticks: { x: number; label: string; anchor: "start" | "middle" }[];
  gridY: [number, number];
  headY: [number, number];
  rows: RowBox[];
  nodes: NodeBox[];
  edges: EdgeBox[];
}

/** Text widths are estimated, so the layout is the same before and after fonts load. */
const CHIP_CHAR = 7.1;
const CHIP_PAD = 20;
const ERROR_DOT = 10;
const DUR_CHAR = 7.1;
const TAG_HALF_CHAR = 3.5;
const TAG_MARGIN = 16;
const LUT_SAMPLES = 40;

const fixed = (v: number) => v.toFixed(2);
const chipWidth = (text: string, dot: boolean) => text.length * CHIP_CHAR + CHIP_PAD + (dot ? ERROR_DOT : 0);

function niceStep(raw: number) {
  const pow = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw - 1e-9) ?? 10 * pow;
}

function edgeBox(x0: number, y0: number, x1: number, y1: number): EdgeBox {
  const dx = x1 - x0;
  const c1 = x0 + dx * 0.6;
  const c2 = x0 + dx * 0.4;
  const lut = new Float64Array((LUT_SAMPLES + 1) * 3);
  let px = x0;
  let py = y0;
  let len = 0;
  for (let i = 0; i <= LUT_SAMPLES; i++) {
    const t = i / LUT_SAMPLES;
    const u = 1 - t;
    const x = u * u * u * x0 + 3 * u * u * t * c1 + 3 * u * t * t * c2 + t * t * t * x1;
    const y = u * u * u * y0 + 3 * u * u * t * y0 + 3 * u * t * t * y1 + t * t * t * y1;
    len += Math.hypot(x - px, y - py);
    lut.set([x, y, len], i * 3);
    px = x;
    py = y;
  }
  return { d: `M${fixed(x0)} ${fixed(y0)} C${fixed(c1)} ${fixed(y0)} ${fixed(c2)} ${fixed(y1)} ${fixed(x1)} ${fixed(y1)}`, x0, y0, lut };
}

/** The point a fraction q of the way along an edge, by length. */
export function pointAt(edge: EdgeBox, q: number): [number, number] {
  const { lut } = edge;
  const total = lut[lut.length - 1];
  const want = q * total;
  let lo = 0;
  let hi = LUT_SAMPLES;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (lut[mid * 3 + 2] < want) lo = mid;
    else hi = mid;
  }
  const a = lut[lo * 3 + 2];
  const b = lut[hi * 3 + 2];
  const f = b > a ? (want - a) / (b - a) : 0;
  return [lut[lo * 3] + (lut[hi * 3] - lut[lo * 3]) * f, lut[lo * 3 + 1] + (lut[hi * 3 + 1] - lut[lo * 3 + 1]) * f];
}

/** Lays the diagram out in real pixels for a root of the given width. */
export function computeLayout(model: TraceModel, rootWidth: number, hideMap: boolean): Layout {
  const wide = rootWidth >= WIDE_FROM;
  const W = Math.round(rootWidth - 2);
  const map = !hideMap && model.nodes.length > 0;
  const n = model.rows.length;
  const total = Math.max(model.total, 1);
  const durText = (ms: number) => `${Math.round(ms)} ms`;

  const rowH = wide ? 30 : 42;
  const rowsEnd = 34 + n * rowH;
  const mapW = wide && map ? Math.max(240, Math.round(W * 0.34)) : 0;
  const WW = W - mapW;
  const H = wide ? rowsEnd + 16 : rowsEnd + 8 + (map ? 240 : 0);

  let x0: number;
  let x1: number;
  if (wide) {
    x0 = 28 + Math.max(140, Math.round(WW * 0.3));
    const right = WW - 20;
    let s = Infinity;
    for (const r of model.rows) {
      const after = r.slow
        ? 6 + chipWidth(`${model.labels.slow} ${durText(r.duration)}`, false)
        : r.error
          ? 6 + chipWidth(r.error, true)
          : 8 + durText(r.duration).length * DUR_CHAR;
      if (r.end > 0) s = Math.min(s, (right - x0 - after) / r.end);
    }
    // With no span to fit (an empty trace, or one that ends at zero), the axis takes the whole width.
    x1 = Math.round(x0 + Math.max(Number.isFinite(s) ? s : (right - x0) / total, 0) * total);
  } else {
    x0 = 16;
    x1 = W - 16;
  }
  const scale = (x1 - x0) / total;

  const step = niceStep(total / 4);
  const ticks: Layout["ticks"] = [];
  for (let v = 0; v < total - 1e-9; v += step)
    ticks.push({ x: x0 + v * scale, label: v === 0 ? "0" : wide ? `${v} ms` : `${v}`, anchor: v === 0 ? "start" : "middle" });

  const rows: RowBox[] = model.rows.map((r, i) => {
    const top = 34 + i * rowH;
    const left = wide ? 20 + r.depth * 14 : 14 + r.depth * 12;
    const barX = x0 + r.start * scale;
    const barW = r.duration * scale;
    const barEnd = barX + barW;
    const lineY = wide ? top + 15 : top + 12;
    let chip: Chip | null = null;
    if (r.slow) {
      const text = wide ? `${model.labels.slow} ${durText(r.duration)}` : durText(r.duration);
      const w = chipWidth(text, false);
      const outside = barEnd + 6 + w <= WW - 20;
      chip = wide
        ? { kind: "slow", text, w, cx: outside ? barEnd + 6 + w / 2 : barEnd - 4 - w / 2, cy: lineY, inside: !outside }
        : { kind: "slow", text, w, cx: W - 14 - w / 2, cy: lineY, inside: false };
    } else if (r.error) {
      const w = chipWidth(r.error, true);
      chip = { kind: "error", text: r.error, w, cx: wide ? barEnd + 6 + w / 2 : W - 14 - w / 2, cy: lineY, inside: false };
    }
    let elbow: string | null = null;
    if (wide && r.parent >= 0) {
      const pTop = 34 + r.parent * rowH;
      const px = 20 + model.rows[r.parent].depth * 14 + 3;
      const cy = top + 15;
      elbow = `M${fixed(px)} ${fixed(pTop + 21)} V${fixed(cy - 4)} Q${fixed(px)} ${fixed(cy)} ${fixed(px + 4)} ${fixed(cy)} H${fixed(left - 3)}`;
    }
    return {
      top,
      left,
      width: (wide ? WW : W) - left,
      height: rowH,
      labelMax: wide ? x0 - 8 - left : W - left - 90,
      band: wide ? { x: 12, y: top + 1, w: WW - 24, h: rowH - 2 } : { x: 6, y: top + 1, w: W - 12, h: rowH - 2 },
      barX,
      barY: wide ? top + 10 : top + 25,
      barW,
      durX: wide ? barEnd + 8 : W - 14,
      durY: lineY,
      durAnchor: wide ? "start" : "end",
      chip,
      elbow,
    };
  });

  const regionLeft = wide ? WW : 0;
  const regionW = wide ? mapW : W;
  const pad = wide ? 38 : 42;
  const r = wide ? 13 : 12;
  const spacing = wide ? 56 : 52;
  const mapTop = wide ? 0 : rowsEnd + 8;
  const mapH = wide ? H : 240;
  const centerY = mapTop + mapH / 2 - 8;
  const gap = model.slots > 1 ? Math.min(spacing, (mapH - 60) / (model.slots - 1)) : 0;
  const nodes: NodeBox[] = model.nodes.map((node) => {
    const span = regionW - 2 * pad;
    const cx = Math.round(regionLeft + pad + (model.maxDepth ? (node.depth * span) / model.maxDepth : span / 2));
    const cy = Math.round(centerY + (node.slot - (model.slots - 1) / 2) * gap);
    const half = node.tag.length * TAG_HALF_CHAR;
    const align = cx - half - TAG_MARGIN < regionLeft ? "start" : cx + half + TAG_MARGIN > W ? "end" : null;
    const size = 2 * r + 12;
    return { cx, cy, r, labelY: cy + r + 12, hit: { left: cx - r - 6, top: cy - r - 6, size, align } };
  });
  const edges = model.edges.map((e) => {
    const a = nodes[e.from];
    const b = nodes[e.to];
    return edgeBox(a.cx + a.r + 4, a.cy, b.cx - b.r - 4, b.cy);
  });

  return {
    kind: wide ? "wide" : "narrow",
    W,
    H,
    map,
    divider: !map ? null : wide ? [WW + 0.5, 0, WW + 0.5, H] : [0, rowsEnd + 8.5, W, rowsEnd + 8.5],
    x0,
    scale,
    ticks,
    gridY: [28, wide ? H - 12 : rowsEnd],
    headY: [29, wide ? H - 12 : rowsEnd],
    rows,
    nodes,
    edges,
  };
}
