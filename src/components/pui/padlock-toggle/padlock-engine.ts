/**
 * The padlock's moving parts. One requestAnimationFrame loop steps every part as a spring at 240 Hz and writes
 * transforms and opacity straight to the DOM through a cache that skips unchanged values. Locking is choreographed
 * by the physics: the shackle rests on the body until its short leg swings into line, drops, and its impact on
 * the floor dips the body, nods the lock and lights the keyhole. Every constant is fitted to per-frame traces of
 * the original.
 */
import { Spring } from "../lib/spring";

const DT = 1 / 240;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const deg = Math.PI / 180;
const outCubic = (t: number) => 1 - (1 - clamp(t)) ** 3;
const easeOut = (t: number) => {
  // cubic-bezier(0, 0, 0.58, 1)
  const x = clamp(t);
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const s = (lo + hi) / 2;
    const xs = 3 * (1 - s) * s * s * 0.58 + s ** 3;
    if (xs < x) lo = s;
    else hi = s;
  }
  const s = (lo + hi) / 2;
  return 3 * (1 - s) * s * s + s ** 3;
};

/** Shackle height in % of its own box: open, and the collar it clacks against on the way out. */
export const OPEN_Y = -19.643;
const COLLAR_Y = -24.83;
export const OPEN_SWIVEL = -36;
export const OPEN_LEAN = -7;
/** The short leg lines up with its hole inside this swivel angle. */
const ALIGN = 5;

/** Every padlock spring rests within 0.001 of its target, moving slower than 0.01 a second. */
const REST = { eps: 0.001, restSpeed: 0.01 };

export interface Pointer {
  /** Pointer position across the pad, 0..1. */
  x: number;
  y: number;
}

type Parts = Record<"rig" | "floor" | "lock" | "top" | "ao" | "shackle" | "shade" | "spec" | "front" | "spill" | "glow" | "bloom" | "ring" | "sheen" | "sweep", HTMLElement | SVGElement>;

export class PadlockEngine {
  private parts: Parts | null = null;
  private cache = new Map<string, string>();
  private raf = 0;
  private last = 0;
  private time = Math.random() * 40;
  private visible = true;

  locked = false;
  reduced = false;
  hover: Pointer | null = null;
  focused = false;
  pressed = false;
  /** While dragging: where the finger wants the shackle, in % of its box. */
  drag: number | null = null;

  y = new Spring(OPEN_Y, { stiffness: 430, damping: 15.8, ...REST });
  swivel = new Spring(OPEN_SWIVEL, { stiffness: 620, damping: 34, ...REST });
  lean = new Spring(OPEN_LEAN, { stiffness: 217, damping: 8.5, ...REST });
  dip = new Spring(0, { stiffness: 560, damping: 17, ...REST });
  squash = new Spring(0, { stiffness: 900, damping: 22, ...REST });
  nod = new Spring(0, { stiffness: 129, damping: 11, ...REST });
  tiltX = new Spring(0, { stiffness: 143, damping: 18.1, ...REST });
  tiltY = new Spring(0, { stiffness: 143, damping: 18.1, ...REST });
  press = new Spring(1, { stiffness: 900, damping: 60, ...REST });
  glow = new Spring(0, { stiffness: 121, damping: 22, ...REST });
  spill = new Spring(0, { stiffness: 121, damping: 22, ...REST });
  bloom = new Spring(0, { stiffness: 121, damping: 22, ...REST });
  sheenX = new Spring(63.636, { stiffness: 77, damping: 14.6, ...REST });
  sheenO = new Spring(0.42, { stiffness: 36.4, damping: 11.9, ...REST });

  /** One drag asks for one change. */
  requested = false;
  private swivelAt = 0;
  private leanAt = 0;
  private igniteAt = -9;
  private landed = true;
  private lastRest = 0;
  private lit = false;
  private collared = true;

  /** The shackle landed in the body (true) or hit its collar on the way out (false). */
  onSnap: (locked: boolean) => void = () => {};
  /** A drag asked to lock or unlock. */
  onRequest: (locked: boolean) => void = () => {};

