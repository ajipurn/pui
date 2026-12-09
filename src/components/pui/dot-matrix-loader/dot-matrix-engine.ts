// Frame engine for the dot matrix loader: pure maths, no DOM, so it can be replayed outside the browser.
// Every dot carries one intensity v (0 = faint trace, 1 = full, above 1 = overshoot) that the
// component maps to a radius and an opacity.

export type Variant = "wave" | "spiral" | "rain" | "ripple" | "snake" | "scan";
export type LoaderState = "loading" | "success" | "error";

export interface EngineInput {
  variant: Variant;
  state: LoaderState;
  /** 0..1, or undefined while the amount of work is unknown. */
  progress: number | undefined;
  reduced: boolean;
}

const SIDE = 7;
export const DOT_COUNT = SIDE * SIDE;
const MID = 3;

/** Radius and opacity of a dot at intensity v, in the 70 unit viewBox. */
export const dotRadius = (v: number) => 1.35 + 1.95 * v;
export const dotOpacity = (v: number) => Math.min(1, 0.11 + 0.89 * v);

const rowOf = (i: number) => Math.floor(i / SIDE);
const colOf = (i: number) => i % SIDE;
const RHO = Array.from({ length: DOT_COUNT }, (_, i) => Math.hypot(rowOf(i) - MID, colOf(i) - MID));
const THETA = Array.from({ length: DOT_COUNT }, (_, i) => Math.atan2(rowOf(i) - MID, colOf(i) - MID));
/** Clockwise angle from twelve o'clock, 0..2π. */
const CLOCK = Array.from({ length: DOT_COUNT }, (_, i) => {
  const a = Math.atan2(colOf(i) - MID, MID - rowOf(i));
  return a < 0 ? a + 2 * Math.PI : a;
});
const RHO_MAX = Math.hypot(MID, MID);
const at = (row: number, col: number) => row * SIDE + col;

/** The closed path around ring k (0 outer, 2 inner), clockwise from its top-left corner. */
function ringPath(k: number): number[] {
  const a = k;
  const b = SIDE - 1 - k;
  const path: number[] = [];
  for (let c = a; c < b; c++) path.push(at(a, c));
  for (let r = a; r < b; r++) path.push(at(r, b));
  for (let c = b; c > a; c--) path.push(at(b, c));
  for (let r = b; r > a; r--) path.push(at(r, a));
  return path;
}
const RINGS = [ringPath(0), ringPath(1), ringPath(2)];

const raisedCos = (phase: number, power: number) => ((1 + Math.cos(phase)) / 2) ** power;
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

// ---------------------------------------------------------------- patterns (t in seconds)

/** Rain: each column has its own speed (rows/s), cycle length (rows) and phase (rows). */
const RAIN_COLUMNS: readonly (readonly [number, number, number])[] = [
  [7.5277, 17.1526, 1.0957],
  [10.9918, 16.1329, -9.3111],
  [10.1502, 15.6506, 0.3341],
  [10.8889, 13.4231, 3.5139],
  [9.814, 17.0804, -7.4665],
  [11.918, 13.0119, -2.3728],
  [11.5931, 16.5571, -7.7947],
];

/** Brightness of a raindrop at d rows behind its head (negative: ahead of it). */
function rainDrop(d: number): number {
  if (d < 0) {
    const x = (d + 0.5695) / 0.5167;
    return x <= 0 ? 0 : Math.min(1, x) ** 1.1387;
  }
  return d >= 3.3221 ? 0 : (1 - (d / 3.3221) ** 0.942) ** 1.5146;
}

const SNAKES = [
  { speed: 11, dir: 1, tail: 7 },
  { speed: 8, dir: -1, tail: 5 },
  { speed: 6, dir: 1, tail: 3 },
];

