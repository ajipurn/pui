import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { Icon } from "./icons";
import type { Dim, Site } from "./metrics-dashboard-data";
import { DIMS, FILTER_DIMS, RANGES, type Filter, type RangeKey } from "./model";
import { RowMarker } from "./parts";
import styles from "./metrics-dashboard.module.css";

/** Closes a popup on Escape or a press outside it, returning focus to its trigger on Escape. */
export function useDismiss(open: boolean, close: (restore: boolean) => void, refs: RefObject<HTMLElement | null>[]) {
  const latest = useRef(close);
  latest.current = close;
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (refs.some((r) => r.current?.contains(e.target as Node))) return;
      latest.current(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      latest.current(true);
    };
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, refs]);
}

/** Up, Down, Home and End move focus through a menu's items. */
export function menuKeys(e: KeyboardEvent<HTMLElement>, selector: string) {
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>(selector)];
  const i = items.indexOf(document.activeElement as HTMLElement);
  const n = items.length;
  const next =
    e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowUp" ? (i < 0 ? n - 1 : (i - 1 + n) % n) : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
  if (next < 0) return;
  e.preventDefault();
  items[next]?.focus();
}

/** The date range: Arc's dropdown menu with a check on the current range. */
export function DateMenu({ value, label, short, onChange }: { value: RangeKey | null; label: string; short: string; onChange: (key: RangeKey) => void }) {
  const [open, setOpen] = useState(false);
  const byKeyboard = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerId = useId();
  const menuId = useId();
  const refs = useRef([triggerRef, menuRef]).current;
  useDismiss(open, (restore) => {
    setOpen(false);
    if (restore) triggerRef.current?.focus();
  }, refs);
  // A keyboard opening focuses the first item; a pointer opening focuses the menu itself.
  useLayoutEffect(() => {
    if (!open) return;
    if (byKeyboard.current) menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    else menuRef.current?.focus();
  }, [open]);
  // Focus returns to the trigger; after a pointer pick it does so without a focus ring.
  const pick = (key: RangeKey, byPointer: boolean) => {
    setOpen(false);
    onChange(key);
    if (byPointer) triggerRef.current?.setAttribute("data-quiet", "");
    triggerRef.current?.focus();
  };
  return (
    <div className={styles.menuAnchor}>
      <button
        ref={triggerRef}
        type="button"
        id={triggerId}
        className={styles.trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        data-state={open ? "open" : "closed"}
        onClick={(e) => {
          byKeyboard.current = e.detail === 0;
          setOpen((o) => !o);
        }}
        onKeyDown={(e) => {
          e.currentTarget.removeAttribute("data-quiet");
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            byKeyboard.current = true;
            setOpen(true);
          }
        }}
        onBlur={(e) => e.currentTarget.removeAttribute("data-quiet")}
      >
        <span className={styles.triggerIcon} aria-hidden="true">
          <Icon name="calendarDays" size={16} />
        </span>
        <span className={styles.triggerLabel}>
          <span className={styles.triggerText}>{label}</span>
          <span className={styles.triggerShort} aria-hidden="true">
            {short}
          </span>
        </span>
        <Icon name="chevronDown" size={15} className={styles.triggerChevron} />
      </button>
      {open && (
        <div
          ref={menuRef}
          id={menuId}
          className={`${styles.dropdown} ${styles.dateMenu}`}
          role="menu"
          tabIndex={-1}
          aria-orientation="vertical"
          aria-labelledby={triggerId}
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              e.preventDefault();
              setOpen(false);
              triggerRef.current?.focus();
              return;
            }
            menuKeys(e, '[role="menuitem"]');
          }}
        >
          {RANGES.map((r) => (
            <div
              key={r.key}
              role="menuitem"
              tabIndex={-1}
              className={styles.dropdownItem}
              onClick={(e) => pick(r.key, e.detail !== 0)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  pick(r.key, false);
                }
              }}
              onPointerMove={(e) => e.currentTarget.focus()}
            >
              <span className={styles.dropdownIcon} aria-hidden="true">
                {r.key === value ? <Icon name="check" size={16} /> : <span />}
              </span>
              {r.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface Option {
  dim: Dim;
  id: string;
  label: string;
  code?: string;
}

/** Arc's popover holding a combobox over a listbox of filter values, grouped by dimension. */
export function FilterPopover({ site, filters, onAdd, children }: { site: Site; filters: Filter[]; onAdd: (dim: Dim, id: string) => void; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const refs = useRef([triggerRef, popRef]).current;
  useDismiss(open, (restore) => {
    setOpen(false);
    if (restore) triggerRef.current?.focus();
  }, refs);

  const q = query.trim().toLowerCase();
  const groups = FILTER_DIMS.map((dim) => {
    const rows = site.rows[dim].filter((r) => !filters.some((f) => f.dim === dim && f.id === r.id));
    const hits = q ? rows.filter((r) => `${DIMS[dim].filter} ${r.label}`.toLowerCase().includes(q)) : rows.slice(0, 4);
    return { dim, options: hits.map((r) => ({ dim, id: r.id, label: r.label, code: r.code }) as Option) };
  }).filter((g) => g.options.length);
  const flat = groups.flatMap((g) => g.options);
  const at = Math.min(active, Math.max(0, flat.length - 1));

  useLayoutEffect(() => {
    listRef.current?.querySelector(`[data-index="${at}"]`)?.scrollIntoView({ block: "nearest" });
  }, [at]);

  const apply = (o: Option) => {
    setOpen(false);
    setQuery("");
    setActive(0);
    onAdd(o.dim, o.id);
    triggerRef.current?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const n = flat.length;
    if (!n) return;
    const next = e.key === "ArrowDown" ? Math.min(n - 1, at + 1) : e.key === "ArrowUp" ? Math.max(0, at - 1) : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
    } else if (e.key === "Enter") {
      e.preventDefault();
      apply(flat[at]);
    }
  };

  let index = -1;
  return (
    <div className={styles.chipTools}>
      {children}
      <div className={styles.menuAnchor}>
        <button
          ref={triggerRef}
          type="button"
          className={`${styles.button} ${styles.ghost} ${styles.addFilter}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          data-state={open ? "open" : "closed"}
          onClick={() => {
            setOpen((o) => !o);
            setQuery("");
            setActive(0);
          }}
        >
          <Icon name="listFilter" size={16} />
          Filter
        </button>
        {open && (
          <div ref={popRef} className={`${styles.popover} ${styles.filterPop}`} role="dialog" aria-label="Add a filter" tabIndex={-1}>
            <label className={styles.filterSearch}>
              <Icon name="search" size={16} />
              <input
                autoFocus
                placeholder="Filter by page, source, country…"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={flat.length ? `${listId}-${at}` : undefined}
                aria-autocomplete="list"
                spellCheck={false}
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
              />
            </label>
            <div ref={listRef} id={listId} className={styles.filterList} role="listbox" aria-label="Filter values">
              {groups.map((g) => (
                <div key={g.dim}>
                  <div className={styles.filterGroup} aria-hidden="true">
                    {DIMS[g.dim].filter}
                  </div>
                  {g.options.map((o) => {
                    index += 1;
                    const i = index;
                    return (
                      <div
                        key={o.id}
                        id={`${listId}-${i}`}
                        role="option"
                        aria-selected={i === at}
                        data-index={i}
                        data-active={i === at ? "" : undefined}
                        className={styles.filterOption}
                        onPointerMove={() => setActive(i)}
                        onClick={() => apply(o)}
                      >
                        <span className={styles.optionMarker}>
                          <RowMarker dim={o.dim} id={o.id} code={o.code} />
                        </span>
                        <span className={styles.optionLabel}>{o.label}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
              {!flat.length && <p className={styles.filterEmpty}>No matches</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
