"use client";

import { type ReactNode, type KeyboardEvent } from "react";
import { useScrollStrip } from "../lib/scroll-strip";
import type { ControlSize } from "../lib/field";
import "../lib/pui-foundation.css";
import control from "../lib/control.module.css";
import s from "./segmented-control.module.css";

export interface Segment<V extends string = string> {
  value: V;
  label: string;
  accessory?: ReactNode;
  disabled?: boolean;
}
export interface SegmentedControlProps<V extends string = string> {
  options: readonly Segment<V>[];
  value: V;
  onValueChange: (value: V) => void;
  label?: string;
  onOptionIntent?: (value: V) => void;
  size?: ControlSize;
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedControl<V extends string = string>({
  options, value, onValueChange, label, onOptionIntent, size = "md", fullWidth, className,
}: SegmentedControlProps<V>) {
  const strip = useScrollStrip();
  const enabled = options.filter((option) => !option.disabled);
  const tabStop = enabled.find((option) => option.value === value) ?? enabled[0];
  function navigate(event: KeyboardEvent<HTMLButtonElement>, key: V) {
    if (!enabled.length || event.altKey || event.ctrlKey || event.metaKey) return;
    const index = enabled.findIndex((option) => option.value === key);
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const destinations: Record<string, number> = {
      Home: 0, End: enabled.length - 1,
      ArrowRight: index + forward, ArrowLeft: index - forward,
      ArrowDown: index + 1, ArrowUp: index - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const target = (destinations[event.key] + enabled.length) % enabled.length;
    const next = enabled[target];
    strip.current?.querySelectorAll<HTMLButtonElement>("button:enabled")[target]?.focus({ preventScroll: true });
    if (next.value !== value) onValueChange(next.value);
  }
  return (
    <div ref={strip} role="group" aria-label={label} data-slot="segments" data-full={fullWidth || undefined}
      className={[s.strip, control[size], className].filter(Boolean).join(" ")}>
      {options.map((option) => (
        <button type="button" key={option.value} disabled={option.disabled}
          className={s.option} data-slot="segment" aria-pressed={option.value === value}
          tabIndex={tabStop === option ? 0 : -1}
          onPointerEnter={() => { if (!option.disabled) onOptionIntent?.(option.value); }}
          onFocus={() => onOptionIntent?.(option.value)}
          onKeyDown={(event) => navigate(event, option.value)}
          onClick={() => { if (value !== option.value) onValueChange(option.value); }}>
          {option.label}{option.accessory}
        </button>
      ))}
    </div>
  );
}
export default SegmentedControl;
