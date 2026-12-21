"use client";

import { isComposing, isTypeaheadKey } from "@ui-sdk/core";
import { useTypeahead } from "../lib/use-typeahead";
import { useDismissLayer } from "../lib/use-dismiss-layer";
import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { GooeyEngine, type Direction } from "./engine";
import { EXPO_OUT } from "./motion";
import "../lib/pui-foundation.css";
import styles from "./gooey-menu.module.css";

export interface GooeyMenuItem {
  label: string;
  icon: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
}

export interface GooeyMenuProps {
  /** Actions; the first sits nearest the button. */
  items: GooeyMenuItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Where the bubbles travel. */
  direction?: Direction;
  /** Side of the labels when bubbles travel up or down. */
  labelSide?: "start" | "end";
  /** Accessible name of the trigger and the menu. */
  label?: string;
  /** Trigger icon; turns 45 degrees when open. Defaults to a plus. */
  icon?: ReactNode;
  /** Trigger diameter in px; items are 80% of it. */
  size?: number;
  /** Space between bubbles in px. */
  gap?: number;
  className?: string;
  style?: CSSProperties;
}

const PLUS = (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

/** Arrow keys that step toward the far end of the menu (+1) or back toward the trigger (−1). */
const STEP: Record<Direction, Record<string, number>> = {
  up: { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 },
  down: { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 },
  left: { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 },
  right: { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 },
};

/** Replaces any running fade with one from the element's current look to `end`, which stays as the inline style. */
function fade(el: HTMLElement, end: Record<string, string>, timing: { duration: number; delay: number; easing: string }) {
  const cs = getComputedStyle(el);
  const from = Object.fromEntries(Object.keys(end).map((k) => [k, cs.getPropertyValue(k)]));
  for (const a of el.getAnimations()) a.cancel();
  Object.assign(el.style, end);
  el.animate([from, end], { ...timing, fill: "backwards" });
}

/**
 * A floating action button whose actions bud off it like drops of liquid. Bubbles are plain circles in one layer
 * merged by an SVG blur and alpha threshold, so they stretch, neck and pinch off; icons and labels sit in a crisp
 * layer above. The engine drives every transform per frame; fades run on WAAPI.
 */
export function GooeyMenu({
  items,
  open,
  defaultOpen = false,
  onOpenChange,
  direction = "up",
  labelSide = "start",
  label = "Create",
  icon,
  size = 56,
  gap = 14,
  className,
  style,
}: GooeyMenuProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const engine = useRef<GooeyEngine | null>(null);
  engine.current ??= new GooeyEngine();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const triggerIcon = useRef<HTMLSpanElement>(null);
  const mainBlob = useRef<HTMLSpanElement>(null);
  const blobEls = useRef<HTMLSpanElement[]>([]);
  const itemEls = useRef<HTMLButtonElement[]>([]);
  const labelEls = useRef<HTMLSpanElement[]>([]);
  const pendingFocus = useRef<number | null>(null);
  const pointer = useRef<{ hover: number; press: number; focus: number }>({ hover: -1, press: -1, focus: -1 });
  const placed = useRef(false);

  const vertical = direction === "up" || direction === "down";
  const item = Math.round(size * 0.8);
  const offsets = items.map((_, i) => size / 2 + gap + item / 2 + i * (item + gap));
  const reach = (offsets[offsets.length - 1] ?? size / 2) + item / 2 + gap;
  const filterId = `goo-${id}`;
  const menuId = `menu-${id}`;

  const setOpen = (next: boolean) => {
    if (next === isOpen) return;
    if (open === undefined) setInner(next);
    onOpenChange?.(next);
  };

  useLayoutEffect(() => {
    const e = engine.current!;
    e.parts = { blobs: blobEls.current.slice(0, items.length), main: mainBlob.current!, items: itemEls.current.slice(0, items.length), icon: triggerIcon.current! };
    e.layout(offsets, direction, isOpen);
  });

  useLayoutEffect(() => () => engine.current?.stop(), []);

  // Open and close: springs in the engine, fades on WAAPI. The first placement only sets the resting look.
  useLayoutEffect(() => {
    const e = engine.current!;
    const first = !placed.current;
    placed.current = true;
    e.setOpen(isOpen, reduced);
    const shift = labelSide === "end" ? "-6px" : "6px";
    itemEls.current.slice(0, items.length).forEach((el, i) => {
      const labelEl = labelEls.current[i];
      const blob = blobEls.current[i];
      const itemEnd = { opacity: isOpen ? "1" : "0" };
      const labelEnd = { opacity: isOpen ? "1" : "0", transform: isOpen ? "none" : `translateX(${shift})` };
      if (first) {
        Object.assign(el.style, itemEnd);
        if (labelEl && vertical) Object.assign(labelEl.style, labelEnd);
        if (blob) blob.style.opacity = reduced && !isOpen ? "0" : "1";
        return;
      }
      const stagger = reduced ? 0 : i * 40;
      fade(el, itemEnd, isOpen ? { duration: 140, delay: 140 + stagger, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" });
      if (labelEl && vertical) fade(labelEl, labelEnd, isOpen ? { duration: 200, delay: 160 + stagger, easing: EXPO_OUT } : { duration: 80, delay: 0, easing: EXPO_OUT });
      // Without the liquid, bubbles fade in and out in place with their icons.
      if (blob) fade(blob, { opacity: reduced && !isOpen ? "0" : "1" }, isOpen ? { duration: 140, delay: reduced ? 0 : 140 + stagger, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" });
    });
    if (isOpen && pendingFocus.current !== null) {
      itemEls.current[pendingFocus.current]?.focus();
      pendingFocus.current = null;
    }
    if (!isOpen) {
      pointer.current = { hover: -1, press: -1, focus: -1 };
      items.forEach((_, i) => e.setSwell(i, "rest"));
    }
  }, [isOpen, reduced]);

  useDismissLayer(isOpen, root, restore => {
    setOpen(false);
    if (restore) trigger.current?.focus();
  });

  const swell = (i: number) => {
    const p = pointer.current;
    engine.current!.setSwell(i, p.press === i ? "dip" : p.hover === i || p.focus === i ? "swell" : "rest");
  };

  const typeahead = useTypeahead(isOpen);
  const focusItem = (i: number) => itemEls.current[(i + items.length) % items.length]?.focus();
  const current = () => itemEls.current.findIndex((el) => el === document.activeElement);

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (isComposing(e)) return;
    const step = STEP[direction][e.key];
    if (step) {
      e.preventDefault();
      focusItem(current() + step);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      focusItem(e.key === "Home" ? 0 : items.length - 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    } else if (e.key !== " " && isTypeaheadKey(e.nativeEvent)) {
      const next = typeahead(e.key, items.map(item => item.label), current());
      if (next >= 0) {
        e.preventDefault();
        focusItem(next);
      }
    }
  };

  return (
    <div
      ref={root}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={{ "--goo-size": `${size}px`, "--goo-item": `${item}px`, "--goo-reach": `${reach}px`, ...style } as CSSProperties}
      data-direction={direction}
      data-open={isOpen || undefined}
    >
      <svg className={styles.defs} aria-hidden="true" focusable="false">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation={size / 7} result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" result="shape" />
          <feDropShadow in="shape" dx="0" dy={size / 9} stdDeviation={size / 7} floodColor="#000" floodOpacity=".16" />
        </filter>
      </svg>
      <div className={styles.goo} style={reduced ? undefined : { filter: `url(#${filterId})` }} aria-hidden="true">
        {items.map((it, i) => (
          <span
            key={it.label}
            ref={(el) => {
              if (el) blobEls.current[i] = el;
            }}
            className={styles.blob}
            data-item=""
          />
        ))}
        <span ref={mainBlob} className={styles.blob} />
      </div>
      <div id={menuId} role="menu" aria-label={label} aria-orientation={vertical ? "vertical" : "horizontal"} className={styles.menu} inert={!isOpen} onKeyDown={onMenuKeyDown}>
        {items.map((it, i) => (
          <button
            key={it.label}
            ref={(el) => {
              if (el) itemEls.current[i] = el;
            }}
            type="button"
            role="menuitem"
            tabIndex={-1}
            disabled={it.disabled}
            className={styles.item}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              pointer.current.hover = i;
              swell(i);
            }}
            onPointerLeave={() => {
              if (pointer.current.hover === i) pointer.current.hover = -1;
              if (pointer.current.press === i) pointer.current.press = -1;
              swell(i);
            }}
            onPointerDown={() => {
              pointer.current.press = i;
              swell(i);
            }}
            onPointerUp={() => {
              if (pointer.current.press === i) pointer.current.press = -1;
              swell(i);
            }}
            onFocus={() => {
              pointer.current.focus = i;
              swell(i);
            }}
            onBlur={() => {
              if (pointer.current.focus === i) pointer.current.focus = -1;
              swell(i);
            }}
            onClick={() => {
              it.onSelect?.();
              setOpen(false);
              trigger.current?.focus({ preventScroll: true });
            }}
          >
            <span className={styles.icon} aria-hidden="true">
              {it.icon}
            </span>
            <span
              ref={(el) => {
                if (el) labelEls.current[i] = el;
              }}
              className={styles.label}
              data-side={vertical ? labelSide : undefined}
            >
              {it.label}
            </span>
          </button>
        ))}
      </div>
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onPointerDown={() => engine.current!.setTriggerDip(true)}
        onPointerUp={() => engine.current!.setTriggerDip(false)}
        onPointerLeave={() => engine.current!.setTriggerDip(false)}
        onPointerCancel={() => engine.current!.setTriggerDip(false)}
        onClick={(e) => {
          // Opening with the keyboard (no pointer detail) moves focus to the first action.
          if (!isOpen && e.detail === 0) pendingFocus.current = 0;
          setOpen(!isOpen);
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
          e.preventDefault();
          if (isOpen) return focusItem(0);
          pendingFocus.current = 0;
          setOpen(true);
        }}
      >
        <span ref={triggerIcon} className={styles.triggerIcon} aria-hidden="true">
          {icon ?? PLUS}
        </span>
      </button>
    </div>
  );
}
