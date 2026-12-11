import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { createSand, type Sand } from "./sand-sim";
import "../lib/pui-foundation.css";
import styles from "./sand-text.module.css";

export interface SandTextProps {
  /** The text to form. Keep it to one short line. */
  text: string;
  /** Grain size in CSS px. */
  grain?: number;
  /** Radius the pointer digs through, in CSS px. */
  radius?: number;
  /** Grain colors. Each grain picks one and varies it slightly. Defaults to the text color. */
  palette?: string[];
  /** Element for the visually hidden text. */
  as?: "h1" | "h2" | "h3" | "p";
  /** Extra class on the root. Set font-size here to size the letters. */
  className?: string;
  style?: CSSProperties;
}

const REDUCE = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia === "function" && matchMedia(REDUCE).matches);
  useEffect(() => {
    const query = matchMedia(REDUCE);
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}

type Rgb = readonly [number, number, number];

/** Resolves any CSS colour (oklch included) to sRGB bytes by letting a canvas parse it. */
function toRgb(color: string): Rgb {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const x = c.getContext("2d")!;
  x.fillStyle = color;
  x.fillRect(0, 0, 1, 1);
  const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

/**
 * Rasterises the text into one cell per grain: the letters are fitted to 94% of the width, centred a
 * little above the middle to leave room for piles, and a cell is sand where the glyph covers it.
 */
function letterMask(text: string, width: number, height: number, grain: number, font: CSSStyleDeclaration, tracking: number) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  let size = parseFloat(font.fontSize);
  const setFont = () => {
    x.font = `${font.fontStyle} ${font.fontWeight} ${size / grain}px ${font.fontFamily}`;
    x.letterSpacing = `${(tracking * size) / parseFloat(font.fontSize) / grain}px`;
  };
  setFont();
  const fit = (0.94 * width) / x.measureText(text).width;
  if (fit < 1) {
    size *= fit;
    setFont();
  }
  x.textAlign = "center";
  x.textBaseline = "alphabetic";
  const m = x.measureText(text);
  const centre = height / 2 - (0.09 * size) / grain;
  x.fillText(text, width / 2, centre + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  const data = x.getImageData(0, 0, width, height).data;
  const mask = new Uint8Array(width * height);
  for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] > 120 ? 1 : 0;
  return mask;
}

/**
 * A headline made of sand. Grains pour in and pack into the letters, the pointer digs through them and
 * throws grains that tumble and pile, and at rest the letters heal while the extra sand drifts away.
 */
export function SandText({ text, grain = 2, radius = 14, palette, as: Tag = "h2", className, style }: SandTextProps) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ text, reduced, radius });
  latest.current = { text, reduced, radius };
  const api = useRef<{ setText: (text: string) => void } | null>(null);
  const paletteKey = palette?.join("|") ?? "";

  useLayoutEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const pixels = document.createElement("canvas");
    const px = pixels.getContext("2d")!;
    let sand: Sand | null = null;
    let image: ImageData | null = null;
    let colors: Rgb[] = [];
    let raf = 0;
    let last = 0;
    let shown = "";
    let size = "";
    let alive = true;

    const recolor = () => {
      const base = getComputedStyle(el).color;
      colors = (palette?.length ? palette : [base]).map(toRgb);
      draw();
    };

    const draw = () => {
      if (!sand || !image) return;
      sand.paint(new Uint32Array(image.data.buffer), colors);
      px.putImageData(image, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(pixels, 0, 0, cv.width, cv.height);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!sand) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const busy = sand.step(dt, now / 1000);
      draw();
      if (busy) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => {
      if (!raf && alive) raf = requestAnimationFrame(tick);
    };

    let formed: Uint8Array | null = null;
    const maskNow = () => {
      const font = getComputedStyle(label.current!);
      return letterMask(latest.current.text, sand!.width, sand!.height, grain, font, parseFloat(font.letterSpacing) || 0);
    };
    const form = (mode: "pour" | "swap" | "instant") => {
      if (!sand) return;
      formed = maskNow();
      sand.setTarget(formed, latest.current.reduced ? "instant" : mode);
      shown = latest.current.text;
      draw();
      kick();
    };
    /** A web font that arrives after the letters formed reshapes them in place. */
    const onFonts = () => {
      if (!sand || !formed) return layout();
      const next = maskNow();
      if (next.some((v, i) => v !== formed![i])) form("instant");
    };

    /** Sizes the grid from the box: one cell per grain, the canvas backed at device resolution. */
    const layout = () => {
      const box = el.getBoundingClientRect();
      const w = Math.max(1, Math.floor(box.width / grain));
      const h = Math.max(1, Math.floor(box.height / grain));
      const key = `${w}x${h}`;
      if (key === size) return;
      const first = !size;
      size = key;
      const dpr = window.devicePixelRatio || 1;
      cv.width = Math.round(w * grain * dpr);
      cv.height = Math.round(h * grain * dpr);
      cv.style.width = `${w * grain}px`;
      cv.style.height = `${h * grain}px`;
      pixels.width = w;
      pixels.height = h;
      image = px.createImageData(w, h);
      sand = createSand(w, h, Math.max(1, palette?.length ?? 1));
      recolor();
      form(first ? "pour" : "instant");
    };

    api.current = {
      setText: (next) => {
        if (next !== shown) form("swap");
      },
    };

    const font = getComputedStyle(label.current!);
    const fontSpec = `${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
    // Letters need the real font: pour them once it has loaded, and reshape them if it arrives late.
    if (document.fonts.check(fontSpec)) layout();
    void document.fonts.load(fontSpec).then(() => alive && onFonts());
    document.fonts.addEventListener("loadingdone", onFonts);

    // Digging: the pointer's position and velocity in grid cells. Touch drags dig too; vertical
    // scrolling still works through touch-action: pan-y.
    let pointer: { x: number; y: number; t: number } | null = null;
    const onMove = (e: globalThis.PointerEvent) => {
      if (latest.current.reduced || !sand) return;
      const box = cv.getBoundingClientRect();
      const x = (e.clientX - box.left) / grain;
      const y = (e.clientY - box.top) / grain;
      const t = e.timeStamp / 1000;
      const dt = pointer ? Math.max(0.008, t - pointer.t) : 1;
      const vx = pointer ? (x - pointer.x) / dt : 0;
      const vy = pointer ? (y - pointer.y) / dt : 0;
      pointer = { x, y, t };
      sand.dig(x, y, vx, vy, latest.current.radius / grain, performance.now() / 1000);
      kick();
    };
    const onLeave = () => {
      pointer = null;
      sand?.release(performance.now() / 1000);
      kick();
    };
    const onUp = (e: globalThis.PointerEvent) => e.pointerType !== "mouse" && onLeave();
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointercancel", onLeave);
    el.addEventListener("pointerup", onUp);

    const ro = new ResizeObserver(() => (size || document.fonts.check(fontSpec)) && layout());
    ro.observe(el);
    // Follow the theme: the default palette is the text colour.
    const mo = new MutationObserver(recolor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", recolor);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      document.fonts.removeEventListener("loadingdone", onFonts);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointercancel", onLeave);
      el.removeEventListener("pointerup", onUp);
      ro.disconnect();
      mo.disconnect();
      scheme.removeEventListener("change", recolor);
      api.current = null;
    };
    // The grid is rebuilt for a new grain size or palette; text changes go through setText.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grain, paletteKey]);

  useEffect(() => {
    api.current?.setText(text);
  }, [text, reduced]);

  return (
    <div
      ref={root}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={style}
    >
      <Tag ref={label as never} className={styles.srOnly}>
        {text}
      </Tag>
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