/** One second of the scan's 12 Hz phosphor flicker, per tick and column; it repeats every second. */
const FLICKER = [
  [0.824, 0.824, 0.89, 0.852, 0.812, 0.868, 0.956],
  [0.984, 0.946, 0.903, 0.949, 0.917, 0.855, 0.851],
  [0.82, 0.817, 0.808, 0.805, 0.849, 0.904, 0.811],
  [0.933, 0.857, 0.799, 0.959, 0.885, 0.799, 0.866],
  [0.837, 0.957, 0.858, 0.816, 0.89, 0.889, 0.882],
  [0.817, 0.845, 0.917, 0.859, 0.934, 0.808, 0.96],
  [0.949, 0.878, 0.793, 0.939, 0.897, 0.842, 0.878],
  [0.845, 0.914, 0.874, 0.833, 0.89, 0.981, 0.938],
  [0.917, 0.875, 0.92, 0.888, 0.828, 0.824, 0.817],
  [0.939, 0.807, 0.922, 0.826, 0.785, 0.858, 0.856],
  [0.93, 0.811, 0.839, 0.91, 0.853, 0.927, 0.802],
  [0.935, 0.989, 0.915, 0.826, 0.978, 0.934, 0.876],
];

const SCAN_DECAY = 4.19; // 1/s, phosphor afterglow
const scanBeamY = (t: number) => MID + 3.6 * Math.sin(2.3 * t);
function scanBeam(t: number, out: Float64Array) {
  const y = scanBeamY(t);
  const flicker = FLICKER[Math.floor(t * 12) % FLICKER.length];
  for (let i = 0; i < DOT_COUNT; i++) {
    const d = Math.abs(y - rowOf(i));
    out[i] = d >= 1 ? 0 : (1 - d) ** 1.21 * flicker[colOf(i)];
  }
}

/** Writes the stateless part of a pattern at time t. The scan's afterglow is added by the engine. */
export function writePattern(variant: Variant, t: number, out: Float64Array) {
  switch (variant) {
    case "wave":
      for (let i = 0; i < DOT_COUNT; i++) out[i] = ((1 + Math.sin(3.1 * t - 0.66 * colOf(i) - 0.4 * rowOf(i))) / 2) ** 3;
      return;
    case "spiral":
      for (let i = 0; i < DOT_COUNT; i++) out[i] = raisedCos(3.6 * t - 2 * THETA[i] + 1.25 * RHO[i], 3.2);
      out[at(MID, MID)] = 0.45 + 0.35 * Math.sin(3.6 * t);
      return;
    case "rain":
      for (let i = 0; i < DOT_COUNT; i++) {
        const [speed, cycle, phase] = RAIN_COLUMNS[colOf(i)];
        let d = (((t * speed + phase) % cycle) + cycle) % cycle - rowOf(i);
        if (d > cycle - 1) d -= cycle;
        out[i] = rainDrop(d);
      }
      return;
    case "ripple": {
      // Two rings alive at once: each is born every 2.6/3.1 s just inside the centre and fades as it grows.
      const age = (t * 3.1) % 2.6;
      for (let i = 0; i < DOT_COUNT; i++) {
        let v = 0;
        for (const radius of [age - 0.35, age + 2.25]) v += Math.max(0, 1 - Math.max(0, radius) / 5.2) * Math.exp(-(((radius - RHO[i]) / 0.6) ** 2));
        out[i] = Math.min(1, v);
      }
      return;
    }
    case "snake":
      out.fill(0);
      SNAKES.forEach(({ speed, dir, tail }, k) => {
        const path = RINGS[k];
        const head = Math.floor(t * speed);
        for (let s = 0; s < tail; s++) {
          const idx = (((dir * (head - s)) % path.length) + path.length) % path.length;
          out[path[idx]] = (1 - s / tail) ** 0.9;
        }
      });
      out[at(MID, MID)] = 0.45 + 0.15 * Math.sin(4 * t);
      return;
    case "scan":
      scanBeam(t, out);
      return;
  }
}

