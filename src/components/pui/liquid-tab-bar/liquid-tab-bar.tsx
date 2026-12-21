"use client";

import { groupIndex } from "../lib/keyboard";
import "../lib/pui-foundation.css";
import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import control from "../lib/control.module.css";
import type { ControlSize } from "../lib/field";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { DEFAULT_GEOMETRY, LiquidEngine, type LabelMode, type LiquidGeometry } from "./engine";
import { MORPH_EASING } from "./motion";
import styles from "./liquid-tab-bar.module.css";

export type { LabelMode } from "./engine";

export interface LiquidTab {
  value: string;
  label: string;
  icon: ReactNode;
  /** Drawn inside the lens; defaults to `icon` filled in. */
  activeIcon?: ReactNode;
  /** A rolling count shown on the icon. */
  badge?: number;
  /** What screen readers hear with the badge. */
  badgeLabel?: string;
}

export interface LiquidTabBarProps {
  tabs: LiquidTab[];
  value: string;
  onValueChange: (value: string) => void;
  /** Which tabs show their label: the selected one, every tab, or none. */
  labels?: LabelMode;
  /** Accessible name of the tab list. */
  label?: string;
  /** The bar is this control tall, so it lines up with buttons and fields of the same size. */
  size?: ControlSize;
  /** Base id for tab and panel ids. */
  id?: string;
  className?: string;
}

export const liquidTabId = (id: string, value: string) => `${id}-tab-${value}`;
export const liquidPanelId = (id: string, value: string) => `${id}-panel-${value}`;

/** A resolved length in px, or the fallback where nothing lays out (a test DOM leaves `var()` unresolved). */
const px = (value: string, fallback: number) => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : fallback;
};

/** The probe's content box is slot × tab height, its padding the bar's pad and its margin the gap (see the CSS). */
function readGeometry(probe: HTMLElement | null): LiquidGeometry {
  if (!probe) return DEFAULT_GEOMETRY;
  const css = getComputedStyle(probe);
  return {
    pad: px(css.paddingLeft, DEFAULT_GEOMETRY.pad),
    gap: px(css.marginLeft, DEFAULT_GEOMETRY.gap),
    height: px(css.height, DEFAULT_GEOMETRY.height),
    slot: px(css.width, DEFAULT_GEOMETRY.slot),
  };
}

const sameGeometry = (a: LiquidGeometry, b: LiquidGeometry) => a.pad === b.pad && a.gap === b.gap && a.height === b.height && a.slot === b.slot;

/** pui: counts above this show as "99+"; the tab's accessible name keeps the full count. */
const BADGE_MAX = 99;

/** Each digit of the count on a column of 0–9 that rolls to its place. */
function Badge({ count, inverted }: { count: number; inverted?: boolean }) {
  const capped = count > BADGE_MAX;
  return (
    <span className={styles.badgeAnchor}>
      <span className={styles.badge} data-inverted={inverted || undefined} data-capped={capped || undefined} aria-hidden="true">
        {[...String(capped ? BADGE_MAX : count)].map((digit, k) => (
          <span key={k} className={styles.digit}>
            <span className={styles.column} style={{ transform: `translateY(-${+digit * 10}%)`, transitionTimingFunction: MORPH_EASING }}>
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ))}
        {capped && <span className={styles.plus}>+</span>}
      </span>
    </span>
  );
}

/**
 * Horizontal navigation for a handful of peer sections. The selection is a lens: a clip-path over an inverted
 * copy of the tabs, so whatever passes under it is redrawn filled in. It slides on the morph spring, leans toward a
 * hovered tab, and can be grabbed and thrown. Widths, label fades and the clip are written per frame by the engine.
 */
