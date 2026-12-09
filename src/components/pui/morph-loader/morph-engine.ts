/**
 * The Morph loader's drawing model. Four strokes on a 24-unit grid, each a pose (centre, length,
 * direction, bend, width, opacity) whose every field rides its own spring. A shape is four target
 * poses; a loading loop adds offsets on top of the springs; a group rotation and a pop scale sit
 * above the strokes. Timings were fitted to per-frame traces of the original.
 */

export type MorphVariant = "dots" | "bars" | "ring" | "square";
export type MorphStatus = "loading" | "success" | "error";

/** Direction is in degrees, bend is the curvature 1/radius (0 draws a straight segment). */
export interface Pose {
  cx: number;
  cy: number;
  len: number;
  dir: number;
  bend: number;
  width: number;
  opacity: number;
}

const FIELDS = ["cx", "cy", "len", "dir", "bend", "width", "opacity"] as const;
type Field = (typeof FIELDS)[number];

export interface SpringConfig {
  k: number;
  c: number;
}

/** Variant morphs while loading: a whisker under critical, so strokes settle from just past their goal. */
const MORPH: SpringConfig = { k: 128, c: 22.5 };
/** The gather back to loading after a check or cross: a whisker over critical. */
const GATHER: SpringConfig = { k: 132, c: 23.3 };
/** Strokes drawing the check or the cross, one after another. */
const MARK: SpringConfig = { k: 98, c: 19.5 };
const MARK_STAGGER = 0.035;
/** The group turning forward to upright. */
const TURN: SpringConfig = { k: 84, c: 18 };
/** The loop's strength: drops to zero when the status settles, returns in a few frames on loading. */
const AMP: SpringConfig = { k: 2800, c: 110 };

const DOT = 0.01;
const RING_RADIUS = 8.5;
const RING_HALF_SPAN = (32 * Math.PI) / 180;
const SPIN = 330; // degrees per second
const POP = { peak: 1.14, duration: 0.42, at: 0.35 };

/** Closed-form unit-mass spring: offset d0 and velocity v0 after t seconds. */
export function springStep(d0: number, v0: number, { k, c }: SpringConfig, t: number): [number, number] {
  const w0 = Math.sqrt(k);
  const z = c / (2 * w0);
  let d: number;
  let v: number;
  if (z < 1) {
    const wd = w0 * Math.sqrt(1 - z * z);
    const e = Math.exp(-z * w0 * t);
    const B = (v0 + z * w0 * d0) / wd;
    const cos = Math.cos(wd * t);
    const sin = Math.sin(wd * t);
    d = e * (d0 * cos + B * sin);
    v = e * ((B * wd - z * w0 * d0) * cos - (d0 * wd + z * w0 * B) * sin);
  } else {
    const s = Math.sqrt(Math.max(0, z * z - 1));
    const r1 = -w0 * (z - s);
    const r2 = -w0 * (z + s);
    if (r1 - r2 < 1e-6) {
      const e = Math.exp(-w0 * t);
      const B = v0 + w0 * d0;
      d = e * (d0 + B * t);
      v = e * (B - w0 * (d0 + B * t));
    } else {
      const B = (v0 - r1 * d0) / (r2 - r1);
      const A = d0 - B;
      d = A * Math.exp(r1 * t) + B * Math.exp(r2 * t);
      v = A * r1 * Math.exp(r1 * t) + B * r2 * Math.exp(r2 * t);
    }
  }
  return [d, v];
}

/** One spring per field, integrated in closed form so a frame of any length lands exactly. */
class Spring {
  v = 0;
  target: number;
  config: SpringConfig = MORPH;
  /** A target that takes over at `pending.at` (seconds on the engine clock), for staggered strokes. */
  pending: { at: number; target: number; config: SpringConfig } | null = null;
  /** How close counts as there: the spring then lands exactly on its goal. */
  constructor(
    public x: number,
    private readonly restDelta = 0.001,
  ) {
    this.target = x;
  }
  snap(to: number) {
    this.x = this.target = to;
    this.v = 0;
    this.pending = null;
  }
  advance(from: number, to: number) {
    if (this.pending && this.pending.at <= to) {
      const at = Math.max(from, this.pending.at);
      this.integrate(at - from);
      this.target = this.pending.target;
      this.config = this.pending.config;
      this.pending = null;
      from = at;
    }
    this.integrate(to - from);
  }
  private integrate(t: number) {
    if (t <= 0 || (this.x === this.target && this.v === 0)) return;
    const [d, v] = springStep(this.x - this.target, this.v, this.config, t);
    const rest = Math.abs(d) < this.restDelta && Math.abs(v) < this.restDelta * 10;
    this.x = rest ? this.target : this.target + d;
    this.v = rest ? 0 : v;
  }
  get resting() {
    return this.pending === null && this.x === this.target && this.v === 0;
  }
}

