"use client";

import { useTypeahead } from "../lib/use-typeahead";
import { isComposing, isRTL, isTypeaheadKey, labelOf } from "@ui-sdk/core";
import { motion } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import { useReducedMotion } from "../lib/use-reduced-motion";
import {
  useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { Button } from "../button/button";
import { Checkbox } from "../checkbox/checkbox";
import { useControllable } from "../lib/use-controllable";
import "../lib/pui-foundation.css";
import styles from "./sortable-data-table.module.css";

export type SortDirection = "asc" | "desc";
export type SortState = { key: string; direction: SortDirection };
export interface DataColumn<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => ReactNode;
  numeric?: boolean;
  width?: number | string;
}
export interface SortableDataTableProps<T extends Record<string, unknown>> {
  rows: T[];
  columns: DataColumn<T>[];
  rowKey: keyof T | ((row: T) => string);
  caption?: string;
  emptyMessage?: string;
  defaultSort?: SortState;
  onSortChange?: (sort: SortState) => void;
  selectable?: boolean;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  itemName?: { one: string; other: string };
  className?: string;
}

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

function SortGlyph({ active, descending }: { active: boolean; descending: boolean }) {
  const Glyph = !active ? ChevronsUpDown : descending ? ArrowDown : ArrowUp;
  return <Glyph aria-hidden size="1.1em" className={styles.arrow} />;
}

function asSortValue(value: unknown): SortValue {
  if (value == null || value instanceof Date || typeof value === "boolean" || typeof value === "number") return value;
  return String(value);
}