export function LiquidTabBar({ tabs, value, onValueChange, labels = "active", label = "Sections", size = "lg", id, className }: LiquidTabBarProps) {
  const auto = useId();
  const base = id ?? auto;
  const reduced = useReducedMotion();
  const selected = Math.max(0, tabs.findIndex((t) => t.value === value));
  const engine = useRef<LiquidEngine | null>(null);
  engine.current ??= new LiquidEngine();
  const bar = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const tabEls = useRef<HTMLButtonElement[]>([]);
  const copyEls = useRef<HTMLSpanElement[]>([]);
  const labelEls = useRef<(HTMLSpanElement | null)[]>([]);
  const rowLabelEls = useRef<(HTMLSpanElement | null)[]>([]);
  const measureEls = useRef<(HTMLSpanElement | null)[]>([]);
  const probe = useRef<HTMLSpanElement>(null);
  const [measured, setMeasured] = useState<number[]>(() => tabs.map(() => 0));
  const [geometry, setGeometry] = useState<LiquidGeometry>(DEFAULT_GEOMETRY);
  const latest = useRef({ tabs, onValueChange });
  latest.current = { tabs, onValueChange };
  const shape = tabs.map((t) => `${t.label}:${t.badge ? 1 : 0}`).join("|");

  // Open widths come from hidden copies of the labels (their padding is what an open label adds to its slot), and the
  // metrics from the probe; both are re-read whenever the tabs, the size, the font or the theme's scale change.
  useLayoutEffect(() => {
    const els = measureEls.current.slice(0, tabs.length);
    const read = () => {
      const next = els.map((el) => (el ? Math.round(el.getBoundingClientRect().width) : 0));
      setMeasured((prev) => (prev.length === next.length && prev.every((w, i) => w === next[i]) ? prev : next));
      const g = readGeometry(probe.current);
      setGeometry((prev) => (sameGeometry(prev, g) ? prev : g));
    };
    read();
    const ro = new ResizeObserver(read);
    for (const el of els) if (el) ro.observe(el);
    if (probe.current) ro.observe(probe.current);
    return () => ro.disconnect();
  }, [shape, tabs.length, size]);

  const openWidths = tabs.map((_, i) => (labels === "none" ? 0 : (measured[i] ?? 0)));

  useLayoutEffect(() => {
    const e = engine.current!;
    e.parts = {
      bar: bar.current!,
      lens: lens.current!,
      tabs: tabEls.current.slice(0, tabs.length),
      copies: copyEls.current.slice(0, tabs.length),
      labels: labelEls.current.slice(0, tabs.length),
      rowLabels: rowLabelEls.current.slice(0, tabs.length),
    };
    e.onSelect = (i) => {
      const t = latest.current.tabs[i];
      if (t) latest.current.onValueChange(t.value);
    };
    e.update({ selected, mode: labels, reduced, openWidths, geometry });
  });

  useLayoutEffect(() => () => engine.current?.stop(), []);

  const select = (i: number, focus: boolean) => {
    const t = tabs[i];
    if (!t) return;
    if (t.value !== value) onValueChange(t.value);
    if (focus) tabEls.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const next = groupIndex(e, selected, tabs.length);
    if (next < 0) return;
    e.preventDefault();
    select(next, true);
  };

  const nameOf = (t: LiquidTab) => (t.badge ? `${t.label}, ${t.badgeLabel ?? t.badge}` : t.label);

  return (
    <div
      ref={bar}
      role="tablist"
      aria-label={label}
      aria-orientation="horizontal"
      className={[styles.bar, control[size], className].filter(Boolean).join(" ")}
      data-size={size}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        engine.current!.takeSwallowedClick();
        if (engine.current!.down(e.pointerId, e.clientX)) e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const eng = engine.current!;
        if (eng.dragging) eng.move(e.pointerId, e.clientX);
        else eng.hover(e.clientX, e.pointerType);
      }}
      onPointerUp={(e) => engine.current!.up(e.pointerId, e.clientX)}
      onPointerCancel={(e) => engine.current!.up(e.pointerId, null)}
      onLostPointerCapture={(e) => engine.current!.up(e.pointerId, null)}
      onPointerLeave={(e) => engine.current!.hover(null, e.pointerType)}
      onClickCapture={(e) => {
        if (!engine.current!.takeSwallowedClick()) return;
        e.stopPropagation();
        e.preventDefault();
      }}
    >
      <div className={styles.row}>
        {tabs.map((t, i) => (
          <button
            key={t.value}
            ref={(el) => {
              if (el) tabEls.current[i] = el;
            }}
            type="button"
            role="tab"
            id={liquidTabId(base, t.value)}
            aria-controls={liquidPanelId(base, t.value)}
            aria-selected={i === selected}
            aria-label={nameOf(t)}
            tabIndex={i === selected ? 0 : -1}
            className={styles.tab}
            data-selected={i === selected || undefined}
            data-badged={t.badge ? true : undefined}
            onClick={() => select(i, false)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.icon}>{t.icon}</span>
            {t.badge ? <Badge count={t.badge} /> : null}
            {labels === "always" ? (
              <span
                ref={(el) => {
                  rowLabelEls.current[i] = el;
                }}
                className={styles.label}
              >
                <span className={styles.labelText}>{t.label}</span>
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <div ref={lens} className={styles.lens} aria-hidden="true">
        <div className={styles.row}>
          {tabs.map((t, i) => (
            <span
              key={t.value}
              ref={(el) => {
                if (el) copyEls.current[i] = el;
              }}
              className={styles.tab}
              data-badged={t.badge ? true : undefined}
            >
              <span className={styles.icon}>{t.activeIcon ?? <span className={styles.filled}>{t.icon}</span>}</span>
              {t.badge ? <Badge count={t.badge} inverted /> : null}
              {labels !== "none" ? (
                <span
                  ref={(el) => {
                    labelEls.current[i] = el;
                  }}
                  className={styles.label}
                >
                  <span className={styles.labelText}>{t.label}</span>
                </span>
              ) : null}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.measure} aria-hidden="true">
        <span ref={probe} className={styles.probe} />
        {tabs.map((t, i) => (
          <span
            key={t.value}
            ref={(el) => {
              measureEls.current[i] = el;
            }}
            className={styles.label}
            data-badged={t.badge ? true : undefined}
          >
            <span className={styles.labelText}>{t.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
