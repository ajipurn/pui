import { useLayoutEffect, useRef } from "react";
import { springStep, type SpringConfig } from "../lib/spring";
import type { MorphVariant } from "./morph-engine";
import "../lib/pui-foundation.css";
import styles from "./demo.module.css";

const OPTIONS: readonly { value: MorphVariant; label: string }[] = [
  { value: "dots", label: "Dots" },
  { value: "bars", label: "Bars" },
  { value: "ring", label: "Ring" },
  { value: "square", label: "Square" },
];

/** Layout spring for the sliding thumb, fitted to the original (critically damped, ~0.35s). */
const SLIDE: SpringConfig = { stiffness: 320, damping: 36 };

interface Slide {
  x: number;
  vx: number;
  s: number;
  vs: number;
  center: number;
  width: number;
  raf: number;
  last: number;
}

/**
 * The docs preview's shape picker: a radio group whose thumb lives in the checked option and slides
 * there from the previous one (a FLIP of its centre and width).
 */
export function ShapeSegment({ value, onChange, reduced }: { value: MorphVariant; onChange: (v: MorphVariant) => void; reduced: boolean }) {
  const group = useRef<HTMLDivElement>(null);
  const slide = useRef<Slide>({ x: 0, vx: 0, s: 1, vs: 0, center: NaN, width: NaN, raf: 0, last: 0 });

  useLayoutEffect(() => {
    const root = group.current;
    const st = slide.current;
    const button = root?.querySelector<HTMLElement>('[aria-checked="true"]');
    const thumb = button?.querySelector<HTMLElement>("[data-thumb]");
    if (!button || !thumb) return;
    const center = button.offsetLeft + button.offsetWidth / 2;
    const width = button.offsetWidth;
    const write = () => {
      const moving = st.x !== 0 || st.s !== 1;
      thumb.style.transform = moving ? `translate3d(${+st.x.toFixed(4)}px, 0px, 0px)${st.s !== 1 ? ` scale(${+st.s.toFixed(6)}, 1)` : ""}` : "none";
      thumb.style.transformOrigin = "50% 50% 0px";
      thumb.style.opacity = "1";
    };
    if (Number.isNaN(st.center) || reduced) {
      st.x = 0;
      st.s = 1;
      st.vx = st.vs = 0;
    } else if (center !== st.center || width !== st.width) {
      // Start from where the thumb is drawn now, keeping its velocity.
      st.x = st.center + st.x - center;
      st.s = (st.width * st.s) / width;
    }
    st.center = center;
    st.width = width;
    write();
    cancelAnimationFrame(st.raf);
    if (st.x === 0 && st.s === 1) return;
    st.last = performance.now();
    const frame = () => {
      const now = performance.now();
      const dt = Math.min(0.064, (now - st.last) / 1000);
      st.last = now;
      [st.x, st.vx] = springStep(st.x, st.vx, SLIDE, dt);
      const [ds, vs] = springStep(st.s - 1, st.vs, SLIDE, dt);
      st.s = 1 + ds;
      st.vs = vs;
      if (Math.abs(st.x) < 0.01 && Math.abs(st.vx) < 0.1 && Math.abs(st.s - 1) < 1e-4 && Math.abs(st.vs) < 1e-3) {
        st.x = st.vx = st.vs = 0;
        st.s = 1;
      }
      write();
      st.raf = st.x === 0 && st.s === 1 ? 0 : requestAnimationFrame(frame);
    };
    st.raf = requestAnimationFrame(frame);
  }, [value, reduced]);

  useLayoutEffect(() => () => cancelAnimationFrame(slide.current.raf), []);

  return (
    <div ref={group} className={styles.segment} role="radiogroup" aria-label="Loader shape">
      {OPTIONS.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} className={styles.option} onClick={() => onChange(o.value)}>
          {o.value === value ? <span className={styles.thumb} data-thumb="" /> : null}
          <span className={styles.optionLabel}>{o.label}</span>
        </button>
      ))}
    </div>
  );
}
