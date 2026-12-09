/**
 * The ghost as numbers: the pose each status sets, and pure builders that turn a pose and the loop
 * phases into SVG attribute strings. The drawing lives in a 120 unit square: head centre (60, 46),
 * radius 28, hem near y 90, ground at y 112, writing line from x 77 to 106 at y ~107.
 */

export type GhostStatus = "idle" | "listening" | "thinking" | "writing" | "done" | "error";

/** Every value a status sets. A status change blends each one from the frame on screen over 400ms. */
export interface Pose {
  /** Float centre offset (down is positive), float amplitude, and float phase rate in π rad/s. */
  y: number;
  bob: number;
  float: number;
  /** Head tilt in degrees, and the slow sway around it. */
  tilt: number;
  sway: number;
  scale: number;
  /** Hem: phase rate of the travelling waves (π rad/s), short wave amplitude, half width at rest. */
  ripple: number;
  hem: number;
  width: number;
  /** Sheet opacity and resting ground shadow opacity. */
  opacity: number;
  ground: number;
  /** Gaze target, weight of random idle glances, and the gaze spring's ω. */
  lookX: number;
  lookY: number;
  glance: number;
  spring: number;
  /** Eye shape as multiples of the base eye: spacing, width, top (outer and inner), bottom, slant, lift. */
  spread: number;
  eyeW: number;
  lidOuter: number;
  lidInner: number;
  lower: number;
  slant: number;
  lift: number;
  /** Blink depth as a share of a full blink. */
  blink: number;
  /** Marks: the thinking swirl, the done sparkle, and the writing pen with its lean. */
  swirl: number;
  sparkle: number;
  pen: number;
  /** Lean toward the pen (writing only, follows the pen tip). */
  x: number;
}

const BASE: Pose = {
  y: 0, bob: 3, float: 0.6, tilt: 0, sway: 1.3, scale: 1, ripple: 1, hem: 2.4, width: 30.8, opacity: 1, ground: 0.86,
  lookX: 0, lookY: 0, glance: 0, spring: 12, spread: 1, eyeW: 1, lidOuter: 1, lidInner: 1, lower: 1, slant: 0, lift: 0,
  blink: 1, swirl: 0, sparkle: 0, pen: 0, x: 0,
};

export const POSES: Record<GhostStatus, Pose> = {
  idle: { ...BASE, glance: 1 },
  listening: {
    ...BASE, y: 1.5, bob: 1.8, float: 0.72, tilt: -4, sway: 0.52, scale: 1.05, ripple: 1.4, hem: 1.68, width: 31,
    lookY: 0.32, spring: 15, spread: 1.06, eyeW: 1.2, lidOuter: 1.271, lidInner: 1.271, lower: 1.2725, blink: 0.7,
  },
  thinking: {
    ...BASE, y: -2, bob: 3.4, float: 0.44, tilt: 3, sway: 1.56, ripple: 0.72, hem: 2.48, width: 30.2, opacity: 0.56,
    ground: 0.652, lookX: 1.705, lookY: -2.7, spring: 7.5, eyeW: 0.96, lidOuter: 0.948, lidInner: 0.948, lower: 0.948,
    blink: 0.35, swirl: 1,
  },
  writing: {
    ...BASE, y: 1, bob: 1.5, float: 0.76, tilt: 4, sway: 0.454, ripple: 1.7, hem: 1.84, spring: 18, blink: 0.5, pen: 1,
  },
  done: {
    ...BASE, y: -2.5, bob: 2.6, float: 0.72, tilt: -2, sway: 0.78, ripple: 1.4, hem: 2.4, width: 31, spring: 13,
    spread: 1.04, eyeW: 1.12, lidOuter: 1.215, lidInner: 1.215, lower: -0.45, lift: 0.3, blink: 0, sparkle: 1,
  },
  error: {
    ...BASE, y: 3.5, bob: 1.1, float: 0.48, sway: 0.39, ripple: 0.52, hem: 1.04, width: 29.4, lookY: 1.5, spring: 10,
    eyeW: 0.96, lidOuter: 0.114, lidInner: 0.3607, lower: 0.948, slant: 0.1993, lift: 0.112, blink: 0.5,
  },
};