/** The order dots fill in once progress arrives: index into this array = rank. */
function fillOrder(variant: Variant): number[] {
  const all = Array.from({ length: DOT_COUNT }, (_, i) => i);
  const by = (key: (i: number) => number[]) =>
    all.sort((a, b) => {
      const ka = key(a), kb = key(b);
      for (let k = 0; k < ka.length; k++) if (Math.abs(ka[k] - kb[k]) > 1e-9) return ka[k] - kb[k];
      return 0;
    });
  switch (variant) {
    case "wave":
      return by((i) => [colOf(i) + 0.45 * rowOf(i)]);
    case "spiral":
      return by((i) => [RHO[i] === 0 ? -1 : CLOCK[i], RHO[i]]);
    case "rain":
      return RAIN_FILL.flatMap((cols, k) => cols.map((c) => at(SIDE - 1 - k, c)));
    case "ripple":
      return by((i) => [RHO[i], CLOCK[i]]);
    case "snake":
      return [...RINGS[0], ...RINGS[1], ...RINGS[2], at(MID, MID)];
    case "scan":
      return by((i) => [rowOf(i), rowOf(i) % 2 ? -colOf(i) : colOf(i)]);
  }
}
/** Rain fills like a tank from the bottom row up; drops land across each row in this order. */
const RAIN_FILL = [
  [4, 6, 0, 1, 5, 3, 2],
  [4, 5, 1, 0, 6, 2, 3],
  [0, 3, 5, 2, 4, 1, 6],
  [4, 1, 5, 2, 3, 6, 0],
  [3, 5, 6, 2, 0, 4, 1],
  [1, 2, 0, 4, 6, 3, 5],
  [6, 3, 2, 1, 4, 5, 0],
];

const VARIANTS: Variant[] = ["wave", "spiral", "rain", "ripple", "snake", "scan"];
const RANKS = new Map<Variant, Int16Array>(
  VARIANTS.map((v) => {
    const rank = new Int16Array(DOT_COUNT);
    fillOrder(v).forEach((dot, r) => (rank[dot] = r));
    return [v, rank];
  }),
);

/** Glyphs in stroke order. */
const CHECK = [at(3, 0), at(4, 1), at(5, 2), at(4, 3), at(3, 4), at(2, 5), at(1, 6)];
const CROSS = [at(1, 1), at(2, 2), at(3, 3), at(4, 4), at(5, 5), at(1, 5), at(2, 4), at(4, 2), at(5, 1)];
const strokeIndex = (glyph: number[]) => {
  const idx = new Int16Array(DOT_COUNT).fill(-1);
  glyph.forEach((dot, k) => (idx[dot] = k));
  return idx;
};
const CHECK_INDEX = strokeIndex(CHECK);
const CROSS_INDEX = strokeIndex(CROSS);

/** The representative pose shown with reduced motion: each pattern at 1.35 s. */
export const FROZEN_T = 1.35;
/**
 * Rain, ripple and scan stills are kept as drawn rather than recomputed, so the reduced-motion grid is
 * exact even where their moving models are only fitted to within a hundredth of a dot.
 */
const STILLS: Partial<Record<Variant, readonly number[]>> = {
  rain: [
    0, 0, 0, 0, 0, 0.674, 0,
    0, 0, 0, 0, 0, 0.4854, 0,
    0, 0, 0, 0.0573, 0, 0, 0,
    0, 0.1045, 0, 0.2901, 0.0584, 0, 0,
    0, 0.3708, 0, 0.6393, 0.2921, 0, 0,
    0, 0.7449, 0, 0.6607, 0.6416, 0, 0.0482,
    0, 0.1438, 0, 0, 0.6449, 0, 0.273,
  ],
  ripple: [
    0.1652, 0.227, 0.0745, 0.0381, 0.0745, 0.227, 0.1652,
    0.227, 0.0157, 0.0472, 0.1506, 0.0472, 0.0157, 0.227,
    0.0745, 0.0472, 0.6978, 0.6542, 0.6978, 0.0472, 0.0745,
    0.0381, 0.1506, 0.6542, 0.0112, 0.6542, 0.1506, 0.0381,
    0.0745, 0.0472, 0.6978, 0.6542, 0.6978, 0.0472, 0.0745,
    0.227, 0.0157, 0.0472, 0.1506, 0.0472, 0.0157, 0.227,
    0.1652, 0.227, 0.0745, 0.0381, 0.0745, 0.227, 0.1652,
  ],
  scan: [
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
    0.7057, 0.8067, 0.7236, 0.6876, 0.7506, 0.7494, 0.7438,
    0.073, 0.0831, 0.0753, 0.0708, 0.0775, 0.0775, 0.0764,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
  ],
};