const segment = (x1: number, y1: number, x2: number, y2: number, width: number): Pose => ({
  cx: (x1 + x2) / 2,
  cy: (y1 + y2) / 2,
  len: Math.hypot(x2 - x1, y2 - y1),
  dir: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI,
  bend: 0,
  width,
  opacity: 1,
});

const pose = (cx: number, cy: number, len: number, dir: number, bend: number, width: number, opacity = 1): Pose => ({
  cx,
  cy,
  len,
  dir,
  bend,
  width,
  opacity,
});

type Shape = readonly [Pose, Pose, Pose, Pose];

/** The four target poses for a shape. Ring, square, check and cross take the stroke width prop. */
export function shapeOf(variant: MorphVariant, status: MorphStatus, sw: number): Shape {
  if (status === "success") {
    // A polyline A → B → C drawn as four strokes: each leg split at its midpoint.
    const A = [5, 12.5], B = [10.2, 17.7], C = [19, 7.5];
    const ab = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const bc = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
    return [
      segment(A[0], A[1], ab[0], ab[1], sw),
      segment(ab[0], ab[1], B[0], B[1], sw),
      segment(B[0], B[1], bc[0], bc[1], sw),
      segment(bc[0], bc[1], C[0], C[1], sw),
    ];
  }
  if (status === "error") {
    return [segment(6.5, 6.5, 12, 12, sw), segment(12, 12, 17.5, 17.5, sw), segment(17.5, 6.5, 12, 12, sw), segment(12, 12, 6.5, 17.5, sw)];
  }
  switch (variant) {
    case "dots":
      return [pose(5, 12, DOT, 0, 0, 4), pose(12, 12, DOT, 0, 0, 4), pose(19, 12, DOT, 0, 0, 4), pose(12, 12, DOT, 0, 0, 0, 0)];
    case "bars":
      return [pose(4.5, 12, 12, 90, 0, 3), pose(9.5, 12, 12, 90, 0, 3), pose(14.5, 12, 12, 90, 0, 3), pose(19.5, 12, 12, 90, 0, 3)];
    case "ring": {
      const d = RING_RADIUS * Math.cos(RING_HALF_SPAN);
      const len = 2 * RING_RADIUS * Math.sin(RING_HALF_SPAN);
      const b = 1 / RING_RADIUS;
      return [pose(12, 12 - d, len, 0, b, sw), pose(12 + d, 12, len, 90, b, sw), pose(12, 12 + d, len, 180, b, sw), pose(12 - d, 12, len, 270, b, sw)];
    }
    case "square":
      return [pose(12, 5, 14, 0, 0, sw), pose(19, 12, 14, 90, 0, sw), pose(12, 19, 14, 180, 0, sw), pose(5, 12, 14, 270, 0, sw)];
  }
}

const smoothstep = (u: number) => u * u * (3 - 2 * u);
const TUMBLE_PERIOD = 0.9;
/** Quarter turns completed by loop time t: each 0.9s cycle turns for 0.72s, then rests. */
const tumbles = (t: number) => {
  const n = Math.floor(t / TUMBLE_PERIOD);
  const u = Math.min(1, (t - n * TUMBLE_PERIOD) / (TUMBLE_PERIOD * 0.8));
  return n + smoothstep(u);
};

/** Loop offsets for stroke i at loop time t, scaled by the loop's strength. */
function loopOffset(variant: MorphVariant, i: number, t: number, amp: number, out: { dy: number; dlen: number; dw: number }) {
  out.dy = out.dlen = out.dw = 0;
  if (amp === 0) return;
  const TAU = Math.PI * 2;
  switch (variant) {
    case "dots": {
      if (i > 2) return;
      const b = Math.max(0, Math.sin((TAU * t) / 0.9 - 0.8 * i)) * amp;
      out.dy = -3.2 * b;
      out.dw = 0.6 * b;
      return;
    }
    case "bars":
      out.dlen = 3.75 * (Math.sin((TAU * t) / 0.95 - 0.7 * i) - 1) * amp;
      return;
    case "ring":
      out.dlen = 1.6 * (Math.sin((TAU * t) / 1.4) - 1) * amp;
      return;
    case "square":
      out.dlen = -8 * Math.sin(Math.PI * (tumbles(t) % 1)) * amp;
      return;
  }
}

const fmt = (v: number) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3);

