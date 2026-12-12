import { useCallback, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Animator, SNAPPY, blur, blurTween, type Transition } from "./motion";
import styles from "./undo-toast.module.css";

/** The values a layer animates; at rest every layer shows opacity 1, no blur and no transform. */
export type Visual = { opacity: number; blur: number; x: number; y: number; scale: number; rotate: number };
export type VisualKey = keyof Visual;

export const REST: Visual = { opacity: 1, blur: 0, x: 0, y: 0, scale: 1, rotate: 0 };

const n = (v: number) => String(Math.round(v * 1e5) / 1e5);

/** Writes the chosen visual values as inline style, the way the original writes them. */
export function paint(el: HTMLElement, v: Visual, keys: readonly VisualKey[], unit: "px" | "%" = "px") {
  if (keys.includes("opacity")) el.style.opacity = n(v.opacity);
  // A blur that never moved stays unwritten, as the original leaves it off until it animates.
  if (keys.includes("blur") && (v.blur > 0 || el.style.filter)) el.style.filter = blur(v.blur);
  const t: string[] = [];
  if (keys.includes("x") && Math.abs(v.x) > 1e-4) t.push(`translateX(${n(v.x)}px)`);
  if (keys.includes("y") && Math.abs(v.y) > 1e-4) t.push(`translateY(${n(v.y)}${unit})`);
  if (keys.includes("scale") && Math.abs(v.scale - 1) > 1e-6) t.push(`scale(${n(v.scale)})`);
  if (keys.includes("rotate") && Math.abs(v.rotate) > 1e-4) t.push(`rotate(${n(v.rotate)}deg)`);
  if (keys.some((k) => k === "x" || k === "y" || k === "scale" || k === "rotate")) el.style.transform = t.length ? t.join(" ") : "none";
  // Promote the layer only while it is away from rest, so idle rows hold no compositor memory.
  const away = t.length > 0 || (keys.includes("opacity") && v.opacity < 1) || (keys.includes("blur") && v.blur > 0);
  el.style.willChange = away ? "transform, opacity" : "";
}

export interface Layer<V> {
  id: number;
  key: string;
  value: V;
  leaving: boolean;
  /** False for the layer present on mount, which shows without animating in. */
  appear: boolean;
}

/**
 * Keeps what was shown under earlier keys while it plays out. A new key adds a layer that animates in;
 * the old ones are marked leaving until they report they are gone.
 */
export function useLayers<V>(key: string, value: V) {
  const [state, setState] = useState(() => ({ key, seq: 1, layers: [{ id: 0, key, value, leaving: false, appear: false }] as Layer<V>[] }));
  let current = state;
  if (state.key !== key) {
    current = {
      key,
      seq: state.seq + 1,
      layers: [...state.layers.map((l) => (l.leaving ? l : { ...l, leaving: true })), { id: state.seq, key, value, leaving: false, appear: true }],
    };
    setState(current);
  }
  const layers = current.layers.map((l) => (l.leaving ? l : { ...l, value }));
  const drop = useCallback((id: number) => setState((s) => ({ ...s, layers: s.layers.filter((l) => l.id !== id) })), []);
  return [layers, drop] as const;
}

interface MotionLayerProps {
  className: string;
  appear: boolean;
  leaving: boolean;
  /** Where an appearing layer starts. */
  from: Partial<Visual>;
  /** Where a leaving layer ends. */
  exit: Partial<Visual>;
  keys: readonly VisualKey[];
  transition?: Transition;
  unit?: "px" | "%";
  reduced: boolean;
  onExited: () => void;
  attrs?: Record<string, string | undefined>;
  children: ReactNode;
}

/** One layer of a crossfade: animates in on mount when it appears, and out when it starts leaving. */
export function MotionLayer({ className, attrs, children, leaving, ...motion }: MotionLayerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayerMotion(ref, { leaving, ...motion });
  return (
    <span ref={ref} className={className} aria-hidden={leaving || undefined} {...attrs}>
      {children}
    </span>
  );
}

export type LayerMotion = Omit<MotionLayerProps, "className" | "attrs" | "children">;

/** Drives an element's enter on mount (when `appear`), its exit while `leaving`, and its return if it comes back mid-exit. */
export function useLayerMotion(ref: RefObject<HTMLElement | null>, { appear, leaving, from, exit, keys, transition = SNAPPY, unit, reduced, onExited }: LayerMotion) {
  const anim = useRef<Animator<VisualKey> | null>(null);
  const exited = useRef(onExited);
  exited.current = onExited;
  const motion = { opacity: transition, x: transition, y: transition, scale: transition, rotate: transition, blur: blurTween() };

  useLayoutEffect(() => {
    const el = ref.current!;
    const a = new Animator<VisualKey>({ ...REST, ...(appear && !reduced ? from : {}) }, (v) => paint(el, v, keys, unit));
    anim.current = a;
    a.set({});
    if (appear && !reduced) void a.to(REST, motion);
    return () => a.stop();
    // The layer's motion is decided once, on mount.
  }, []);

  // Runs only when `leaving` really changes, so a development double-run of effects never retargets.
  const seen = useRef(leaving);
  useLayoutEffect(() => {
    const a = anim.current;
    if (!a || seen.current === leaving) return;
    seen.current = leaving;
    if (!leaving) {
      if (a.get("opacity") !== 1 || a.get("scale") !== 1) void a.to(REST, motion);
      return;
    }
    if (reduced) {
      exited.current();
      return;
    }
    void a.to({ ...REST, ...exit }, motion).then((done) => done && exited.current());
  }, [leaving]);
}

/** Keeps something mounted after `show` turns false, until its exit reports it is gone. */
export function usePresence(show: boolean) {
  const [mounted, setMounted] = useState(show);
  if (show && !mounted) setMounted(true);
  const gone = useCallback(() => setMounted(false), []);
  return [show || mounted, gone] as const;
}

const DIGIT_KEYS: readonly VisualKey[] = ["opacity", "blur", "y"];

/** One digit that rolls up when it changes: the old digit lifts out, the new one rises from below. */
export function Roll({ digit, reduced }: { digit: string; reduced: boolean }) {
  const [layers, drop] = useLayers(digit, digit);
  return (
    <span className={styles.roll}>
      {layers.map((l) => (
        <MotionLayer
          key={l.id}
          className={styles.rollDigit}
          appear={l.appear}
          leaving={l.leaving}
          from={{ y: 80, opacity: 0, blur: 2 }}
          exit={{ y: -80, opacity: 0, blur: 2 }}
          keys={DIGIT_KEYS}
          unit="%"
          reduced={reduced}
          onExited={() => drop(l.id)}
        >
          {l.value}
        </MotionLayer>
      ))}
    </span>
  );
}

/** A number whose digits roll one by one; positions are counted from the right so 9 to 10 keeps the ones. */
export function RollNumber({ value, reduced }: { value: number; reduced: boolean }) {
  const digits = String(value).split("");
  return (
    <>
      {digits.map((d, i) => (
        <Roll key={digits.length - i} digit={d} reduced={reduced} />
      ))}
    </>
  );
}