export const POSE_KEYS = Object.keys(BASE) as (keyof Pose)[];

/** Below 56px the compact drawing frames tighter and draws bigger eyes and heavier marks. */
export interface Drawing {
  compact: boolean;
  viewBox: string;
  eyeW: number;
  eyeH: number;
  eyeSpread: number;
  markScale: number;
  swirlWidth: number;
  lineWidth: number;
}

export const DRAWINGS: Record<"full" | "compact", Drawing> = {
  full: { compact: false, viewBox: "0 0 120 120", eyeW: 3.7, eyeH: (5.3 * 4) / 3, eyeSpread: 10, markScale: 1, swirlWidth: 2.3, lineWidth: 2.3 },
  compact: { compact: true, viewBox: "8 7 104 104", eyeW: 5, eyeH: (6.9 * 4) / 3, eyeSpread: 11.6, markScale: 1.2, swirlWidth: 3.8 / 1.2, lineWidth: 3.6 },
};

export const n = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? "0" : String(r);
};

/* ---------- Sheet ---------- */

const K1 = (2 * Math.PI) / 37;
const K2 = (2 * Math.PI) / 21;
const CORNER = 2.8;
const SEGMENTS = 8;

export interface Sheet {
  /** Half width at the hem corners, hem baseline, short wave amplitude. */
  width: number;
  base: number;
  hem: number;
  /** Hem phase θ: the long wave runs left at 0.43θ, the short wave right at θ, and the hem sways with the long one. */
  theta: number;
}

/** The sheet outline: a round head, sides that flare to rounded corners, and a hem of two travelling sines. */
export function sheetPath({ width, base, hem, theta }: Sheet) {
  const sway = 0.8 * Math.sin(0.43 * theta + 0.8 * Math.PI);
  const mid = 60 + 0.6 * sway;
  const origin = 60 + sway;
  const p1 = 2.526 + 0.43 * theta;
  const p2 = -0.9425 - theta;
  const a1 = hem / 4;
  const y = (x: number) => base + a1 * Math.sin(K1 * (x - origin) + p1) + hem * Math.sin(K2 * (x - origin) + p2);
  const m = (x: number) => a1 * K1 * Math.cos(K1 * (x - origin) + p1) + hem * K2 * Math.cos(K2 * (x - origin) + p2);
  const xr = mid + width;
  const xl = mid - width;
  const cr = y(xr);
  const cl = y(xl);
  const step = (2 * width - 2 * CORNER) / SEGMENTS;
  let d = `M32 46C32 30.54 44.54 18 60 18C75.46 18 88 30.54 88 46C88 61 ${n(xr)} ${n(cr - CORNER - 14.2)} ${n(xr)} ${n(cr - CORNER)}`;
  let x0 = xr - CORNER;
  let y0 = y(x0);
  let m0 = m(x0);
  d += `Q${n(xr)} ${n(cr)} ${n(x0)} ${n(y0)}`;
  for (let i = 0; i < SEGMENTS; i++) {
    const x1 = x0 - step;
    const y1 = y(x1);
    const m1 = m(x1);
    d += `C${n(x0 - step / 3)} ${n(y0 - (m0 * step) / 3)} ${n(x1 + step / 3)} ${n(y1 + (m1 * step) / 3)} ${n(x1)} ${n(y1)}`;
    x0 = x1;
    y0 = y1;
    m0 = m1;
  }
  d += `Q${n(xl)} ${n(cl)} ${n(xl)} ${n(cl - CORNER)}C${n(xl)} ${n(cl - CORNER - 14.2)} 32 61 32 46Z`;
  return d;
}

/* ---------- Eyes ---------- */

export interface EyeShape {
  cx: number;
  cy: number;
  w: number;
  outer: number;
  inner: number;
  lower: number;
  slant: number;
}

