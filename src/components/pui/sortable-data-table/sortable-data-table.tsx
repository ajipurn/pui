// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui measures the column widths again once a loading web font arrives, and adds DataTable (at the end), a grid for app lists drawn with this table's look.
"use client";

import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import type {
  InputHTMLAttributes,
  KeyboardEvent,
  MouseEvent as ReactMouseEvent,
  ReactNode,
  RefObject,
} from "react";
import { ArrowUp } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type Transition,
  type Variants,
} from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./sortable-data-table.module.css";

export type SortDirection = "asc" | "desc";
export type SortState = { key: string; direction: SortDirection };

export type DataColumn<T> = {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => ReactNode;
  /** Right-aligns the column with tabular numerals. Detected when every value is a number. */
  numeric?: boolean;
  /** Fixed width such as 120 or "20%". Other columns are measured once and held, so sorting never reflows them. */
  width?: number | string;
};

export type SortableDataTableProps<T extends Record<string, unknown>> = {
  rows: T[];
  columns: DataColumn<T>[];
  rowKey: keyof T | ((row: T) => string);
  caption?: string;
  emptyMessage?: string;
  /** Sort applied on the first render. */
  defaultSort?: SortState;
  onSortChange?: (sort: SortState) => void;
  /** Adds a checkbox column, row click selection, and a count line with a clear action. */
  selectable?: boolean;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  /** Noun for the count line, as in "6 projects". */
  itemName?: { one: string; other: string };
};

const collator = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});
const isEmpty = (value: unknown) => value == null || value === "";
const comparable = (value: unknown) =>
  value instanceof Date ? value.getTime() : value;
const blur = (px: number) => `blur(${px}px)`;
const enter: Transition = {
  duration: motionTokens.duration.standard,
  ease: [...motionTokens.ease.enter],
};
const leave: Transition = {
  duration: motionTokens.duration.fast,
  ease: [...motionTokens.ease.standard],
};
const instant: Transition = { duration: motionTokens.duration.instant };
/** Changing text rises in from the side it is moving toward and lifts away on the other. */
const rise: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: `${0.3 * direction}em`,
    filter: blur(motionTokens.blur.soft),
  }),
  shown: { opacity: 1, y: "0em", filter: blur(0), transition: enter },
  gone: (direction: number) => ({
    opacity: 0,
    y: `${-0.3 * direction}em`,
    filter: blur(motionTokens.blur.subtle),
    transition: leave,
  }),
};
/** Reduced motion keeps the same properties as rise (no travel, no blur) so the server and a reduced-motion client render identical styles. */
const fade: Variants = {
  enter: { opacity: 0, y: "0em", filter: blur(0) },
  shown: { opacity: 1, y: "0em", filter: blur(0), transition: instant },
  gone: { opacity: 0, y: "0em", filter: blur(0), transition: instant },
};
/** Check and dash share three points, so the header box morphs between all and some. */
const checkPath = "M4.25 9.25 L7.25 12.25 L13.75 5.75";
const dashPath = "M4.75 9 L9 9 L13.25 9";

