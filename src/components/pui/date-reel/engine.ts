import type { Reel } from "./reels";

/**
 * Spins every reel from one requestAnimationFrame loop and writes transforms, opacity and text straight to recycled
 * nodes. Positions are in entries: 9.4 means four tenths of the way from the 10th entry to the 11th. Constants were
 * fitted to per-frame traces of the original.
 */
const STEP_OMEGA = 17.5; // keys, taps, wheel and a released drag: critically damped
const PICK_OMEGA = 12.8; // quick picks and outside value changes
const GLIDE_TAU = 1 / 3; // a flick decays by e every third of a second
const INTRO_HANDOFF_OMEGA = 8;
const PICK_STAGGER = 58;
const INTRO_STAGGER = 70;
/** The intro starts each reel this many entries early (the last reels start from their other end). */
const INTRO_OFFSETS = [6, 7, 9, 9];
const ANGLE = (20 * Math.PI) / 180;
const SLOTS = 11;
const HALF = (SLOTS - 1) / 2;
const RUBBER = 0.55;
const RUBBER_SPAN = 2.4;
const WHEEL_GAIN = 0.7;

type Motion = "rest" | "spring" | "glide" | "drag";

interface Wheel {
  reel: Reel;
  pos: number;
  v: number;
  target: number;
  motion: Motion;
  omega: number;
  /** Spring that takes the last half row of a glide. */
  handoff: number;
  tau: number;
  /** A staggered spin holds still until this time. */
  start: number;
  /** A spin to a picked value shows its destination in the summary at once. */
  showTarget: boolean;
  drag: { y: number; pos: number; samples: [number, number][] } | null;
  wheel: { base: number; rows: number; at: number } | null;
  texts: string[];
  dims: boolean[];
  drawn: number;
}

const mod = (a: number, n: number) => ((a % n) + n) % n;
const rubber = (x: number) => (1 - 1 / ((x * RUBBER) / RUBBER_SPAN + 1)) * RUBBER_SPAN;

export interface EngineHooks {
  /** The entry each reel shows in the lens changed; the summary follows. */
  onShown: (shown: number[]) => void;
  /** Every reel came to rest on these entries. */
  onRest: (indices: number[]) => void;
  /** Whether an entry is drawn dimmed (a day that does not exist in the shown month). */
  dim?: (reel: number, entry: number, shown: number[]) => boolean;
}

export class ReelEngine {
  private wheels: Wheel[] = [];
  /** Recycled nodes per reel, attached by the drums before the reels are known. */
  private nodes: { drum: HTMLElement[]; lens: HTMLElement[] }[] = [];
  private raf = 0;
  private last = 0;
  private row = 42;
  private visible = true;
  private moving = false;
  private shownKey = "";
  /** Reduced motion or paused: every change lands at once. */
  instant = false;
  speed = 1;

  private hooks: EngineHooks;
  constructor(hooks: EngineHooks) {
    this.hooks = hooks;
  }

  setHooks(hooks: EngineHooks) {
    this.hooks = hooks;
  }

  setReels(reels: Reel[], indices: number[]) {
    this.wheels = reels.map((reel, i) => {
      const w: Wheel = {
        reel,
        pos: indices[i],
        v: 0,
        target: indices[i],
        motion: "rest",
        omega: STEP_OMEGA,
        handoff: STEP_OMEGA,
        tau: GLIDE_TAU,
        start: 0,
        showTarget: false,
        drag: null,
        wheel: null,
        texts: [],
        dims: [],
        drawn: NaN,
      };
      return w;
    });
    this.shownKey = "";
    this.draw(true);
  }

  attach(i: number, drum: HTMLElement[], lens: HTMLElement[]) {
    this.nodes[i] = { drum, lens };
    const w = this.wheels[i];
    if (!w) return;
    w.texts = [];
    w.dims = [];
    w.drawn = NaN;
    this.drawWheel(i, true);
  }

  setRow(row: number) {
    if (!row || row === this.row) return;
    this.row = row;
    this.draw(true);
  }