/** One eye as two cubics; `left` puts the outer corner on the left. Slant drops the outer corner. */
export function eyePath({ cx, cy, w, outer, inner, lower, slant }: EyeShape, left: boolean) {
  const xa = cx - w;
  const xb = cx + w;
  const ya = left ? cy + slant : cy - slant;
  const yb = left ? cy - slant : cy + slant;
  const ta = left ? outer : inner;
  const tb = left ? inner : outer;
  return `M${n(xa)} ${n(ya)}C${n(xa)} ${n(ya - ta)} ${n(xb)} ${n(yb - tb)} ${n(xb)} ${n(yb)}C${n(xb)} ${n(yb + lower)} ${n(xa)} ${n(ya + lower)} ${n(xa)} ${n(ya)}Z`;
}

/** Blink lid travel: closes over 59ms on a sine, opens over 98ms on a cosine. 0 open, 1 shut. */
export function blinkAt(t: number) {
  if (t <= 0) return 0;
  if (t < 0.059) return Math.sin((Math.PI / 2) * (t / 0.059));
  const u = (t - 0.059) / 0.098;
  return u >= 1 ? 0 : Math.cos((Math.PI / 2) * u);
}

/* ---------- Writing line and pen ---------- */

export const WRITE_CYCLE = 2.3;
const LINE_X0 = 77;
const LINE_W = 29;
const WORDS: readonly [number, number][] = [
  [77, 85.7],
  [88.02, 96.14],
  [98.46, 106],
];
const SAMPLE = 0.522;

/** The cursive baseline the pen follows: a sine with its second harmonic. */
const ink = (x: number) => 107 - 1.5 * Math.sin(1.1 * (x - LINE_X0)) + 0.45 * Math.sin(2.2 * (x - LINE_X0) - 2.0435);

/** Between words the pen lifts on an arc. */
function lift(x: number) {
  for (let i = 0; i < WORDS.length - 1; i++) {
    const a = WORDS[i][1];
    const b = WORDS[i + 1][0];
    if (x > a && x < b) return 1.8 * Math.sin((Math.PI * (x - a)) / (b - a));
  }
  return 0;
}

const inOutCubic = (r: number) => (r <= 0 ? 0 : r >= 1 ? 1 : r < 0.5 ? 4 * r * r * r : 1 - (-2 * r + 2) ** 3 / 2);
const inOutSine = (r: number) => (r <= 0 ? 0 : r >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * r));

export interface Pen {
  x: number;
  y: number;
  /** Drawn span of the line: erased up to `from`, drawn up to `to`. */
  from: number;
  to: number;
  /** Writing progress 0 to 1, which the lean and the eyes follow. */
  progress: number;
}

/**
 * One 2.3s writing cycle: the pen writes three words in 1.42s, holds, then glides back over an arc
 * while the line erases from its start. The line is empty when the cycle wraps.
 */
export function penAt(phase: number): Pen {
  const t = (((phase % 1) + 1) % 1) * WRITE_CYCLE;
  if (t < 1.42) {
    const v = t / 1.42;
    const s = v + 0.0043 * Math.sin(Math.PI * v) - 0.0389 * Math.sin(2 * Math.PI * v) + 0.0007 * Math.sin(3 * Math.PI * v) - 0.0035 * Math.sin(4 * Math.PI * v);
    const x = LINE_X0 + LINE_W * s;
    return { x, y: ink(x) - lift(x), from: LINE_X0, to: x, progress: s };
  }
  if (t < 1.6) return { x: 106, y: ink(106), from: LINE_X0, to: 106, progress: 1 };
  const back = inOutCubic((t - 1.6) / 0.7);
  const x = 106 - LINE_W * back;
  const y = 105.91 + 0.69 * back - 3.4 * Math.sin(Math.PI * back);
  return { x, y, from: LINE_X0 + LINE_W * inOutSine((t - 1.6) / 0.575), to: 106, progress: 1 - back };
}

/** Reduced motion: half a written line, the pen resting at its tip. */
export const STILL_PEN: Pen = { x: 99.15, y: ink(99.15), from: LINE_X0, to: 99.15, progress: (99.15 - LINE_X0) / LINE_W };