  attach(root: HTMLElement) {
    const get = (n: string) => root.querySelector<HTMLElement>(`[data-n="${n}"]`)!;
    this.parts = Object.fromEntries(["rig", "floor", "lock", "top", "ao", "shackle", "shade", "spec", "front", "spill", "glow", "bloom", "ring", "sheen", "sweep"].map((n) => [n, get(n)])) as Parts;
    this.cache.clear();
  }

  detach() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.parts = null;
  }

  setVisible(v: boolean) {
    this.visible = v;
    if (v) this.kick();
  }

  /** Snaps every part to the resting pose of a state, for first paint and reduced motion. */
  pose(locked: boolean) {
    this.locked = locked;
    this.y.x = this.y.target = locked ? 0 : OPEN_Y;
    this.swivel.x = this.swivel.target = locked ? 0 : OPEN_SWIVEL;
    this.lean.x = this.lean.target = locked ? 0 : OPEN_LEAN;
    for (const s of [this.y, this.swivel, this.lean, this.dip, this.squash, this.nod, this.tiltX, this.tiltY]) s.v = 0;
    for (const [s, v] of [[this.glow, 0.9], [this.spill, 0.6], [this.bloom, 0.48]] as const) {
      s.x = s.target = locked ? v : 0;
      s.v = 0;
    }
    this.landed = this.collared = true;
    this.igniteAt = -9;
    this.write(true);
  }

  setLocked(locked: boolean) {
    if (locked === this.locked) return;
    this.locked = locked;
    if (this.reduced) return this.pose(locked);
    const now = this.time;
    if (locked) {
      this.landed = false;
      this.swivel.tune({ stiffness: 620, damping: 34 });
      this.lean.tune({ stiffness: 217, damping: 8.5 });
      this.swivelAt = now;
      this.leanAt = now + 0.05;
    } else {
      this.collared = false;
      this.y.v = -295;
      this.dip.v += 12.5;
      this.squash.v += 0.6;
      this.swivel.tune({ stiffness: 206, damping: 13.8 });
      this.lean.tune({ stiffness: 127, damping: 7.5 });
      this.swivelAt = now + 0.035;
      this.leanAt = now + 0.06;
      for (const s of [this.glow, this.spill, this.bloom]) s.tune({ stiffness: 121, damping: 22 });
      this.igniteAt = -9;
    }
    this.sheenX.x = 247;
    this.sheenX.v = 0;
    this.catchUp();
    this.kick();
  }

  /** Steps from the last frame to now, so a change shows in the very next paint. */
  private catchUp() {
    if (!this.raf || !this.last) return;
    const now = performance.now();
    for (let left = clamp((now - this.last) / 1000, 0, 1 / 30); left > 1e-9; left -= DT) this.step(Math.min(DT, left));
    this.last = now;
    this.write(false);
  }

  /** Presses the padlock down (a held Space or pointer); the leg starts to turn a beat later. */
  setPressed(pressed: boolean) {
    if (pressed === this.pressed) return;
    this.pressed = pressed;
    if (pressed) {
      this.swivelAt = Math.max(this.swivelAt, this.time + 0.06);
      this.leanAt = Math.max(this.leanAt, this.time + 0.1);
    }
    this.kick();
  }

  kick() {
    if (this.reduced || !this.parts) return this.write(true);
    if (!this.raf && this.visible) {
      this.last = 0;
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  private frame = (ts: number) => {
    this.raf = 0;
    if (!this.parts || !this.visible) return;
    const dt = this.last ? clamp((ts - this.last) / 1000, 0, 0.05) : 1 / 60;
    this.last = Math.max(ts, this.last);
    for (let left = dt; left > 1e-9; left -= DT) this.step(Math.min(DT, left));
    this.write(false);
    this.raf = requestAnimationFrame(this.frame);
  };

  /** Where the short leg rests on the top plate while it is out of line with its hole. */
  private rest() {
    return -12.87 - 7.1 * Math.sin(Math.abs(this.swivel.x) * deg) + 0.22 * this.lean.x;
  }

  private step(h: number) {
    const t = (this.time += h);
    const open = !this.locked;
    // Targets: the shackle's swivel and lean follow a beat after the request; a press or drag turns the leg
    // toward its hole in proportion to how far the shackle is pushed down.
    const push = this.drag !== null ? clamp(this.drag / OPEN_Y) : this.pressed && open ? 0.78 : 1;
    if (t >= this.swivelAt) this.swivel.target = open ? OPEN_SWIVEL * push : 0;
    if (t >= this.leanAt) this.lean.target = open ? (this.pressed || this.drag !== null ? -4 : OPEN_LEAN) : 0;
    this.y.target = open && !this.pressed && this.drag === null ? OPEN_Y : 0;

    for (const s of [this.swivel, this.lean, this.dip, this.squash, this.nod, this.press, this.sheenX, this.sheenO, this.tiltX, this.tiltY, this.glow, this.spill, this.bloom]) s.step(h);

    // Shackle height: the finger (one to one while open; a little give against the latch while locked), or the
    // spring, then the body, the collar and the floor.
    const aligned = Math.abs(this.swivel.x) < ALIGN;
    // Once the leg is in line, the latch pulls a locking shackle in harder than its spring alone.
    this.y.tune({ stiffness: this.locked && aligned ? 900 : 430, damping: 15.8 });
    if (this.drag !== null) {
      this.y.x = open ? clamp(this.drag, COLLAR_Y, 0) : clamp(this.drag * 0.25, -2.5, 0);
      this.y.v = 0;
    } else this.y.step(h);
    const rest = this.rest();
    if (!aligned && this.y.x > rest) {
      // Resting on the top plate: the shackle rides the contact point as the leg turns.
      this.y.x = rest;
      this.y.v = Math.min(this.y.v, (rest - this.lastRest) / h);
    }
    this.lastRest = rest;
    if (this.y.x < COLLAR_Y) {
      this.y.x = COLLAR_Y;
      this.y.v = -this.y.v * 0.14;
      if (!this.collared) {
        this.collared = true;
        this.onSnap(false);
      }
    }
    if (this.y.x > 0) {
      this.y.x = 0;
      this.y.v = 0;
      if (!this.landed && this.locked) this.land();
    }
    if (this.drag !== null && !this.requested) {
      if (open && aligned && this.drag > -2) this.request(true);
      if (!open && this.drag < -8) this.request(false);
    }

    // Idle life and hover: drift or tilt toward the pointer; the streak wanders or follows the pointer.
    const p = this.hover;
    this.tiltX.target = p ? (0.5 - p.y) * 10.6 : 0.8 * Math.sin(0.31 * t);
    this.tiltY.target = p ? (p.x - 0.5) * 16 : 1.4 * Math.sin(0.45 * t);
    this.sheenX.target = p ? 63.636 + 282 * (p.x - 0.5) : 63.636 + 79 * Math.sin(0.387 * t);
    const lit = p !== null || this.focused;
    // The streak lets go of its brightness with a flick when the pointer leaves.
    if (this.lit && !lit) this.sheenO.v -= 3.5;
    this.lit = lit;
    this.sheenO.target = lit ? 1 : 0.42;
    this.sheenO.tune({ stiffness: lit ? 390 : 36.4, damping: lit ? 70 : 11.9 });
    this.press.target = this.pressed || this.drag !== null ? 0.97 : 1;
    this.press.tune({ stiffness: this.pressed ? 3025 : 900, damping: this.pressed ? 110 : 60 });

    if (this.locked && this.landed) {
      const breath = Math.sin(1.4 * t);
      const igniting = t - this.igniteAt < 0.6;
      this.glow.target = igniting ? 1.3 : 0.9 + 0.1 * breath;
      this.spill.target = 0.6 + 0.08 * breath;
      this.bloom.target = 0.48 + 0.1 * breath;
    } else for (const s of [this.glow, this.spill, this.bloom]) s.target = 0;
  }

  private request(locked: boolean) {
    this.requested = true;
    this.drag = null;
    this.onRequest(locked);
  }

  /** The shackle hits the floor of the body. */
  private land() {
    this.landed = true;
    this.dip.v += 22.9;
    this.squash.v -= 0.6;
    this.nod.v -= 9;
    this.igniteAt = this.time;
    Object.assign(this.glow, { x: 0.29, v: 0 });
    Object.assign(this.spill, { x: 0.313, v: 4.8 });
    Object.assign(this.bloom, { x: 0.5, v: 4.2 });
    this.glow.tune({ stiffness: 392, damping: 51 });
    this.spill.tune({ stiffness: 105, damping: 11.7 });
    this.bloom.tune({ stiffness: 64.7, damping: 11.7 });
    this.onSnap(true);
  }

  private set(el: HTMLElement | SVGElement, prop: "transform" | "opacity", value: string) {
    const key = `${el.dataset.n}.${prop}`;
    if (this.cache.get(key) === value) return;
    this.cache.set(key, value);
    el.style[prop] = value;
  }

  private write(still: boolean) {
    const P = this.parts;
    if (!P) return;
    const t = this.time;
    const y = this.y.x;
    const swivel = this.swivel.x;
    const openness = clamp(-swivel / -OPEN_SWIVEL);
    const sway = still || this.reduced ? 0 : (0.45 * Math.sin(0.77 * t) + 0.8 * Math.sin(1.9 * t)) * clamp(y / OPEN_Y);
    const lean = this.lean.x + sway;
    const rigX = still ? 0 : this.tiltX.x + this.nod.x;
    const rigY = still ? 0 : this.tiltY.x;
    const dip = this.dip.x;
    const q = this.squash.x;

    this.set(P.rig, "transform", `perspective(720px) rotateX(${r3(rigX)}deg) rotateY(${r3(rigY)}deg) scale(${r3(this.press.x)})`);
    this.set(P.floor, "transform", `translate3d(${r3(-0.6 * rigY)}%, 0px, 0px) scale(${r3(1 - 0.0437 * dip)}, ${r3(1 - 0.065 * dip)})`);
    this.set(P.floor, "opacity", String(r3(0.8 + 0.105 * dip)));
    this.set(P.lock, "transform", `translate3d(0px, ${r3(dip)}%, 0px)`);
    const squash = `scale(${r3(1 - 0.45 * q)}, ${r3(1 + q)})`;
    this.set(P.top, "transform", squash);
    this.set(P.front, "transform", squash);
    this.set(P.ao, "opacity", String(r3(clamp(1 + y / 8))));
    this.set(P.shackle, "transform", `translate3d(0px, ${r3(y)}%, 0px) perspective(320px) rotateY(${r3(swivel)}deg) rotate(${r3(lean)}deg)`);
    this.set(P.shade, "opacity", String(r3(0.3 * openness)));
    this.set(P.spec, "transform", `translate3d(${r3(0.0544 * swivel - 0.132 * rigY)}%, ${r3(0.107 * rigX)}%, 0px)`);
    this.set(P.spec, "opacity", String(r3(1 - 0.35 * openness)));

    this.set(P.glow, "opacity", String(r3(clamp(this.glow.x))));
    this.set(P.spill, "opacity", String(r3(clamp(this.spill.x))));
    const fx = still ? 9 : t - this.igniteAt;
    this.set(P.bloom, "opacity", String(r3(clamp(this.bloom.x))));
    this.set(P.bloom, "transform", `scale(${r3(fx < 1.25 ? 1.65 - 0.65 * outCubic(fx / 1.25) : 1)})`);
    this.set(P.ring, "opacity", String(r3(fx < 0.86 ? 0.8 * (1 - easeOut(fx / 0.86)) : 0)));
    this.set(P.ring, "transform", `scale(${r3(fx < 0.83 ? 0.6 + 1.9 * outCubic(fx / 0.83) : 2.5)})`);
    this.set(P.sweep, "opacity", String(r3(fx < 0.75 ? Math.sin((Math.PI * fx) / 0.75) : 0)));
    this.set(P.sweep, "transform", `translate3d(${r3(fx < 0.785 ? -110 + 540 * outCubic(fx / 0.785) : 430)}%, 0px, 0px) skewX(-18deg)`);
    this.set(P.sheen, "transform", `translate3d(${r3(still ? 63.636 : this.sheenX.x)}%, 0px, 0px)`);
    this.set(P.sheen, "opacity", String(r3(still ? 0.42 : this.sheenO.x)));
  }
}
