// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: tokens carry the --pui- prefix, and the stylesheet gives the buttons their surroundings' type and a keyboard focus outline.
"use client";

import { isComposing, isTypeaheadKey } from "@ui-sdk/core";
import { useOptionPosition } from "../lib/option-position";
import { useTypeahead } from "../lib/use-typeahead";
import { useDismissLayer } from "../lib/use-dismiss-layer";
import { AnimatePresence, motion } from "motion/react";
import type { Variants } from "motion/react";
import { IconChevronDown, IconX } from "@tabler/icons-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { motionTokens } from "../lib/motion-tokens";
import { overlayScrollbars } from "../lib/overlay-scrollbars";
import { nextOption, useOptionWindow } from "../lib/use-option-window";
import { useReducedMotion } from "../lib/use-reduced-motion";
import "../lib/pui-foundation.css";
import control from "../lib/control.module.css";
import styles from "./multi-select.module.css";

export interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MultiSelectProps {
  label: string;
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  description?: string;
  emptyMessage?: string;
  clearLabel?: string;
  maxVisible?: number;
  disabled?: boolean;
  className?: string;
}

const enter = motionTokens.ease.enter;
const standard = motionTokens.ease.standard;
/** Each chip sits in a slot whose width opens and collapses on a spring, so neighbours travel with it and nothing overlaps. */
const slot: Variants = {
  hidden: { width: 0, opacity: 0 },
  shown: {
    width: "auto",
    opacity: 1,
    transition: {
      width: motionTokens.spring.smooth,
      opacity: { duration: motionTokens.duration.fast, ease: enter },
    },
  },
  gone: {
    width: 0,
    opacity: 0,
    transition: {
      width: motionTokens.spring.smooth,
      opacity: { duration: motionTokens.duration.instant, ease: standard },
    },
  },
};
/** The chip itself grows in from .9 with a soft blur and shrinks back as it leaves. */
const chip: Variants = {
  hidden: { scale: 0.9, filter: `blur(${motionTokens.blur.soft}px)` },
  shown: {
    scale: 1,
    filter: "blur(0px)",
    transition: {
      ...motionTokens.spring.snappy,
      filter: { duration: motionTokens.duration.standard, ease: enter },
    },
  },
  gone: {
    scale: 0.9,
    filter: `blur(${motionTokens.blur.subtle}px)`,
    transition: { duration: motionTokens.duration.instant, ease: standard },
  },
};
/** The placeholder crossfades. */
const fade: Variants = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: motionTokens.duration.instant },
  },
  gone: { opacity: 0, transition: { duration: motionTokens.duration.instant } },
};
/** Reduced motion, from the PUI theme or the OS: every state is reached at once, as elsewhere in PUI.
 *  Resting states match the moving variants so server and client markup agree. */
const now = { duration: 0 };
const fadeStill: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: now },
  gone: { opacity: 0, transition: now },
};
const slotStill: Variants = {
  hidden: { opacity: 0 },
  shown: { width: "auto", opacity: 1, transition: now },
  gone: { opacity: 0, transition: now },
};
const chipStill: Variants = {
  hidden: { scale: 1, filter: "blur(0px)" },
  shown: { scale: 1, filter: "blur(0px)" },
  gone: { scale: 1, filter: "blur(0px)" },
};
/** The overflow count rolls: a larger number rises from below, a smaller one drops from above. */
const roll: Variants = {
  hidden: (direction: number) => ({
    opacity: 0,
    y: `${direction * 0.5}em`,
    filter: `blur(${motionTokens.blur.subtle}px)`,
  }),
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: motionTokens.duration.standard, ease: enter },
  },
  gone: (direction: number) => ({
    opacity: 0,
    y: `${direction * -0.5}em`,
    filter: `blur(${motionTokens.blur.subtle}px)`,
    transition: { duration: motionTokens.duration.instant, ease: standard },
  }),
};

/** A check that draws itself when an option is picked and retracts when it is removed. */
function CheckMark({ reduce }: { reduce: boolean }) {
  return (
    <svg
      className={styles.check}
      width="var(--pui-icon-md)"
      height="var(--pui-icon-md)"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="var(--pui-icon-stroke, 2)"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <motion.path
        d="M4 12.5 9 17.5 20 6.5"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
        transition={
          reduce
            ? now
            : {
                pathLength: {
                  duration: motionTokens.duration.standard,
                  ease: enter,
                },
                opacity: { duration: motionTokens.duration.instant },
              }
        }
      />
    </svg>
  );
}

