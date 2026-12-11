// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the stylesheet gives the trigger its surroundings' tracking and its own keyboard focus outline, and the portal menu Arc's body type.
// pui: adds hideLabel (the label stays for screen readers), error, and size (xs, sm, md, lg); md is Arc's trigger.
// pui: an option may carry a description, a second line in the list that the option reads as its description; the trigger shows the label only.
// pui adds the quiet variant, rootClassName, and options whose value is "": the placeholder shows only while no option matches the value.
"use client";

import { forwardRef, useId, useState } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./select.module.css";

export interface SelectOption {
  value: string;
  /** The option's name, its typeahead text, and what the trigger shows. */
  label: string;
  /** pui: a muted second line under the label in the list, read as the option's description. */
  description?: ReactNode;
  disabled?: boolean;
}

export interface SelectProps extends Omit<
  ComponentPropsWithoutRef<typeof SelectPrimitive.Root>,
  "children"
> {
  label: ReactNode;
  /** pui: hides the label visually; screen readers still announce it. */
  hideLabel?: boolean;
  description?: string;
  /** pui: marks the trigger invalid and shows this copy under it. */
  error?: string;
  /** pui: trigger height from --pui-control-height-*. */
  size?: "xs" | "sm" | "md" | "lg";
  /** pui: `quiet` drops the trigger's border and fill until hover, for a select inside a row or a toolbar. */
  variant?: "default" | "quiet";
  /** Shown while no option's value matches the value. An option may use the value "". */
  placeholder?: string;
  id?: string;
  /** Lands on the trigger, as in Arc. */
  className?: string;
  /** pui: lands on the field around the label, trigger and messages, for layout such as grid placement or width. */
  rootClassName?: string;
  options: SelectOption[];
}

/* pui: Radix keeps "" to mean "no value", so an option whose value is "" travels through Radix under this stand-in. */
const EMPTY = "__pui-select-empty__";
const toRadix = (value: string) => (value === "" ? EMPTY : value);
const fromRadix = (value: string) => (value === EMPTY ? "" : value);

/** The shown value rolls in the direction of the list: a later option rises from below, an earlier one drops from above. */
const valueRoll: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: `${direction * 0.35}em`,
    filter: `blur(${motionTokens.blur.soft}px)`,
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: motionTokens.duration.standard,
      ease: [...motionTokens.ease.enter],
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: `${direction * -0.3}em`,
    filter: `blur(${motionTokens.blur.subtle}px)`,
    transition: {
      duration: motionTokens.duration.fast,
      ease: [...motionTokens.ease.standard],
    },
  }),
};
/** Reduced motion keeps a short crossfade; the resting state matches valueRoll so server and client markup agree. */
const valueFade: Variants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: motionTokens.duration.instant },
  },
  exit: { opacity: 0, transition: { duration: motionTokens.duration.instant } },
};

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  function Select(
    {
      label,
      hideLabel = false,
      description,
      error,
      size = "md",
      variant = "default",
      placeholder = "Select an option",
      options,
      id,
      className,
      rootClassName,
      disabled,
      value,
      defaultValue,
      onValueChange,
      name,
      ...rootProps
    },
    ref,
  ) {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const hintId = description ? `${controlId}-description` : undefined;
    const errorId = error ? `${controlId}-error` : undefined;
    const reduceMotion = useReducedMotion();
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const currentValue = value ?? uncontrolledValue;
    const index = options.findIndex((option) => option.value === currentValue);
    const selected = options[index];
    const shown = selected ? selected.label : placeholder;
    // Radix's hidden native select would submit the stand-in, so a form gets the real value from a hidden input instead.
    const hasEmpty = options.some((option) => option.value === "");
    const [previousIndex, setPreviousIndex] = useState(index);
    const [direction, setDirection] = useState(1);
    if (previousIndex !== index) {
      setPreviousIndex(index);
      setDirection(index > previousIndex ? 1 : -1);
    }

    return (
      <div
        className={[styles.field, rootClassName].filter(Boolean).join(" ")}
      >
        <label
          htmlFor={controlId}
          className={hideLabel ? styles.srOnly : undefined}
        >
          {label}
        </label>
        <SelectPrimitive.Root
          {...rootProps}
          name={hasEmpty ? undefined : name}
          value={selected ? toRadix(selected.value) : ""}
          disabled={disabled}
          onValueChange={(next) => {
            const picked = fromRadix(next);
            setUncontrolledValue(picked);
            onValueChange?.(picked);
          }}
        >
          <SelectPrimitive.Trigger
            ref={ref}
            id={controlId}
            aria-describedby={
              [hintId, errorId].filter(Boolean).join(" ") || undefined
            }
            aria-invalid={error ? true : undefined}
            className={[
              styles.trigger,
              styles[size],
              variant === "quiet" && styles.quiet,
              className,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {/* Radix keeps the real value for assistive tech; the visible copy below animates between values. */}
            <span className={styles.srOnly}>
              <SelectPrimitive.Value placeholder={placeholder} />
            </span>
            <span className={styles.valueText} aria-hidden="true">
              <AnimatePresence initial={false} custom={direction}>
                <motion.span
                  key={selected ? `value-${selected.value}` : "placeholder"}
                  data-placeholder={selected ? undefined : ""}
                  custom={direction}
                  variants={reduceMotion ? valueFade : valueRoll}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {shown}
                </motion.span>
              </AnimatePresence>
            </span>
            <SelectPrimitive.Icon className={styles.chevron}>
              <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              className={styles.content}
              position="popper"
              sideOffset={4}
              collisionPadding={12}
            >
              <SelectPrimitive.ScrollUpButton className={styles.scrollButton}>
                <ChevronUp size={16} strokeWidth={1.75} aria-hidden="true" />
              </SelectPrimitive.ScrollUpButton>
              <SelectPrimitive.Viewport className={styles.viewport}>
                {options.map((option, optionIndex) => {
                  // pui: the description stays out of ItemText, so the option's name, typeahead and trigger copy stay the label.
                  const optionHintId = option.description
                    ? `${controlId}-option-${optionIndex}-description`
                    : undefined;
                  return (
                    <SelectPrimitive.Item
                      key={option.value}
                      value={toRadix(option.value)}
                      disabled={option.disabled}
                      aria-describedby={optionHintId}
                      className={
                        optionHintId
                          ? `${styles.item} ${styles.described}`
                          : styles.item
                      }
                    >
                      <SelectPrimitive.ItemText>
                        {option.label}
                      </SelectPrimitive.ItemText>
                      {optionHintId && (
                        <span id={optionHintId} className={styles.optionHint}>
                          {option.description}
                        </span>
                      )}
                      <SelectPrimitive.ItemIndicator className={styles.indicator}>
                        <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                      </SelectPrimitive.ItemIndicator>
                    </SelectPrimitive.Item>
                  );
                })}
              </SelectPrimitive.Viewport>
              <SelectPrimitive.ScrollDownButton className={styles.scrollButton}>
                <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </SelectPrimitive.ScrollDownButton>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
        {hasEmpty && name !== undefined && (
          <input type="hidden" name={name} value={currentValue ?? ""} />
        )}
        {description && (
          <span id={hintId} className={styles.hint}>
            {description}
          </span>
        )}
        {error && (
          <span id={errorId} className={styles.error} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  },
);
