import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Icon, type IconName } from "./icons";
import styles from "./data-grid.module.css";

export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** A critically damped spring (the "snappy" curve) sampled as a CSS linear() easing. */
export const SPRING_EASING = (() => {
  const w = 4 / 0.44; // reaches 90% at half its 0.44s run
  const pts: string[] = [];
  for (let i = 0; i <= 36; i++) {
    const t = (i / 36) * 0.44 * 2;
    const x = i === 36 ? 1 : 1 - (1 + w * t) * Math.exp(-w * t);
    pts.push(`${x.toFixed(4)} ${((i / 36) * 100).toFixed(2)}%`);
  }
  return `linear(${pts.join(", ")})`;
})();

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/** Value that works controlled (value given) or uncontrolled (internal state seeded from the default). */
export function useControllable<T>(value: T | undefined, initial: T | (() => T), onChange?: (v: T) => void) {
  const [inner, setInner] = useState<T>(initial);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const ref = useRef({ current, controlled, onChange });
  ref.current = { current, controlled, onChange };
  const set = useRef((next: T) => {
    if (!ref.current.controlled) setInner(next);
    ref.current.onChange?.(next);
  }).current;
  return [current, set] as const;
}

/* Rolling counter */

export function Counter({ text }: { text: string }) {
  const chars = [...text];
  return (
    <span className={styles.counter}>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden style={{ display: "inline-flex" }}>
        {chars.map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={chars.length - i} className={styles.digit}>
              <span className={styles.digitSizer}>0</span>
              {DIGITS.map((d, n) => (
                <span key={d} className={styles.glyph} data-on={n === Number(ch) || undefined} style={{ transform: n === Number(ch) ? "none" : `translateY(${(n - Number(ch)) * 100}%)` }}>
                  {d}
                </span>
              ))}
            </span>
          ) : (
            <span key={chars.length - i}>{ch}</span>
          ),
        )}
      </span>
    </span>
  );
}
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Content that swaps with a short slide, fade and blur whenever its key changes:
 * the old content leaves upward while the new one enters from below, in the same grid cell.
 */
export function SwapIn({ swapKey, reduced, className, children }: { swapKey: string; reduced: boolean; className?: string; children: ReactNode }) {
  const [current, setCurrent] = useState(swapKey);
  const [leaving, setLeaving] = useState<{ key: string; node: ReactNode } | null>(null);
  const lastNode = useRef<ReactNode>(children);
  if (current !== swapKey) {
    setLeaving({ key: current, node: lastNode.current });
    setCurrent(swapKey);
  }
  const enter = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    lastNode.current = children;
  });
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    enter.current?.animate(
      reduced
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
            { opacity: 1, filter: "blur(0px)", transform: "none" },
          ],
      { duration: reduced ? 120 : 240, easing: EASE },
    );
  }, [current, reduced]);
  return (
    <>
      {leaving && (
        <div
          key={`leave-${leaving.key}`}
          className={className}
          aria-hidden
          style={{ pointerEvents: "none" }}
          ref={(el) => {
            if (!el || el.dataset.leaving) return;
            el.dataset.leaving = "";
            const a = el.animate(
              reduced
                ? [{ opacity: 1 }, { opacity: 0 }]
                : [
                    { opacity: 1, filter: "blur(0px)", transform: "none" },
                    { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" },
                  ],
              { duration: reduced ? 100 : 180, easing: EASE, fill: "forwards" },
            );
            a.onfinish = () => setLeaving((l) => (l?.key === leaving.key ? null : l));
          }}
        >
          {leaving.node}
        </div>
      )}
      <div key={current} ref={enter} className={className}>
        {children}
      </div>
    </>
  );
}

/* Popovers */

export type Placement = "start" | "end";