function strokePath(cx: number, cy: number, len: number, dir: number, bend: number) {
  const a = (dir * Math.PI) / 180;
  const hx = (Math.cos(a) * len) / 2;
  const hy = (Math.sin(a) * len) / 2;
  const start = `M${fmt(cx - hx)} ${fmt(cy - hy)}`;
  const end = `${fmt(cx + hx)} ${fmt(cy + hy)}`;
  if (Math.abs(bend) < 0.004) return `${start}L${end}`;
  const r = fmt(1 / Math.abs(bend));
  return `${start}A${r} ${r} 0 0 ${bend > 0 ? 1 : 0} ${end}`;
}

/**
 * The direction the stroke heads for: the equivalent of its raw direction nearest the one it is drawn at
 * now. An arc keeps its sweep, so only whole turns are equivalent; a straight stroke going to a straight
 * segment may also run end for end, so half turns are too. Exact ties round up, so they turn forward.
 */
function nearestDirection(s: Record<Field, Spring>, p: Pose) {
  const period = Math.abs(s.bend.x) < 1e-3 && p.bend === 0 ? 180 : 360;
  return p.dir + period * Math.round((s.dir.x - p.dir) / period);
}

export interface MorphTarget {
  variant: MorphVariant;
  status: MorphStatus;
  strokeWidth: number;
  reduced: boolean;
}

export interface MorphNodes {
  group: SVGGElement;
  paths: readonly SVGPathElement[];
}

/**
 * Owns the springs and the frame loop. `set` retargets; the loop writes path data, widths, opacity and
 * the group transform straight to the DOM, and stops once the status has settled.
 */
export class MorphEngine {
  private strokes: Record<Field, Spring>[];
  private rot = new Spring(0, 0.01);
  private amp = new Spring(1);
  private rotMode: "spin" | "tumble" | "spring" = "spring";
  private rotVel = 0;
  private loopTime = 0;
  private popStart = -1;
  private scale = 1;
  private clock = 0;
  private last = 0;
  private raf = 0;
  private target: MorphTarget;
  private nodes: MorphNodes | null = null;
  private readonly offset = { dy: 0, dlen: 0, dw: 0 };
  private written = { rot: 0, scale: 1 };

  constructor(initial: MorphTarget) {
    this.target = initial;
    const shape = shapeOf(initial.variant, initial.status, initial.strokeWidth);
    this.strokes = shape.map((p) => Object.fromEntries(FIELDS.map((f) => [f, new Spring(p[f], f === "dir" ? 0.01 : 0.001)])) as Record<Field, Spring>);
  }

  attach(nodes: MorphNodes | null) {
    this.nodes = nodes;
    if (nodes) {
      this.write();
      this.kick();
    } else this.stop();
  }

  private now() {
    return performance.now() / 1000;
  }

  /** Brings every spring up to the present so a new target starts from where the drawing is now. */
  private sync() {
    if (!this.raf) {
      this.last = this.now();
      return;
    }
    const now = this.now();
    this.step(Math.max(0, now - this.last));
    this.last = now;
  }

  set(next: MorphTarget) {
    const prev = this.target;
    if (!prev.reduced) this.sync();
    this.target = next;
    if (next.reduced) {
      this.settleInstantly();
      return;
    }
    const shape = shapeOf(next.variant, next.status, next.strokeWidth);
    const marking = next.status !== "loading";
    const statusChanged = prev.status !== next.status || prev.reduced;
    const t0 = this.clock;
    shape.forEach((p, i) => {
      const s = this.strokes[i];
      const goal: Pose = { ...p, dir: nearestDirection(s, p) };
      const delay = marking && statusChanged ? i * MARK_STAGGER : 0;
      const config = marking ? MARK : statusChanged ? GATHER : MORPH;
      for (const f of FIELDS) {
        const spring = s[f];
        if (delay > 0) spring.pending = { at: t0 + delay, target: goal[f], config };
        else {
          spring.pending = null;
          spring.target = goal[f];
          spring.config = config;
        }
      }
    });
    if (marking) {
      // The loop stops at once; the drawing turns forward to upright and the mark pops.
      this.amp.snap(0);
      if (statusChanged) {
        this.popStart = t0;
        this.turnUpright();
      }
    } else {
      if (statusChanged) this.amp.snap(0);
      this.amp.config = AMP;
      this.amp.target = 1;
      this.amp.pending = null;
      if (next.variant === "ring") this.rotMode = "spin";
      else if (next.variant === "square") this.rotMode = "tumble";
      else this.turnUpright();
    }
    this.kick();
  }

  private turnUpright() {
    const r = this.rot.x;
    if (this.rotMode !== "spring") this.rot.v = this.rotVel;
    this.rotMode = "spring";
    this.rot.config = TURN;
    this.rot.target = Math.ceil(r / 360 - 1e-9) * 360;
  }