export function MultiSelect({
  label,
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Select options",
  description,
  emptyMessage = "No options available",
  clearLabel = "Clear selections",
  maxVisible = 2,
  disabled = false,
  className,
}: MultiSelectProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const rootRef = useRef<HTMLDivElement>(null);
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const { refs, floatingStyles, placement } = useOptionPosition(open, false);
  const search = useTypeahead(open);
  const names = useMemo(() => options.map(o => o.disabled ? "" : o.label), [options]);
  const [highlight, setActiveIndex] = useState(-1);
  const activeIndex = options[highlight] && !options[highlight].disabled ? highlight : -1;
  const optionId = (index: number) => id + "-option-" + index;
  const selected = value ?? internal;
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const labels = useMemo(() => new Map(options.map(option => [option.value, option.label])), [options]);
  const labelFor = (item: string) => labels.get(item) ?? item;
  const visible = selected
    .slice(0, maxVisible)
    .map((item) => ({ value: item, label: labelFor(item) }));
  const remaining = Math.max(0, selected.length - visible.length);
  // A closed menu forgets its highlight, so the next open starts clean instead of on a stale hovered row.
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setActiveIndex(-1);
  }
  const [previousRemaining, setPreviousRemaining] = useState(remaining);
  const [countDirection, setCountDirection] = useState(1);
  if (previousRemaining !== remaining) {
    setPreviousRemaining(remaining);
    setCountDirection(remaining > previousRemaining ? 1 : -1);
  }

  useDismissLayer(open, rootRef, () => setOpen(false));
  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  const update = (next: string[]) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };
  const toggle = (option: MultiSelectOption) => {
    if (disabled || option.disabled) return;
    update(
      selectedSet.has(option.value)
        ? selected.filter((item) => item !== option.value)
        : [...selected, option.value],
    );
  };
  const clear = () => {
    refs.reference.current?.focus({ preventScroll: true });
    update([]);
    setOpen(false);
  };
  const reduce = useReducedMotion();
  const viewport = useRef<HTMLDivElement>(null);
  const attachViewport = useCallback((node: HTMLDivElement | null) => {
    viewport.current = node;
    const detach = overlayScrollbars(node);
    return () => {
      detach?.();
      viewport.current = null;
    };
  }, []);
  const { mapOptions, listStyle, pageSize } = useOptionWindow(viewport, open ? options.length : 0, activeIndex);
  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isComposing(event)) return;
    if (disabled) return;
    if (event.key !== " " && isTypeaheadKey(event.nativeEvent)) {
      const next = search(event.key, names, activeIndex);
      if (next >= 0) {
        event.preventDefault();
        setOpen(true);
        setActiveIndex(next);
      }
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && open && activeIndex >= 0) {
      event.preventDefault();
      toggle(options[activeIndex]!);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((current) => !current);
      return;
    }
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "Tab") setOpen(false);
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(event.key)) {
      const next = nextOption(options, activeIndex, event.key, pageSize);
      if (next < 0) return;
      event.preventDefault();
      setOpen(true);
      setActiveIndex(next);
    }
  };

  return (
    <div
      ref={rootRef}
      className={[control.field, styles.field, className].filter(Boolean).join(" ")}
    >
      <label id={labelId} className={control.label} htmlFor={id}>{label}</label>
      <div className={styles.control}>
        <button
          type="button"
          ref={refs.setReference}
          id={id}
          aria-describedby={description ? id + "-hint" : undefined}
          className={[control.control, control.focus, control.input, control.md, styles.trigger,
            selected.length > 0 && styles.hasClear].filter(Boolean).join(" ")}
          disabled={disabled}
          aria-labelledby={`${labelId} ${valueId}`}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? `${id}-listbox` : undefined}
          aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
          onClick={() => setOpen((current) => !current)}
          onKeyDown={onKeyDown}
        >
          <span id={valueId} className={styles.srOnly}>
            {selected.length ? selected.map(labelFor).join(", ") : placeholder}
          </span>
          <span className={styles.value} aria-hidden="true">
            <AnimatePresence initial={false}>
              {visible.map((item) => (
                <motion.span
                  key={`chip-${item.value}`}
                  className={styles.slot}
                  variants={reduce ? slotStill : slot}
                  initial="hidden"
                  animate="shown"
                  exit="gone"
                >
                  <motion.span
                    className={styles.chip}
                    variants={reduce ? chipStill : chip}
                  >
                    {item.label}
                  </motion.span>
                </motion.span>
              ))}
              {remaining > 0 && (
                <motion.span
                  key="more"
                  className={styles.slot}
                  variants={reduce ? slotStill : slot}
                  initial="hidden"
                  animate="shown"
                  exit="gone"
                >
                  <motion.span
                    className={styles.more}
                    variants={reduce ? chipStill : chip}
                  >
                    +
                    <span className={styles.count}>
                      <AnimatePresence initial={false} custom={countDirection}>
                        <motion.span
                          key={remaining}
                          custom={countDirection}
                          variants={reduce ? fadeStill : roll}
                          initial="hidden"
                          animate="shown"
                          exit="gone"
                        >
                          {remaining}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </motion.span>
                </motion.span>
              )}
              {!selected.length && (
                <motion.span
                  key="placeholder"
                  className={styles.placeholder}
                  variants={reduce ? fadeStill : fade}
                  initial="hidden"
                  animate="shown"
                  exit="gone"
                >
                  {placeholder}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <IconChevronDown
            className={styles.chevron}
            size="var(--pui-icon-md)"
            aria-hidden="true"
          />
        </button>
        <AnimatePresence initial={false}>
          {selected.length > 0 && !disabled && (
            <motion.button
              type="button"
              aria-label={clearLabel}
              className={styles.clear}
              onClick={clear}
              initial={
                reduce
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.7,
                      filter: `blur(${motionTokens.blur.subtle}px)`,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                transition: reduce
                  ? now
                  : {
                      ...motionTokens.spring.snappy,
                      opacity: { duration: motionTokens.duration.fast },
                    },
              }}
              exit={{
                opacity: 0,
                ...(reduce
                  ? {}
                  : {
                      scale: 0.7,
                      filter: `blur(${motionTokens.blur.subtle}px)`,
                    }),
                transition: reduce
                  ? now
                  : { duration: motionTokens.duration.instant, ease: standard },
              }}
              whileTap={{
                scale: reduce ? 1 : 0.96,
                transition: {
                  duration: motionTokens.duration.instant,
                  ease: standard,
                },
              }}
            >
              <IconX size="var(--pui-icon-xs)" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={`${id}-listbox`}
              className={styles.menu}
              ref={refs.setFloating}
              style={floatingStyles}
              data-side={placement.split("-")[0]}
              role="listbox"
              aria-label={label}
              aria-multiselectable="true"
              initial={reduce ? false : { opacity: 0, y: -6, scale: 0.97 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: reduce
                  ? now
                  : {
                      ...motionTokens.spring.snappy,
                      opacity: {
                        duration: motionTokens.duration.fast,
                        ease: enter,
                      },
                    },
              }}
              exit={{
                opacity: 0,
                ...(reduce ? {} : { y: -4, scale: 0.98 }),
                transition: reduce
                  ? now
                  : { duration: motionTokens.duration.instant, ease: standard },
              }}
            >
              <div ref={attachViewport} className={styles.viewport} data-slot="multi-select-viewport">
                {!options.length && (
                  <div className={styles.empty} role="option" aria-disabled="true" aria-selected="false">
                    {emptyMessage}
                  </div>
                )}
                <div style={listStyle}>
                  {mapOptions(options, (option, index, style) => (
                    <button
                      type="button"
                      role="option"
                      key={option.value}
                      id={optionId(index)}
                      style={style}
                      tabIndex={-1}
                      aria-selected={selectedSet.has(option.value)}
                      aria-disabled={option.disabled || undefined}
                      aria-setsize={options.length}
                      aria-posinset={index + 1}
                      className={styles.option}
                      data-active={activeIndex === index}
                      disabled={option.disabled}
                      onMouseDown={(event) => event.preventDefault()}
                      onPointerMove={(event) => {
                        if (!option.disabled && event.pointerType !== "touch" && activeIndex !== index) setActiveIndex(index);
                      }}
                      onClick={() => toggle(option)}
                    >
                      <span>{option.label}</span>
                      <AnimatePresence initial={false}>
                        {selectedSet.has(option.value) && <CheckMark key="check" reduce={reduce} />}
                      </AnimatePresence>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {description && <span id={id + "-hint"} className={control.message}>{description}</span>}
    </div>
  );
}