/** Writes the reduced-motion still of a pattern. */
export function writeStill(variant: Variant, out: Float64Array) {
  const still = STILLS[variant];
  if (still) out.set(still);
  else writePattern(variant, FROZEN_T, out);
}

// ---------------------------------------------------------------- tunables

/** Constants fitted against the original's frames. Exported so a replay harness can explore them. */
export const TUNING = {
  breathPeriod: 2.4,
  breathDepth: 0.19,
  // progress
  fillLevel: 0.739,
  trace: 0.306,
  blendOmega: 9.13,
  progressOmega: 12.53,
  leadGain: 0.428,
  leadCenter: 0.235,
  leadWidth: 0.99,
  // result
  resolveDelay: 0.089,
  strokeStep: 0.045,
  fadeSpread: 0.11,
  fadeTime: 0.125,
  releaseStiffness: 314,
  releaseDamping: 22.7,
  checkOnset: 38,
  checkStiffness: 576,
  checkDamping: 24.9,
  crossOnset: 84,
  crossStiffness: 423,
  crossDamping: 23,
  reducedRate: 20,
  // shake
  shakeDelay: 0.12,
  shakeAmp: 2.4,
  shakeDecay: 7.49,
  shakeFreq: 44,
};

// ---------------------------------------------------------------- motion primitives

/**
 * A move between two values that holds `from` until `start` (seconds): an ease-in-out sine over `dur`,
 * or, with reduced motion, a quick first-order approach (`dur` is then the time to settle).
 */
interface Tween {
  from: number;
  to: number;
  start: number;
  dur: number;
  quick?: boolean;
}
function tweenAt(tw: Tween, now: number) {
  const t = Math.max(0, now - tw.start);
  if (tw.quick) return tw.to + (tw.from - tw.to) * Math.exp(-TUNING.reducedRate * t);
  const x = clamp01(t / tw.dur);
  return tw.from + ((tw.to - tw.from) * (1 - Math.cos(Math.PI * x))) / 2;
}
const tweenEnd = (tw: Tween) => tw.start + tw.dur;
function retarget(tw: Tween, to: number, start: number, reduced: boolean, now: number) {
  tw.from = tweenAt(tw, now);
  tw.to = to;
  tw.start = start;
  tw.quick = reduced;
  tw.dur = reduced ? 8 / TUNING.reducedRate : TUNING.fadeTime;
}

interface Spring {
  x: number;
  v: number;
}
/** Critically damped step toward target over dt seconds (exact). */
function critical(s: Spring, target: number, omega: number, dt: number) {
  const x0 = s.x - target;
  const e = Math.exp(-omega * dt);
  const k = s.v + omega * x0;
  s.x = target + (x0 + k * dt) * e;
  s.v = (s.v - omega * k * dt) * e;
}
/** Damped spring with unit mass, integrated in 0.5 ms substeps. */
function damped(s: Spring, target: number, stiffness: number, damping: number, dt: number) {
  const n = Math.max(1, Math.round(dt * 2000));
  const h = dt / n;
  for (let k = 0; k < n; k++) {
    s.v += (-stiffness * (s.x - target) - damping * s.v) * h;
    s.x += s.v * h;
  }
}
/** First-order approach, used under reduced motion: quick, no overshoot. */
function ease(s: Spring, target: number, rate: number, dt: number) {
  s.x = target + (s.x - target) * Math.exp(-rate * dt);
  s.v = 0;
}
const settled = (s: Spring, target: number) => Math.abs(s.x - target) < 5e-4 && Math.abs(s.v) < 5e-3;

/**
 * How a dot shows the result: `hide` fades its pattern or fill out, `land` draws it into the glyph.
 * Landing is a spring chasing a target that itself eases in, so glyph dots start softly and overshoot;
 * leaving the glyph is an eased tween.
 */
interface DotResult {
  hide: Tween;
  landing: boolean;
  /** Springing back out of the glyph toward 0. */
  leaving: boolean;
  land: Tween;
  /** Spring state while landing: g eases toward 1, the dot springs after g. */
  goal: number;
  spring: Spring;
  landStart: number;
  /** A landing dot that is not part of the next glyph keeps moving until this time, then leaves. */
  leaveAt: number;
}

