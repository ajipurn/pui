/** A critically damped spring (natural frequency omega, rad/s) sampled into a CSS easing, with its settle time. */
export function springEasing(omega: number): { easing: string; duration: number } {
  const at = (t: number) => 1 - Math.exp(-omega * t) * (1 + omega * t);
  let seconds = 0.05;
  while (at(seconds) < 0.999 && seconds < 3) seconds += 0.01;
  const points: string[] = [];
  for (let k = 0; k <= 40; k++) points.push(`${at((seconds * k) / 40).toFixed(4)} ${((100 * k) / 40).toFixed(1)}%`);
  points[40] = "1 100%";
  return { easing: `linear(${points.join(", ")})`, duration: Math.round(seconds * 1000) };
}

export const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