export function SortableDataTable<T extends Record<string, unknown>>({
  rows, columns, rowKey, caption = "Data table", emptyMessage = "No rows to show", defaultSort, onSortChange,
  selectable, selectedKeys, defaultSelectedKeys = [], onSelectionChange, itemName = { one: "row", other: "rows" }, className,
}: SortableDataTableProps<T>) {
  const reduced = useReducedMotion();
  const [sort, setSort] = useState(defaultSort);
  const [selected, change] = useControllable(selectedKeys, defaultSelectedKeys, onSelectionChange);
  const anchor = useRef<string | undefined>(undefined);
  const shown = sort ? sortRows(rows, (row) => asSortValue(row[sort.key]), sort.direction) : rows;
  const ids = shown.map((row) => typeof rowKey === "function" ? rowKey(row) : String(row[rowKey]));
  const chosen = new Set(selected);
  const count = ids.filter((id) => chosen.has(id)).length;
  const all = count > 0 && count === shown.length;
  const layout = columns.map((column) => ({
    ...column, numeric: column.numeric ?? (rows.length > 0 && rows.every((row) => typeof row[column.key] === "number")),
  }));

  function mark(keys: string[], checked: boolean) {
    const next = new Set(chosen);
    for (const key of keys) {
      if (checked) next.add(key);
      else next.delete(key);
    }
    change([...next]);
  }

  function select(index: number, shift: boolean) {
    const key = ids[index];
    const from = anchor.current == null ? -1 : ids.indexOf(anchor.current);
    const keys = shift && from !== -1 ? ids.slice(Math.min(from, index), Math.max(from, index) + 1) : [key];
    anchor.current = key;
    mark(keys, !chosen.has(key));
  }

  function orderBy(key: string) {
    const next: SortState = { key, direction: sort?.key === key && sort.direction === "asc" ? "desc" : "asc" };
    setSort(next);
    onSortChange?.(next);
  }

  return (
    <div className={cx(styles.wrapper, className)} data-slot="sortable-table">
      <motion.div layoutScroll className={styles.scroller}>
        <table aria-label={caption} className={styles.table} data-selectable={selectable || undefined}>
          <colgroup>
            {selectable && <col className={styles.selectCol} />}
            {columns.map(({ key, width }) => <col key={key} style={{ width }} />)}
          </colgroup>
          <thead>
            <tr>
              {selectable && <th scope="col" className={styles.selectCell}>
                <Checkbox size="sm" checked={all} indeterminate={!!count && !all} disabled={!ids.length}
                  aria-label="Select all rows" onCheckedChange={(checked) => mark(ids, checked)} />
              </th>}
              {layout.map(({ key, label, numeric, sortable = true }) => {
                const active = sort?.key === key;
                const descending = active && sort.direction === "desc";
                return (
                  <th scope="col" key={key} data-numeric={numeric || undefined} data-sortable={sortable || undefined}
                    aria-sort={active ? descending ? "descending" : "ascending" : undefined}>
                    {sortable ? (
                      <button type="button" className={styles.sortButton} onClick={() => orderBy(key)}>
                        <span className={styles.sortInner}>{label}<SortGlyph active={active} descending={descending} /></span>
                      </button>
                    ) : label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {shown.map((row, index) => (
              <motion.tr layout={reduced ? false : "position"} layoutDependency={index}
                transition={motionTokens.spring.smooth} key={ids[index]} data-selected={selectable && chosen.has(ids[index]) || undefined}
                onClick={(e) => {
                  if (selectable && !(e.target as Element).closest(CONTROLS)) select(index, e.shiftKey);
                }}>
                {selectable && <td className={styles.selectCell}>
                  <Checkbox size="sm" checked={chosen.has(ids[index])}
                    aria-label={"Select " + String(row[columns[0]?.key] ?? ids[index])}
                    onClick={(e) => select(index, e.shiftKey)} />
                </td>}
                {layout.map(({ key, numeric, render }, col) => (
                  <td key={key} data-primary={col === 0 || undefined} data-numeric={numeric || undefined}>
                    {render ? render(row[key], row) : String(row[key] ?? "")}
                  </td>
                ))}
              </motion.tr>
            ))}
            {!shown.length && <tr><td colSpan={columns.length + Number(!!selectable)}>{emptyMessage}</td></tr>}
          </tbody>
        </table>
      </motion.div>
      {selectable && (
        <div className={styles.summary}>
          <span role="status">{count} of {ids.length} {ids.length === 1 ? itemName.one : itemName.other} selected</span>
          <Button size="xs" variant="ghost" disabled={!count} onClick={() => mark(ids, false)}>Clear selection</Button>
        </div>
      )}
    </div>
  );
}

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
  /** Keeps the column at the start while the table scrolls sideways, after the checkbox column. Pin leading columns. */
  pinned?: boolean;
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
  const uid = useId();
  const tableRef = useRef<HTMLTableElement>(null);
  // The row a shift-click or Shift+arrow range runs from. A click moves it; a keyboard range keeps it.
  const anchor = useRef<string | null>(null);
  const typeahead = useTypeahead(true, 700);
  const [ownSort, setOwnSort] = useState<SortState | null>(defaultSort);
  const [focused, setFocused] = useState<string | null>(null);
  // Pinned columns stick at the summed widths of the pinned cells before them, measured from the header row.
  const [offsets, setOffsets] = useState<Record<string, number>>({});
  const [scrolled, setScrolled] = useState(false);
  const pinning = columns.some((column) => column.pinned);
  useLayoutEffect(() => {
    const table = tableRef.current;
    if (!pinning || !table) return;
    const measure = () => {
      const next: Record<string, number> = {};
      let x = 0;
      for (const th of table.querySelectorAll<HTMLElement>("thead th")) {
        const key = th.dataset.column;
        if (key === undefined) x += th.getBoundingClientRect().width;
        else if (th.hasAttribute("data-pinned")) {
          next[key] = x;
          x += th.getBoundingClientRect().width;
        }
      }
      setOffsets((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    table.querySelectorAll("thead th").forEach((th) => observer?.observe(th));
    return () => observer?.disconnect();
  });

  const reduced = useReducedMotion();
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
      "thead button:not(:disabled)",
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

  function onKeyDown(event: KeyboardEvent<HTMLTableElement>) {
    if (isComposing(event)) return;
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
      const step = isRTL(event.currentTarget) ? -1 : 1;
      const next = (
        {
          ArrowRight: at + step,
          ArrowLeft: at - step,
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
    } else if (isTypeaheadKey(event.nativeEvent) && event.key !== " ") {
      const rows = event.currentTarget.querySelectorAll<HTMLElement>("tbody tr[data-key]");
      const labels = rowLabel ? shown.map(row => rowLabel(row)) : Array.from(rows, labelOf);
      const hit = typeahead(event.key, labels, at);
      if (hit >= 0) rowElement(ids[hit]!)?.focus();
    }
  }

  const boxes = selection !== null && !skeleton;
  const lastPinned = [...columns].reverse().find((column) => column.pinned)?.key;
  const pinStyle = (key: string): CSSProperties | undefined =>
    offsets[key] === undefined ? undefined : { insetInlineStart: offsets[key] };
  const columnCells = (column: DataTableColumn<T>, index: number) => ({
    className: column.className,
    "data-primary": index === 0 || undefined,
    "data-sorted": sort?.key === column.key || undefined,
    "data-numeric": column.numeric || undefined,
    "data-pinned": column.pinned || undefined,
    "data-pin-edge": column.key === lastPinned || undefined,
    style: column.pinned ? pinStyle(column.key) : undefined,
  });

  return (
    <div
      className={cx(styles.wrapper, className)}
      data-slot="data-table"
      aria-busy={loading || undefined}
      data-busy={(loading && !skeleton) || undefined}
    >
      <motion.div layoutScroll className={styles.scroller} data-scrolled={scrolled || undefined}
        onScroll={pinning ? (event) => setScrolled(event.currentTarget.scrollLeft !== 0) : undefined}>
        <table
          ref={tableRef}
          role="grid"
          aria-label={ariaLabel}
          aria-multiselectable={selection ? true : undefined}
          className={styles.table}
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
                  data-pinned={pinning || undefined}
                >
                  {boxes ? (
                    <Checkbox size="sm" checked={allTicked} indeterminate={ticked > 0 && !allTicked}
                      aria-label="Select all rows" disabled={!order.length} onCheckedChange={() => tickAll(!allTicked)} />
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
                    data-column={column.key}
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
                      <td role="gridcell" className={styles.selectCell} data-pinned={pinning || undefined} />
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
                    <motion.tr
                      layout={reduced ? false : "position"}
                      layoutDependency={index}
                      transition={motionTokens.spring.smooth}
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
                        <td role="gridcell" className={styles.selectCell} data-pinned={pinning || undefined}>
                          <Checkbox size="sm" checked={on} tabIndex={-1} disabled={!canTick}
                            id={`${labelId}-select`} aria-label="Select"
                            aria-labelledby={`${labelId}-select ${labelId}`}
                            onClick={(event) => {
                              toggle(id, event.shiftKey);
                              rowElement(id)?.focus({ preventScroll: true });
                            }} />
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
                    </motion.tr>
                  );
                })}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

export default SortableDataTable;