  setVisible(visible: boolean) {
    this.visible = visible;
    if (visible && this.moving) this.kick();
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  /** The entry a reel is headed for, within its range. */
  index(i: number) {
    const w = this.wheels[i];
    return this.clampIndex(w, Math.round(w.target));
  }

  indices() {
    return this.wheels.map((_, i) => this.index(i));
  }

  get resting() {
    return this.wheels.every((w) => w.motion === "rest");
  }

  /** Snap every reel to these entries. */
  place(indices: number[]) {
    this.wheels.forEach((w, i) => {
      w.pos = w.target = indices[i];
      w.v = 0;
      w.motion = "rest";
      w.drag = null;
      w.showTarget = false;
    });
    this.draw(true);
  }

  /** Spin every reel to these entries, the short way round, one after another. */
  spinTo(indices: number[]) {
    const now = performance.now();
    let k = 0;
    this.wheels.forEach((w, i) => {
      const to = this.nearest(w, indices[i]);
      if (to === w.target && w.motion === "rest") return;
      w.target = to;
      w.omega = PICK_OMEGA;
      w.showTarget = true;
      w.drag = null;
      w.start = now + PICK_STAGGER * i;
      w.motion = "spring";
      k++;
    });
    if (k) this.run();
  }

  /** Turn by a number of entries, adding to any spin already under way. */
  step(i: number, delta: number) {
    const w = this.wheels[i];
    this.aim(w, this.clampTarget(w, Math.round(w.target) + delta));
  }

  /** Spin to one entry, the short way round. */
  jump(i: number, index: number) {
    const w = this.wheels[i];
    this.aim(w, this.nearest(w, index));
  }

  /** A tap on a drawn entry, this many rows from the lens. */
  tap(i: number, rows: number) {
    const w = this.wheels[i];
    this.aim(w, this.clampTarget(w, Math.round(w.pos + rows)));
  }

  wheelBy(i: number, deltaPx: number) {
    const w = this.wheels[i];
    const now = performance.now();
    if (!w.wheel || now - w.wheel.at > 200) w.wheel = { base: Math.round(w.target), rows: 0, at: now };
    w.wheel.rows += (deltaPx * WHEEL_GAIN) / this.row;
    w.wheel.at = now;
    this.aim(w, this.clampTarget(w, w.wheel.base + Math.round(w.wheel.rows)));
  }

  pointerDown(i: number, y: number, t: number) {
    const w = this.wheels[i];
    w.drag = { y, pos: w.pos, samples: [[t, w.pos]] };
    w.motion = "drag";
    w.v = 0;
    w.showTarget = false;
    this.run();
  }

  pointerMove(i: number, y: number, t: number) {
    const w = this.wheels[i];
    if (!w.drag) return;
    const raw = w.drag.pos + (w.drag.y - y) / this.row;
    w.pos = this.rubberband(w, raw);
    w.drag.samples.push([t, w.pos]);
    while (w.drag.samples.length > 2 && t - w.drag.samples[0][0] > 100) w.drag.samples.shift();
    this.run();
  }

  /** Release: a flick glides on its velocity and lands on an entry; a slow release settles on the nearest one. */
  pointerUp(i: number, t: number) {
    const w = this.wheels[i];
    if (!w.drag) return;
    const s = w.drag.samples;
    const [t0, p0] = s[0];
    const [t1, p1] = s[s.length - 1];
    // Velocity over the last 100ms of movement; a pause before letting go means no flick.
    const v = t - t1 < 60 && t1 > t0 ? ((p1 - p0) / (t1 - t0)) * 1000 : 0;
    w.drag = null;
    const inRange = w.reel.cyclic || (w.pos >= 0 && w.pos <= w.reel.count - 1);
    const target = this.clampTarget(w, Math.round(w.pos + v * GLIDE_TAU));
    const dist = target - w.pos;
    if (!this.instant && inRange && Math.abs(v) > 0.5 && Math.sign(dist) === Math.sign(v) && Math.abs(dist) > 0.5) {
      w.v = v;
      w.target = target;
      w.tau = Math.min(1, Math.max(0.05, dist / v));
      w.handoff = STEP_OMEGA;
      w.motion = "glide";
      w.start = 0;
      this.run();
      return;
    }
    w.v = inRange ? v : 0;
    this.aim(w, this.clampTarget(w, Math.round(w.pos)));
  }

  /** Spin every reel into place from a little way off, one after another. */
  intro(indices: number[]) {
    if (this.instant) return;
    const now = performance.now();
    this.wheels.forEach((w, i) => {
      const off = INTRO_OFFSETS[Math.min(i, INTRO_OFFSETS.length - 1)];
      const value = indices[i];
      let from = value - off;
      if (!w.reel.cyclic) {
        from = Math.max(0, from);
        if (from === value) from = value === w.reel.count - 1 ? 0 : w.reel.count - 1;
      }
      w.pos = from;
      w.target = value;
      w.v = 0;
      w.tau = GLIDE_TAU;
      w.handoff = INTRO_HANDOFF_OMEGA;
      w.motion = "glide";
      w.start = now + INTRO_STAGGER * i;
      w.showTarget = true;
    });
    this.draw(true);
    this.run();
  }

  private aim(w: Wheel, target: number) {
    w.target = target;
    w.omega = STEP_OMEGA;
    w.drag = null;
    w.start = 0;
    w.showTarget = false;
    if (this.instant) {
      w.pos = target;
      w.v = 0;
      w.motion = "rest";
      this.draw(false);
      this.settle();
      return;
    }
    w.motion = "spring";
    this.run();
  }

  private clampIndex(w: Wheel, e: number) {
    return w.reel.cyclic ? mod(e, w.reel.count) : Math.min(w.reel.count - 1, Math.max(0, e));
  }

  private clampTarget(w: Wheel, e: number) {
    return w.reel.cyclic ? e : Math.min(w.reel.count - 1, Math.max(0, e));
  }

  /** The representative of an entry nearest the reel's course: the short way round on a cyclic reel. */
  private nearest(w: Wheel, index: number) {
    if (!w.reel.cyclic) return this.clampTarget(w, index);
    const n = w.reel.count;
    const from = Math.round(w.target);
    let d = mod(index - from, n);
    if (d > n / 2) d -= n;
    return from + d;
  }

  private rubberband(w: Wheel, raw: number) {
    if (w.reel.cyclic) return raw;
    const last = w.reel.count - 1;
    if (raw < 0) return -rubber(-raw);
    if (raw > last) return last + rubber(raw - last);
    return raw;
  }

  private run() {
    this.moving = true;
    if (this.instant) {
      this.wheels.forEach((w) => {
        if (w.motion === "spring" || w.motion === "glide") {
          w.pos = w.target;
          w.v = 0;
          w.motion = "rest";
        }
      });
      this.draw(false);
      if (this.resting) this.settle();
      return;
    }
    this.kick();
  }

  private kick() {
    if (this.raf || !this.visible) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(0.064, Math.max(0, (now - this.last) / 1000)) * this.speed;
    this.last = now;
    for (const w of this.wheels) this.advance(w, dt, now);
    this.draw(false);
    if (this.resting) {
      this.settle();
      return;
    }
    if (this.visible) this.kick();
  };

  private advance(w: Wheel, dt: number, now: number) {
    if (w.motion === "rest" || w.motion === "drag" || now < w.start) return;
    if (w.motion === "glide") {
      const left = (w.target - w.pos) * Math.exp(-dt / w.tau);
      w.pos = w.target - left;
      w.v = left / w.tau;
      if (Math.abs(left) < 0.5) {
        w.motion = "spring";
        w.omega = w.handoff;
      }
      return;
    }
    // Critically damped spring, solved exactly.
    const x0 = w.pos - w.target;
    const e = Math.exp(-w.omega * dt);
    const b = w.v + w.omega * x0;
    const x = (x0 + b * dt) * e;
    w.v = (w.v - w.omega * b * dt) * e;
    w.pos = w.target + x;
    if (Math.abs(x) < 0.001 && Math.abs(w.v) < 0.01) {
      w.pos = w.target;
      w.v = 0;
      w.motion = "rest";
    }
  }

  /** All reels are still: fold cyclic positions back into range and report where they landed. */
  private settle() {
    this.moving = false;
    for (const w of this.wheels) {
      w.showTarget = false;
      if (w.reel.cyclic) {
        const k = Math.floor(w.target / w.reel.count) * w.reel.count;
        w.target -= k;
        w.pos -= k;
        w.drawn = NaN;
      }
    }
    this.draw(true);
    this.hooks.onRest(this.indices());
  }

  private shown() {
    return this.wheels.map((w) => this.clampIndex(w, Math.round(w.showTarget ? w.target : w.pos)));
  }

  private draw(force: boolean) {
    const shown = this.shown();
    const key = shown.join(",");
    const shownChanged = key !== this.shownKey;
    this.wheels.forEach((_, i) => this.drawWheel(i, force || shownChanged, shown));
    if (shownChanged) {
      this.shownKey = key;
      this.hooks.onShown(shown);
    }
  }

  private drawWheel(i: number, force: boolean, shown = this.shown()) {
    const w = this.wheels[i];
    const nodes = this.nodes[i];
    if (!w || !nodes) return;
    if (!force && w.pos === w.drawn) return;
    w.drawn = w.pos;
    const R = this.row / (2 * Math.sin(ANGLE / 2));
    const P = 4 * R;
    const center = Math.round(w.pos);
    for (let k = -HALF; k <= HALF; k++) {
      const e = center + k;
      const slot = mod(e, SLOTS);
      const drum = nodes.drum[slot];
      const lens = nodes.lens[slot];
      if (!drum || !lens) continue;
      const inRange = w.reel.cyclic || (e >= 0 && e < w.reel.count);
      const text = inRange ? w.reel.text(this.clampIndex(w, e)) : "";
      if (w.texts[slot] !== text) {
        w.texts[slot] = text;
        drum.textContent = text;
        lens.textContent = text;
      }
      const dim = inRange && !!this.hooks.dim?.(i, this.clampIndex(w, e), shown);
      if (w.dims[slot] !== dim) {
        w.dims[slot] = dim;
        drum.toggleAttribute("data-dim", dim);
        lens.toggleAttribute("data-dim", dim);
      }
      const theta = (e - w.pos) * ANGLE;
      if (Math.abs(theta) >= Math.PI / 2) {
        drum.style.opacity = "0";
        lens.style.opacity = "0";
        continue;
      }
      const cos = Math.cos(theta);
      const sx = P / (P + R * (1 - cos));
      const transform = `translate3d(0px, ${+(R * Math.sin(theta)).toFixed(2)}px, 0px) scale(${+sx.toFixed(4)}, ${+(cos * sx).toFixed(4)})`;
      drum.style.transform = transform;
      lens.style.transform = transform;
      drum.style.opacity = String(+Math.pow(cos, 1.5).toFixed(3));
      lens.style.opacity = "1";
    }
  }
}
