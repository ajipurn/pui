// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui adds the named export, the size prop, inherited letter-spacing and a keyboard focus outline in the stylesheet.
// pui: the value type is generic, so `onValueChange` hands back the options' own value type, and the selected option scrolls into view from its measured box.
"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./segmented-control.module.css";

/** pui: `V` is the value type, such as a union of string literals; it defaults to `string`. */
export interface Segment<V extends string = string> {
  value: V;
  label: string;
  /** Optional content after the label, such as a badge. */ accessory?: ReactNode;
}
export interface SegmentedControlProps<V extends string = string> {
  options: readonly Segment<V>[];
  value: V;
  onValueChange: (value: V) => void;
  label?: string;
  /** Called when the pointer or focus reaches an option, before it is chosen. Use it to start loading what that option shows. */
  onOptionIntent?: (value: V) => void;
  /** pui: the control's outer height, from the --pui-control-height scale, like a Button of the same size. Defaults to md, Arc's look. */
  size?: "xs" | "sm" | "md" | "lg";
  /** Stretch to the container's width and share it equally between the segments, like an iOS segmented control on a phone. */
  fullWidth?: boolean;
  className?: string;
}

export default function SegmentedControl<V extends string = string>({
  options,
  value,
  onValueChange,
  label,
  onOptionIntent,
  fullWidth,
  size = "md",
  className,
}: SegmentedControlProps<V>) {
  const id = useId();
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);

  // When the options are wider than the container, the track scrolls inside itself. Edges fade only on the side with more to see.
  useLayoutEffect(() => {
    const node = track.current;
    if (!node) return;
    const edges = () => {
      const rest = node.scrollWidth - node.clientWidth - node.scrollLeft;
      node.toggleAttribute("data-fade-start", node.scrollLeft > 1);
      node.toggleAttribute("data-fade-end", rest > 1);
    };
    edges();
    node.addEventListener("scroll", edges, { passive: true });
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(edges);
    observer?.observe(node);
    return () => {
      node.removeEventListener("scroll", edges);
      observer?.disconnect();
    };
  }, [options.length]);

  // The selected option is always scrolled fully into view, with a little room so it clears the fade.
  const first = useRef(true);
  useEffect(() => {
    const node = track.current;
    const button = node?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!node || !button || node.scrollWidth <= node.clientWidth) {
      first.current = false;
      return;
    }
    // pui: measure the option against the track's scroll origin; offsetLeft counts from the nearest positioned ancestor, which is not the track.
    const box = button.getBoundingClientRect();
    const x =
      box.left -
      node.getBoundingClientRect().left -
      node.clientLeft +
      node.scrollLeft;
    const room = 20,
      start = x - room,
      end = x + box.width + room - node.clientWidth;
    const left =
      node.scrollLeft > start
        ? start
        : node.scrollLeft < end
          ? end
          : node.scrollLeft;
    if (left !== node.scrollLeft)
      node.scrollTo({
        left: Math.max(0, left),
        behavior: first.current || reduced ? "auto" : "smooth",
      });
    first.current = false;
  }, [value, reduced]);

  // Arrow keys, Home and End move the selection like a tab list; only the selected option is a tab stop.
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    const target =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? selectedIndex === last
          ? 0
          : selectedIndex + 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? selectedIndex === 0
            ? last
            : selectedIndex - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : -1;
    if (target < 0 || !options[target]) return;
    event.preventDefault();
    onValueChange(options[target].value);
    track.current
      ?.querySelector<HTMLElement>(
        `[data-value="${CSS.escape(options[target].value)}"]`,
      )
      ?.focus({ preventScroll: true });
  };

  return (
    <div
      className={`${styles.root} ${className ?? ""}`}
      role="group"
      aria-label={label}
      data-full-width={fullWidth || undefined}
      data-size={size}
    >
      <LayoutGroup id={id}>
        <motion.div ref={track} layoutScroll className={styles.track}>
          {options.map((option, index) => (
            <button
              key={option.value}
              id={`${id}-${option.value}`}
              className={styles.button}
              type="button"
              data-value={option.value}
              aria-pressed={value === option.value}
              tabIndex={index === selectedIndex ? 0 : -1}
              onClick={() => onValueChange(option.value)}
              onKeyDown={onKeyDown}
              onPointerEnter={
                onOptionIntent ? () => onOptionIntent(option.value) : undefined
              }
              onFocus={
                onOptionIntent ? () => onOptionIntent(option.value) : undefined
              }
            >
              {value === option.value && (
                <motion.span
                  className={styles.selection}
                  layoutId="selection"
                  layoutDependency={value}
                  transition={
                    reduced ? { duration: 0 } : motionTokens.spring.morph
                  }
                  aria-hidden="true"
                />
              )}
              <span className={styles.label}>
                {option.label}
                {option.accessory}
              </span>
            </button>
          ))}
        </motion.div>
      </LayoutGroup>
    </div>
  );
}

export { SegmentedControl };