/** The drawn part of the line, each word sampled at even steps no longer than 0.522. */
export function linePath(from: number, to: number) {
  let d = "";
  for (const [a, b] of WORDS) {
    const lo = Math.max(a, from);
    const hi = Math.min(b, to);
    if (hi <= lo || to < a) continue;
    const count = Math.max(1, Math.ceil((hi - lo) / SAMPLE));
    for (let i = 0; i <= count; i++) {
      const x = lo + ((hi - lo) * i) / count;
      d += `${i ? "L" : "M"}${n(x)} ${n(ink(x))}`;
    }
  }
  return d || "M0 0";
}

/** Writing lean and gaze follow the pen. */
export const penLean = (progress: number) => -8.5 + 3 * progress;
export const penLookX = (pen: Pen) => 0.08 * (pen.x - 69);
export const penLookY = (pen: Pen) => 0.132 * (pen.y - 89);

/* ---------- Swirl ---------- */

export const SWIRL_CYCLE = 1.7;

/** The swirl draws in from its outer end and erases behind itself; it is empty when the cycle wraps. */
export function swirlAt(phase: number) {
  const c = (((phase % 1) + 1) % 1) * SWIRL_CYCLE;
  const head = inOutSine((c + 0.016) / 1.02);
  const tail = inOutSine((c - 0.53) / 1.02);
  const length = Math.max(0, head - tail);
  return { length, tail, alpha: Math.min(1, Math.max(0, (length - 0.004) / 0.046)) };
}

/** Reduced motion: a half drawn swirl. */
export const STILL_SWIRL = { length: 0.73, tail: 0.21, alpha: 1 };

/* ---------- Static art copied from the rendered drawing ---------- */

export const SWIRL_D =
  "M0 -6.2L0.92 -6.05L1.8 -5.76L2.61 -5.35L3.34 -4.83L3.98 -4.21L4.5 -3.51L4.91 -2.75L5.19 -1.95L5.34 -1.13L5.37 -0.3L5.27 0.5L5.06 1.27L4.73 1.99L4.31 2.64L3.8 3.21L3.21 3.68L2.58 4.05L1.9 4.32L1.21 4.48L0.51 4.53L-0.18 4.47L-0.83 4.31L-1.45 4.06L-2 3.72L-2.49 3.31L-2.91 2.84L-3.23 2.32L-3.47 1.77L-3.62 1.2L-3.68 0.63L-3.65 0.06L-3.54 -0.48L-3.35 -0.98L-3.09 -1.44L-2.76 -1.85L-2.39 -2.19L-1.98 -2.46L-1.55 -2.66L-1.1 -2.79L-0.65 -2.84L-0.21 -2.82L0.22 -2.74L0.61 -2.6L0.96 -2.4L1.27 -2.16L1.53 -1.88L1.74 -1.57L1.88 -1.24L1.98 -0.91L2.01 -0.58L1.99 -0.26L1.93 0.04L1.82 0.32L1.67 0.56L1.49 0.77L1.29 0.94";

export const STAR_D = "M0 -1C.1 -.28 .28 -.1 1 0C.28 .1 .1 .28 0 1C-.1 .28 -.28 .1 -1 0C-.28 -.1 -.1 -.28 0 -1Z";

export const easeInOutCubic = inOutCubic;

/* ---------- One frame ---------- */

export interface Clock {
  /** Seconds the ghost has been animating, and the integrated float and hem phases. */
  time: number;
  float: number;
  ripple: number;
}

export interface FrameInput {
  pose: Pose;
  clock: Clock;
  drawing: Drawing;
  /** Current gaze (after its spring), lid travel 0 to 1, the pen, the swirl. */
  gaze: { x: number; y: number };
  lid: number;
  pen: Pen;
  swirl: { length: number; tail: number; alpha: number };
  /** Error wobble (degrees and units) and the done sparkle pop for each star, 0 to 1. */
  wobble: { tilt: number; x: number };
  pop: [number, number];
  /** Reduced motion freezes the twinkle and spin at phase 0. */
  still: boolean;
}

export interface Frame {
  group: string;
  opacity: string;
  sheet: string;
  eyes: [string, string];
  ground: { transform: string; opacity: string };
  swirl: { transform: string; dash: string; offset: string; opacity: string };
  stars: [{ transform: string; opacity: string }, { transform: string; opacity: string }];
  pen: { transform: string; opacity: string };
  line: { d: string; opacity: string };
}

