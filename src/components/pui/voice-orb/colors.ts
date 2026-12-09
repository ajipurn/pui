import type { OrbColors } from "./orb-model";
import type { Rgb } from "./orb-renderer";

/**
 * Resolves the orb's colours from CSS. The canvas class maps the tokens onto plain colour properties so the browser
 * resolves var(), light-dark() and color-mix() for us: `color` carries the body tint (--voice-orb-tint, else
 * --accent), `caret-color` the optional second tint (transparent when unset), and `outline-color` is black or white
 * with the theme. A 1x1 canvas turns each into sRGB.
 */
let probe: CanvasRenderingContext2D | null = null;

function toRgba(color: string): [number, number, number, number] {
  probe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!probe) return [0, 0, 0, 1];
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "#000";
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255, a / 255];
}

function toHsl([r, g, b]: Rgb): [number, number, number] {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}

function fromHsl(h: number, s: number, l: number): Rgb {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const k = (n: number) => (n + h * 12) % 12;
  const f = (n: number) => l - (c / 2) * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}

/** Inner light: the tint turned 26 degrees and lifted a little toward white. */
function shift(c: Rgb, lift: number): Rgb {
  const [h, s, l] = toHsl(c);
  return fromHsl((h + 26 / 360) % 1, s, l + (1 - l) * lift);
}

export function readColors(canvas: HTMLCanvasElement): OrbColors {
  const cs = getComputedStyle(canvas);
  const dark = toRgba(cs.outlineColor)[0] > 0.5 ? 1 : 0;
  const [r, g, b] = toRgba(cs.color);
  const c1: Rgb = [r, g, b];
  const tint2 = toRgba(cs.caretColor);
  const c2: Rgb = tint2[3] > 0 ? [tint2[0], tint2[1], tint2[2]] : shift(c1, dark ? 0.08 : 0.14);
  const lift = dark ? 0.78 : 0.72;
  const c3: Rgb = [c1[0] + (1 - c1[0]) * lift, c1[1] + (1 - c1[1]) * lift, c1[2] + (1 - c1[2]) * lift];
  return { c1, c2, c3, dark };
}
