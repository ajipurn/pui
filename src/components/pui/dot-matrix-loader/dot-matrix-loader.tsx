import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { createEngine, DOT_COUNT, dotOpacity, dotRadius, type Engine, type LoaderState, type Variant } from "./dot-matrix-engine";
import styles from "./dot-matrix-loader.module.css";

export type { LoaderState as DotMatrixLoaderState, Variant as DotMatrixLoaderVariant } from "./dot-matrix-engine";

export interface DotMatrixLoaderProps {
  /** Pattern the dots play while loading, and the order they fill in once progress arrives. */
  variant?: Variant;
  /** "success" draws a check in dots, "error" a cross with a short shake; "loading" releases the glyph. */
  state?: LoaderState;
  /** Progress from 0 to 1. Leave undefined while the amount of work is unknown. */
  progress?: number;
  /** Rendered width and height in px. */
  size?: number;
  /** Any CSS color for the dots while loading. */
  accent?: string;
  /** Accessible name of the progress bar while loading. */
  label?: string;
  /** Announced politely, and the accessible name, when the state becomes success. */
  successLabel?: string;
  /** Announced politely, and the accessible name, when the state becomes error. */
  errorLabel?: string;
  /** Hides the loader and its live region from assistive technology. */
  decorative?: boolean;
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

/** Dot centres in the 70 unit viewBox: a 7 by 7 grid on a 10 unit pitch. */
const CENTRES = Array.from({ length: DOT_COUNT }, (_, i) => [5 + (i % 7) * 10, 5 + Math.floor(i / 7) * 10] as const);
const round = (x: number, places: number) => Math.round(x * 10 ** places) / 10 ** places;

/**
 * A 7 by 7 grid of dots that plays a pattern while the amount of work is unknown, fills in the pattern's
 * own order once progress arrives and resolves into a check or a cross drawn in dots.
 */
export function DotMatrixLoader({
  variant = "wave",
  state = "loading",
  progress,
  size = 48,
  accent,
  label = "Loading",
  successLabel = "Done",
  errorLabel = "Failed",
  decorative = false,
  className,
  style,
}: DotMatrixLoaderProps) {
  const reduced = useReducedMotion();
  const clamped = progress === undefined || Number.isNaN(progress) ? undefined : Math.min(1, Math.max(0, progress));
  const input = { variant, state, progress: clamped, reduced };

  const group = useRef<SVGGElement>(null);
  const engine = useRef<Engine | null>(null);
  const kick = useRef<() => void>(() => {});

  // One loop per loader writes radius and opacity straight to the circles, skipping unchanged values,
  // and stops once the result has settled. It pauses offscreen; hidden tabs stop rAF on their own.
  useLayoutEffect(() => {
    const g = group.current!;
    const circles = [...g.querySelectorAll("circle")];
    const written = new Float64Array(DOT_COUNT * 2).fill(NaN);
    let shakeWritten: string | null = null;
    let raf = 0;
    let visible = true;
    const draw = (now: number) => {
      const eng = engine.current!;
      const busy = eng.frame(now);
      eng.values.forEach((v, i) => {
        const r = round(dotRadius(v), 2);
        const o = round(dotOpacity(v), 3);
        if (r !== written[i * 2]) circles[i].setAttribute("r", String((written[i * 2] = r)));
        if (o !== written[i * 2 + 1]) circles[i].setAttribute("fill-opacity", String((written[i * 2 + 1] = o)));
      });
      const shake = eng.shake === null ? null : `translate(${eng.shake.toFixed(2)} 0)`;
      if (shake !== shakeWritten) {
        if (shake === null) g.removeAttribute("transform");
        else g.setAttribute("transform", shake);
        shakeWritten = shake;
      }
      return busy;
    };
    const tick = (now: number) => {
      raf = 0;
      if (draw(now) && visible) raf = requestAnimationFrame(tick);
    };
    kick.current = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };
    engine.current ??= createEngine(input, performance.now());
    draw(performance.now());
    kick.current();
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick.current();
      else if (raf) raf = (cancelAnimationFrame(raf), 0);
    });
    io.observe(g.ownerSVGElement!);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      kick.current = () => {};
    };
    // The loop is set up once; prop changes reach the engine below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    engine.current!.set(input, performance.now());
    kick.current();
  });

  const resolved = state !== "loading";
  const announcement = state === "success" ? successLabel : state === "error" ? errorLabel : "";
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : resolved
      ? { role: "img", "aria-label": announcement, "aria-busy": false }
      : {
          role: "progressbar",
          "aria-label": label,
          "aria-busy": true,
          ...(clamped === undefined ? {} : { "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(clamped * 100) }),
        };

  return (
    <span
      className={className ? `${styles.root} ${className}` : styles.root}
      data-state={state}
      data-variant={variant}
      style={{ width: size, height: size, ...(accent ? { "--dot-matrix-accent": accent } : null), ...style } as CSSProperties}
    >
      <svg className={styles.svg} viewBox="0 0 70 70" width={size} height={size} focusable="false" {...a11y}>
        <g ref={group}>
          {CENTRES.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.35" fillOpacity="0.11" />
          ))}
        </g>
      </svg>
      {decorative ? null : (
        <span className={styles.srOnly} role="status" aria-live="polite">
          {announcement}
        </span>
      )}
    </span>
  );
}