const BLINK_DEPTH = 0.8755;

export function composeFrame(f: FrameInput): Frame {
  const { pose: p, clock, drawing: dr } = f;
  const phi = clock.float;
  const sin = Math.sin(phi);
  const cos = Math.cos(phi);
  const bob = p.bob * sin;
  const tx = p.x + f.wobble.x;
  const ty = p.y + bob;
  const tilt = p.tilt - p.sway * Math.sin(phi / 2) + f.wobble.tilt;
  const sx = p.scale + 0.003 * p.bob * cos;
  const sy = p.scale - 0.0046 * p.bob * cos;
  const sheet = sheetPath({ width: p.width + (11 / 30) * p.bob * cos, base: 90 - 0.5 * p.bob * cos, hem: p.hem, theta: clock.ripple });

  const open = 1 - BLINK_DEPTH * p.blink * f.lid;
  const shape = (cx: number): EyeShape => ({
    cx,
    cy: 50 + f.gaze.y + p.lift * dr.eyeH,
    w: dr.eyeW * p.eyeW,
    outer: dr.eyeH * p.lidOuter * open,
    inner: dr.eyeH * p.lidInner * open,
    lower: dr.eyeH * p.lower * open,
    slant: dr.eyeH * p.slant,
  });
  const offset = dr.eyeSpread * p.spread;

  const t = f.still ? 0 : clock.time;
  const twinkle = [0.95 + 0.05 * Math.cos(1.4 * Math.PI * t), 0.95 + 0.05 * Math.cos(1.4 * Math.PI * t + 2.48)];
  const spinOff = -30 * (1 - f.pop[0]);
  const grow = (0.55 + 0.45 * p.sparkle) * dr.markScale;
  const star = (i: 0 | 1, base: number, at: string) => ({
    transform: `${at} rotate(${n(12 * Math.sin(0.4 * Math.PI * t + i) + spinOff)}) scale(${n(base * grow * twinkle[i] * f.pop[i])})`,
    opacity: n(p.sparkle),
  });

  return {
    group: `translate(${n(tx)} ${n(ty)}) rotate(${n(tilt)} 60 58) translate(60 46) scale(${n(sx)} ${n(sy)}) translate(-60 -46)`,
    opacity: n(p.opacity),
    sheet,
    eyes: [eyePath(shape(60 - offset + f.gaze.x), true), eyePath(shape(60 + offset + f.gaze.x), false)],
    ground: { transform: `translate(${n(60 + 0.8 * tx)} 112) scale(${n(1 + 0.0147 * bob)} 1)`, opacity: n(p.ground * (1 + 0.0477 * bob)) },
    swirl: {
      transform: `translate(90 21) rotate(${n((40 * t) % 360)}) scale(${n(dr.markScale)})`,
      dash: `${n(f.swirl.length)} 3`,
      offset: n(-f.swirl.tail),
      opacity: n(p.swirl * f.swirl.alpha),
    },
    stars: [star(0, 6.6, "translate(91 22)"), star(1, 3.3, "translate(100.5 35.5)")],
    pen: { transform: `translate(${n(f.pen.x)} ${n(f.pen.y)})`, opacity: n(p.pen) },
    line: { d: linePath(f.pen.from, f.pen.to), opacity: n(p.pen) },
  };
}

/** The resting pose of a status with writing's lean and gaze resolved from the pen. */
export function poseFor(status: GhostStatus, pen: Pen): Pose {
  const base = POSES[status];
  if (status !== "writing") return base;
  return { ...base, x: penLean(pen.progress), lookX: penLookX(pen), lookY: penLookY(pen) };
}

/** Reduced motion: a still, representative frame for a status. */
export function stillFrame(status: GhostStatus, drawing: Drawing): Frame {
  const pose = poseFor(status, STILL_PEN);
  return composeFrame({
    pose,
    clock: { time: 0, float: 0, ripple: 0 },
    drawing,
    gaze: { x: pose.lookX, y: pose.lookY },
    lid: 0,
    pen: STILL_PEN,
    swirl: STILL_SWIRL,
    wobble: { tilt: 0, x: 0 },
    pop: [1, 1],
    still: true,
  });
}
