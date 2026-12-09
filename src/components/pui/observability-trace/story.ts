import type { Layout } from "./layout";
import type { TraceModel } from "./model";

/**
 * The whole story is a pure function of story time (ms at speed 1), so the loop repeats seamlessly:
 * rows slide in ahead of the playhead, the playhead sweeps the trace, the slow span is highlighted,
 * then rows leave top to bottom and the next trace begins.
 */
export const T = {
  /** The playhead leaves the start line. */
  sweep: 500,
  /** The playhead takes this long to cross the trace, easing in and out over 14% at each end. */
  build: 4600,
  ease: 0.14,
  headIn: [350, 200],
  headOut: 350,
  rowLead: 140,
  rowIn: 300,
  barOn: 160,
  barOff: 400,
  minBar: 3,
  durIn: 300,
  badIn: 250,
  errIn: 120,
  errPop: 360,
  badgeIn: 300,
  badgePop: 300,
  travel: 500,
  edgeIn: 60,
  edgeHold: 150,
  edgeOut: 600,
  packetOut: 70,
  nodeIn: 300,
  discIn: 200,
  discHold: 300,
  discOut: 450,
  /** The slow span is highlighted this long after the sweep ends. */
  slowAfter: 250,
  slowIn: 500,
  slowPop: 420,
  dim: 0.32,
  /** The settled trace holds, then everything leaves. */
  exitAfter: 3250,
  exit: 700,
  rowExit: 450,
  rowStagger: 35,
  loop: 9450,
  countIn: 300,
  idleNode: 0.42,
  /** Reduced motion shows the settled trace at this story time. */
  still: 7000,
} as const;

const SWEEP_END = T.sweep + T.build;
const SLOW_AT = SWEEP_END + T.slowAfter;
const EXIT_AT = SWEEP_END + T.exitAfter;

const clamp01 = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u);
const lin = (u: number) => clamp01(u);
const sine = (u: number) => (1 - Math.cos(Math.PI * clamp01(u))) / 2;
const cubicOut = (u: number) => 1 - (1 - clamp01(u)) ** 3;
/** Back-out with a gentle 5% overshoot. */
const pop = (u: number) => {
  const v = 1 - clamp01(u);
  return 1 - 2.2 * v * v * v + 1.2 * v * v;
};

/** Trace milliseconds under the playhead at story time t: constant speed with eased ends. */
function playhead(t: number, total: number) {
  const E = T.build * T.ease;
  const v = total / (T.build - E);
  const u = Math.min(T.build, Math.max(0, t - T.sweep));
  if (u < E) return (v * u * u) / (2 * E);
  if (u < T.build - E) return v * (u - E / 2);
  return total - (v * (T.build - u) ** 2) / (2 * E);
}

/** Story time at which the playhead reaches trace millisecond p. */
function crossing(p: number, total: number) {
  const E = T.build * T.ease;
  const v = total / (T.build - E);
  const a = (v * E) / 2;
  if (p <= 0) return T.sweep;
  if (p >= total) return SWEEP_END;
  if (p < a) return T.sweep + Math.sqrt((2 * E * p) / v);
  if (p < total - a) return T.sweep + p / v + E / 2;
  return SWEEP_END - Math.sqrt((2 * E * (total - p)) / v);
}

export interface RowFrame {
  o: number;
  tx: number;
  pointer: boolean;
  live: boolean;
  w: number;
  on: number;
  bad: number;
  dur: number;
  chipO: number;
  chipS: number;
}

export interface Frame {
  count: number;
  countO: number;
  live: boolean;
  headX: number;
  headO: number;
  rows: RowFrame[];
  edges: { q: number; o: number; seen: boolean; packetO: number }[];
  nodes: { o: number; on: number; badO: number; badS: number }[];
}

/** Times the story derives from the trace; computed once per model. */
export interface Cues {
  rows: { start: number; end: number }[];
  edges: { start: number; arrive: number }[];
  nodes: { arrive: number; release: number; failed: number }[];
}