/** A fixed-position surface anchored under an element, closed by Escape, Tab or a press outside. */
export function Popover({
  anchor,
  onClose,
  align = "start",
  role,
  label,
  id,
  className,
  focusFirst = true,
  offset = 4,
  children,
  onKeyDown,
}: {
  anchor: HTMLElement;
  offset?: number;
  onClose: (reason: "escape" | "outside" | "tab") => void;
  align?: Placement;
  role: "menu" | "dialog" | "listbox";
  label?: string;
  id?: string;
  className?: string;
  /** true focuses the first item, "container" the surface itself, false leaves focus alone. */
  focusFirst?: boolean | "container";
  children: ReactNode;
  onKeyDown?: (e: ReactKeyboardEvent<HTMLDivElement>) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number; origin: string } | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useLayoutEffect(() => {
    const place = () => {
      const el = ref.current;
      if (!el) return;
      const a = anchor.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      let left = align === "end" ? a.right - w : a.left;
      left = Math.max(8, Math.min(left, innerWidth - w - 8));
      let top = a.bottom + offset;
      let below = true;
      if (top + h > innerHeight - 8 && a.top - offset - h > 8) {
        top = a.top - offset - h;
        below = false;
      }
      setPos({ left, top, origin: `${align === "end" ? "right" : "left"} ${below ? "top" : "bottom"}` });
    };
    place();
    addEventListener("resize", place);
    addEventListener("scroll", place, true);
    return () => {
      removeEventListener("resize", place);
      removeEventListener("scroll", place, true);
    };
  }, [anchor, align, offset]);

  useEffect(() => {
    if (focusFirst === "container") ref.current?.focus({ preventScroll: true });
    else if (focusFirst) {
      const first = ref.current?.querySelector<HTMLElement>("[data-autofocus], [role^=menuitem], [role=checkbox], button, input");
      (first ?? ref.current)?.focus({ preventScroll: true });
    }
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || anchor.contains(t)) return;
      closeRef.current("outside");
    };
    document.addEventListener("pointerdown", down, true);
    return () => document.removeEventListener("pointerdown", down, true);
  }, [anchor, focusFirst]);

  return createPortal(
    <div
      ref={ref}
      id={id}
      role={role}
      aria-label={label}
      tabIndex={-1}
      className={`${styles.popover} ${className ?? ""}`}
      data-state="open"
      style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, transformOrigin: pos?.origin, opacity: pos ? undefined : 0 }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          closeRef.current("escape");
        } else if (e.key === "Tab") {
          e.preventDefault();
          closeRef.current("tab");
        }
      }}
    >
      {children}
    </div>,
    document.body,
  );
}

export type MenuEntry =
  | { kind: "separator" }
  | {
      kind: "item" | "checkbox" | "radio";
      label: string;
      icon?: IconName;
      checked?: boolean;
      meta?: ReactNode;
      trailing?: IconName;
      keepOpen?: boolean;
      disabled?: boolean;
      onSelect: () => void;
    };

const ROLE = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" } as const;

/** A menu of items with roving focus: arrows, Home/End, Enter or Space to pick, Escape to close. */
export function Menu({
  anchor,
  onClose,
  label,
  entries,
  align = "end",
  id,
  offset,
  byPointer = false,
}: {
  anchor: HTMLElement;
  onClose: (reason: "escape" | "outside" | "tab" | "select") => void;
  label?: string;
  entries: MenuEntry[];
  align?: Placement;
  id?: string;
  offset?: number;
  /** Opened with a pointer: focus waits on the menu until an arrow key picks the first item. */
  byPointer?: boolean;
}) {
  const move = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>("[role^=menuitem]:not([aria-disabled=true])")];
    const i = items.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      items[Math.max(0, Math.min(items.length - 1, n))]?.focus();
    };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i < 0 ? items.length - 1 : i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(items.length - 1);
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const k = e.key.toLowerCase();
      const start = i + 1;
      for (let n = 0; n < items.length; n++) {
        const it = items[(start + n) % items.length];
        if (it.textContent?.trim().toLowerCase().startsWith(k)) {
          it.focus();
          break;
        }
      }
    }
  };
  const hasChecks = entries.some((e) => e.kind === "checkbox");
  const body = entries.map((entry, i) => {
    if (entry.kind === "separator") return <div key={i} role="separator" aria-orientation="horizontal" className={styles.menuSeparator} />;
    const pick = () => {
      if (entry.disabled) return;
      entry.onSelect();
      if (!entry.keepOpen) onClose("select");
    };
    return (
      <div
        key={i}
        role={ROLE[entry.kind]}
        aria-checked={entry.kind === "item" ? undefined : !!entry.checked}
        aria-disabled={entry.disabled || undefined}
        data-state={entry.kind === "item" ? undefined : entry.checked ? "checked" : "unchecked"}
        tabIndex={-1}
        className={styles.menuItem}
        onClick={pick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pick();
          }
        }}
        onPointerMove={(e) => e.currentTarget.focus({ preventScroll: true })}
      >
        {entry.kind === "checkbox" ? (
          <span className={styles.menuCheck} data-on={entry.checked || undefined} aria-hidden>
            <Icon name="check" size={12} strokeWidth={2.25} />
          </span>
        ) : (
          entry.icon && <Icon name={entry.icon} />
        )}
        <span className={styles.menuText}>{entry.label}</span>
        {entry.trailing && <Icon name={entry.trailing} size={14} style={{ color: "var(--dg-muted)" }} />}
        {entry.kind === "radio" && entry.checked ? (
          <span className={styles.menuMeta} data-state="checked">
            <Icon name="check" size={16} />
          </span>
        ) : (
          entry.meta && <span className={styles.menuMeta}>{entry.meta}</span>
        )}
      </div>
    );
  });
  return (
    <Popover anchor={anchor} onClose={onClose} align={align} role="menu" label={label} id={id} onKeyDown={move} offset={offset} focusFirst={byPointer ? "container" : true}>
      {hasChecks ? (
        <>
          <div className={styles.menuScroll}>{body.filter((_, i) => entries[i].kind === "checkbox")}</div>
          {body.filter((_, i) => entries[i].kind !== "checkbox")}
        </>
      ) : (
        body
      )}
    </Popover>
  );
}