function landValue(d: DotResult, now: number) {
  return d.landing || d.leaving ? d.spring.x : tweenAt(d.land, now);
}

// ---------------------------------------------------------------- engine

export interface Engine {
  readonly values: Float64Array;
  /** Horizontal shake of the whole grid in viewBox units, or null when the grid is at rest. */
  shake: number | null;
  set(input: EngineInput, now: number): void;
  /** Advances to `now` (ms). Returns false once nothing will change until the next input. */
  frame(now: number): boolean;
}

export function createEngine(initial: EngineInput, nowMs: number): Engine {
  let input = initial;
  // Engine time runs with the frames and skips gaps (offscreen, hidden tab), so every motion resumes
  // where it left off. `lastReal` is the page time of the last frame.
  let lastReal = nowMs / 1000;
  let clock = lastReal;
  const engineTime = (realMs: number) => clock + Math.min(0.064, Math.max(0, realMs / 1000 - lastReal));
  let clockStart = clock;
  let errorAt = Infinity;
  const pattern = new Float64Array(DOT_COUNT);
  const glow = new Float64Array(DOT_COUNT);
  const values = new Float64Array(DOT_COUNT);
  const blend: Spring = { x: 0, v: 0 };
  const shown: Spring = { x: 0, v: 0 };
  const dots: DotResult[] = Array.from({ length: DOT_COUNT }, () => ({
    hide: { from: 0, to: 0, start: 0, dur: 1 },
    landing: false,
    leaving: false,
    land: { from: 0, to: 0, start: 0, dur: 1 },
    goal: 0,
    spring: { x: 0, v: 0 },
    landStart: 0,
    leaveAt: Infinity,
  }));

  function resolveTo(state: "success" | "error", now: number, reduced: boolean) {
    const index = state === "error" ? CROSS_INDEX : CHECK_INDEX;
    dots.forEach((d, i) => {
      const member = index[i] >= 0;
      const start = reduced ? now : now + (member ? TUNING.resolveDelay + TUNING.strokeStep * index[i] : (TUNING.fadeSpread * RHO[i]) / RHO_MAX);
      retarget(d.hide, 1, start, reduced, now);
      const current = landValue(d, now);
      d.leaveAt = Infinity;
      if (member && !reduced) {
        if (!d.landing) {
          d.spring = { x: current, v: d.leaving ? d.spring.v : 0 };
          d.goal = current;
          d.landing = true;
          d.leaving = false;
        }
        d.landStart = start;
      } else if (d.landing && !reduced) {
        d.leaveAt = start;
      } else if (!d.leaving || reduced) {
        d.landing = false;
        d.leaving = false;
        d.land = { from: current, to: current, start: now, dur: 1 };
        retarget(d.land, member ? 1 : 0, start, reduced, now);
      }
    });
  }

  function release(now: number, reduced: boolean) {
    dots.forEach((d) => {
      leave(d, now, reduced);
      retarget(d.hide, 0, now, reduced, now);
    });
  }

  /** Starts a dot back out of the glyph: a spring that may dip past zero, or a quick approach when reduced. */
  function leave(d: DotResult, now: number, reduced: boolean) {
    const current = landValue(d, now);
    d.leaveAt = Infinity;
    if (reduced) {
      d.landing = false;
      d.leaving = false;
      d.land = { from: current, to: current, start: now, dur: 1 };
      retarget(d.land, 0, now, true, now);
    } else {
      d.spring = { x: current, v: d.landing || d.leaving ? d.spring.v : 0 };
      d.landing = false;
      d.leaving = true;
    }
  }

  const engine: Engine = {
    values,
    shake: null,
    set(next, atMs) {
      const prev = input;
      input = next;
      const at = engineTime(atMs);
      if (next.state === prev.state && next.variant === prev.variant && next.reduced === prev.reduced) return;
      // A new state or variant restarts the pattern clock; every dot carries on from where it is.
      clockStart = at;
      if (next.state === prev.state && next.reduced === prev.reduced) return;
      if (next.state === "loading") release(at, next.reduced);
      else resolveTo(next.state, at, next.reduced);
      errorAt = next.state === "error" && !next.reduced ? at + TUNING.shakeDelay : Infinity;
    },
    frame(nowMs) {
      const now = engineTime(nowMs);
      const dt = now - clock;
      clock = now;
      lastReal = nowMs / 1000;
      const t = now - clockStart;
      const { variant, state, progress, reduced } = input;

      // Pattern; under reduced motion one pose whose whole grid breathes.
      let breath = 1;
      if (reduced) {
        writeStill(variant, pattern);
        breath = 1 - TUNING.breathDepth * (1 - Math.cos((2 * Math.PI * t) / TUNING.breathPeriod));
      } else {
        writePattern(variant, t, pattern);
        if (variant === "scan") {
          const keep = Math.exp(-SCAN_DECAY * dt);
          for (let i = 0; i < DOT_COUNT; i++) pattern[i] = glow[i] = Math.max(pattern[i], glow[i] * keep);
        }
      }

      // Pattern hands off to the progress fill on one spring; displayed progress follows on another.
      const hasProgress = progress !== undefined;
      if (reduced) {
        ease(blend, hasProgress ? 1 : 0, TUNING.reducedRate, dt);
        ease(shown, (progress ?? 0) * DOT_COUNT, TUNING.reducedRate, dt);
      } else {
        critical(blend, hasProgress ? 1 : 0, TUNING.blendOmega, dt);
        critical(shown, (progress ?? 0) * DOT_COUNT, TUNING.progressOmega, dt);
      }
      const rank = RANKS.get(variant)!;
      const w = clamp01(blend.x);

      let busy = state === "loading" || !settled(blend, hasProgress ? 1 : 0) || !settled(shown, (progress ?? 0) * DOT_COUNT);
      for (let i = 0; i < DOT_COUNT; i++) {
        const p = pattern[i];
        let base = p;
        if (w > 0) {
          const s = shown.x - rank[i];
          const amount = clamp01(s);
          const lead = TUNING.leadGain * Math.exp(-(((s - TUNING.leadCenter) / TUNING.leadWidth) ** 2)) * clamp01(s * 4);
          base = p + (TUNING.fillLevel * amount + lead + (1 - amount) * TUNING.trace * p - p) * w;
        }
        base *= breath;

        const d = dots[i];
        if (d.landing && now >= d.leaveAt) leave(d, now, false);
        if (d.leaving) {
          damped(d.spring, 0, TUNING.releaseStiffness, TUNING.releaseDamping, dt);
          if (!settled(d.spring, 0)) busy = true;
        }
        if (d.landing) {
          if (now >= d.landStart) {
            const onset = state === "error" ? TUNING.crossOnset : TUNING.checkOnset;
            d.goal += (1 - d.goal) * (1 - Math.exp(-onset * Math.max(0, Math.min(dt, now - d.landStart))));
            if (state === "error") damped(d.spring, d.goal, TUNING.crossStiffness, TUNING.crossDamping, dt);
            else damped(d.spring, d.goal, TUNING.checkStiffness, TUNING.checkDamping, dt);
          }
          if (now < d.landStart || !settled(d.spring, 1) || d.goal < 0.9995) busy = true;
        } else if (!d.leaving && now < tweenEnd(d.land)) busy = true;
        if (now < tweenEnd(d.hide)) busy = true;

        const land = landValue(d, now);
        values[i] = Math.max(0, base * (1 - tweenAt(d.hide, now)) * (1 - land) + land);
      }

      // The cross lands with a short damped horizontal shake.
      const st = now - errorAt;
      if (state === "error" && st > 0) {
        engine.shake = st < 1 ? TUNING.shakeAmp * Math.exp(-TUNING.shakeDecay * st) * Math.sin(TUNING.shakeFreq * st) : 0;
        if (st < 1) busy = true;
      } else {
        engine.shake = state === "error" && Number.isFinite(errorAt) ? 0 : null;
        if (state === "error" && st <= 0) busy = true;
      }
      return busy;
    },
  };
  return engine;
}
