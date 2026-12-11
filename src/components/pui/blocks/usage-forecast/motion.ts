export const DT = 1 / 240;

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

