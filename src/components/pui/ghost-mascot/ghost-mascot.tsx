"use client";

import "../lib/pui-foundation.css";
import { MascotLight } from "../lib/mascot-light";
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";
import {
  blinkAt,
  composeFrame,
  DRAWINGS,
  easeInOutCubic,
  penAt,
  poseFor,
  POSE_KEYS,
  STAR_D,
  stillFrame,
  SWIRL_CYCLE,
  SWIRL_D,
  swirlAt,
  WRITE_CYCLE,
  type Drawing,
  type Frame,
  type GhostStatus,
  type Pose,
} from "./ghost-model";
import styles from "./ghost-mascot.module.css";

export type { GhostStatus };
export type GhostTone = "accent" | "sheet" | "ink";

export interface GhostMascotProps {
  /** What the assistant is doing. Leave unset to play through every state on a loop. */
  status?: GhostStatus;
  /** Width and height in px. Below 56 a compact drawing takes over. */
  size?: number;
  tone?: GhostTone;
  /** Any CSS color for the sheet. Overrides tone; the eyes become a dark mix of it unless eyeColor is set. */
  color?: string;
  eyeColor?: string;
  /** The soft floating shadow, drawn at 56px and up. */
  ground?: boolean;
  /** Freeze on the current frame. */
  paused?: boolean;
  name?: string;
  /** Overrides the whole accessible label. */
  label?: string;
  /** Announce status changes in a polite live region. */
  announce?: boolean;
  /** Called when the self-playing loop (status unset) moves to the next state. */
  onStatusChange?: (status: GhostStatus) => void;
  className?: string;
  style?: CSSProperties;
}

/** The self-playing loop: 20 seconds through every state, with a second, shorter idle and think. */
const SEQUENCE: readonly (readonly [GhostStatus, number])[] = [
  ["idle", 3900],
  ["listening", 2200],
  ["thinking", 2600],
  ["writing", 3600],
  ["done", 2300],
  ["idle", 1600],
  ["thinking", 1700],
  ["error", 2100],
];

const BLEND = 0.4;
const COMPACT_BELOW = 56;

const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const easeOutCubic = (r: number) => (r <= 0 ? 0 : r >= 1 ? 1 : 1 - (1 - r) ** 3);

/** One decaying wobble, softened at the start so it never kicks; at rest after about 1.2s. */
function wobbleAt(t: number) {
  if (t <= 0) return 0;
  return (1 - Math.exp(-t / 0.035)) * Math.exp(-t / 0.24) * Math.sin((2 * Math.PI * t) / 0.476);
}

interface Parts {
  group: SVGGElement | null;
  fade: SVGGElement | null;
  shapes: SVGPathElement[];
  eyes: SVGPathElement[];
  ground: SVGEllipseElement | null;
  line: SVGPathElement | null;
  pen: SVGGElement | null;
  swirl: SVGPathElement | null;
  stars: SVGPathElement[];
}

function paint(parts: Parts, f: Frame) {
  parts.group?.setAttribute("transform", f.group);
  parts.fade?.setAttribute("opacity", f.opacity);
  for (const el of parts.shapes) el?.setAttribute("d", f.sheet);
  parts.eyes[0]?.setAttribute("d", f.eyes[0]);
  parts.eyes[1]?.setAttribute("d", f.eyes[1]);
  if (parts.ground) {
    parts.ground.setAttribute("transform", f.ground.transform);
    parts.ground.setAttribute("opacity", f.ground.opacity);
  }
  if (parts.line) {
    parts.line.setAttribute("d", f.line.d);
    parts.line.setAttribute("opacity", f.line.opacity);
  }
  if (parts.pen) {
    parts.pen.setAttribute("transform", f.pen.transform);
    parts.pen.setAttribute("opacity", f.pen.opacity);
  }
  if (parts.swirl) {
    parts.swirl.setAttribute("transform", f.swirl.transform);
    parts.swirl.setAttribute("stroke-dasharray", f.swirl.dash);
    parts.swirl.setAttribute("stroke-dashoffset", f.swirl.offset);
    parts.swirl.setAttribute("opacity", f.swirl.opacity);
  }
  f.stars.forEach((s, i) => {
    parts.stars[i]?.setAttribute("transform", s.transform);
    parts.stars[i]?.setAttribute("opacity", s.opacity);
  });
}

/**
 * The animation state of one ghost. Every loop is a phase that only grows; rates come from the pose,
 * so a status change that changes a rate bends the phase instead of restarting it. A status change
 * snapshots the pose on screen and blends every value to the new pose over 400ms.
 */
class GhostEngine {
  time = 0;
  float = 0;
  ripple = 0;
  status: GhostStatus;
  pose: Pose;
  from: Pose;
  changedAt = -Infinity;
  gaze: { x: number; y: number };
  velocity = { x: 0, y: 0 };
  glance = { x: 0, y: 0 };
  nextGlance = rand(1, 2.5);
  blinkStart = -Infinity;
  nextBlink = rand(1.5, 4);
  wobbleStart = -Infinity;
  popStart = -Infinity;