  private settleInstantly() {
    this.stop();
    const { variant, status, strokeWidth } = this.target;
    const shape = shapeOf(variant, status, strokeWidth);
    shape.forEach((p, i) => {
      const s = this.strokes[i];
      const dir = nearestDirection(s, p);
      for (const f of FIELDS) s[f].snap(f === "dir" ? dir : p[f]);
    });
    this.rot.snap(0);
    this.rotMode = "spring";
    this.rotVel = 0;
    this.amp.snap(status === "loading" ? 1 : 0);
    this.popStart = -1;
    this.scale = 1;
    this.write();
  }

  private kick() {
    if (this.raf || !this.nodes || this.target.reduced) return;
    this.last = this.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private frame = () => {
    this.raf = 0;
    const now = this.now();
    const dt = Math.min(Math.max(0, now - this.last), 1 / 15);
    this.last = now;
    this.step(dt);
    this.write();
    if (!this.settled) this.raf = requestAnimationFrame(this.frame);
  };

  private get settled() {
    if (this.target.status === "loading") return false;
    return this.popStart < 0 && this.rot.resting && this.strokes.every((s) => FIELDS.every((f) => s[f].resting));
  }

  private step(dt: number) {
    const from = this.clock;
    const to = from + dt;
    this.clock = to;
    for (const s of this.strokes) for (const f of FIELDS) s[f].advance(from, to);
    this.amp.advance(from, to);
    const loading = this.target.status === "loading";
    const t0 = this.loopTime;
    if (loading) this.loopTime += dt;
    const amp = loading ? this.amp.x : 0;
    if (this.rotMode === "spin") {
      this.rotVel = SPIN * amp;
      this.rot.x += this.rotVel * dt;
      this.rot.target = this.rot.x;
    } else if (this.rotMode === "tumble") {
      const turn = 90 * (tumbles(this.loopTime) - tumbles(t0)) * amp;
      this.rotVel = dt > 0 ? turn / dt : 0;
      this.rot.x += turn;
      this.rot.target = this.rot.x;
    } else {
      this.rot.advance(from, to);
      this.rotVel = this.rot.v;
    }
    if (this.popStart >= 0) {
      const u = (to - this.popStart) / POP.duration;
      if (u >= 1) {
        this.popStart = -1;
        this.scale = 1;
      } else this.scale = popScale(u);
    }
  }

  private write() {
    const nodes = this.nodes;
    if (!nodes) return;
    const { variant, status, reduced } = this.target;
    const amp = status === "loading" && !reduced ? this.amp.x : 0;
    this.strokes.forEach((s, i) => {
      const path = nodes.paths[i];
      if (!path) return;
      loopOffset(variant, i, this.loopTime, amp, this.offset);
      const len = Math.max(DOT, s.len.x + this.offset.dlen);
      path.setAttribute("d", strokePath(s.cx.x, s.cy.x + this.offset.dy, len, s.dir.x, s.bend.x));
      path.setAttribute("stroke-width", String(Math.max(0, s.width.x + this.offset.dw)));
      path.style.opacity = String(Math.min(1, Math.max(0, s.opacity.x)));
    });
    const rot = Math.round(this.rot.x * 1000) / 1000;
    const scale = Math.round(this.scale * 10000) / 10000;
    if (rot !== this.written.rot || scale !== this.written.scale) {
      this.written = { rot, scale };
      nodes.group.style.transform = `rotate(${rot}deg) scale(${scale})`;
    }
  }
}

/** Keyframes 1 → 1.14 → 1: ease-out to the peak at 35%, ease-in-out back down. */
function popScale(u: number) {
  if (u < POP.at) return 1 + (POP.peak - 1) * cubicBezier(0, 0, 0.58, 1, u / POP.at);
  return POP.peak - (POP.peak - 1) * cubicBezier(0.42, 0, 0.58, 1, (u - POP.at) / (1 - POP.at));
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number, x: number) {
  const bx = (t: number) => 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
  const by = (t: number) => 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
  let lo = 0;
  let hi = 1;
  for (let n = 0; n < 24; n++) {
    const mid = (lo + hi) / 2;
    if (bx(mid) < x) lo = mid;
    else hi = mid;
  }
  return by((lo + hi) / 2);
}

/** Static path data for the server render and the reduced-motion swap. */
export function staticPaths(variant: MorphVariant, status: MorphStatus, sw: number) {
  return shapeOf(variant, status, sw).map((p) => ({ d: strokePath(p.cx, p.cy, p.len, p.dir, p.bend), width: p.width, opacity: p.opacity }));
}
