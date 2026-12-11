import { useCallback, useState } from "react";
import { Spring, Ticker } from "../../lib/spring";

/**
 * Critically damped springs. ω in rad/s: the smooth spring opens heights and rolls the chunk count, the
 * morph spring moves the view switch and widths, the snappy spring rolls scores and settles reranked rows.
 */
export const SMOOTH = 16;
export const MORPH = 24;
export const SNAPPY = 25;

/** Springs `from` to `to`, calling `frame` with each value; returns a cancel function. */
export function springTo(from: number, to: number, omega: number, frame: (x: number) => void, done?: () => void) {
  const s = new Spring(from, { omega, eps: Math.max(0.01, Math.abs(to - from) * 0.0005) });
  s.target = to;
  const ticker = new Ticker((dt) => {
    s.step(dt);
    frame(s.x);
    if (!s.resting) return true;
    done?.();
    return false;
  });
  frame(from);
  ticker.kick();
  return () => ticker.stop();
}

interface HeightOptions {
  reduced: boolean;
  onDone?: () => void;
}

const running = new WeakMap<HTMLElement, () => void>();

/**
 * Opens or closes an element's height (and opacity) on the smooth spring, starting from wherever it is
 * now, so a reversal mid-way never jumps. Open ends at height auto, closed at 0.
 */
export function slideHeight(el: HTMLElement, open: boolean, { reduced, onDone }: HeightOptions) {
  running.get(el)?.();
  const finish = () => {
    el.style.height = open ? "" : "0px";
    el.style.opacity = open ? "" : "0";
    running.delete(el);
    onDone?.();
  };
  if (reduced) {
    finish();
    return;
  }
  const from = el.getBoundingClientRect().height;
  const fromOpacity = Number(getComputedStyle(el).opacity);
  const to = open ? el.scrollHeight : 0;
  const toOpacity = open ? 1 : 0;
  const span = Math.abs(to - from) || 1;
  const cancel = springTo(
    from,
    to,
    SMOOTH,
    (h) => {
      el.style.height = `${Math.max(0, h)}px`;
      const p = Math.min(1, Math.abs(h - from) / span);
      el.style.opacity = String(fromOpacity + (toOpacity - fromOpacity) * p);
    },
    finish,
  );
  running.set(el, cancel);
}

export interface PresenceEntry<T> {
  key: string;
  item: T;
  exiting: boolean;
}

/**
 * Keeps removed items rendered, in place, until their exit animation reports done. `items` must be
 * referentially stable between renders that do not change it.
 */
export function usePresence<T>(items: T[], keyOf: (item: T) => string) {
  const [state, setState] = useState(() => ({ items, entries: items.map((item) => ({ key: keyOf(item), item, exiting: false })) }));
  let entries = state.entries;
  if (state.items !== items) {
    entries = mergePresence(state.entries, items, keyOf);
    setState({ items, entries });
  }
  const remove = useCallback(
    (key: string) => setState((s) => ({ ...s, entries: s.entries.filter((e) => !(e.key === key && e.exiting)) })),
    [],
  );
  return [entries, remove] as const;
}

function mergePresence<T>(prev: PresenceEntry<T>[], items: T[], keyOf: (item: T) => string): PresenceEntry<T>[] {
  const result: PresenceEntry<T>[] = items.map((item) => ({ key: keyOf(item), item, exiting: false }));
  const live = new Set(result.map((e) => e.key));
  prev.forEach((entry, i) => {
    if (live.has(entry.key)) return;
    let at = 0;
    for (let j = i - 1; j >= 0; j--) {
      const k = result.findIndex((r) => r.key === prev[j].key);
      if (k >= 0) {
        at = k + 1;
        break;
      }
    }
    result.splice(at, 0, { ...entry, exiting: true });
  });
  return result;
}