  constructor(status: GhostStatus) {
    this.status = status;
    this.pose = poseFor(status, penAt(0));
    this.from = this.pose;
    this.gaze = { x: this.pose.lookX, y: this.pose.lookY };
  }

  setStatus(status: GhostStatus) {
    if (status === this.status) return;
    this.from = { ...this.pose };
    this.changedAt = this.time;
    if (status === "error") this.wobbleStart = this.time;
    if (status === "done") this.popStart = this.time;
    this.status = status;
  }

  frame(dt: number, drawing: Drawing): Frame {
    const step = Math.min(dt, 0.064);
    this.time += step;
    this.float += Math.PI * this.pose.float * step;
    this.ripple += Math.PI * this.pose.ripple * step;
    const t = this.time;

    const pen = penAt(t / WRITE_CYCLE);
    const target = poseFor(this.status, pen);
    const k = easeInOutCubic((t - this.changedAt) / BLEND);
    const pose = { ...target };
    if (k < 1) for (const key of POSE_KEYS) pose[key] = this.from[key] + (target[key] - this.from[key]) * k;
    this.pose = pose;

    if (t >= this.nextGlance) {
      const a = rand(0, 2 * Math.PI);
      const r = Math.sqrt(Math.random());
      this.glance = { x: 2.4 * r * Math.cos(a), y: 1.2 * r * Math.sin(a) };
      this.nextGlance = t + rand(2, 3);
    }
    this.springGaze(step, pose.lookX + pose.glance * this.glance.x, pose.lookY + pose.glance * this.glance.y, pose.spring);

    if (t >= this.nextBlink) {
      this.blinkStart = t;
      this.nextBlink = t + (Math.random() < 0.15 ? 1 / 3 : rand(2.5, 5.2));
    }

    const wob = t - this.wobbleStart < 2 ? wobbleAt(t - this.wobbleStart) : 0;
    const popT = t - this.popStart;
    return composeFrame({
      pose,
      clock: { time: t, float: this.float, ripple: this.ripple },
      drawing,
      gaze: this.gaze,
      lid: blinkAt(t - this.blinkStart),
      pen,
      swirl: swirlAt(t / SWIRL_CYCLE),
      wobble: { tilt: 8.84 * wob, x: 1.59 * wob },
      pop: [easeOutCubic(popT / 0.32), easeOutCubic((popT - 0.07) / 0.32)],
      still: false,
    });
  }

  /** Eyes ride a critically damped spring, stepped at 240 Hz so the motion is frame rate independent. */
  private springGaze(dt: number, tx: number, ty: number, omega: number) {
    const h = 1 / 240;
    for (let left = dt; left > 1e-9; left -= h) {
      const s = Math.min(h, left);
      this.velocity.x += (omega * omega * (tx - this.gaze.x) - 2 * omega * this.velocity.x) * s;
      this.velocity.y += (omega * omega * (ty - this.gaze.y) - 2 * omega * this.velocity.y) * s;
      this.gaze.x += this.velocity.x * s;
      this.gaze.y += this.velocity.y * s;
    }
  }
}

/** Plays SEQUENCE while `status` is unset, resuming from whatever status is on screen. */
function useSelfPlay(status: GhostStatus | undefined, paused: boolean, onStatusChange?: (s: GhostStatus) => void) {
  const [auto, setAuto] = useState<GhostStatus>(status ?? SEQUENCE[0][0]);
  if (status !== undefined && status !== auto) setAuto(status);
  const shown = status ?? auto;
  const index = useRef(0);
  const since = useRef(0);
  const controlled = useRef(status !== undefined);
  const notify = useRef(onStatusChange);
  notify.current = onStatusChange;

  useLayoutEffect(() => {
    since.current = performance.now();
  }, [shown]);

  useEffect(() => {
    if (status !== undefined) {
      controlled.current = true;
      return;
    }
    if (controlled.current) {
      controlled.current = false;
      index.current = Math.max(0, SEQUENCE.findIndex(([s]) => s === auto));
    }
    if (paused) return;
    const wait = Math.max(0, SEQUENCE[index.current][1] - (performance.now() - since.current));
    const timer = setTimeout(() => {
      index.current = (index.current + 1) % SEQUENCE.length;
      const next = SEQUENCE[index.current][0];
      setAuto(next);
      notify.current?.(next);
    }, wait);
    return () => clearTimeout(timer);
  }, [status, auto, paused]);

  return shown;
}

/**
 * A floating ghost drawn in SVG whose sheet ripples at the hem. One requestAnimationFrame loop writes
 * SVG attributes directly; React renders once per status. The loop stops off screen and in hidden
 * tabs, and its clock only runs while it does, so it resumes on the same frame.
 */
