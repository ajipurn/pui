import { useEffect, useState } from "react";

export const DT = 1 / 240;

/** A damped spring stepped at a fixed rate. `t` is the target. */
export class Spring {
  v = 0;
  t: number;
  constructor(
    public x: number,
    private readonly k: number,
    private readonly c: number,
    private readonly eps = 0.01,
  ) {
    this.t = x;
  }
  step(dt: number) {
    this.v += (-this.k * (this.x - this.t) - this.c * this.v) * dt;
    this.x += this.v * dt;
  }
  snap(to = this.t) {
    this.t = to;
    this.x = to;
    this.v = 0;
  }
  get resting() {
    return Math.abs(this.x - this.t) < this.eps && Math.abs(this.v) < this.eps;
  }
}

/** cubic-bezier(0.22, 1, 0.36, 1), the block's ease-out, solved for x. */
export function easeOut(x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bx = (t: number) => 3 * 0.22 * t * (1 - t) ** 2 + 3 * 0.36 * t * t * (1 - t) + t ** 3;
  const by = (t: number) => 3 * t * (1 - t) ** 2 + 3 * t * t * (1 - t) + t ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (bx(mid) < x) lo = mid;
    else hi = mid;
  }
  return by((lo + hi) / 2);
}

const query = "(prefers-reduced-motion: reduce)";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia !== "undefined" && matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const on = () => setReduced(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}
