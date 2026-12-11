import { useLayoutEffect, useRef, type RefObject } from "react";
import type { SpringConfig } from "../../lib/spring";
import { Spring, Ticker } from "../../lib/spring";

/**
 * One spring drives every glide: the regions' heights, the plan and period highlights, the usage fills and the
 * counters. Stiffness 350 and damping 38 (just over critical) were fitted to the original's height and highlight
 * curves; it settles in about 0.6 s without overshoot.
 */
export const GLIDE: SpringConfig = { stiffness: 350, damping: 38 };

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Glides an absolutely positioned highlight to the selected child of a track, along x (segmented control) or
 * y (plan list). The first placement and every resize snap; a change of selection springs position and size.
 */
export function useIndicator(
  track: RefObject<HTMLElement | null>,
  indicator: RefObject<HTMLElement | null>,
  selector: string,
  selected: number,
  reduced: boolean,
  axis: "x" | "y" = "x",
) {
  const state = useRef<{ pos: Spring; size: Spring; ticker: Ticker; placed: boolean } | null>(null);
  // The latest selection, for the resize observer that outlives the render that made it.
  const latest = useRef({ selected, reduced });
  latest.current = { selected, reduced };
  if (!state.current) {
    const pos = new Spring(0, { ...GLIDE, eps: 0.01 });
    const size = new Spring(0, { ...GLIDE, eps: 0.01 });
    const ticker = new Ticker((dt) => {
      pos.step(dt);
      size.step(dt);
      write();
      return !(pos.resting && size.resting);
    });
    state.current = { pos, size, ticker, placed: false };
  }
  const write = () => {
    const el = indicator.current;
    const s = state.current!;
    if (!el) return;
    if (axis === "x") {
      el.style.width = `${s.size.x}px`;
      el.style.transform = s.pos.x ? `translateX(${s.pos.x}px)` : "none";
    } else {
      el.style.height = `${s.size.x}px`;
      el.style.transform = s.pos.x ? `translateY(${s.pos.x}px)` : "none";
    }
  };

  const measure = (animate: boolean) => {
    const { selected, reduced } = latest.current;
    const item = track.current?.querySelectorAll<HTMLElement>(selector)[selected];
    const s = state.current!;
    if (!item) return;
    const pos = axis === "x" ? item.offsetLeft : item.offsetTop;
    const size = axis === "x" ? item.offsetWidth : item.offsetHeight;
    if (!animate || reduced || !s.placed) {
      s.pos.snap(pos);
      s.size.snap(size);
      s.placed = true;
      s.ticker.stop();
      write();
      return;
    }
    s.pos.target = pos;
    s.size.target = size;
    s.ticker.kick();
  };

  useLayoutEffect(() => {
    measure(true);
  });

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => measure(false));
    ro.observe(el);
    for (const child of el.querySelectorAll(selector)) ro.observe(child);
    return () => {
      ro.disconnect();
      state.current?.ticker.stop();
    };
  }, [track, selector]);
}