/** Text that changes in place. The slot eases to the new width, so the words beside it never jump. */
function Swap({
  value,
  direction,
  reduced,
  className,
}: {
  value: string;
  direction: number;
  reduced: boolean;
  className?: string;
}) {
  const inner = useRef<HTMLSpanElement>(null);
  const width = useMotionValue<number | string>("auto");
  useLayoutEffect(() => {
    const node = inner.current;
    if (!node) return;
    let settled = false;
    const measure = () => {
      const next = node.getBoundingClientRect().width;
      if (settled && !reduced) animate(width, next, motionTokens.spring.morph);
      else width.jump(next);
      settled = true;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, width]);
  return (
    <motion.span
      className={[styles.swap, className].filter(Boolean).join(" ")}
      style={{ width }}
    >
      <span ref={inner} className={styles.swapInner}>
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.span
            key={value}
            className={styles.swapText}
            custom={direction}
            variants={reduced ? fade : rise}
            initial="enter"
            animate="shown"
            exit="gone"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.span>
  );
}

/** The arrow fades in where a column becomes sorted and flips on a spring when the direction changes. */
function SortGlyph({
  active,
  descending,
  reduced,
}: {
  active: boolean;
  descending: boolean;
  reduced: boolean;
}) {
  const rotate = useMotionValue(descending ? 180 : 0);
  const seen = useRef({ active, hiddenAt: -Infinity });
  useLayoutEffect(() => {
    const state = seen.current;
    if (active) {
      // Turn only while the arrow is visible; a freshly shown arrow starts pointing the right way.
      const visible = state.active || performance.now() - state.hiddenAt < 160;
      if (visible && !reduced)
        animate(rotate, descending ? 180 : 0, motionTokens.spring.snappy);
      else rotate.jump(descending ? 180 : 0);
    } else if (state.active) state.hiddenAt = performance.now();
    state.active = active;
  }, [active, descending, reduced, rotate]);
  const transition: Transition = reduced
    ? instant
    : active
      ? { opacity: enter, filter: enter, scale: motionTokens.spring.snappy }
      : {
          duration: motionTokens.duration.instant,
          ease: [...motionTokens.ease.standard],
        };
  return (
    <span className={styles.sortIcon} aria-hidden="true">
      <ArrowUp className={styles.sortHint} size={16} strokeWidth={1.75} />
      <motion.span
        className={styles.sortArrow}
        style={{ rotate }}
        initial={false}
        animate={
          active
            ? { opacity: 1, scale: 1, filter: blur(0) }
            : { opacity: 0, scale: 0.6, filter: blur(motionTokens.blur.subtle) }
        }
        transition={transition}
      >
        <ArrowUp size={16} strokeWidth={1.75} />
      </motion.span>
    </span>
  );
}

function SelectBox({
  checked,
  mixed = false,
  label,
  nav,
  reduced,
  onToggle,
  inputRef,
  input,
}: {
  checked: boolean;
  mixed?: boolean;
  label: string;
  nav: "head" | "row";
  reduced: boolean;
  onToggle: (extend: boolean) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  /** pui: more attributes for the checkbox (DataTable's disabled boxes, tab order and labels). */
  input?: InputHTMLAttributes<HTMLInputElement>;
}) {
  const local = useRef<HTMLInputElement>(null);
  const ref = inputRef ?? local;
  const on = checked || mixed;
  useLayoutEffect(() => {
    if (ref.current) ref.current.indeterminate = mixed;
  }, [mixed, ref]);
  const opacity: Transition = {
    duration: on ? motionTokens.duration.instant : motionTokens.duration.fast,
    ease: [...motionTokens.ease.standard],
  };
  return (
    <label className={styles.selectHit}>
      <input
        ref={ref}
        type="checkbox"
        className={styles.selectInput}
        checked={checked}
        aria-label={label}
        data-nav={nav}
        {...input}
        onChange={(event) =>
          onToggle((event.nativeEvent as MouseEvent).shiftKey === true)
        }
      />
      <span
        className={styles.selectBox}
        data-on={on || undefined}
        aria-hidden="true"
      >
        <motion.span
          className={styles.selectFill}
          initial={false}
          animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.6 }}
          transition={
            reduced
              ? { duration: 0 }
              : { scale: motionTokens.spring.snappy, opacity }
          }
        />
        <svg
          className={styles.selectMark}
          viewBox="0 0 18 18"
          fill="none"
          focusable="false"
        >
          <motion.path
            initial={false}
            animate={{
              d: mixed ? dashPath : checkPath,
              pathLength: on ? 1 : 0,
              opacity: on ? 1 : 0,
            }}
            transition={
              reduced
                ? { duration: 0 }
                : {
                    d: motionTokens.spring.morph,
                    pathLength: motionTokens.spring.snappy,
                    opacity,
                  }
            }
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </label>
  );
}