export function GhostMascot({
  status,
  size = 96,
  tone = "accent",
  color,
  eyeColor,
  ground = true,
  paused = false,
  name = "Assistant",
  label,
  announce = false,
  onStatusChange,
  className,
  style,
}: GhostMascotProps) {
  const shown = useSelfPlay(status, paused, onStatusChange);
  const reduced = useReducedMotion();
  const drawing = DRAWINGS[size < COMPACT_BELOW ? "compact" : "full"];
  const showGround = ground && !drawing.compact;
  const clipId = `ghost-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const text = label ?? `${name}, ${shown}`;

  const root = useRef<HTMLSpanElement>(null);
  const parts = useRef<Parts>({ group: null, fade: null, shapes: [], eyes: [], ground: null, line: null, pen: null, swirl: null, stars: [] });
  const engine = useRef<GhostEngine | null>(null);
  engine.current ??= new GhostEngine(shown);
  // The first render carries a full frame so the drawing is right before any script runs.
  const [initial] = useState(() => stillFrame(shown, drawing));
  const shapeRef = (i: number) => (el: SVGPathElement | null) => {
    if (el) parts.current.shapes[i] = el;
    else delete parts.current.shapes[i];
  };

  useLayoutEffect(() => {
    engine.current!.setStatus(shown);
    if (reduced) paint(parts.current, stillFrame(shown, drawing));
  }, [shown, reduced, drawing]);

  useEffect(() => {
    if (reduced || paused) return;
    const el = root.current;
    const eng = engine.current!;
    let raf = 0;
    let last = 0;
    let onScreen = true;
    const tick = (now: number) => {
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      paint(parts.current, eng.frame(dt, drawing));
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      const run = onScreen && document.visibilityState === "visible";
      if (run && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      sync();
    });
    if (el) io.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reduced, paused, drawing]);

  const vars: Record<string, string> = {};
  if (color) {
    vars["--ghost-body"] = color;
    vars["--ghost-mark"] = color;
    vars["--ghost-eye"] = `color-mix(in oklab, ${color} 30%, black)`;
    vars["--ghost-shade"] = `color-mix(in oklab, ${color} 84%, black)`;
  }
  if (eyeColor) vars["--ghost-eye"] = eyeColor;

  return (
    <span
      ref={root}
      className={className ? `${styles.root} ${className}` : styles.root}
      data-tone={tone}
      data-status={shown}
      style={{ width: size, height: size, ...vars, ...style }}
    >
      <svg className={styles.svg} viewBox={drawing.viewBox} width={size} height={size} role="img" aria-label={text} focusable="false">
        <defs>
          <MascotLight id={clipId + "-light"} />
          <clipPath id={clipId}>
            <path ref={shapeRef(0)} d={initial.sheet} />
          </clipPath>
        </defs>
        {showGround && (
          <ellipse
            ref={(el) => void (parts.current.ground = el)}
            className={styles.ground}
            cx="0"
            cy="0"
            rx="23"
            ry="3.1"
            transform={initial.ground.transform}
            opacity={initial.ground.opacity}
          />
        )}
        <path ref={(el) => void (parts.current.line = el)} className={styles.line} d={initial.line.d} opacity={initial.line.opacity} strokeWidth={drawing.lineWidth} />
        <g ref={(el) => void (parts.current.group = el)} transform={initial.group}>
          <g ref={(el) => void (parts.current.fade = el)} opacity={initial.opacity}>
            <g clipPath={`url(#${clipId})`}>
              <path ref={shapeRef(1)} className={styles.shade} d={initial.sheet} />
              <path ref={shapeRef(2)} fill={`url(#${clipId}-light)`} d={initial.sheet} transform="translate(-1.8 -3)" />
            </g>
            {tone === "sheet" && !color && <path ref={shapeRef(3)} className={styles.outline} d={initial.sheet} />}
          </g>
          <path ref={(el) => void (el && (parts.current.eyes[0] = el))} className={styles.eye} d={initial.eyes[0]} />
          <path ref={(el) => void (el && (parts.current.eyes[1] = el))} className={styles.eye} d={initial.eyes[1]} />
          <path
            ref={(el) => void (parts.current.swirl = el)}
            className={styles.swirl}
            d={SWIRL_D}
            pathLength={1}
            strokeWidth={drawing.swirlWidth}
            transform={initial.swirl.transform}
            strokeDasharray={initial.swirl.dash}
            strokeDashoffset={initial.swirl.offset}
            opacity={initial.swirl.opacity}
          />
          {initial.stars.map((s, i) => (
            <path
              key={i}
              ref={(el) => void (el && (parts.current.stars[i] = el))}
              className={styles.mark}
              d={STAR_D}
              transform={s.transform}
              opacity={s.opacity}
            />
          ))}
        </g>
        <g ref={(el) => void (parts.current.pen = el)} className={styles.pen} transform={initial.pen.transform} opacity={initial.pen.opacity}>
          {drawing.compact ? (
            <line x1="0.6" y1="-1.1" x2="4.9" y2="-9" strokeWidth="4.6" />
          ) : (
            <>
              <line x1="0" y1="0" x2="1.3" y2="-2.4" strokeWidth="1.65" />
              <line x1="2.3" y1="-4.1" x2="6.6" y2="-11.9" strokeWidth="3.3" />
            </>
          )}
        </g>
      </svg>
      {announce && (
        <span className={styles.srOnly} aria-live="polite">
          {text}
        </span>
      )}
    </span>
  );
}