/* Calendar for date cells */

const MONTH_FMT = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const DAY_FMT = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const DAY = 86_400_000;

const isoOf = (t: number) => new Date(t).toISOString().slice(0, 10);
const timeOf = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const todayIso = () => {
  const d = new Date();
  return isoOf(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
};
const addMonths = (iso: string, n: number) => {
  const d = new Date(timeOf(iso));
  const day = d.getUTCDate();
  const t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
  return isoOf(t + (Math.min(day, last) - 1) * DAY);
};

export function Calendar({ value, label, onPick, onCancel }: { value: string | null; label: string; onPick: (iso: string) => void; onCancel: () => void }) {
  const [focus, setFocus] = useState(value ?? todayIso());
  const grid = useRef<HTMLDivElement>(null);
  const headingId = useRef(`dg-cal-${Math.random().toString(36).slice(2)}`).current;
  const first = new Date(timeOf(focus));
  const monthStart = Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), 1);
  const start = monthStart - new Date(monthStart).getUTCDay() * DAY;
  const today = todayIso();
  const month = first.getUTCMonth();

  useEffect(() => {
    grid.current?.querySelector<HTMLElement>(`[data-date="${focus}"]`)?.focus({ preventScroll: true });
  }, [focus]);

  const key = (e: ReactKeyboardEvent) => {
    const t = timeOf(focus);
    const d = new Date(t).getUTCDay();
    const moves: Record<string, () => string> = {
      ArrowLeft: () => isoOf(t - DAY),
      ArrowRight: () => isoOf(t + DAY),
      ArrowUp: () => isoOf(t - 7 * DAY),
      ArrowDown: () => isoOf(t + 7 * DAY),
      Home: () => isoOf(t - d * DAY),
      End: () => isoOf(t + (6 - d) * DAY),
      PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1),
    };
    if (moves[e.key]) {
      e.preventDefault();
      setFocus(moves[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPick(focus);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onCancel();
    }
  };

  return (
    <section className={styles.calendar} aria-labelledby={headingId}>
      <div className={styles.calendarHeader}>
        <h2 id={headingId} className={styles.calendarTitle} aria-live="polite">
          {MONTH_FMT.format(monthStart)}
        </h2>
        <div className={styles.calendarNav}>
          <button type="button" className={styles.calendarToday} aria-label={`Today, ${DAY_FMT.format(timeOf(today))}`} onClick={() => setFocus(today)}>
            Today
          </button>
          <button type="button" className={styles.calendarNavButton} aria-label="Previous month" onClick={() => setFocus(addMonths(focus, -1))}>
            <Icon name="chevron-left" />
          </button>
          <button type="button" className={styles.calendarNavButton} aria-label="Next month" onClick={() => setFocus(addMonths(focus, 1))}>
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>
      <div className={styles.calendarWeekdays} aria-hidden>
        {WEEKDAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div ref={grid} role="grid" className={styles.calendarGrid} aria-label={`${label}, ${MONTH_FMT.format(monthStart)}`} onKeyDown={key}>
        {[0, 1, 2, 3, 4, 5].map((w) => (
          <div key={w} role="row" className={styles.calendarWeek}>
            {[0, 1, 2, 3, 4, 5, 6].map((d) => {
              const t = start + (w * 7 + d) * DAY;
              const iso = isoOf(t);
              return (
                <button
                  key={d}
                  type="button"
                  role="gridcell"
                  data-date={iso}
                  aria-label={DAY_FMT.format(t)}
                  aria-selected={iso === value}
                  tabIndex={iso === focus ? 0 : -1}
                  data-outside={new Date(t).getUTCMonth() !== month || undefined}
                  data-today={iso === today || undefined}
                  className={styles.calendarDay}
                  onClick={() => onPick(iso)}
                >
                  <span className={styles.calendarDayNumber}>{new Date(t).getUTCDate()}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
