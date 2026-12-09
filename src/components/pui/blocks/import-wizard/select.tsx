import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { CheckIcon, ChevronDownIcon } from "./icons";
import { enter } from "./motion";
import styles from "./select.module.css";
import tokens from "./tokens.module.css";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onValueChange: (value: string) => void;
  className?: string;
}

const GAP = 4;
const EDGE = 8;

/** Keeps the open list under its trigger (above when there is no room) while the page scrolls or resizes. */
function usePlacement(open: boolean, list: RefObject<HTMLElement | null>, trigger: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const l = list.current;
    const t = trigger.current;
    if (!open || !l || !t) return;
    const place = () => {
      const a = t.getBoundingClientRect();
      const h = l.offsetHeight;
      const below = a.bottom + GAP;
      const side = below + h <= innerHeight - EDGE || a.top - GAP - h < EDGE ? "bottom" : "top";
      l.style.left = `${Math.max(EDGE, Math.min(a.left, innerWidth - l.offsetWidth - EDGE))}px`;
      l.style.top = `${side === "bottom" ? below : a.top - GAP - h}px`;
      l.style.minWidth = `${a.width}px`;
      l.dataset.side = side;
    };
    place();
    addEventListener("resize", place);
    addEventListener("scroll", place, true);
    return () => {
      removeEventListener("resize", place);
      removeEventListener("scroll", place, true);
    };
  }, [open, list, trigger]);
}

/**
 * A listbox select. Enter, Space or the arrows open it on the chosen option; arrows, Home and End move,
 * typing jumps to a match, Enter or Space picks, Escape closes. Focus returns to the trigger.
 */
export function Select({ label, value, options, onValueChange, className }: SelectProps) {
  const id = useId();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const valueEl = useRef<HTMLSpanElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const current = options.find((o) => o.value === value) ?? options[0];
  usePlacement(open, list, trigger);

  // Radix-style focus: the highlighted option itself holds focus.
  useLayoutEffect(() => {
    if (open) list.current?.querySelectorAll<HTMLElement>("[role=option]")[active]?.focus({ preventScroll: true });
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (list.current?.contains(t) || trigger.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open]);

  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    enter(valueEl.current, { opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" }, { duration: 300 });
  }, [value]);

  const show = () => {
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
      Tab: () => {},
    };
    const run = keys[e.key];
    if (run) {
      e.preventDefault();
      e.stopPropagation();
      run();
      return;
    }
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = performance.now();
      const t = typed.current;
      t.text = (now - t.at < 700 ? t.text : "") + e.key.toLowerCase();
      t.at = now;
      const k = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
      if (k >= 0) setActive(k);
    }
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <button
        ref={trigger}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-autocomplete="none"
        data-state={open ? "open" : "closed"}
        className={`${styles.trigger} ${className ?? ""}`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className={styles.srOnly}>
          <span style={{ pointerEvents: "none" }}>{current?.label}</span>
        </span>
        <span className={styles.valueText} aria-hidden="true">
          <span ref={valueEl}>{current?.label}</span>
        </span>
        <span aria-hidden="true" className={styles.chevron}>
          <ChevronDownIcon />
        </span>
      </button>
      {open &&
        createPortal(
          <div
            ref={list}
            id={listId}
            role="listbox"
            tabIndex={-1}
            data-state="open"
            data-side="bottom"
            className={`${tokens.tokens} ${styles.content}`}
            onKeyDown={onListKey}
          >
            <div className={styles.viewport} role="presentation">
              {options.map((o, k) => (
                <div
                  key={o.value}
                  role="option"
                  aria-labelledby={`${listId}-${k}`}
                  aria-selected={o.value === value && k === active}
                  data-state={o.value === value ? "checked" : "unchecked"}
                  data-highlighted={k === active ? "" : undefined}
                  tabIndex={-1}
                  className={styles.item}
                  onPointerMove={() => k !== active && setActive(k)}
                  onClick={() => pick(k)}
                >
                  <span id={`${listId}-${k}`}>{o.label}</span>
                  {o.value === value && (
                    <span aria-hidden="true" className={styles.indicator}>
                      <CheckIcon size={16} stroke={1.75} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
