/**
 * The arming switch's moving parts. One requestAnimationFrame loop steps every part at 240 Hz and
 * writes transforms, opacity and SVG attributes straight to the DOM through a write cache; it sleeps
 * when everything is at rest. Constants are fitted to the reference drawing's motion.
 */

export type Hue = "amber" | "green" | "red";

/** Lever angles (rotateX) at its two stops, and the cover's open stop, in degrees. */
export const LEVER_SAFE = -122;
export const LEVER_ARMED = -58;
export const COVER_OPEN = 96;

const DT = 1 / 240;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const r2 = (v: number) => Math.round(v * 100) / 100;
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Under-damped jolt: an impulse on the panel's tilt that rings out in about a quarter second. */
class Jolt {
  x = 0;
  v = 0;
  kick(v: number) {
    this.v += v;
  }
  step(h: number) {
    this.v += (-600 * this.x - 20 * this.v) * h;
    this.x += this.v * h;
  }
  get resting() {
    return Math.abs(this.x) < 0.002 && Math.abs(this.v) < 0.02;
  }
}

export interface EngineTargets {
  open: boolean;
  armed: boolean;
  holding: boolean;
  running: boolean;
  /** Which lamp colour shows when the switch is not armed and idle: the result of the last run. */
  result: "none" | "done" | "failed";
  holdMs: number;
  hover: boolean;
  reduced: boolean;
}

export class ArmingEngine {
  private nodes = new Map<string, HTMLElement | SVGElement>();
  private cache = new Map<string, string>();
  private raf = 0;
  private last = 0;
  private visible = true;
  t: EngineTargets = { open: false, armed: false, holding: false, running: false, result: "none", holdMs: 1200, hover: false, reduced: false };

  cover = { a: 0, v: 0, drag: null as number | null, wobbleAt: -9 };
  lever = { a: LEVER_SAFE, v: 0, drag: null as number | null };
  lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  jolt = new Jolt();
  glow: Record<Hue, number> = { amber: 0, green: 0, red: 0 };
  lens = { s: 1, v: 0 };
  ring = { p: 0, rate: 0, opacity: 0, green: 0, greenAt: -9 };
  spin = { a: 0, o: 0 };
  flickerAt = -9;
  completeAt = -9;
  failedAt = -9;
  time = 0;
  /** Called when the hold fills completely; and when a closing cover throws the switch to safe. */
  onComplete: () => void = () => {};
  onCoverThrow: () => void = () => {};

  attach(root: HTMLElement) {
    this.nodes.clear();
    this.cache.clear();
    for (const el of root.querySelectorAll<HTMLElement>("[data-n]")) this.nodes.set(el.dataset.n!, el);
  }

  setVisible(v: boolean) {
    this.visible = v;
    if (v) this.kick();
    else this.stop();
  }

  update(next: Partial<EngineTargets>) {
    const prev = this.t;
    this.t = { ...prev, ...next };
    if (this.t.armed && !prev.armed) this.flickerAt = this.time;
    if (this.t.result === "failed" && prev.result !== "failed") this.failedAt = this.time;
    if (this.t.result === "done" && prev.result !== "done") {
      this.ring.greenAt = this.time;
      this.jolt.kick(-9);
      this.burst("green", 2.05);
      this.sweep();
    }
    if (this.t.reduced) this.settle();
    this.kick();
  }

  /** Reduced motion: every part jumps to its pose for the current targets. */
  settle() {
    const t = this.t;
    this.cover.a = this.cover.drag ?? (t.open ? COVER_OPEN : 0);
    this.cover.v = 0;
    this.lever.a = this.lever.drag ?? (t.armed ? LEVER_ARMED : LEVER_SAFE);
    this.lever.v = 0;
    this.lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    for (const h of ["amber", "green", "red"] as Hue[]) this.glow[h] = this.glowTarget(h);
    this.lens.s = t.holding ? 0.945 : 1;
    this.spin.o = t.running ? 1 : 0;
  }

  setLean(x: number, y: number) {
    if (this.t.reduced) return;
    this.lean.tx = clamp(x, -1, 1);
    this.lean.ty = clamp(y, -1, 1);
    this.kick();
  }

  hop(v = 70) {
    if (this.t.reduced) return;
    this.cover.v += v;
    this.kick();
  }

