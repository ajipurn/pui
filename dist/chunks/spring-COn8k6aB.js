const u = 0.004166666666666667, l = (s) => "omega" in s ? [s.omega * s.omega, 2 * (s.zeta ?? 1) * s.omega] : [s.stiffness, s.damping];
class d {
  v = 0;
  target;
  k;
  c;
  eps;
  restSpeed;
  x;
  constructor(t, e) {
    this.x = t, this.target = t, [this.k, this.c] = l(e), this.eps = e.eps ?? 1e-3, this.restSpeed = e.restSpeed ?? this.eps * 10;
  }
  /** Changes the physics mid-flight; position, velocity and target carry over. */
  tune(t) {
    [this.k, this.c] = l(t);
  }
  snap(t = this.target) {
    this.x = this.target = t, this.v = 0;
  }
  /** Advances `dt` seconds (at most 64 ms, so a stalled tab resumes rather than jumps) in 240 Hz substeps. */
  step(t) {
    for (let e = Math.min(t, 0.064); e > 1e-9; e -= u) {
      const i = Math.min(u, e);
      this.v += (-this.k * (this.x - this.target) - this.c * this.v) * i, this.x += this.v * i;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.restSpeed;
  }
}
class k {
  raf = 0;
  last = 0;
  frame;
  constructor(t) {
    this.frame = t;
  }
  get running() {
    return this.raf !== 0;
  }
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = (t) => {
    const e = Math.max(0, (t - this.last) / 1e3);
    this.last = t, this.raf = 0, this.frame(e, t) && (this.raf = requestAnimationFrame(this.run));
  };
}
function S(s, t, e, i) {
  const h = "omega" in e ? e.omega : Math.sqrt(e.stiffness), a = "omega" in e ? e.zeta ?? 1 : e.damping / (2 * h);
  if (a < 1) {
    const r = h * Math.sqrt(1 - a * a), c = Math.exp(-a * h * i), g = (t + a * h * s) / r, x = Math.cos(r * i), M = Math.sin(r * i);
    return [c * (s * x + g * M), c * ((g * r - a * h * s) * x - (s * r + a * h * g) * M)];
  }
  const m = Math.sqrt(Math.max(0, a * a - 1)), n = -h * (a - m), o = -h * (a + m);
  if (n - o < 1e-6) {
    const r = Math.exp(-h * i), c = t + h * s;
    return [r * (s + c * i), r * (c - h * (s + c * i))];
  }
  const p = (t - n * s) / (o - n), f = s - p;
  return [f * Math.exp(n * i) + p * Math.exp(o * i), f * n * Math.exp(n * i) + p * o * Math.exp(o * i)];
}
const v = (s) => Math.abs(s) < 5 ? { delta: 5e-3, speed: 0.01 } : { delta: 0.5, speed: 2 };
class b {
  v = 0;
  target;
  rest = v(0);
  x;
  config;
  constructor(t, e) {
    this.x = t, this.config = e, this.target = t;
  }
  /** Sends the spring to `target`, switching to `config` when one is given. */
  set(t, e = this.config) {
    t !== this.target && (this.rest = v(t - this.x)), this.target = t, this.config = e;
  }
  snap(t = this.target) {
    this.x = this.target = t, this.v = 0;
  }
  step(t) {
    const [e, i] = S(this.x - this.target, this.v, this.config, t);
    this.x = this.target + e, this.v = i, this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) <= this.rest.delta && Math.abs(this.v) <= this.rest.speed;
  }
}
export {
  b as E,
  d as S,
  k as T,
  S as s
};
