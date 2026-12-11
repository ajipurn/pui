// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: tokens carry the --pui- prefix, and the stylesheet gives the field and clear button their surroundings' type and the clear button a keyboard focus outline.
// pui: long lists render only the rows in view; renderOption, hideLabel, error and size are pui props. Without them Arc's rendering is unchanged.
"use client";

import {
  animate,
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ForwardedRef,
  InputHTMLAttributes,
  KeyboardEvent,
  MouseEvent as ReactMouseEvent,
  ReactElement,
  ReactNode,
  RefAttributes,
} from "react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./combobox.module.css";

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
  keywords?: string[];
}

/** pui: what a custom option row is told about itself. */
export interface ComboboxOptionState {
  /** Highlighted by the pointer or the arrow keys. */
  active: boolean;
  selected: boolean;
}

/** pui: control heights from the shared scale (--pui-control-height-xs|sm|md|lg). */
export type ComboboxSize = "xs" | "sm" | "md" | "lg";

export interface ComboboxProps<T extends ComboboxOption = ComboboxOption>
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "value" | "defaultValue" | "onChange" | "placeholder" | "size"
  > {
  label: string;
  options: T[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  description?: string;
  placeholder?: string;
  emptyMessage?: string;
  className?: string;
  /** pui: hides the label from view; screen readers still read it. */
  hideLabel?: boolean;
  /** pui: an error under the field; marks the input invalid and is announced when it appears. */
  error?: string;
  /** pui: the control's height from --pui-control-height-*, with type and icons to match. md is Arc's. */
  size?: ComboboxSize;
  /** pui: draws an option row's content in place of its label. Filtering still matches the label and keywords. In a long list every row must render at the same height. */
  renderOption?: (option: T, state: ComboboxOptionState) => ReactNode;
}

// pui: a long list renders the rows in view plus OVERSCAN on each side. Rows share one height, measured from a rendered row;
// until then the row min-height (--pui-control-height-sm) and the listbox max-height stand in.
const OVERSCAN = 6;
const ESTIMATED_ROW_HEIGHT = 32;
const ESTIMATED_VIEWPORT = 300;

/** Follows the listbox height with a critically damped spring, so filtering never snaps the menu. */
function AutoHeight({
  children,
  reduceMotion,
}: {
  children: ReactNode;
  reduceMotion: boolean | null;
}) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const observer = new ResizeObserver(() => setHeight(inner.offsetHeight));
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);
  return (
    <motion.div
      className={styles.autoHeight}
      initial={false}
      animate={{ height }}
      transition={reduceMotion ? { duration: 0 } : motionTokens.spring.smooth}
    >
      <div ref={innerRef}>{children}</div>
    </motion.div>
  );
}

