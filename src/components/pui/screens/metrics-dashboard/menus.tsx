import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { Button } from "../../button/button";
import { DropdownMenu } from "../../dropdown-menu/dropdown-menu";
import { Icon } from "./icons";
import { DIMS, FILTER_DIMS, filterKey, RANGES, rangeLabel, rangeShort, type Dim, type Filter, type FilterOption, type Range, type RangeKey } from "./model";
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

/** The date range: pui's dropdown menu with a check on the current preset. Narrow screens show the short label. */
export function DateMenu({ range, onChange }: { range: Range; onChange: (key: RangeKey) => void }) {
  return (
    <DropdownMenu
      align="end"
      items={RANGES.map((r) => ({
        label: r.label,
        icon: r.key === range ? <Icon name="check" size={16} /> : <span />,
        onSelect: () => onChange(r.key),
      }))}
      trigger={
        <Button variant="secondary" size="sm" className={styles.trigger}>
          <Icon name="calendarDays" size={16} />
          <span className={styles.triggerLabel}>
            <span className={styles.triggerText}>{rangeLabel(range)}</span>
            <span className={styles.triggerShort} aria-hidden="true">
              {rangeShort(range)}
            </span>
          </span>
          <Icon name="chevronDown" size={15} className={styles.triggerChevron} />
        </Button>
      }
    />
  );
}

type Option = FilterOption & { dim: Dim };

/** Arc's popover holding a combobox over a listbox of filter values, grouped by dimension. */
export function FilterPopover({ options, filters, onAdd }: { options: (dim: Dim) => FilterOption[]; filters: Filter[]; onAdd: (filter: Filter) => void }) {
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
    const chosen = new Set(filters.map(filterKey));
    const rows = options(dim).filter((r) => !chosen.has(filterKey({ dim, id: r.id })));
    const hits = q ? rows.filter((r) => `${DIMS[dim].filter} ${r.label}`.toLowerCase().includes(q)) : rows.slice(0, 4);
    return { dim, options: hits.map((r): Option => ({ dim, id: r.id, label: r.label, code: r.code })) };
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
    onAdd({ dim: o.dim, id: o.id, label: o.label });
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
      <div className={styles.menuAnchor}>
        <Button
          ref={triggerRef}
          variant="ghost"
          size="sm"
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
        </Button>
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
