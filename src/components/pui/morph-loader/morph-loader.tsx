import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { MorphEngine, staticPaths, type MorphStatus, type MorphVariant } from "./morph-engine";
import "../lib/pui-foundation.css";
import styles from "./morph-loader.module.css";

export type { MorphStatus, MorphVariant } from "./morph-engine";

export interface MorphLoaderProps {
  /** Loading shape. Changing it while loading morphs the strokes into the new shape. */
  variant?: MorphVariant;
  /** success folds the strokes into a check, error into a cross, loading gathers them back. */
  status?: MorphStatus;
  /** Rendered size in px. The drawing uses a 24 unit grid. */
  size?: number;
  /** Stroke thickness in grid units for ring, square, check, and cross. */
  strokeWidth?: number;
  /** Colors the check with --success and the cross with --danger. Off keeps currentColor. */
  tone?: boolean;
  /** Announced while loading. */
  label?: string;
  /** Announced on success. */
  successLabel?: string;
  /** Announced on error. */
  errorLabel?: string;
  /** Drops the status role and text, for loaders inside a control that announces its own state. */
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

/** A tiny loader drawn from four strokes that morph between shapes, then into a check or a cross. */
export function MorphLoader({
  variant = "dots",
  status = "loading",
  size = 24,
  strokeWidth = 2.5,
  tone = true,
  label = "Loading",
  successLabel = "Done",
  errorLabel = "Failed",
  decorative = false,
  className,
  style,
}: MorphLoaderProps) {
  const reduced = useReducedMotion();
  const group = useRef<SVGGElement>(null);
  // The first render draws the static shape; after that the engine owns the path data.
  const [initial] = useState(() => staticPaths(variant, status, strokeWidth));
  const engine = useRef<MorphEngine | null>(null);
  engine.current ??= new MorphEngine({ variant, status, strokeWidth, reduced });

  useLayoutEffect(() => {
    engine.current?.set({ variant, status, strokeWidth, reduced });
  }, [variant, status, strokeWidth, reduced]);

  useLayoutEffect(() => {
    const g = group.current;
    const e = engine.current;
    if (!g || !e) return;
    e.attach({ group: g, paths: [...g.querySelectorAll("path")] });
    return () => e.attach(null);
  }, []);

  const text = status === "success" ? successLabel : status === "error" ? errorLabel : label;

  return (
    <span
      className={className ? `${styles.root} ${className}` : styles.root}
      data-status={status}
      data-tone={tone ? "" : undefined}
      style={{ width: size, height: size, ...style }}
      role={decorative ? undefined : "status"}
    >
      <svg
        className={styles.svg}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        aria-hidden="true"
        focusable="false"
      >
        <g ref={group} style={GROUP_STYLE}>
          {initial.map((p, i) => (
            <path key={i} d={p.d} strokeWidth={p.width} style={{ opacity: p.opacity }} />
          ))}
        </g>
      </svg>
      {decorative ? null : <span className={styles.srOnly}>{text}</span>}
    </span>
  );
}

const GROUP_STYLE: CSSProperties = {
  transformOrigin: "50% 50%",
  transformBox: "view-box",
  transform: "rotate(0.000deg) scale(1.0000)",
};
