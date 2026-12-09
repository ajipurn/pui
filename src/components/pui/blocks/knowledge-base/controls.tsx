import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { CheckIcon, ChevronDownIcon } from "./icons";
import { usePlacement, useOutsidePress } from "./layer";
import type { EmbeddingModel } from "./types";
import styles from "./parts.module.css";
import tokens from "./tokens.module.css";

interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
}

export function Switch({ checked, onCheckedChange, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      data-state={checked ? "checked" : "unchecked"}
      value="on"
      aria-label={label}
      className={styles.switch}
      onClick={() => onCheckedChange(!checked)}
    >
      <span className={styles.switchTrack}>
        <span className={styles.switchThumb} />
      </span>
    </button>
  );
}

/** Digits roll to their new value: each glyph sits a line above or below by its distance from the digit shown. */
export function RollingNumber({ value, suffix }: { value: number; suffix?: string }) {
  const digits = String(value).split("");
  return (
    <span className={styles.number}>
      {digits.map((d, k) => {
        const shown = Number(d);
        return (
          <span key={digits.length - k} className={styles.column}>
            <span className={styles.sizer}>0</span>
            {Array.from({ length: 10 }, (_, g) => {
              const offset = ((g - shown + 15) % 10) - 5;
              return (
                <span key={g} className={styles.glyph} data-on={g === shown || undefined} style={{ transform: offset ? `translateY(${(offset * 1.05).toFixed(2)}em)` : "none" }}>
                  {g}
                </span>
              );
            })}
          </span>
        );
      })}
      {suffix && <span className={styles.suffix}>{suffix}</span>}
    </span>
  );
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  bigStep: number;
  unit?: string;
  onValueChange: (value: number) => void;
}

/**
 * A single-thumb slider. Arrows step, Shift+arrows and Page keys take a larger step, Home and End jump to
 * the ends; the track takes pointer drags. A value bubble shows over the thumb while it changes.
 */
export function Slider({ label, value, min, max, step, bigStep, unit = "", onValueChange }: SliderProps) {
  const id = useId();
  const control = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState(false);
  const hideTimer = useRef(0);
  const dragging = useRef(false);
  const pct = max > min ? ((Math.min(max, Math.max(min, value)) - min) / (max - min)) * 100 : 0;
  const text = `${value}${unit ? ` ${unit}` : ""}`;

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const flash = () => {
    setBubble(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => !dragging.current && setBubble(false), 1100);
  };

  const commit = (v: number) => {
    const snapped = Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));
    if (snapped !== value) onValueChange(snapped);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const big = e.shiftKey ? bigStep : step;
    const next: Record<string, number> = {
      ArrowRight: value + big,
      ArrowUp: value + big,
      ArrowLeft: value - big,
      ArrowDown: value - big,
      PageUp: value + bigStep,
      PageDown: value - bigStep,
      Home: min,
      End: max,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    commit(next[e.key]);
    flash();
  };

  const fromPointer = (clientX: number) => {
    const r = control.current!.getBoundingClientRect();
    const inner = r.width - 22;
    const f = Math.min(1, Math.max(0, (clientX - r.left - 11) / inner));
    commit(min + f * (max - min));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    thumb.current?.focus({ preventScroll: true });
    setBubble(true);
    fromPointer(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
    flash();
  };

  return (
    <div className={styles.slider}>
      <div className={styles.sliderHeader}>
        <span id={id} className={styles.sliderLabel}>
          {label}
        </span>
        <span className={styles.readout} aria-hidden="true">
          <RollingNumber value={value} suffix={unit ? ` ${unit}` : undefined} />
        </span>
      </div>
      <div
        ref={control}
        className={styles.control}
        onPointerDown={onPointerDown}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className={styles.track}>
          <div className={styles.fill} style={{ clipPath: `inset(0px ${(100 - pct).toFixed(3)}% 0px 0% round 999px)` }} />
        </div>
        <div className={styles.thumbs}>
          <div
            ref={thumb}
            role="slider"
            className={styles.thumb}
            tabIndex={0}
            aria-labelledby={id}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={value}
            aria-valuetext={text}
            aria-orientation="horizontal"
            style={{ left: `${pct}%` }}
            onKeyDown={onKeyDown}
            onBlur={() => setBubble(false)}
          />
          <span className={styles.bubble} data-visible={bubble || undefined} style={{ left: `${pct}%` }} aria-hidden="true">
            <RollingNumber value={value} suffix={unit ? ` ${unit}` : undefined} />
          </span>
        </div>
      </div>
    </div>
  );
}

interface SelectProps {
  id: string;
  value: string;
  options: EmbeddingModel[];
  onValueChange: (value: string) => void;
}

/** A listbox select: Enter, Space or arrows open it on the chosen option, arrows move, Enter picks, Escape closes. */
export function Select({ id, value, options, onValueChange }: SelectProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [width, setWidth] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];
  usePlacement(open, list, trigger, "start", 4);
  useOutsidePress(open, [list, trigger], () => setOpen(false));

  useEffect(() => {
    if (open) list.current?.focus();
  }, [open]);

  const show = () => {
    setWidth(trigger.current?.offsetWidth ?? 0);
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const pick = (k: number) => {
    const o = options[k];
    if (o && o.value !== value) onValueChange(o.value);
    close();
  };

  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => setActive((k) => Math.min(options.length - 1, k + 1)),
      ArrowUp: () => setActive((k) => Math.max(0, k - 1)),
      Home: () => setActive(0),
      End: () => setActive(options.length - 1),
      Enter: () => pick(active),
      " ": () => pick(active),
      Escape: () => close(),
      Tab: () => setOpen(false),
    };
    const run = keys[e.key];
    if (!run) return;
    if (e.key !== "Tab") e.preventDefault();
    e.stopPropagation();
    run();
  };

  return (
    <>
      <button
        ref={trigger}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-autocomplete="none"
        data-state={open ? "open" : "closed"}
        className={styles.selectTrigger}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className={styles.srOnly}>{current?.label}</span>
        <span className={styles.selectValue} aria-hidden="true">
          <span key={current?.value}>{current?.label}</span>
        </span>
        <span className={styles.selectChevron} aria-hidden="true">
          <ChevronDownIcon />
        </span>
      </button>
      {open &&
        createPortal(
          <div className={`${tokens.tokens} ${styles.layer}`}>
            <div
              ref={list}
              id={listId}
              role="listbox"
              tabIndex={-1}
              data-state="open"
              className={styles.listbox}
              style={{ minWidth: width }}
              aria-activedescendant={`${listId}-${active}`}
              onKeyDown={onListKey}
            >
              {options.map((o, k) => (
                <div
                  key={o.value}
                  id={`${listId}-${k}`}
                  role="option"
                  aria-selected={o.value === value}
                  data-state={o.value === value ? "checked" : "unchecked"}
                  data-highlighted={k === active ? "" : undefined}
                  className={styles.option}
                  onPointerMove={() => setActive(k)}
                  onClick={() => pick(k)}
                >
                  <span>{o.label}</span>
                  {o.value === value && (
                    <span className={styles.optionCheck} aria-hidden="true">
                      <CheckIcon />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