export function cues(model: TraceModel): Cues {
  const rows = model.rows.map((r) => ({ start: crossing(r.start, model.total), end: crossing(r.end, model.total) }));
  const edges = model.edges.map((e) => ({ start: rows[e.row].start, arrive: rows[e.row].start + T.travel }));
  const nodes = model.nodes.map((node) => {
    const arrive = node.inbound >= 0 ? edges[node.inbound].arrive : T.sweep;
    const lastEnd = Math.max(...node.rows.map((i) => rows[i].end));
    const failed = node.rows.filter((i) => model.rows[i].error).map((i) => rows[i].end);
    return { arrive, release: Math.max(arrive + T.discHold, lastEnd), failed: failed.length ? Math.min(...failed) : Infinity };
  });
  return { rows, edges, nodes };
}

export function sample(model: TraceModel, layout: Layout, cue: Cues, t: number): Frame {
  const p = playhead(t, model.total);
  const headX = layout.x0 + p * layout.scale;
  const exit = sine((t - EXIT_AT) / T.exit);
  const highlight = sine((t - SLOW_AT) / T.slowIn) * (1 - exit);
  /** The lit path to the slow service lets go a little ahead of the chip. */
  const path = highlight * (1 - exit);

  const rows = model.rows.map((r, i): RowFrame => {
    const c = cue.rows[i];
    const box = layout.rows[i];
    const enter = cubicOut((t - (c.start - T.rowLead)) / T.rowIn);
    const leave = sine((t - EXIT_AT - i * T.rowStagger) / T.rowExit);
    const dim = r.slow || r.error ? 1 : 1 - T.dim * highlight;
    const running = sine((t - c.start) / T.barOn) * (1 - lin((t - c.end) / T.barOff));
    const bad = r.error ? lin((t - c.end) / T.badIn) : 0;
    const grown = Math.min(Math.max(headX - box.barX, 0), box.barW);
    return {
      o: enter * dim * (1 - leave),
      tx: -6 * (1 - enter) - 6 * leave,
      pointer: enter * (1 - leave) >= 0.3,
      live: t >= c.start + T.barOn / 2 && t < c.end,
      w: Math.max(T.minBar * cubicOut((t - c.start) / T.barOn), grown),
      on: r.slow ? Math.max(running, highlight) : running * (1 - bad),
      bad,
      dur: cubicOut((t - c.end) / T.durIn),
      chipO: r.slow ? highlight : r.error ? lin((t - c.end) / T.errIn) : 0,
      chipS: r.slow ? 0.86 + 0.14 * pop((t - SLOW_AT) / T.slowPop) : 0.86 + 0.14 * pop((t - c.end) / T.errPop),
    };
  });

  const edges = model.edges.map((_, j) => {
    const c = cue.edges[j];
    const q = sine((t - c.start) / T.travel);
    const shown = lin((t - c.start) / T.edgeIn);
    const o = shown * (1 - lin((t - c.arrive - T.edgeHold) / T.edgeOut));
    return {
      q,
      o: model.slowEdges.has(j) ? Math.max(o, path) : o,
      seen: t >= c.arrive && exit < 0.5,
      packetO: shown * (1 - lin((t - (c.arrive - T.packetOut)) / T.packetOut)),
    };
  });

  const nodes = model.nodes.map((_, k) => {
    const c = cue.nodes[k];
    const lit = lin((t - c.arrive) / T.nodeIn);
    const on = lin((t - c.arrive) / T.discIn) * (1 - lin((t - c.release) / T.discOut));
    return {
      o: T.idleNode + (1 - T.idleNode) * Math.min(lit, 1 - exit),
      on: model.slowNodes.has(k) ? Math.max(on, path) : on,
      badO: lin((t - c.failed) / T.badgeIn) * (1 - exit),
      badS: 0.6 + 0.4 * pop((t - c.failed) / T.badgePop),
    };
  });

  return {
    count: Math.round(p),
    countO: Math.min(lin(t / T.countIn), 1 - exit),
    live: p > 0 && p < model.total,
    headX,
    headO: Math.min(lin((t - T.headIn[0]) / T.headIn[1]), 1 - lin((t - SWEEP_END) / T.headOut)),
    rows,
    edges,
    nodes,
  };
}