  burst(hue: "accent" | Hue, scale: number) {
    const el = this.nodes.get(`burst-${hue}`);
    if (!el || this.t.reduced) return;
    el.animate(
      [
        { opacity: 0.9, transform: "scale(1)" },
        { opacity: 0, transform: `scale(${scale})` },
      ],
      { duration: 820, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }

  private sweep() {
    const el = this.nodes.get("sweep");
    if (!el || this.t.reduced) return;
    el.animate(
      [
        { opacity: 0, transform: "translate3d(-40cqw, 0, 0)" },
        { opacity: 0.95, transform: "translate3d(20cqw, 0, 0)", offset: 0.45 },
        { opacity: 0, transform: "translate3d(110cqw, 0, 0)" },
      ],
      { duration: 1050, easing: "cubic-bezier(0.45, 0, 0.55, 1)" },
    );
  }

  kick() {
    if (this.raf || !this.visible) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.tick);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private tick = (now: number) => {
    const dt = this.last ? Math.min(0.064, (now - this.last) / 1000) : 0;
    this.last = now;
    this.raf = 0;
    if (!this.t.reduced) for (let left = dt; left > 1e-9; left -= DT) this.step(Math.min(DT, left));
    else this.stepReduced(dt);
    this.paint();
    if (this.awake()) this.raf = requestAnimationFrame(this.tick);
  };

  private glowTarget(h: Hue) {
    const t = this.t;
    if (h === "amber") {
      if (t.running) return 0.85 + 0.15 * Math.cos((2 * Math.PI * (this.time - this.completeAt)) / 0.63);
      return t.armed && t.result === "none" ? (t.holding ? 1 : 0.9) : 0;
    }
    if (h === "green") return t.result === "done" ? 1 : 0;
    if (t.result !== "failed") return 0;
    const since = this.time - this.failedAt;
    return since < 0.6 ? (Math.floor(since / 0.15) % 2 === 0 ? 1 : 0.15) : 0.9;
  }

  private stepReduced(dt: number) {
    this.time += dt;
    const t = this.t;
    if (t.holding) this.ring.p = Math.min(1, this.ring.p + (dt * 1000) / t.holdMs);
    else if (!t.running && t.result === "none") this.ring.p = 0;
    this.ring.opacity = t.holding || t.result === "done" ? 1 : 0;
    if (this.ring.p >= 1 && t.holding) {
      this.ring.p = 1;
      this.onComplete();
    }
    for (const h of ["amber", "green", "red"] as Hue[]) this.glow[h] = this.glowTarget(h);
    this.spin.o = t.running ? 1 : 0;
  }

  private step(h: number) {
    this.time += h;
    const t = this.t;
    const c = this.cover;

    // Cover: spring loaded into its stops, bounces softly off each and wobbles on its hinge.
    if (c.drag === null) {
      const hover = t.hover && !t.open ? 3 : 0;
      const [k, target, damp] = t.open ? [65.6, 124, 5.34] : hover ? [120, hover, 14] : [34.8, -28.9, 2.78];
      c.v += (k * (target - c.a) - damp * c.v) * h;
      c.a += c.v * h;
      if (c.a > COVER_OPEN) {
        if (c.v > 40) this.landCover(0.226, -6);
        c.a = COVER_OPEN;
        c.v = c.v > 0 ? -c.v * 0.13 : c.v;
      }
      if (c.a < 0) {
        if (c.v < -40) this.landCover(0.4, 17.5);
        c.a = 0;
        c.v = c.v < 0 ? -c.v * 0.12 : c.v;
      }
      if (t.open && Math.abs(c.a - COVER_OPEN) < 0.05 && Math.abs(c.v) < 2) {
        c.a = COVER_OPEN;
        c.v = 0;
      }
      if (!t.open && Math.abs(c.a - hover) < 0.02 && Math.abs(c.v) < 2) {
        c.a = hover;
        c.v = 0;
      }
    } else c.a = c.drag;
    // A closing cover catches the bat and throws it back to safe.
    if (!t.open && t.armed && c.a < 12 && c.drag === null) this.onCoverThrow();

    // Lever: over-centre spring; it leaves the hand fast and slams into the stop.
    const l = this.lever;
    if (l.drag === null) {
      const target = t.armed ? LEVER_ARMED : LEVER_SAFE;
      const dir = Math.sign(target - l.a);
      if (dir !== 0) {
        if (Math.abs(l.v) < 700) l.v = 700 * dir;
        l.v += 15000 * dir * h;
        l.a += l.v * h;
        if ((dir > 0 && l.a >= target) || (dir < 0 && l.a <= target)) {
          l.a = target;
          l.v = 0;
          this.jolt.kick(t.armed ? -15 : 8);
        }
      } else l.v = 0;
    } else l.a = l.drag;

    // Lean toward the pointer on a soft spring.
    const ln = this.lean;
    ln.vx += (30 * (ln.tx - ln.x) - 5.75 * ln.vx) * h;
    ln.vy += (30 * (ln.ty - ln.y) - 5.75 * ln.vy) * h;
    ln.x += ln.vx * h;
    ln.y += ln.vy * h;
    this.jolt.step(h);

    // Hold: the ring's fill rate eases in, then fills over the hold duration; letting go drains it.
    const ring = this.ring;
    if (t.holding) {
      ring.rate += (1000 / t.holdMs - ring.rate) * Math.min(1, h / 0.06);
      ring.p = Math.min(1, ring.p + ring.rate * h);
      ring.opacity += (1 - ring.opacity) * Math.min(1, h / 0.03);
      if (ring.p >= 1) this.complete();
    } else {
      ring.rate = 0;
      if (!t.running && t.result !== "done") {
        ring.p = Math.max(0, ring.p - (2000 / t.holdMs) * h);
        if (ring.p === 0) ring.opacity += (0 - ring.opacity) * Math.min(1, h / 0.11);
      } else if (t.result === "done") {
        const s = this.time - ring.greenAt;
        ring.p = 1;
        ring.opacity = s < 0.5 ? ring.opacity + (1 - ring.opacity) * Math.min(1, h / 0.1) : Math.max(0, 1 - (s - 0.5) / 0.6);
      } else ring.opacity += (0 - ring.opacity) * Math.min(1, h / 0.11);
    }

    // Lamp: every colour channel eases to its target; arming flickers like a filament catching.
    for (const hue of ["amber", "green", "red"] as Hue[]) {
      let target = this.glowTarget(hue);
      if (hue === "amber" && t.armed && !t.running && t.result === "none") {
        const f = this.time - this.flickerAt;
        if (f < 0.35) target = flicker(f);
      }
      const tau = hue === "amber" && target < this.glow.amber && t.result !== "none" ? 0.072 : 0.06;
      this.glow[hue] += (target - this.glow[hue]) * Math.min(1, h / tau);
    }
    this.lens.v += (930 * ((t.holding ? 0.945 : 1) - this.lens.s) - 29.5 * this.lens.v) * h;
    this.lens.s += this.lens.v * h;
    this.spin.o += ((t.running ? 1 : 0) - this.spin.o) * Math.min(1, h / 0.1);
    if (this.spin.o > 0.001) this.spin.a = (this.spin.a + 420 * h) % 360;
  }

  private wobbleAmp = 0;

  private landCover(wobble: number, jolt: number) {
    this.cover.wobbleAt = this.time;
    this.wobbleAmp = wobble;
    this.jolt.kick(jolt);
  }

  private complete() {
    if (this.completeAt > this.time - 0.2) return;
    this.completeAt = this.time;
    this.ring.p = 1;
    this.burst("accent", 1.7);
    this.jolt.kick(-9);
    this.lens.v += 1.2;
    this.onComplete();
  }

  private awake() {
    const t = this.t;
    if (t.reduced) return t.holding;
    const c = this.cover;
    const l = this.lever;
    const coverRest = c.drag === null && c.v === 0 && c.a === (t.open ? COVER_OPEN : t.hover ? 3 : 0) && this.time - c.wobbleAt > 1.5;
    const leverRest = l.drag === null && l.a === (t.armed ? LEVER_ARMED : LEVER_SAFE);
    const leanRest = Math.abs(this.lean.x - this.lean.tx) < 0.001 && Math.abs(this.lean.y - this.lean.ty) < 0.001 && Math.abs(this.lean.vx) + Math.abs(this.lean.vy) < 0.01;
    const glowRest = (["amber", "green", "red"] as Hue[]).every((h) => Math.abs(this.glow[h] - this.glowTarget(h)) < 0.002) && this.time - this.flickerAt > 0.4 && this.time - this.failedAt > 0.7;
    const ringRest = !t.holding && !t.running && (this.ring.opacity < 0.002 || t.result === "done") && (t.result !== "done" || this.time - this.ring.greenAt > 1.2);
    const lensRest = Math.abs(this.lens.s - (t.holding ? 0.945 : 1)) < 0.0005 && Math.abs(this.lens.v) < 0.005;
    return !(coverRest && leverRest && leanRest && glowRest && ringRest && lensRest && this.jolt.resting && !t.running);
  }

  /* ---------- Paint ---------- */

  private set(name: string, prop: string, value: string) {
    const key = `${name}.${prop}`;
    if (this.cache.get(key) === value) return;
    this.cache.set(key, value);
    const el = this.nodes.get(name);
    if (!el) return;
    if (prop === "transform" || prop === "opacity" || prop.startsWith("--")) el.style.setProperty(prop, value);
    else el.setAttribute(prop, value);
  }

  paint() {
    const { lean, cover, lever, glow, ring, t } = this;
    const lx = lean.x;
    const ly = lean.y;
    const jolt = this.jolt.x;
    this.set("rig", "transform", `translate3d(0cqw, ${r3(-jolt * 0.045)}cqw, 0px) rotateX(${r3(6 + 3 * ly + jolt)}deg) rotateY(${r3(-6 + 3 * lx)}deg)`);
    this.set("plate", "--as-lx", lx.toFixed(3));
    this.set("plate", "--as-ly", ly.toFixed(3));
    this.set("streaks", "transform", `translate3d(${r2(-11 * lx)}cqw, 0px, 0px)`);
    this.set("glow", "transform", `translate3d(${r2(-6 * lx)}cqw, ${r2(4 * ly)}cqw, 0px)`);

    // Cover, its glare and the shadow it projects along the light.
    const a = cover.a;
    const ws = this.time - cover.wobbleAt;
    const wob = ws < 1.5 ? this.wobbleAmp * Math.exp(-ws / 0.195) * Math.sin((2 * Math.PI * ws) / 0.27) : 0;
    this.set("cover", "transform", `rotateX(${r3(a)}deg) rotateZ(${r3(wob)}deg)`);
    const ca = Math.cos(rad(a));
    const sa = Math.sin(rad(a));
    const sx = 1.428 + 1.452 * ca + 3.642 * sa;
    const sy = 13.69 + 2.51 * ca - 7.94 * sa;
    this.set("coverShadow", "transform", `translate3d(${r2(sx)}cqw, ${r2(sy)}cqw, 0px) scaleY(${(1.015 * ca + 0.3 * sa).toFixed(4)})`);
    this.set("coverShadow", "opacity", r3(1.034 - 0.228 * ca - 0.564 * sa).toString());
    this.set("coverContact", "opacity", r3(clamp(1 - a / 8.8)).toString());
    this.set("graze", "opacity", r3(0.85 * Math.sin(rad(Math.min(90, a * 1.2)))).toString());
    const bump = Math.pow(Math.max(0, Math.sin((Math.PI * Math.min(a, 64)) / 64)), 0.7);
    this.set("glare", "transform", `translate3d(0px, ${r2(-56 + (128 * a) / COVER_OPEN + 12 * ly)}%, 0px)`);
    this.set("glare", "opacity", r3(0.42 + 0.58 * bump).toString());

    // Lever, its reflected horizon, the ball's highlight and the shadow it casts.
    const la = lever.a;
    const th = la + 90;
    this.set("lever", "transform", `translateZ(1.6cqw) rotateX(${r3(la)}deg)`);
    this.set("ball", "transform", `rotateX(${r3(-la)}deg)`);
    this.set("band", "transform", `translate3d(0px, ${r2(-17 + (34 * (la - LEVER_SAFE)) / (LEVER_ARMED - LEVER_SAFE))}%, 0px)`);
    this.set("ballSpec", "transform", `translate3d(${r3(-0.5 * lx)}cqw, ${r3(-0.3 * (th / 32) - 0.5 * ly)}cqw, 0px)`);
    const vx = 0.272 * Math.cos(rad(th));
    const vy = -1.356 * Math.sin(rad(th)) + 0.458 * Math.cos(rad(th));
    this.set("leverShadow", "transform", `translate3d(32cqw, 34cqw, 0px) rotate(${r2((Math.atan2(vy, vx) * 180) / Math.PI)}deg) scaleX(${Math.hypot(vx, vy).toFixed(4)})`);

    // Lamp.
    for (const hue of ["amber", "green", "red"] as Hue[]) {
      const g = glow[hue];
      this.set(`lit-${hue}`, "opacity", r3(g).toString());
      this.set(`bloom-${hue}`, "opacity", r3(0.95 * g).toString());
      this.set(`spill-${hue}`, "opacity", r3(0.75 * g).toString());
    }
    const g = Math.max(glow.amber, glow.green, glow.red);
    const pop = Math.max(0, 0.12 * Math.exp(-(this.time - this.completeAt) / 0.25));
    this.set("blooms", "transform", `scale(${r3(0.84 + 0.24 * g + (t.holding ? 0.09 * ring.p : 0) + pop)})`);
    this.set("lens", "transform", `scale(${this.lens.s.toFixed(4)})`);
    this.set("ringFill", "stroke-dashoffset", (1 - ring.p).toFixed(4));
    this.set("ringFill", "opacity", r3(ring.opacity).toString());
    this.set("head", "transform", `rotate(${r2(360 * ring.p)}deg)`);
    this.set("head", "opacity", r3(t.holding ? clamp(ring.p * 30) * ring.opacity : 0).toString());
    this.set("spin", "transform", `rotate(${r2(this.spin.a)}deg)`);
    this.set("spin", "opacity", r3(this.spin.o).toString());
  }
}

/** The filament catching: two quick flickers on the way to a steady glow. */
function flicker(s: number) {
  const keys: [number, number][] = [
    [0, 0],
    [0.05, 0.31],
    [0.085, 0.27],
    [0.15, 0.67],
    [0.2, 0.585],
    [0.35, 0.9],
  ];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    const [t0, v0] = keys[i - 1];
    if (s <= t1) return v0 + ((v1 - v0) * (s - t0)) / (t1 - t0);
  }
  return 0.9;
}
