/** A unit-mass spring's stiffness and damping. */
export interface SpringConfig {
  k: number;
  c: number;
}

/** Closed-form step: offset d0 and velocity v0 after t seconds, exact for any frame length. */
export function springStep(d0: number, v0: number, { k, c }: SpringConfig, t: number): [number, number] {
  const w0 = Math.sqrt(k);
  const z = c / (2 * w0);
  if (z < 1) {
    const wd = w0 * Math.sqrt(1 - z * z);
    const e = Math.exp(-z * w0 * t);
    const B = (v0 + z * w0 * d0) / wd;
    const cos = Math.cos(wd * t);
    const sin = Math.sin(wd * t);
    return [e * (d0 * cos + B * sin), e * ((B * wd - z * w0 * d0) * cos - (d0 * wd + z * w0 * B) * sin)];
  }
  const s = Math.sqrt(Math.max(0, z * z - 1));
  const r1 = -w0 * (z - s);
  const r2 = -w0 * (z + s);
  if (r1 - r2 < 1e-6) {
    const e = Math.exp(-w0 * t);
    const B = v0 + w0 * d0;
    return [e * (d0 + B * t), e * (B - w0 * (d0 + B * t))];
  }
  const B = (v0 - r1 * d0) / (r2 - r1);
  const A = d0 - B;
  return [A * Math.exp(r1 * t) + B * Math.exp(r2 * t), A * r1 * Math.exp(r1 * t) + B * r2 * Math.exp(r2 * t)];
}

/** Values chasing their targets on one spring each, stepped on a requestAnimationFrame loop until all rest. */
export class SpringSet {
  x: number[];
  v: number[];
  target: number[];
  private raf = 0;
  private last = 0;
  constructor(
    initial: number[],
    private readonly config: SpringConfig,
    private readonly write: (x: readonly number[], done: boolean) => void,
    private readonly rest = 0.01,
  ) {
    this.x = [...initial];
    this.v = initial.map(() => 0);
    this.target = [...initial];
  }
  /** Retargets, keeping position and velocity, and runs until every value lands. */
  to(target: number[]) {
    this.target = [...target];
    if (this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  private frame = () => {
    const now = performance.now();
    const dt = Math.min(0.064, (now - this.last) / 1000);
    this.last = now;
    let moving = false;
    for (let i = 0; i < this.x.length; i++) {
      const [d, v] = springStep(this.x[i] - this.target[i], this.v[i], this.config, dt);
      const rest = Math.abs(d) < this.rest && Math.abs(v) < this.rest * 10;
      this.x[i] = rest ? this.target[i] : this.target[i] + d;
      this.v[i] = rest ? 0 : v;
      moving ||= !rest;
    }
    this.write(this.x, !moving);
    this.raf = moving ? requestAnimationFrame(this.frame) : 0;
  };
}