const ComboboxBase = forwardRef(
  function Combobox<T extends ComboboxOption>(
    {
      label,
      options,
      value: controlledValue,
      defaultValue = "",
      onValueChange,
      description,
      placeholder = "Search or select…",
      emptyMessage = "No matches found",
      id,
      className,
      disabled,
      onFocus,
      hideLabel,
      error,
      size = "md",
      renderOption,
      onClick,
      onKeyDown,
      ...inputProps
    }: ComboboxProps<T>,
    forwardedRef: ForwardedRef<HTMLInputElement>,
  ) {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const listboxId = `${controlId}-listbox`;
    const hintId = description ? `${controlId}-description` : undefined;
    const errorId = error ? `${controlId}-error` : undefined;
    const optionId = (option: T) => `${controlId}-option-${option.value}`;
    const rootRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listboxRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(-1);
    const [scrollTop, setScrollTop] = useState(0);
    const [rowHeight, setRowHeight] = useState(ESTIMATED_ROW_HEIGHT);
    const [viewport, setViewport] = useState(ESTIMATED_VIEWPORT);
    const selectedValue = controlledValue ?? uncontrolledValue;
    const selectedOption = options.find(
      (option) => option.value === selectedValue,
    );

    useImperativeHandle(
      forwardedRef,
      () => inputRef.current as HTMLInputElement,
    );

    // A chosen label settles into the field: it rises in from below with a soft blur. Clearing fades the
    // placeholder in instead of snapping from the old label.
    const settledValue = useRef(selectedValue);
    useEffect(() => {
      if (settledValue.current === selectedValue) return;
      settledValue.current = selectedValue;
      const input = inputRef.current;
      if (!input || reduceMotion || (selectedValue && open)) return;
      const controls = selectedValue
        ? animate(
            input,
            {
              opacity: [0, 1],
              y: ["0.35em", "0em"],
              filter: [`blur(${motionTokens.blur.soft}px)`, "blur(0px)"],
            },
            {
              duration: motionTokens.duration.standard,
              ease: [...motionTokens.ease.enter],
            },
          )
        : animate(
            input,
            { opacity: [0, 1] },
            {
              duration: motionTokens.duration.fast,
              ease: [...motionTokens.ease.enter],
            },
          );
      return () => controls.complete();
    }, [selectedValue, reduceMotion, open]);

    // pui: each option's label and keywords are lowercased once per options array instead of on every keystroke. A query
    // cannot hold a line break, so matching the joined text matches each term.
    const searchTexts = useMemo(
      () =>
        options.map((option) =>
          [option.label, ...(option.keywords ?? [])]
            .join("\n")
            .toLocaleLowerCase(),
        ),
      [options],
    );

    const filteredOptions = useMemo(() => {
      const normalizedQuery = query.trim().toLocaleLowerCase();
      if (!normalizedQuery) return options;
      return options.filter((_, index) =>
        searchTexts[index]!.includes(normalizedQuery),
      );
    }, [options, searchTexts, query]);

    const enabledIndices = useMemo(
      () =>
        filteredOptions.reduce<number[]>((indices, option, index) => {
          if (!option.disabled) indices.push(index);
          return indices;
        }, []),
      [filteredOptions],
    );

    // pui: the window of rows to render. A list that fits renders whole, exactly as Arc does.
    const count = filteredOptions.length;
    const first = Math.max(0, Math.floor(scrollTop / rowHeight) - OVERSCAN);
    const last = Math.min(
      count,
      Math.ceil((scrollTop + viewport) / rowHeight) + OVERSCAN,
    );
    const windowed = first > 0 || last < count;

    // pui: after each render, read the listbox's visible height and a row's height, so the window matches the screen.
    useLayoutEffect(() => {
      const listbox = listboxRef.current;
      if (!open || !listbox) return;
      setViewport(listbox.clientHeight);
      const row = listbox.querySelector<HTMLElement>('[role="option"]');
      if (row?.offsetHeight) setRowHeight(row.offsetHeight);
    });

    // pui: opening centres the chosen option in the list; each new query starts at the top of its matches. Options are
    // left out of the dependencies on purpose: a parent that passes a new array on every render must not reset the scroll.
    useLayoutEffect(() => {
      const listbox = listboxRef.current;
      if (!open || !listbox) return;
      const selectedIndex = query
        ? -1
        : options.findIndex((option) => option.value === selectedValue);
      listbox.scrollTop =
        selectedIndex > 0
          ? selectedIndex * rowHeight - (listbox.clientHeight - rowHeight) / 2
          : 0;
      setScrollTop(listbox.scrollTop);
    }, [open, query, rowHeight]);

    // pui: the arrow keys scroll their highlight into view. A row outside the window is placed by its index; Arc's effect
    // also scrolled on hover and measured rows from the popover instead of the listbox.
    const highlight = (index: number) => {
      setActiveIndex(index);
      const listbox = listboxRef.current;
      const option = filteredOptions[index];
      if (!listbox || !option) return;
      const row = document.getElementById(optionId(option));
      const top = row ? row.offsetTop : index * rowHeight;
      const bottom = top + (row ? row.offsetHeight : rowHeight);
      if (top < listbox.scrollTop) listbox.scrollTop = top;
      else if (bottom > listbox.scrollTop + listbox.clientHeight)
        listbox.scrollTop = bottom - listbox.clientHeight;
      setScrollTop(listbox.scrollTop);
    };

    useEffect(() => {
      const handlePointerDown = (event: PointerEvent) => {
        if (
          rootRef.current &&
          !rootRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
          setQuery("");
        }
      };
      document.addEventListener("pointerdown", handlePointerDown);
      return () =>
        document.removeEventListener("pointerdown", handlePointerDown);
    }, []);

    const choose = (option: ComboboxOption) => {
      if (option.disabled) return;
      setUncontrolledValue(option.value);
      onValueChange?.(option.value);
      setQuery("");
      setOpen(false);
      inputRef.current?.focus();
    };

    const clear = (event: ReactMouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      setUncontrolledValue("");
      onValueChange?.("");
      setQuery("");
      setOpen(true);
      inputRef.current?.focus();
    };

    const openMenu = () => {
      if (disabled) return;
      setOpen(true);
      setQuery("");
      setActiveIndex(-1);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (disabled) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!open) {
          openMenu();
          return;
        }
        if (!enabledIndices.length) return;
        const currentPosition = enabledIndices.indexOf(activeIndex);
        // pui: with nothing highlighted, an unfiltered list (opened centred on the chosen option) starts the arrows on the
        // chosen option. Otherwise ArrowDown takes the first option and ArrowUp the last; Arc's arithmetic landed on the one before it.
        const chosenPosition = query
          ? -1
          : enabledIndices.indexOf(
              filteredOptions.findIndex(
                (option) => option.value === selectedValue,
              ),
            );
        const nextPosition =
          currentPosition >= 0
            ? event.key === "ArrowDown"
              ? (currentPosition + 1) % enabledIndices.length
              : (currentPosition - 1 + enabledIndices.length) %
                enabledIndices.length
            : chosenPosition >= 0
              ? chosenPosition
              : event.key === "ArrowDown"
                ? 0
                : enabledIndices.length - 1;
        highlight(enabledIndices[nextPosition]!);
        return;
      }
      // pui: PageDown and PageUp move the highlight by a list's height, stopping at the ends.
      if (
        (event.key === "PageDown" || event.key === "PageUp") &&
        open &&
        enabledIndices.length
      ) {
        event.preventDefault();
        const step = Math.max(1, Math.floor(viewport / rowHeight) - 1);
        let next: number;
        if (event.key === "PageDown") {
          const target = activeIndex + step;
          next =
            enabledIndices.find((index) => index >= target) ??
            enabledIndices[enabledIndices.length - 1]!;
        } else {
          const target = activeIndex - step;
          next = enabledIndices[0]!;
          for (const index of enabledIndices) {
            if (index > target) break;
            next = index;
          }
        }
        highlight(next);
        return;
      }
      if (event.key === "Enter" && open && activeIndex >= 0) {
        event.preventDefault();
        const option = filteredOptions[activeIndex];
        if (option) choose(option);
        return;
      }
      if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
        setQuery("");
        return;
      }
    };

    const inputValue = open ? query : (selectedOption?.label ?? "");
    // pui: a highlighted row scrolled out of the window is not in the page, so the input stops pointing at it until it returns.
    const activeOption =
      activeIndex >= first && activeIndex < last
        ? filteredOptions[activeIndex]
        : undefined;
    const describedBy =
      [inputProps["aria-describedby"], hintId, errorId]
        .filter(Boolean)
        .join(" ") || undefined;

    const renderRow = (option: T, index: number) => {
      const selected = option.value === selectedValue;
      return (
        <div
          key={option.value}
          id={optionId(option)}
          className={styles.option}
          data-active={index === activeIndex ? "true" : undefined}
          data-disabled={option.disabled ? "true" : undefined}
          role="option"
          aria-selected={selected}
          aria-disabled={option.disabled || undefined}
          // pui: with rows left out of the page, each row states its place in the whole list.
          aria-setsize={windowed ? count : undefined}
          aria-posinset={windowed ? index + 1 : undefined}
          onMouseDown={(event) => event.preventDefault()}
          onMouseEnter={() => !option.disabled && setActiveIndex(index)}
          onClick={() => choose(option)}
        >
          {renderOption ? (
            <div className={styles.custom}>
              {renderOption(option, {
                active: index === activeIndex,
                selected,
              })}
            </div>
          ) : (
            <span>{option.label}</span>
          )}
          {selected && (
            <Check
              className={styles.check}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
        </div>
      );
    };

    return (
      <div ref={rootRef} className={styles.field} data-size={size}>
        <label
          htmlFor={controlId}
          className={hideLabel ? styles.visuallyHidden : undefined}
        >
          {label}
        </label>
        <div
          className={[
            styles.control,
            open ? styles.open : "",
            disabled ? styles.disabled : "",
            className ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Search
            className={styles.searchIcon}
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            {...inputProps}
            ref={inputRef}
            id={controlId}
            type="text"
            role="combobox"
            value={inputValue}
            // While searching, the chosen label stays in place as muted placeholder copy instead of vanishing.
            placeholder={selectedOption?.label ?? placeholder}
            disabled={disabled}
            aria-describedby={describedBy}
            aria-invalid={error ? true : inputProps["aria-invalid"]}
            aria-expanded={open}
            aria-controls={open ? listboxId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={
              open && activeOption
                ? optionId(activeOption)
                : undefined
            }
            onFocus={(event) => {
              onFocus?.(event);
              openMenu();
            }}
            onClick={(event) => {
              onClick?.(event);
              openMenu();
            }}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              handleKeyDown(event);
            }}
          />
          <AnimatePresence initial={false}>
            {selectedOption && !disabled && (
              <motion.button
                type="button"
                className={styles.clear}
                aria-label="Clear selection"
                onMouseDown={(event) => event.preventDefault()}
                onClick={clear}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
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
                  transition: reduceMotion
                    ? { duration: motionTokens.duration.instant }
                    : {
                        ...motionTokens.spring.snappy,
                        opacity: { duration: motionTokens.duration.fast },
                      },
                }}
                exit={{
                  opacity: 0,
                  ...(reduceMotion
                    ? {}
                    : {
                        scale: 0.7,
                        filter: `blur(${motionTokens.blur.subtle}px)`,
                      }),
                  transition: {
                    duration: motionTokens.duration.instant,
                    ease: [...motionTokens.ease.standard],
                  },
                }}
                whileTap={{
                  scale: reduceMotion ? 1 : 0.96,
                  transition: {
                    duration: motionTokens.duration.instant,
                    ease: [...motionTokens.ease.standard],
                  },
                }}
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
          <ChevronDown
            className={styles.chevron}
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>
        {description && (
          <span id={hintId} className={styles.hint}>
            {description}
          </span>
        )}
        {/* pui: the error sits under the hint in the danger colour. */}
        {error && (
          <span id={errorId} className={styles.error} role="alert">
            {error}
          </span>
        )}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className={styles.popover}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.97 }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: reduceMotion
                  ? { duration: motionTokens.duration.instant }
                  : {
                      ...motionTokens.spring.snappy,
                      opacity: {
                        duration: motionTokens.duration.fast,
                        ease: [...motionTokens.ease.enter],
                      },
                    },
              }}
              exit={{
                opacity: 0,
                ...(reduceMotion ? {} : { y: -4, scale: 0.98 }),
                transition: {
                  duration: motionTokens.duration.instant,
                  ease: [...motionTokens.ease.standard],
                },
              }}
              role="presentation"
            >
              <AutoHeight reduceMotion={reduceMotion}>
                <div
                  ref={listboxRef}
                  id={listboxId}
                  className={styles.listbox}
                  role="listbox"
                  aria-label={`${label} options`}
                  onScroll={(event) =>
                    setScrollTop(event.currentTarget.scrollTop)
                  }
                >
                  {count ? (
                    <>
                      {/* pui: spacers stand in for the rows above and below the window, so the scrollbar spans the whole list. */}
                      {first > 0 && (
                        <div
                          aria-hidden="true"
                          style={{ height: first * rowHeight }}
                        />
                      )}
                      {filteredOptions
                        .slice(first, last)
                        .map((option, offset) =>
                          renderRow(option, first + offset),
                        )}
                      {last < count && (
                        <div
                          aria-hidden="true"
                          style={{ height: (count - last) * rowHeight }}
                        />
                      )}
                    </>
                  ) : (
                    <motion.div
                      className={styles.empty}
                      role="status"
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,
                              y: 4,
                              filter: `blur(${motionTokens.blur.soft}px)`,
                            }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: motionTokens.duration.standard,
                        ease: [...motionTokens.ease.enter],
                      }}
                    >
                      {emptyMessage}
                    </motion.div>
                  )}
                </div>
              </AutoHeight>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  },
);

ComboboxBase.displayName = "Combobox";

/** pui: generic over the option type, so renderOption receives the fields you add to each option. */
export const Combobox = ComboboxBase as <T extends ComboboxOption = ComboboxOption>(
  props: ComboboxProps<T> & RefAttributes<HTMLInputElement>,
) => ReactElement | null;