export function SortableDataTable<T extends Record<string, unknown>>({
  rows,
  columns,
  rowKey,
  caption = "Data table",
  emptyMessage = "No rows to show",
  defaultSort,
  onSortChange,
  selectable = false,
  selectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  itemName = { one: "row", other: "rows" },
}: SortableDataTableProps<T>) {
  const reduced = useReducedMotion() ?? false;
  const tableRef = useRef<HTMLTableElement>(null);
  const selectAllRef = useRef<HTMLInputElement>(null);
  const anchor = useRef<string | null>(null);
  const [sort, setSort] = useState<SortState | null>(defaultSort ?? null);
  const [announcement, setAnnouncement] = useState("");
  const [internalSelection, setInternalSelection] = useState<string[]>(
    defaultSelectedKeys ?? [],
  );
  const selection = useMemo(
    () => new Set(selectedKeys ?? internalSelection),
    [internalSelection, selectedKeys],
  );

  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    return rows
      .map((row, index) => ({ row, index }))
      .sort((a, b) => {
        const left = comparable(a.row[sort.key]);
        const right = comparable(b.row[sort.key]);
        // Empty values stay at the bottom in both directions.
        if (isEmpty(left) || isEmpty(right))
          return isEmpty(left) === isEmpty(right)
            ? a.index - b.index
            : isEmpty(left)
              ? 1
              : -1;
        const result =
          typeof left === "number" && typeof right === "number"
            ? left - right
            : collator.compare(String(left), String(right));
        return (
          (sort.direction === "asc" ? result : -result) || a.index - b.index
        );
      })
      .map((entry) => entry.row);
  }, [rows, sort]);

  const numeric = useMemo(
    () =>
      new Set(
        columns
          .filter(
            (column) =>
              column.numeric ??
              (rows.some((row) => typeof row[column.key] === "number") &&
                rows.every(
                  (row) =>
                    typeof row[column.key] === "number" ||
                    isEmpty(row[column.key]),
                )),
          )
          .map((column) => column.key),
      ),
    [columns, rows],
  );
  const getRowKey = (row: T) =>
    String(typeof rowKey === "function" ? rowKey(row) : row[rowKey]);
  const keys = sortedRows.map(getRowKey);
  const order = keys.join("\u0000");
  const selectedCount = keys.filter((key) => selection.has(key)).length;
  const allSelected = keys.length > 0 && selectedCount === keys.length;

  // pui: a web font still loading at mount would leave the widths measured in the fallback font, so they are measured again once it arrives.
  // (Arc's pages render on the server with the font already in place, so they never hit this.)
  const [fontEpoch, setFontEpoch] = useState(0);
  useLayoutEffect(() => {
    if (
      typeof document === "undefined" ||
      !document.fonts ||
      document.fonts.status !== "loading"
    )
      return;
    let live = true;
    void document.fonts.ready.then(() => {
      if (live) setFontEpoch((epoch) => epoch + 1);
    });
    return () => {
      live = false;
    };
  }, []);

  // Measure the natural column widths once, then hold them with a fixed layout so nothing reflows while rows move.
  const signature = [
    fontEpoch,
    selectable ? "select" : "",
    ...columns.map((column) => column.key),
  ].join("\u0000");
  const [locked, setLocked] = useState<{
    signature: string;
    widths: Record<string, number>;
  } | null>(null);
  const widths = locked?.signature === signature ? locked.widths : null;
  useLayoutEffect(() => {
    const table = tableRef.current;
    if (!table || widths) return;
    const measure = () => {
      const total = table.getBoundingClientRect().width;
      if (!total || getComputedStyle(table).display !== "table") return false;
      const next: Record<string, number> = {};
      table
        .querySelectorAll<HTMLElement>("thead th[data-key]")
        .forEach((cell) => {
          next[cell.dataset.key ?? ""] =
            (cell.getBoundingClientRect().width / total) * 100;
        });
      setLocked({ signature, widths: next });
      return true;
    };
    if (measure()) return;
    const observer = new ResizeObserver(() => {
      if (measure()) observer.disconnect();
    });
    observer.observe(table);
    return () => observer.disconnect();
  }, [signature, widths]);

  // A still tint under the sorted column fills the gaps that open while rows pass each other.
  const [band, setBand] = useState<{ left: number; width: number } | null>(
    null,
  );
  const seenSort = useRef(false);
  useLayoutEffect(() => {
    const table = tableRef.current;
    const key = sort?.key;
    const update = () => {
      const cell = key
        ? table?.querySelector<HTMLElement>(
            `thead th[data-key="${CSS.escape(key)}"]`,
          )
        : null;
      setBand((current) =>
        !cell
          ? null
          : current?.left === cell.offsetLeft &&
              current.width === cell.offsetWidth
            ? current
            : { left: cell.offsetLeft, width: cell.offsetWidth },
      );
    };
    update();
    if (!table || !key) return;
    // On a phone the header is a scrolling strip of sort controls; keep the active one in view.
    const cell = table.querySelector<HTMLElement>(
      `thead th[data-key="${CSS.escape(key)}"]`,
    );
    const strip = cell?.parentElement;
    if (
      cell &&
      strip &&
      strip.scrollWidth > strip.clientWidth &&
      getComputedStyle(table).display !== "table"
    ) {
      const bounds = strip.getBoundingClientRect(),
        target = cell.getBoundingClientRect(),
        inset = 8;
      const start =
        Math.max(
          bounds.left,
          strip.querySelector("th:not([data-key])")?.getBoundingClientRect()
            .right ?? bounds.left,
        ) + inset;
      const shift =
        target.right > bounds.right - inset
          ? target.right - bounds.right + inset
          : target.left < start
            ? target.left - start
            : 0;
      if (shift)
        strip.scrollTo({
          left: strip.scrollLeft + shift,
          behavior: reduced || !seenSort.current ? "auto" : "smooth",
        });
    }
    seenSort.current = true;
    const observer = new ResizeObserver(update);
    observer.observe(table);
    return () => observer.disconnect();
  }, [reduced, sort?.key, widths]);

  const shownCount = selectedCount || keys.length;
  const noun = selectedCount
    ? "selected"
    : keys.length === 1
      ? itemName.one
      : itemName.other;
  const [lastCount, setLastCount] = useState(shownCount);
  const [countDirection, setCountDirection] = useState(1);
  if (shownCount !== lastCount) {
    setLastCount(shownCount);
    setCountDirection(shownCount > lastCount ? 1 : -1);
  }

  function sortBy(column: DataColumn<T>) {
    const next: SortState = {
      key: column.key,
      direction:
        sort?.key === column.key && sort.direction === "asc" ? "desc" : "asc",
    };
    setSort(next);
    onSortChange?.(next);
    setAnnouncement(
      `Sorted by ${column.label}, ${next.direction === "asc" ? "ascending" : "descending"}`,
    );
  }

  function commit(next: Set<string>) {
    const list = keys.filter((key) => next.has(key));
    if (selectedKeys === undefined) setInternalSelection(list);
    onSelectionChange?.(list);
    setAnnouncement(
      list.length
        ? `${list.length} of ${keys.length} selected`
        : "Selection cleared",
    );
  }

  function toggleRow(key: string, extend: boolean) {
    const next = new Set(selection);
    const checked = !selection.has(key);
    const from = extend && anchor.current ? keys.indexOf(anchor.current) : -1;
    const to = keys.indexOf(key);
    (from < 0
      ? [key]
      : keys.slice(Math.min(from, to), Math.max(from, to) + 1)
    ).forEach((item) => (checked ? next.add(item) : next.delete(item)));
    anchor.current = key;
    commit(next);
  }

  function clearSelection() {
    commit(new Set());
    selectAllRef.current?.focus();
  }

  function onRowClick(
    event: ReactMouseEvent<HTMLTableRowElement>,
    key: string,
  ) {
    if (
      !selectable ||
      (event.target as HTMLElement).closest(
        "a, button, input, label, select, textarea, [role='button'], [contenteditable='true']",
      ) ||
      window.getSelection()?.toString()
    )
      return;
    toggleRow(key, event.shiftKey);
    // Keep the keyboard path where the pointer left off, so arrows continue from this row.
    event.currentTarget
      .querySelector<HTMLInputElement>("input[type='checkbox']")
      ?.focus({ preventScroll: true });
  }

  /** Arrows walk the header controls and the row checkboxes; Escape clears the selection. */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (event.key === "Escape" && selectedCount) {
      event.preventDefault();
      event.stopPropagation();
      if (target.dataset.clear !== undefined) clearSelection();
      else commit(new Set());
      return;
    }
    const nav = target.dataset.nav;
    if (!nav) return;
    const list = (name: string) => [
      ...event.currentTarget.querySelectorAll<HTMLElement>(
        `[data-nav="${name}"]`,
      ),
    ];
    const items = list(nav);
    const index = items.indexOf(target);
    const steps: Record<string, [HTMLElement[], number]> =
      nav === "head"
        ? {
            ArrowRight: [items, index + 1],
            ArrowLeft: [items, index - 1],
            Home: [items, 0],
            End: [items, items.length - 1],
            ...(target === selectAllRef.current
              ? { ArrowDown: [list("row"), 0] }
              : {}),
          }
        : {
            ArrowDown: [items, index + 1],
            ArrowUp:
              index === 0 && selectAllRef.current
                ? [[selectAllRef.current], 0]
                : [items, index - 1],
            Home: [items, 0],
            End: [items, items.length - 1],
          };
    const step = steps[event.key];
    const next = step?.[0][step[1]];
    if (!next) return;
    event.preventDefault();
    next.focus();
  }

  return (
    <div className={styles.wrapper} onKeyDown={onKeyDown}>
      <div className={styles.scroller}>
        {band ? (
          <span
            className={styles.band}
            style={{ left: band.left, width: band.width }}
            aria-hidden="true"
          />
        ) : null}
        <table
          ref={tableRef}
          role="table"
          className={styles.table}
          data-fixed={widths ? "" : undefined}
          data-selectable={selectable || undefined}
        >
          <caption>{caption}</caption>
          <colgroup>
            {selectable ? <col className={styles.selectCol} /> : null}
            {columns.map((column, index) => (
              <col
                key={column.key}
                style={{
                  width:
                    column.width !== undefined
                      ? typeof column.width === "number"
                        ? `${column.width}px`
                        : column.width
                      : widths && index > 0
                        ? `${widths[column.key]}%`
                        : undefined,
                }}
              />
            ))}
          </colgroup>
          <thead role="rowgroup">
            <tr role="row">
              {selectable ? (
                <th
                  scope="col"
                  role="columnheader"
                  className={styles.selectCell}
                >
                  <SelectBox
                    inputRef={selectAllRef}
                    checked={allSelected}
                    mixed={selectedCount > 0 && !allSelected}
                    label="Select all rows"
                    nav="head"
                    reduced={reduced}
                    onToggle={() =>
                      commit(allSelected ? new Set() : new Set(keys))
                    }
                  />
                </th>
              ) : null}
              {columns.map((column, index) => {
                const active = sort?.key === column.key;
                const sortable = column.sortable !== false;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    role="columnheader"
                    data-key={column.key}
                    data-primary={index === 0 || undefined}
                    data-sorted={active || undefined}
                    data-numeric={numeric.has(column.key) || undefined}
                    data-sortable={sortable || undefined}
                    aria-sort={
                      !sortable
                        ? undefined
                        : active
                          ? sort.direction === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                    }
                  >
                    {sortable ? (
                      <button
                        className={styles.sortButton}
                        type="button"
                        data-nav="head"
                        onClick={() => sortBy(column)}
                        aria-label={`Sort by ${column.label}${active ? `, currently ${sort.direction === "asc" ? "ascending" : "descending"}` : ""}`}
                      >
                        <span className={styles.sortInner}>
                          <span>{column.label}</span>
                          <SortGlyph
                            active={active}
                            descending={active && sort.direction === "desc"}
                            reduced={reduced}
                          />
                        </span>
                      </button>
                    ) : (
                      column.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {sortedRows.length ? (
              sortedRows.map((row, index) => {
                const key = keys[index]!;
                const selected = selectable && selection.has(key);
                return (
                  <motion.tr
                    key={key}
                    role="row"
                    layout={reduced ? false : "position"}
                    layoutDependency={order}
                    transition={motionTokens.spring.smooth}
                    data-selected={selected || undefined}
                    onClick={(event) => onRowClick(event, key)}
                    onMouseDown={(event) => {
                      if (selectable && event.shiftKey) event.preventDefault();
                    }}
                  >
                    {selectable ? (
                      <td role="cell" className={styles.selectCell}>
                        <SelectBox
                          checked={selected}
                          label={`Select ${String(row[columns[0]?.key as string] ?? key)}`}
                          nav="row"
                          reduced={reduced}
                          onToggle={(extend) => toggleRow(key, extend)}
                        />
                      </td>
                    ) : null}
                    {columns.map((column, columnIndex) => (
                      <td
                        key={column.key}
                        role="cell"
                        data-label={column.label}
                        data-primary={columnIndex === 0 || undefined}
                        data-sorted={sort?.key === column.key || undefined}
                        data-numeric={numeric.has(column.key) || undefined}
                      >
                        {column.render
                          ? column.render(row[column.key], row)
                          : String(row[column.key] ?? "–")}
                      </td>
                    ))}
                  </motion.tr>
                );
              })
            ) : (
              <tr role="row">
                <td
                  role="cell"
                  className={styles.empty}
                  colSpan={columns.length + (selectable ? 1 : 0)}
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {selectable ? (
        <div className={styles.footer}>
          <span className={styles.srOnly}>
            {shownCount} {noun}
          </span>
          <span
            className={styles.count}
            data-active={selectedCount > 0 || undefined}
            aria-hidden="true"
          >
            <Swap
              className={styles.number}
              value={String(shownCount)}
              direction={countDirection}
              reduced={reduced}
            />
            <Swap
              value={noun}
              direction={selectedCount ? 1 : -1}
              reduced={reduced}
            />
          </span>
          <AnimatePresence initial={false}>
            {selectedCount ? (
              <motion.button
                key="clear"
                type="button"
                className={styles.clear}
                data-clear=""
                onClick={clearSelection}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.96,
                        filter: blur(motionTokens.blur.soft),
                      }
                }
                animate={{ opacity: 1, scale: 1, filter: blur(0) }}
                exit={
                  reduced
                    ? { opacity: 0, transition: instant }
                    : {
                        opacity: 0,
                        scale: 0.98,
                        filter: blur(motionTokens.blur.subtle),
                        transition: leave,
                      }
                }
                transition={reduced ? instant : enter}
                whileTap={
                  reduced
                    ? undefined
                    : {
                        scale: 0.97,
                        transition: { duration: motionTokens.duration.instant },
                      }
                }
              >
                Clear selection
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}
      <p className={styles.srOnly} role="status">
        {announcement}
      </p>
    </div>
  );
}

// pui: everything below is pui's DataTable, not Arc's.

export type SortValue = string | number | boolean | Date | null | undefined;

export type DataTableColumn<T> = {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  /** Right-aligns the column, header included, with tabular numerals. */
  numeric?: boolean;
  /** The first press on the header sorts this way; the next turns it over. A cost or a date may start "desc". */
  firstSort?: SortDirection;
  /** The cell that names its row (the row's label and its checkbox's); the first column unless one says so. */
  rowHeader?: boolean;
  /** Classes on the column's header and cells, for width or truncation. */
  className?: string;
} & (
  | {
      /** The header sorts the rows here by this value: text numeric-aware and case-insensitive, empty values last, ties in the given order. */
      sortValue: (row: T) => SortValue;
      sortable?: never;
    }
  | {
      sortValue?: never;
      /** The header sorts, but the rows stay in the order given: the caller sorts them (on the server) from `onSortChange`. */
      sortable?: boolean;
    }
);

type DataTableRowKey<T> = [T] extends [{ id: string | number }]
  ? {
      /** A row's id, for selection and React keys. Defaults to `row.id`. */
      rowKey?: (row: T) => string;
    }
  : { rowKey: (row: T) => string };

type DataTableSelection<T> =
  | {
      /** Ticked row ids. Ids not among the rows (ticked on another page) stay ticked. Adds a checkbox column. */
      selectedKeys: ReadonlySet<string>;
      onSelectionChange: (keys: Set<string>) => void;
      /** Rows it returns false for get no tick; they still open. */
      canSelect?: (row: T) => boolean;
    }
  | {
      selectedKeys?: undefined;
      onSelectionChange?: undefined;
      canSelect?: undefined;
    };

export type DataTableProps<T> = {
  columns: readonly DataTableColumn<T>[];
  /** The rows, in the order the caller wants them unless a `sortValue` column is sorted. `undefined` while they load. */
  rows: readonly T[] | undefined;
  "aria-label": string;
  /** What typing a row's first letters matches; defaults to the row's text. */
  rowLabel?: (row: T) => string;
  /** Skeleton rows while there are no rows yet; stale rows dim after that. */
  loading?: boolean;
  skeletonRows?: number;
  /** Shown alone, without headers, when there are no rows and nothing is loading. */
  empty?: ReactNode;
  /** Controls the sort; without it the table keeps its own, starting at `defaultSort`. */
  sort?: SortState | null;
  defaultSort?: SortState | null;
  onSortChange?: (sort: SortState) => void;
  /** Click or Enter opens a row. With a selection, a click opens it until a row is ticked, then ticks rows. */
  onRowAction?: (row: T) => void;
  className?: string;
} & DataTableRowKey<T> &
  DataTableSelection<T>;

const isBlank = (value: SortValue) =>
  value == null ||
  value === "" ||
  (typeof value === "number" && Number.isNaN(value)) ||
  (value instanceof Date && Number.isNaN(value.getTime()));

function sortRows<T>(
  rows: readonly T[],
  value: (row: T) => SortValue,
  direction: SortDirection,
): T[] {
  const sign = direction === "asc" ? 1 : -1;
  const keyed = rows.map((row, index) => ({ row, index, value: value(row) }));
  const filled = keyed
    .filter((entry) => !isBlank(entry.value))
    .sort((a, b) => {
      const left = a.value!;
      const right = b.value!;
      const result =
        typeof left === "string" || typeof right === "string"
          ? collator.compare(String(left), String(right))
          : Number(left) - Number(right);
      return sign * result || a.index - b.index;
    });
  return [...filled, ...keyed.filter((entry) => isBlank(entry.value))].map(
    (entry) => entry.row,
  );
}

// A click on one of these inside a row is theirs, not the row's.
const CONTROLS =
  "a, button, input, label, select, textarea, [role='button'], [role='link'], [contenteditable='true']";
// Keys typed into these stay theirs.
const EDITABLE =
  "input:not([type='checkbox']), select, textarea, [contenteditable='true']";
const idOf = (row: unknown) => String((row as { id?: unknown }).id);
const cx = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ") || undefined;

/**
 * A data grid for app lists, drawn with SortableDataTable's look.
 *
 * - The rows are one tab stop: ↑/↓, Home and End move between them, typing jumps to a row, ↑ from the first row
 *   reaches the headers (←/→ between them, ↓ back). Enter or a click runs `onRowAction`.
 * - `sortValue` columns sort here; `sortable` ones leave the order to the caller.
 * - `selectedKeys` + `onSelectionChange` add checkboxes. A click (on a box, or on a row once a click there ticks)
 *   ticks a row, a shift-click sets every row from the last one clicked the way the clicked one went, Shift+↑/↓ grows
 *   or shrinks a range from where it started, Space ticks, Escape clears and ⌘A or Ctrl+A ticks the rows shown.
 *   The header box ticks or clears the rows shown; ticks on other pages stay.
 * - Rows that open or tick are pressed, not dragged: their text can't be selected with the mouse.
 */
export function DataTable<T>(props: DataTableProps<T>) {
  const {
    columns,
    rows,
    rowKey = idOf,
    rowLabel,
    loading = false,
    skeletonRows = 5,
    empty,
    sort: sortProp,
    defaultSort = null,
    onSortChange,
    selectedKeys,
    onSelectionChange,
    canSelect,
    onRowAction,
    className,
    "aria-label": ariaLabel,
  } = props;
  const reduced = useReducedMotion() ?? false;
  const uid = useId();
  const tableRef = useRef<HTMLTableElement>(null);
  // The row a shift-click or Shift+arrow range runs from. A click moves it; a keyboard range keeps it.
  const anchor = useRef<string | null>(null);
  const typed = useRef({ text: "", at: 0 });
  const [ownSort, setOwnSort] = useState<SortState | null>(defaultSort);
  const [focused, setFocused] = useState<string | null>(null);

  const sort = sortProp !== undefined ? sortProp : ownSort;
  const sortColumn = sort
    ? columns.find((column) => column.key === sort.key)
    : undefined;
  const list = rows ?? [];
  const shown =
    sort && sortColumn?.sortValue
      ? sortRows(list, sortColumn.sortValue, sort.direction)
      : list;
  const ids = shown.map(rowKey);
  const skeleton = loading && shown.length === 0;
  const rowHeader = (columns.find((column) => column.rowHeader) ?? columns[0])
    ?.key;
  // The one row Tab reaches: the last one focused while it is shown, else the first.
  const tabStop = focused !== null && ids.includes(focused) ? focused : ids[0];

  const selection =
    selectedKeys && onSelectionChange
      ? { keys: selectedKeys, change: onSelectionChange }
      : null;
  const pickable = new Set(
    selection
      ? ids.filter((_, index) => canSelect?.(shown[index]!) ?? true)
      : [],
  );
  const order = ids.filter((id) => pickable.has(id));
  const ticked = selection
    ? order.filter((id) => selection.keys.has(id)).length
    : 0;
  const allTicked = order.length > 0 && ticked === order.length;

  if (!skeleton && shown.length === 0)
    return (
      <>
        {empty ?? (
          <div className={cx(styles.wrapper, className)}>
            <p className={styles.emptyState}>No rows to show</p>
          </div>
        )}
      </>
    );

  const rowElement = (id: string) =>
    tableRef.current?.querySelector<HTMLElement>(
      `tbody tr[data-key="${CSS.escape(id)}"]`,
    );
  const headerControls = () => [
    ...(tableRef.current?.querySelectorAll<HTMLElement>(
      "thead button, thead input:not(:disabled)",
    ) ?? []),
  ];

  function sortBy(column: DataTableColumn<T>) {
    const next: SortState =
      sort?.key === column.key
        ? { key: column.key, direction: sort.direction === "asc" ? "desc" : "asc" }
        : { key: column.key, direction: column.firstSort ?? "asc" };
    if (sortProp === undefined) setOwnSort(next);
    onSortChange?.(next);
  }

  /** `ids` ticked (`on`) or cleared; ids not shown keep their state. */
  function tick(list: readonly string[], on: boolean) {
    if (!selection) return;
    const next = new Set(selection.keys);
    for (const id of list) {
      if (on) next.add(id);
      else next.delete(id);
    }
    selection.change(next);
  }

  /** The rows that can be ticked from `from` to `to`, in the order shown; only `to` without a `from` shown. */
  function span(from: string | null, to: string) {
    const start = from === null ? -1 : ids.indexOf(from);
    const end = ids.indexOf(to);
    const range =
      start < 0 || end < 0
        ? [to]
        : ids.slice(Math.min(start, end), Math.max(start, end) + 1);
    return range.filter((id) => pickable.has(id));
  }

  function toggle(id: string, extend: boolean) {
    if (!selection || !pickable.has(id)) return;
    tick(extend ? span(anchor.current, id) : [id], !selection.keys.has(id));
    anchor.current = id;
  }

  function tickAll(on: boolean) {
    tick(order, on);
    anchor.current = null;
  }

  /** Shift+↑/↓ from `from` to `to`: a range starts at `from`; heading back toward its start clears the row left behind. */
  function extend(from: string, to: string) {
    if (!selection) return;
    if (anchor.current === null || !ids.includes(anchor.current))
      anchor.current = from;
    const start = ids.indexOf(anchor.current);
    const at = ids.indexOf(from);
    const back =
      at !== start &&
      Math.sign(ids.indexOf(to) - at) === Math.sign(start - at);
    if (back && selection.keys.has(from)) tick([from], false);
    else tick(span(anchor.current, to), true);
  }

  function press(
    event: ReactMouseEvent<HTMLTableRowElement>,
    row: T,
    id: string,
  ) {
    const control = (event.target as Element).closest(CONTROLS);
    if (control && event.currentTarget.contains(control)) return;
    event.currentTarget.focus({ preventScroll: true });
    if (onRowAction && (!pickable.has(id) || ticked === 0)) onRowAction(row);
    else toggle(id, event.shiftKey);
  }

  /** Moves to the next row whose label starts with what was typed in the last moment. */
  function seek(key: string, from: number) {
    const now = performance.now();
    const state = typed.current;
    state.text = now - state.at > 700 ? key : state.text + key;
    state.at = now;
    const text = state.text.toLowerCase();
    const label = (index: number) =>
      (rowLabel
        ? rowLabel(shown[index]!)
        : (rowElement(ids[index]!)?.textContent ?? "")
      )
        .trim()
        .toLowerCase();
    // A new search starts after the focused row; a longer one may stay on it.
    const first = state.text.length === 1 ? from + 1 : from;
    for (let step = 0; step < ids.length; step++) {
      const index = (first + step) % ids.length;
      if (label(index).startsWith(text)) {
        rowElement(ids[index]!)?.focus();
        return;
      }
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLTableElement>) {
    const target = event.target as HTMLElement;
    if (target.closest(EDITABLE)) return;
    const command = event.metaKey || event.ctrlKey;
    if (selection && event.key === "Escape" && ticked > 0) {
      event.preventDefault();
      event.stopPropagation();
      tickAll(false);
      return;
    }
    if (selection && command && !event.altKey && event.key.toLowerCase() === "a") {
      event.preventDefault();
      tickAll(true);
      return;
    }
    if (command || event.altKey) return;
    const tr = target.closest<HTMLElement>("tbody tr[data-key]");
    if (!tr) {
      const controls = headerControls();
      const at = controls.indexOf(target);
      if (at < 0) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (tabStop !== undefined) rowElement(tabStop)?.focus();
        return;
      }
      const next = (
        {
          ArrowRight: at + 1,
          ArrowLeft: at - 1,
          Home: 0,
          End: controls.length - 1,
        } as Record<string, number>
      )[event.key];
      if (next === undefined || !controls[next]) return;
      event.preventDefault();
      controls[next].focus();
      return;
    }
    const id = tr.dataset.key ?? "";
    const at = ids.indexOf(id);
    if (at < 0) return;
    const onRow = target === tr;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const to = at + (event.key === "ArrowDown" ? 1 : -1);
      if (to < 0) {
        if (!event.shiftKey) headerControls()[0]?.focus();
        return;
      }
      if (to >= ids.length) return;
      if (event.shiftKey) extend(id, ids[to]!);
      rowElement(ids[to]!)?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      rowElement(ids[event.key === "Home" ? 0 : ids.length - 1]!)?.focus();
    } else if (event.key === "Enter" && onRow) {
      event.preventDefault();
      if (onRowAction) onRowAction(shown[at]!);
      else toggle(id, event.shiftKey);
    } else if (event.key === " " && onRow && pickable.has(id)) {
      event.preventDefault();
      toggle(id, event.shiftKey);
    } else if (event.key.length === 1 && event.key !== " ") {
      seek(event.key, at);
    }
  }

  const boxes = selection !== null && !skeleton;
  const columnCells = (column: DataTableColumn<T>, index: number) => ({
    className: column.className,
    "data-primary": index === 0 || undefined,
    "data-sorted": sort?.key === column.key || undefined,
    "data-numeric": column.numeric || undefined,
  });

  return (
    <div
      className={cx(styles.wrapper, className)}
      aria-busy={loading || undefined}
      data-busy={(loading && !skeleton) || undefined}
    >
      <div className={styles.scroller}>
        <table
          ref={tableRef}
          role="grid"
          aria-label={ariaLabel}
          aria-multiselectable={selection ? true : undefined}
          className={cx(styles.table, styles.grid)}
          data-selectable={selection ? "" : undefined}
          data-actions={onRowAction ? "" : undefined}
          onKeyDown={onKeyDown}
        >
          <thead role="rowgroup">
            <tr role="row">
              {selection ? (
                <th
                  scope="col"
                  role="columnheader"
                  className={styles.selectCell}
                >
                  {boxes ? (
                    <SelectBox
                      checked={allTicked}
                      mixed={ticked > 0 && !allTicked}
                      label="Select all rows"
                      nav="head"
                      reduced={reduced}
                      onToggle={() => tickAll(!allTicked)}
                      input={{ disabled: order.length === 0 }}
                    />
                  ) : null}
                </th>
              ) : null}
              {columns.map((column, index) => {
                const active = sort?.key === column.key;
                const sortable = Boolean(column.sortValue || column.sortable);
                return (
                  <th
                    key={column.key}
                    scope="col"
                    role="columnheader"
                    {...columnCells(column, index)}
                    data-sortable={sortable || undefined}
                    aria-sort={
                      !sortable
                        ? undefined
                        : active
                          ? sort.direction === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                    }
                  >
                    {sortable ? (
                      <button
                        className={styles.sortButton}
                        type="button"
                        onClick={() => sortBy(column)}
                      >
                        <span className={styles.sortInner}>
                          <span>{column.header}</span>
                          <SortGlyph
                            active={active}
                            descending={active && sort.direction === "desc"}
                            reduced={reduced}
                          />
                        </span>
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody
            role="rowgroup"
            onFocus={(event) => {
              const tr = (event.target as Element).closest("tbody tr[data-key]");
              if (tr) setFocused(tr.getAttribute("data-key"));
            }}
          >
            {skeleton
              ? Array.from({ length: skeletonRows }, (_, index) => (
                  <tr key={index} role="row" data-skeleton="">
                    {selection ? (
                      <td role="gridcell" className={styles.selectCell} />
                    ) : null}
                    {columns.map((column, columnIndex) => (
                      <td
                        key={column.key}
                        role="gridcell"
                        {...columnCells(column, columnIndex)}
                      >
                        <span className={styles.skeletonBar} aria-hidden="true" />
                      </td>
                    ))}
                  </tr>
                ))
              : shown.map((row, index) => {
                  const id = ids[index]!;
                  const canTick = pickable.has(id);
                  const on = canTick && selection!.keys.has(id);
                  const labelId = `${uid}-${index}`;
                  return (
                    <tr
                      key={id}
                      role="row"
                      data-key={id}
                      tabIndex={id === tabStop ? 0 : -1}
                      aria-labelledby={labelId}
                      aria-selected={canTick ? on : undefined}
                      data-selected={on || undefined}
                      onClick={(event) => press(event, row, id)}
                      // A shift-click ticks a range; it shouldn't also select the text between the rows.
                      onMouseDown={(event) => {
                        if (selection && event.shiftKey) event.preventDefault();
                      }}
                    >
                      {selection ? (
                        <td role="gridcell" className={styles.selectCell}>
                          <SelectBox
                            checked={on}
                            label="Select"
                            nav="row"
                            reduced={reduced}
                            onToggle={(shift) => {
                              toggle(id, shift);
                              rowElement(id)?.focus({ preventScroll: true });
                            }}
                            input={{
                              id: `${labelId}-select`,
                              "aria-labelledby": `${labelId}-select ${labelId}`,
                              tabIndex: -1,
                              disabled: !canTick,
                            }}
                          />
                        </td>
                      ) : null}
                      {columns.map((column, columnIndex) => (
                        <td
                          key={column.key}
                          id={column.key === rowHeader ? labelId : undefined}
                          role={column.key === rowHeader ? "rowheader" : "gridcell"}
                          {...columnCells(column, columnIndex)}
                        >
                          {column.cell(row)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SortableDataTable;
