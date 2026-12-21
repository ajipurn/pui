"use client";

import { useEffect, useImperativeHandle, useRef, type CSSProperties, type ReactNode, type Ref } from "react";
import { paint } from "./painter";
import { Renderer } from "./renderer";
import { DURATION, RELEASE_SPEED } from "./timeline";
import "../lib/pui-foundation.css";
import styles from "./black-hole.module.css";

export interface BlackHoleOptions {
  /** Where the hole opens, in viewport coordinates. Defaults to the centre of the targets. */
  origin?: { x: number; y: number };
  /** Length of the effect in seconds. The reverse runs a little faster. */
  duration?: number;
}

export interface BlackHoleHandle {
  /** Pulls the elements in. They stay hidden afterwards; remove them from your data when the promise resolves. */
  swallow: (targets: Element[], options?: BlackHoleOptions) => Promise<void>;
  /** The reverse: hides the elements at once, waits for the list to make room, then spirals them out into place. */
  release: (targets: Element[], options?: BlackHoleOptions) => Promise<void>;
}

export interface BlackHoleProps {
  /** The content that holds the items you remove. It is painted to a texture for the length of the effect. */
  children: ReactNode;
  /** Gives access to `swallow` and `release`. */
  ref?: Ref<BlackHoleHandle>;
  /** Extra class on the root. */
  className?: string;
  /** Inline styles on the root. */
  style?: CSSProperties;
}

type Kind = "swallow" | "release";

const frame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve));
const hide = (els: Element[], hidden: boolean) => els.forEach((el) => ((el as HTMLElement).style.visibility = hidden ? "hidden" : ""));

let probe: CanvasRenderingContext2D | null = null;
function toRgb(color: string): [number, number, number] {
  probe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!probe) return [0, 0, 0];
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

/** Waits until the targets stop moving (six still frames), so a list that is making room has settled. */
async function settle(els: Element[]) {
  const key = () => els.map((el) => { const r = el.getBoundingClientRect(); return `${r.x.toFixed(1)},${r.y.toFixed(1)},${r.width.toFixed(1)},${r.height.toFixed(1)}`; }).join("|");
  const start = performance.now();
  let last = key();
  let still = 0;
  while (still < 6 && performance.now() - start < 1500) {
    await frame();
    const next = key();
    still = next === last ? still + 1 : 0;
    last = next;
  }
}

/**
 * Wraps a list or grid. `swallow` paints the content to two textures, hides the real DOM under a canvas and plays
 * a WebGL2 transition: the targets spiral into a tiny singularity while everything else is lensed around it, then
 * the hole collapses with a soft shockwave. `release` plays it backwards. Calls queue. Without WebGL2 the targets
 * fade out (and back in) over 200 ms; with reduced motion they are hidden and shown at once.
 */
export function BlackHole({ children, ref, className, style }: BlackHoleProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<Renderer | null | undefined>(undefined);
  const queue = useRef<Promise<void>>(Promise.resolve());

  const getRenderer = () => {
    if (renderer.current === undefined && canvasRef.current) renderer.current = Renderer.create(canvasRef.current);
    return renderer.current ?? null;
  };

  // Compile the shaders while the page is idle so the first delete starts at once.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => getRenderer());
    return () => cancel(id);
  }, []);

  // Without WebGL2 the targets fade over 200 ms; with reduced motion they switch at once, as the original does.
  const fade = async (kind: Kind, els: Element[], instant: boolean) => {
    if (kind === "release") hide(els, false);
    if (!instant)
      await Promise.all(els.map((el) => (el as HTMLElement).animate([{ opacity: kind === "swallow" ? 1 : 0 }, { opacity: kind === "swallow" ? 0 : 1 }], { duration: 200, easing: "ease-out" }).finished.catch(() => {})));
    if (kind === "swallow") hide(els, true);
  };

  const run = async (kind: Kind, targets: Element[], options: BlackHoleOptions = {}) => {
    const els = targets.filter((el) => el.isConnected);
    const content = contentRef.current;
    const canvas = canvasRef.current;
    if (!els.length || !content || !canvas) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = reduced ? null : getRenderer();
    if (!gl) return fade(kind, els, reduced);
    if (kind === "release") await settle(els);

    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const box = content.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(box.width * scale));
    canvas.height = Math.max(1, Math.round(box.height * scale));
    const painting = await paint(content, els, scale);
    const rects = els.map((el) => {
      const r = el.getBoundingClientRect();
      return { x: (r.left - box.left) * scale, y: (r.top - box.top) * scale, w: r.width * scale, h: r.height * scale };
    });
    const bounds = rects.reduce((a, r) => ({ l: Math.min(a.l, r.x), t: Math.min(a.t, r.y), r: Math.max(a.r, r.x + r.w), b: Math.max(a.b, r.y + r.h) }), { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity });
    const origin = options.origin ? { x: (options.origin.x - box.left) * scale, y: (options.origin.y - box.top) * scale } : { x: (bounds.l + bounds.r) / 2, y: (bounds.t + bounds.b) / 2 };
    const cs = getComputedStyle(canvas);
    const scene = gl.prepare({ ...painting, rects, origin, px: scale, dark: toRgb(cs.outlineColor)[0] > 0.5, accent: toRgb(cs.color) });

    const seconds = (options.duration ?? DURATION) / (kind === "release" ? RELEASE_SPEED : 1);
    const at = (p: number) => (kind === "swallow" ? p : 1 - p);
    scene.draw(at(0));
    canvas.style.visibility = "visible";
    content.style.visibility = "hidden";
    try {
      const start = performance.now();
      for (let p = 0; p < 1; ) {
        const now = await frame();
        p = Math.min(1, Math.max(0, now - start) / (seconds * 1000));
        scene.draw(at(p));
      }
    } finally {
      // The real DOM is back the moment the effect ends.
      hide(els, kind === "swallow");
      content.style.visibility = "";
      canvas.style.visibility = "hidden";
      scene.dispose();
      gl.clear();
    }
  };

  useImperativeHandle(
    ref,
    () => {
      const enqueue = (job: () => Promise<void>) => (queue.current = queue.current.then(job, job));
      return {
        swallow: (targets, options) => enqueue(() => run("swallow", targets, options)),
        release: (targets, options) => {
          hide(targets, true);
          return enqueue(() => run("release", targets, options));
        },
      };
    },
    [],
  );

  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")} style={style}>
      <div ref={contentRef} className={styles.content}>
        {children}
      </div>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
