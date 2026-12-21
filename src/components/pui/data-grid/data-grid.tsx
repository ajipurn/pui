"use client";

import { command, focusGroup } from "../lib/keyboard";
import { useOptionWindow } from "../lib/use-option-window";
import { useDrag } from "../lib/use-drag";
import { createEditHistory } from "../lib/edit-history";
import { inputHints, isComposing } from "@ui-sdk/core";
import {
  memo,
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useVirtualRows } from "../lib/use-virtual-rows";
import { Spring } from "../lib/spring";
import { useControllable } from "../lib/use-controllable";
import { useReducedMotion } from "../lib/use-reduced-motion";
import {
  aggregate as aggregateRows,
  dateFilter,
  defaultAggregate,
  format,
  isNumericType,
  numberFilter,
  parse,
  parseHtmlTable,
  parseTsv,
  rowMatcher,
  sortRows,
  toCsv,
  toHtml,
  toTsv,
  extend,
  type DataGridAggregate,
  type DataGridColumn,
  type DataGridDensity,
  type DataGridExportFormat,
  type DataGridExportNode,
  type DataGridFilters,
  type DataGridRow,
  type DataGridSort,
  type DataGridValue,
} from "./data-grid-model";
import { toXlsx } from "./data-grid-xlsx";
import { Icon } from "./icons";
import { Calendar, Counter, EASE, Menu, Popover, SPRING_EASING, SwapIn, type MenuEntry } from "./parts";
import "../lib/pui-foundation.css";
import styles from "./data-grid.module.css";

export type {
  DataGridAggregate,
  DataGridColumn,
  DataGridColumnType,
  DataGridDensity,
  DataGridExportFormat,
  DataGridExportNode,
  DataGridFilters,
  DataGridRow,
  DataGridSort,
  DataGridValue,
} from "./data-grid-model";

export interface DataGridRowsRequest {
  start: number;
  end: number;
  sort: DataGridSort[];
  filters: DataGridFilters;
  search: string;
  signal: AbortSignal;
}

export interface DataGridRowsResult {
  rows: DataGridRow[];
  rowCount: number;
  totals?: Record<string, number | null>;
}

export interface DataGridDataSource {
  getRows: (request: DataGridRowsRequest) => Promise<DataGridRowsResult>;
  blockSize?: number;
}

export interface DataGridBulkAction {
  label: string;
  icon?: ReactNode;
  tone?: "danger";
  onAction: (rows: DataGridRow[]) => void;
}

export interface DataGridProps {
  columns: DataGridColumn[];
  label: string;
  rows?: DataGridRow[];
  defaultRows?: DataGridRow[];
  onRowsChange?: (rows: DataGridRow[]) => void;
  maxHeight?: number;
  sort?: DataGridSort[];
  defaultSort?: DataGridSort[];
  onSortChange?: (sort: DataGridSort[]) => void;
  filters?: DataGridFilters;
  defaultFilters?: DataGridFilters;
  onFiltersChange?: (filters: DataGridFilters) => void;
  selectedRowIds?: string[];
  defaultSelectedRowIds?: string[];
  onSelectedRowIdsChange?: (ids: string[]) => void;
  hiddenColumns?: string[];
  defaultHiddenColumns?: string[];
  onHiddenColumnsChange?: (keys: string[]) => void;
  pinnedColumns?: string[];
  defaultPinnedColumns?: string[];
  onPinnedColumnsChange?: (keys: string[]) => void;
  density?: DataGridDensity;
  defaultDensity?: DataGridDensity;
  onDensityChange?: (density: DataGridDensity) => void;
  rowSelection?: boolean;
  rowNumbers?: boolean;
  selectionStats?: boolean;
  /**
   * `false` for a grid of rows to read and tick: nothing selects, marks or edits a cell. ↑/↓, Page Up/Down, Home and
   * End move between rows, outlined for the keyboard; Space ticks the row and Shift+Space the rows from the last one
   * ticked; ⌘A or Ctrl+A ticks every row; ⌘C or Ctrl+C copies the row.
   */
  cellSelection?: boolean;
  toolbar?: boolean;
  totals?: boolean;
  groupBy?: string[];
  defaultGroupBy?: string[];
  onGroupByChange?: (keys: string[]) => void;
  exportFormats?: DataGridExportFormat[];
  dataSource?: DataGridDataSource;
  bulkActions?: DataGridBulkAction[];
  canDeleteRows?: boolean;
  exportFileName?: string;
  loading?: boolean;
  emptyMessage?: string;
}

/* ---------- Shapes ---------- */

const ROW_H: Record<DataGridDensity, number> = { compact: 32, standard: 40, comfortable: 48 };
const HEAD_H = 40;
const OVERSCAN = 6;
const MAX_W = 560;
const UNDO_LIMIT = 100;
const NO_ROWS: DataGridRow[] = [];

type Pos = { r: number; c: number };
type Sel = { anchor: Pos; focus: Pos; active: Pos };
type Rect = { r0: number; r1: number; c0: number; c1: number };

type Col = {
  col: DataGridColumn;
  key: string;
  index: number;
  x: number;
  w: number;
  pinned: boolean;
  pinEdge: boolean;
  num: boolean;
  editable: boolean;
  options: string[] | undefined;
};

type GroupItem = {
  kind: "group";
  path: string;
  key: string;
  value: DataGridValue;
  label: string;
  level: number;
  ids: string[];
  expanded: boolean;
};
type RowItem = { kind: "row"; id: string; r: number; level: number };
type Item = GroupItem | RowItem;

type View = {
  items: Item[];
  ids: string[]; // data rows in view order, selection rows index this
  itemOf: number[]; // data row -> item index
  filteredIds: string[]; // every row the filters keep, collapsed groups included
};

type Edit = {
  r: number;
  c: number;
  text: string;
  mode: "edit" | "replace";
  invalid: boolean;
  shake: number;
  list: boolean;
  highlight: number;
  calendar: boolean;
};

type Step = { before: DataGridRow[]; after: DataGridRow[]; cells: { id: string; key: string }[]; label: string };

type Status = { text: string; key: number; action?: { label: string; run: () => void } };

type MenuState = { id: string; anchor: HTMLElement; byPointer: boolean };

const rectOf = (s: Sel): Rect => ({
  r0: Math.min(s.anchor.r, s.focus.r),
  r1: Math.max(s.anchor.r, s.focus.r),
  c0: Math.min(s.anchor.c, s.focus.c),
  c1: Math.max(s.anchor.c, s.focus.c),
});
const at = (r: number, c: number): Sel => ({ anchor: { r, c }, focus: { r, c }, active: { r, c } });
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
const letters = (c: number) => {
  let s = "";
  for (let n = c + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export";
const AGG_WORD: Record<DataGridAggregate, string> = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };

function aggregateOf(col: DataGridColumn): DataGridAggregate {
  return col.aggregate ?? defaultAggregate(col);
}

/** Full text of an aggregate, in the column's own format. Averages keep one more decimal. */
function aggText(value: number | null, col: DataGridColumn, kind: DataGridAggregate) {
  if (value === null) return "–";
  if (kind === "count") return value.toLocaleString("en-US");
  const decimals = kind === "average" ? (col.decimals ?? 0) + 1 : col.decimals;
  return format(kind === "average" ? Math.round(value * 10 ** (decimals ?? 0)) / 10 ** (decimals ?? 0) : value, { ...col, decimals });
}

/** Short text for the totals row: millions and billions compact, everything else in full. */
function aggShort(value: number | null, col: DataGridColumn, kind: DataGridAggregate) {
  if (value === null || kind === "count" || Math.abs(value) < 1e6 || col.type === "percent") return aggText(value, col, kind);
  const body = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(value));
  return `${value < 0 ? "−" : ""}${col.type === "currency" ? "$" : ""}${body}`;
}

function download(name: string, data: BlobPart, type: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Selection motion ---------- */

/** The selection rings glide on one spring: stiffness 615, damping 49.6, at rest within 0.05 px. */
const GLIDE = { stiffness: 615, damping: 49.6, eps: 0.05, restSpeed: 0.05 };

type Box = { x: number; y: number; w: number; h: number; pinned: boolean };

/** Springs the selection and active cell rectangles between ranges, writing straight to the DOM. */
class RectMotion {
  sel = [new Spring(0, GLIDE), new Spring(0, GLIDE), new Spring(0, GLIDE), new Spring(0, GLIDE)];
  act = [new Spring(0, GLIDE), new Spring(0, GLIDE), new Spring(0, GLIDE), new Spring(0, GLIDE)];
  selPinned = false;
  actPinned = false;
  reduced = false;
  scrollLeft = 0;
  pinRight = 0;
  started = false;
  el = {
    selLayer: null as HTMLDivElement | null,
    sel: null as HTMLDivElement | null,
    actLayer: null as HTMLDivElement | null,
    act: null as HTMLDivElement | null,
  };
  private raf = 0;
  private last = 0;

  aim(sel: Box | null, act: Box | null, snap: boolean) {
    const apply = (s: Spring[], b: Box) => {
      s[0].target = b.x;
      s[1].target = b.y;
      s[2].target = b.w;
      s[3].target = b.h;
    };
    if (sel) apply(this.sel, sel);
    if (act) apply(this.act, act);
    // Jumping between the pinned and scrolling layers would spring across two coordinate spaces.
    const jump = (sel && sel.pinned !== this.selPinned) || (act && act.pinned !== this.actPinned);
    this.selPinned = sel?.pinned ?? false;
    this.actPinned = act?.pinned ?? false;
    if (snap || this.reduced || !this.started || jump) {
      for (const s of [...this.sel, ...this.act]) s.snap();
      this.started = true;
      this.render();
      return;
    }
    if (!this.raf) {
      this.last = -1;
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private frame = (now: number) => {
    this.raf = 0;
    // The first frame after a change advances one frame's worth so the move starts at once.
    let dt = this.last < 0 ? 1 / 60 : Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    const springs = [...this.sel, ...this.act];
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      for (const s of springs) s.step(h);
      dt -= h;
    }
    const moving = springs.some((s) => !s.resting);
    if (!moving) for (const s of springs) s.snap();
    this.render();
    if (moving) this.raf = requestAnimationFrame(this.frame);
  };

  render() {
    this.write(this.el.selLayer, this.el.sel, this.sel, this.selPinned);
    this.write(this.el.actLayer, this.el.act, this.act, this.actPinned);
  }

  private write(layer: HTMLDivElement | null, el: HTMLDivElement | null, s: Spring[], pinned: boolean) {
    if (!el || !layer) return;
    const [x, y, w, h] = s.map((v) => Math.round(v.x * 1000) / 1000);
    if (pinned) layer.setAttribute("data-pinned", "true");
    else layer.removeAttribute("data-pinned");
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.transform = `translateX(${x}px) translateY(${y}px)`;
    // Rectangles in the scrolling layer must not paint over the pinned columns they slide under.
    const under = this.pinRight + this.scrollLeft - x;
    const cut = pinned || under <= 0 ? -8 : under;
    el.style.clipPath = cut === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${cut}px)`;
  }
}

/* ---------- Server rows ---------- */

type Remote = { key: string; rowCount: number | null; blocks: Map<number, DataGridRow[]>; totals?: Record<string, number | null> };
const MAX_BLOCKS = 40;
const PLACEHOLDER = "\u0000loading:";

/** Loads the blocks of a data source that cover rows [start, end), starting over when the query changes. */
function useRemoteRows(source: DataGridDataSource | undefined, sort: DataGridSort[], filters: DataGridFilters, search: string) {
  const key = JSON.stringify([sort, filters, search]);
  const [state, setState] = useState<Remote>({ key, rowCount: null, blocks: new Map() });
  const inflight = useRef(new Map<number, AbortController>());
  const current = state.key === key ? state : { key, rowCount: null, blocks: new Map<number, DataGridRow[]>() };

  useEffect(() => {
    const flights = inflight.current;
    return () => {
      for (const c of flights.values()) c.abort();
      flights.clear();
    };
  }, [key, source]);

  const loadRange = useCallback((start: number, end: number) => {
    if (!source) return;
    const bs = source.blockSize ?? 100;
    const lastBlock = current.rowCount === null ? 0 : Math.max(0, Math.ceil(current.rowCount / bs) - 1);
    const b0 = clamp(Math.floor(start / bs), 0, lastBlock);
    const b1 = clamp(Math.floor(Math.max(start, end - 1) / bs), 0, lastBlock);
    for (let b = b0; b <= b1; b++) {
      if (current.blocks.has(b) || inflight.current.has(b)) continue;
      const ctrl = new AbortController();
      inflight.current.set(b, ctrl);
      source
        .getRows({ start: b * bs, end: (b + 1) * bs, sort, filters, search, signal: ctrl.signal })
        .then((res) => {
          if (ctrl.signal.aborted) return;
          inflight.current.delete(b);
          setState((s) => {
            const base = s.key === key ? s : { key, rowCount: null, blocks: new Map<number, DataGridRow[]>() };
            const blocks = new Map(base.blocks);
            blocks.set(b, res.rows);
            // Keep the blocks nearest the one just loaded.
            while (blocks.size > MAX_BLOCKS) {
              const far = [...blocks.keys()].sort((x, y) => Math.abs(y - b) - Math.abs(x - b))[0];
              blocks.delete(far);
            }
            return { key, rowCount: res.rowCount, blocks, totals: res.totals ?? base.totals };
          });
        })
        .catch(() => inflight.current.delete(b));
    }
    // sort, filters and search are captured through key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, key, current.rowCount, current.blocks]);

  return { remote: current, loadRange };
}

/* ---------- Rows ---------- */

type RowProps = {
  item: Item;
  row: DataGridRow | undefined;
  cols: Col[];
  y: number;
  gutter: boolean;
  rowNumbers: boolean;
  baseId: string;
  ariaRow: number;
  rangeC0: number;
  rangeC1: number;
  cellSelection: boolean;
  active: boolean;
  checked: boolean;
  editor: ReactNode;
  editC: number;
  groupCells: ReactNode;
  grouped: boolean;
};

const GridRow = memo(function GridRow(p: RowProps) {
  const style: CSSProperties = { transform: `translateY(${p.y}px)` };
  if (p.item.kind === "group") {
    const g = p.item;
    return (
      <div role="row" aria-rowindex={p.ariaRow} aria-level={g.level + 1} aria-expanded={g.expanded} className={styles.row} data-group-row="" data-key={g.path} style={style}>
        {p.gutter && <div role="gridcell" aria-colindex={1} className={styles.gutter} />}
        {p.groupCells}
      </div>
    );
  }
  const { r } = p.item;
  const row = p.row;
  const off = p.gutter ? 2 : 1;
  const name = row ? String(row[p.cols[0]?.key] ?? row.id) : "";
  return (
    <div
      role="row"
      aria-rowindex={p.ariaRow}
      aria-selected={p.gutter ? p.checked : undefined}
      aria-level={p.grouped ? p.item.level + 1 : undefined}
      aria-busy={row ? undefined : true}
      className={styles.row}
      data-id={p.item.id}
      data-active={p.active || undefined}
      data-editing={p.editC >= 0 || undefined}
      style={style}
    >
      {p.gutter && (
        <div role="gridcell" aria-colindex={1} className={styles.gutter} data-in-range={p.rangeC0 >= 0 || undefined}>
          {p.rowNumbers && (
            <span className={styles.rowNumber} aria-hidden>
              {r + 1}
            </span>
          )}
          <button
            type="button"
            role="checkbox"
            aria-checked={p.checked}
            aria-label={`Select ${name}`}
            tabIndex={-1}
            className={styles.checkbox}
            data-state={p.checked ? "on" : "off"}
            data-check={r}
          >
            <span className={styles.checkboxMark} aria-hidden>
              <Icon name="check" size={12} strokeWidth={2.25} />
            </span>
          </button>
        </div>
      )}
      {p.cols.map((c) => {
        const editing = p.editC === c.index;
        return (
          <div
            key={c.key}
            id={`${p.baseId}-${r}-${c.index}`}
            role="gridcell"
            aria-colindex={c.index + off}
            aria-selected={p.cellSelection ? p.rangeC0 >= 0 && c.index >= p.rangeC0 && c.index <= p.rangeC1 : undefined}
            aria-readonly={c.editable ? undefined : true}
            className={styles.cell}
            data-pinned={c.pinned || undefined}
            data-pin-edge={c.pinEdge || undefined}
            data-num={c.num || undefined}
            data-editing={editing || undefined}
            data-r={r}
            data-c={c.index}
            style={{ width: c.w, left: c.pinned ? c.x : undefined }}
          >
            {editing ? p.editor : row ? <span className={styles.value}>{format(row[c.key], c.col)}</span> : <span className={styles.skeleton} />}
          </div>
        );
      })}
    </div>
  );
});

function EditorOptions({ id, label, options, active, onHighlight, onSelect }: {
  id: string;
  label: string;
  options: string[];
  active: number;
  onHighlight: (index: number) => void;
  onSelect: (value: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const { listStyle, mapOptions } = useOptionWindow(scroller, options.length, active);
  return (
    <div ref={scroller} id={id} role="listbox" aria-label={label} className={styles.options}>
      <div style={listStyle}>
        {mapOptions(options, (option, index, style) => (
          <div
            key={option}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === active}
            aria-posinset={index + 1}
            aria-setsize={options.length}
            className={styles.option}
            style={style}
            data-active={index === active || undefined}
            onPointerDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onSelect(option);
            }}
            onPointerMove={() => index !== active && onHighlight(index)}
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Grid ---------- */

export function DataGrid(props: DataGridProps) {
  const {
    columns,
    label,
    maxHeight = 400,
    rowSelection = true,
    rowNumbers = true,
    selectionStats = true,
    cellSelection = true,
    toolbar = true,
    totals: showTotals = true,
    exportFormats = ["csv"],
    bulkActions,
    canDeleteRows = true,
    exportFileName,
    loading = false,
    emptyMessage = "No rows yet",
    dataSource,
  } = props;
  const baseId = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const readOnly = !!dataSource;
  // Without cell selection the grid works in rows: nothing marks a cell, and nothing edits one.
  const rowMode = !cellSelection;
  const showStats = selectionStats && !rowMode;
  // Rows held by the app without a handler can't take an edit, so the grid treats them as read-only too.
  const locked = readOnly || rowMode || (props.rows !== undefined && !props.onRowsChange);

  /* State */
  const [rows, setRowsState] = useControllable(props.rows, () => props.defaultRows ?? NO_ROWS, props.onRowsChange);
  const [sort, setSort] = useControllable(props.sort, () => props.defaultSort ?? [], props.onSortChange);
  const [filters, setFilters] = useControllable(props.filters, () => props.defaultFilters ?? {}, props.onFiltersChange);
  const [checkedIds, setCheckedIds] = useControllable(props.selectedRowIds, () => props.defaultSelectedRowIds ?? [], props.onSelectedRowIdsChange);
  const [hidden, setHidden] = useControllable(
    props.hiddenColumns,
    () => props.defaultHiddenColumns ?? columns.filter((c) => c.hidden).map((c) => c.key),
    props.onHiddenColumnsChange,
  );
  const [pinnedKeys, setPinnedKeys] = useControllable(
    props.pinnedColumns,
    () => props.defaultPinnedColumns ?? (columns.some((c) => c.pinned) ? columns.filter((c) => c.pinned).map((c) => c.key) : columns.slice(0, 1).map((c) => c.key)),
    props.onPinnedColumnsChange,
  );
  const [density, setDensity] = useControllable(props.density, () => props.defaultDensity ?? "standard", props.onDensityChange);
  const [groupBy, setGroupBy] = useControllable(props.groupBy, () => props.defaultGroupBy ?? [], props.onGroupByChange);
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(() => Object.keys(props.defaultFilters ?? props.filters ?? {}).length > 0);
  const [widths, setWidths] = useState<Record<string, number>>({});
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const [sel, setSel] = useState<Sel>(() => at(0, 0));
  // Whether the grid was last used from the keyboard. A grid nothing edits outlines its cell or row only then; a
  // press focuses the grid from script, which browsers count as :focus-visible, so that can't tell the two apart.
  const [keyed, setKeyed] = useState(false);
  const pressed = useRef(false);
  const [edit, setEdit] = useState<Edit | null>(null);
  const [menu, setMenu] = useState<MenuState | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [live, setLive] = useState("");
  const [fill, setFill] = useState<Rect | null>(null);
  const [vp, setVp] = useState({ height: 400, width: 0 });

  const rowH = ROW_H[density];
  const gutterW = rowSelection ? (rowNumbers ? 48 : 40) : 0;
  const checked = useMemo(() => new Set(checkedIds), [checkedIds]);
  const localById = useMemo(() => new Map(rows.map((r) => [r.id, r])), [rows]);
  const rowsRef = useRef(rows);
  rowsRef.current = rows;

  /* Columns */
  const cols = useMemo<Col[]>(() => {
    const hiddenSet = new Set(hidden);
    const pinSet = new Set(pinnedKeys);
    const visible = columns.filter((c) => !hiddenSet.has(c.key));
    const ordered = [...visible.filter((c) => pinSet.has(c.key)), ...visible.filter((c) => !pinSet.has(c.key))];
    const base = ordered.map((c) => widths[c.key] ?? c.width ?? 140);
    const pinnedCount = ordered.filter((c) => pinSet.has(c.key)).length;
    // Pinned columns give way on a narrow grid so some scrolling columns stay in view.
    const pinW = base.slice(0, pinnedCount).reduce((a, b) => a + b, 0);
    const room = vp.width ? vp.width * 0.55 - gutterW : Infinity;
    const scale = pinW > room && room > 0 ? room / pinW : 1;
    const ws = base.map((w, i) => (i < pinnedCount ? Math.max(ordered[i].minWidth ?? 72, Math.floor(w * scale)) : w));
    const total = ws.reduce((a, b) => a + b, 0) + gutterW;
    if (vp.width > total && ws.length) ws[ws.length - 1] += vp.width - total;
    let x = gutterW;
    return ordered.map((col, index) => {
      const type = col.type ?? "text";
      const c: Col = {
        col,
        key: col.key,
        index,
        x,
        w: ws[index],
        pinned: index < pinnedCount,
        pinEdge: index === pinnedCount - 1,
        num: isNumericType(type),
        editable: col.editable !== false && !locked,
        options: type === "select" ? col.options : undefined,
      };
      x += ws[index];
      return c;
    });
  }, [columns, hidden, pinnedKeys, widths, gutterW, vp.width, locked]);
  // With nothing to edit, the grid leaves out the fill handle and undo, and shows cells only once someone uses it.
  const anyEditable = cols.some((c) => c.editable);
  const colsRef = useRef(cols);
  colsRef.current = cols;
  const pinRight = cols.filter((c) => c.pinned).reduce((a, c) => Math.max(a, c.x + c.w), gutterW);
  const gridW = cols.length ? cols[cols.length - 1].x + cols[cols.length - 1].w : gutterW;

  // Select options default to the values already in the column (up to 200 of them).
  const optionsOf = useCallback(
    (c: Col): string[] => {
      if (c.col.options) return c.col.options;
      const seen = new Set<string>();
      for (const r of rows) {
        const v = r[c.key];
        if (v !== null && v !== undefined && v !== "") seen.add(String(v));
        if (seen.size >= 200) break;
      }
      return [...seen];
    },
    [rows],
  );

  /* View: recomputed when sort, filters, search, columns or the set of ids change, not on edits. */
  const deferredFilters = useDeferredValue(filters);
  const deferredSearch = useDeferredValue(search);
  const idsKey = useMemo(() => rows.map((r) => r.id).join("\u0001"), [rows]);
  const { remote, loadRange } = useRemoteRows(dataSource, sort, deferredFilters, deferredSearch);
  const remoteById = useMemo(() => {
    const m = new Map<string, DataGridRow>();
    for (const list of remote.blocks.values()) for (const r of list) m.set(r.id, r);
    return m;
  }, [remote.blocks]);
  const rowById = dataSource ? remoteById : localById;
  const visibleKeys = cols.map((c) => c.key).join("\u0001");
  const base = useMemo(() => {
    if (dataSource) return [];
    const all = rowsRef.current;
    const searchCols = colsRef.current.map((c) => c.col);
    const match = rowMatcher(columns, deferredFilters, deferredSearch, searchCols);
    const kept = match ? all.filter(match) : all;
    const sorted = sort.length ? sortRows(kept, sort, columns) : kept;
    return sorted.map((r) => r.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columns, deferredFilters, deferredSearch, sort, visibleKeys, idsKey, dataSource]);

  const groupKeys = useMemo(() => groupBy.filter((k) => columns.some((c) => c.key === k)), [groupBy, columns]);
  const view = useMemo<View>(() => {
    if (dataSource) {
      const bs = dataSource.blockSize ?? 100;
      const n = remote.rowCount ?? bs;
      const ids = Array.from({ length: n }, (_, i) => remote.blocks.get(Math.floor(i / bs))?.[i % bs]?.id ?? `${PLACEHOLDER}${i}`);
      return { items: ids.map((id, r) => ({ kind: "row", id, r, level: 0 })), ids, itemOf: ids.map((_, r) => r), filteredIds: ids };
    }
    const ids = base.filter((id) => rowById.has(id));
    if (!groupKeys.length || readOnly) {
      return { items: ids.map((id, r) => ({ kind: "row", id, r, level: 0 })), ids, itemOf: ids.map((_, r) => r), filteredIds: ids };
    }
    const items: Item[] = [];
    const out: string[] = [];
    const itemOf: number[] = [];
    const walk = (list: string[], depth: number, prefix: string) => {
      const key = groupKeys[depth];
      const col = columns.find((c) => c.key === key)!;
      const buckets = new Map<string, { value: DataGridValue; ids: string[] }>();
      for (const id of list) {
        const v = rowById.get(id)![key] ?? null;
        const k = v === null || v === "" ? "" : String(v);
        let b = buckets.get(k);
        if (!b) buckets.set(k, (b = { value: v, ids: [] }));
        b.ids.push(id);
      }
      const sortDir = sort.find((s) => s.key === key)?.dir ?? "asc";
      const order = sortRows(
        [...buckets.values()].map((b, i) => ({ id: String(i), [key]: b.value })),
        [{ key, dir: sortDir }],
        columns,
      ).map((r) => [...buckets.values()][Number(r.id)]);
      for (const b of order) {
        const path = `${prefix}${key}=${b.value ?? ""}\u0001`;
        const expanded = !collapsed.has(path);
        items.push({ kind: "group", path, key, value: b.value, label: b.value === null || b.value === "" ? "(Empty)" : format(b.value, col), level: depth, ids: b.ids, expanded });
        if (!expanded) continue;
        if (depth + 1 < groupKeys.length) walk(b.ids, depth + 1, path);
        else
          for (const id of b.ids) {
            itemOf.push(items.length);
            items.push({ kind: "row", id, r: out.length, level: depth + 1 });
            out.push(id);
          }
      }
    };
    walk(ids, 0, "");
    return { items, ids: out, itemOf, filteredIds: ids };
  }, [base, rowById, groupKeys, collapsed, columns, sort, readOnly, dataSource, remote]);
  const viewRef = useRef(view);
  viewRef.current = view;
  const nRows = view.ids.length;
  const nCols = cols.length;
  const filtered = !dataSource && view.filteredIds.length !== rows.length;

  /* Keep the selection inside the view. */
  const safeSel = useMemo<Sel>(() => {
    const fix = (p: Pos) => ({ r: clamp(p.r, 0, Math.max(0, nRows - 1)), c: clamp(p.c, 0, Math.max(0, nCols - 1)) });
    return { anchor: fix(sel.anchor), focus: fix(sel.focus), active: fix(sel.active) };
  }, [sel, nRows, nCols]);
  const range = rectOf(safeSel);
  const active = safeSel.active;
  const empty = nRows === 0 || nCols === 0;

  /* Refs */
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLInputElement>(null);
  const motion = useRef<RectMotion>(null as unknown as RectMotion);
  if (!motion.current) motion.current = new RectMotion();
  motion.current.reduced = reduced;
  const fillPreviewRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ sel: safeSel, edit, view, cols, rows, checked, range });
  stateRef.current = { sel: safeSel, edit, view, cols, rows, checked, range };
  const flashQueue = useRef<{ id: string; key: string }[]>([]);
  const slideFrom = useRef<Map<string, number> | null>(null);

  const headH = HEAD_H + (filterOpen ? 40 : 0);
  const footH = showTotals ? 40 : 0;
  const { indices: visibleItems, start, end, virtual } = useVirtualRows(
    scrollerRef, {
      count: loading ? 0 : view.items.length, height: rowH, overscan: OVERSCAN,
      active: view.itemOf[active.r], editing: edit ? view.itemOf[edit.r] : undefined,
    },
  );
  const bodyH = virtual?.size() ?? 0;
  useEffect(() => {
    loadRange(start, end);
  }, [loadRange, start, end]);

  /* Announcements and status */
  const statusKey = useRef(0);
  /** Speaks a message; `show` also puts it in the status bar (clipboard, fill, clear, undo, delete). */
  const announce = useCallback((text: string, show = false, action?: Status["action"]) => {
    setLive(text);
    if (show) setStatus({ text, key: ++statusKey.current, action });
  }, []);

  // The row window owns vertical scrolling. Horizontal movement only shifts the
  // pinned selection layers, without a React update for each scroll pixel.
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const measure = () => {
      const { clientHeight: height, clientWidth: width } = el;
      setVp(v => v.height === height && v.width === width ? v : { height, width });
    };
    let left = -1;
    const onScroll = () => {
      if (left === el.scrollLeft) return;
      left = el.scrollLeft;
      motion.current.scrollLeft = left;
      motion.current.render();
      rootRef.current?.toggleAttribute("data-scrolled-x", el.scrollLeft > 0);
    };
    measure();
    onScroll();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Geometry */
  const boxOf = useCallback(
    (rect: Rect): Box | null => {
      const v = viewRef.current;
      const cs = colsRef.current;
      if (!v.ids.length || !cs.length) return null;
      const a = cs[rect.c0];
      const b = cs[rect.c1];
      const y0 = v.itemOf[rect.r0] * rowH;
      const y1 = (v.itemOf[rect.r1] + 1) * rowH;
      return { x: a.x, y: y0, w: b.x + b.w - a.x, h: y1 - y0, pinned: a.pinned };
    },
    [rowH],
  );

  // Rectangles follow the selection on the spring; layout changes (resize, density, columns) snap them.
  const layoutKey = `${cols.map((c) => `${c.key}:${c.w}`).join(",")}|${rowH}|${view.items.length}|${filterOpen}`;
  const lastLayout = useRef(layoutKey);
  useLayoutEffect(() => {
    const m = motion.current;
    m.pinRight = pinRight;
    m.scrollLeft = scrollerRef.current?.scrollLeft ?? 0;
    const snap = lastLayout.current !== layoutKey;
    lastLayout.current = layoutKey;
    m.aim(boxOf(range), boxOf({ r0: active.r, r1: active.r, c0: active.c, c1: active.c }), snap);
  });
  useEffect(() => () => motion.current.stop(), []);

  // Fill preview follows the pointer directly.
  useLayoutEffect(() => {
    const el = fillPreviewRef.current;
    if (!el) return;
    const b = fill ? boxOf(fill) : null;
    el.style.display = b ? "block" : "none";
    if (!b) return;
    el.style.width = `${b.w}px`;
    el.style.height = `${b.h}px`;
    el.style.transform = `translateX(${b.x}px) translateY(${b.y}px)`;
  }, [fill, boxOf]);

  /* Flash a wash on cells changed by paste, fill, undo and redo. */
  useLayoutEffect(() => {
    if (!flashQueue.current.length) return;
    const cells = flashQueue.current;
    flashQueue.current = [];
    const v = viewRef.current;
    const pos = new Map(v.ids.map((id, r) => [id, r]));
    for (const { id, key } of cells) {
      const r = pos.get(id);
      const c = colsRef.current.find((x) => x.key === key);
      if (r === undefined || !c) continue;
      document.getElementById(`${baseId}-${r}-${c.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced ? 400 : 900, easing: EASE, pseudoElement: "::before" });
    }
  });

  /* After a sort, rows slide from where they were; rows arriving from off screen fade in. */
  useLayoutEffect(() => {
    const from = slideFrom.current;
    if (!from) return;
    slideFrom.current = null;
    if (reduced) return;
    const body = gridRef.current?.querySelector(`.${styles.body}`);
    if (!body) return;
    const v = viewRef.current;
    const itemIndex = new Map(v.items.map((it, i) => [it.kind === "row" ? it.id : it.path, i]));
    for (const el of body.querySelectorAll<HTMLElement>("[data-id], [data-key]")) {
      const id = el.dataset.id ?? el.dataset.key!;
      const now = itemIndex.get(id);
      if (now === undefined) continue;
      const was = from.get(id);
      const y = now * rowH;
      if (was === undefined) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: EASE });
      else if (was !== y)
        el.animate([{ transform: `translateY(${was}px)` }, { transform: `translateY(${y}px)` }], { duration: 700, easing: SPRING_EASING });
    }
  }, [view, rowH, reduced]);

  const snapshotPositions = () => {
    const body = gridRef.current?.querySelector(`.${styles.body}`);
    if (!body) return;
    const m = new Map<string, number>();
    const items = viewRef.current.items;
    const top = scrollerRef.current?.scrollTop ?? 0;
    const last = Math.min(items.length - 1, Math.floor((top + vp.height + 400) / rowH));
    for (let i = Math.max(0, Math.ceil((top - 400) / rowH)); i <= last; i++) {
      const it = items[i];
      m.set(it.kind === "row" ? it.id : it.path, i * rowH);
    }
    slideFrom.current = m;
  };

  /* Row writes, undo and redo */
  const [history] = useState(() => createEditHistory<Step | null>(null, { limit: UNDO_LIMIT }));
  const [, setHistoryTick] = useState(0);
  const commitRows = useCallback(
    (next: DataGridRow[], cells: { id: string; key: string }[], labelText: string, flash: boolean) => {
      const before = rowsRef.current;
      rowsRef.current = next;
      setRowsState(next);
      history.record({ before, after: next, cells, label: labelText });
      setHistoryTick((t) => t + 1);
      if (flash) flashQueue.current.push(...cells);
    },
    [history, setRowsState],
  );

  const doUndo = useCallback(
    (redo: boolean) => {
      const previous = history.current;
      const destination = redo ? history.redo() : history.undo();
      const step = destination === undefined ? null : redo ? destination : previous;
      if (!step) {
        announce(redo ? "Nothing to redo" : "Nothing to undo", true);
        return;
      }
      const next = redo ? step.after : step.before;
      rowsRef.current = next;
      setRowsState(next);
      setHistoryTick((t) => t + 1);
      flashQueue.current.push(...step.cells);
      announce(redo ? "Redone" : "Undone", true);
    },
    [history, setRowsState, announce],
  );

  /** Writes values into cells by view position, skipping read-only columns and unchanged values. */
  const writeCells = (writes: { r: number; c: number; value: DataGridValue }[], labelText: (n: number) => string, flash: boolean) => {
    const v = viewRef.current;
    const cs = colsRef.current;
    const changes = new Map<string, Record<string, DataGridValue>>();
    const cells: { id: string; key: string }[] = [];
    for (const w of writes) {
      const c = cs[w.c];
      const id = v.ids[w.r];
      if (!c || !id || !c.editable) continue;
      const row = rowById.get(id);
      if (!row || (row[c.key] ?? null) === w.value) continue;
      let ch = changes.get(id);
      if (!ch) changes.set(id, (ch = {}));
      ch[c.key] = w.value;
      cells.push({ id, key: c.key });
    }
    if (!cells.length) {
      announce(labelText(0), true);
      return 0;
    }
    const next = rowsRef.current.map((row) => (changes.has(row.id) ? { ...row, ...changes.get(row.id) } : row));
    commitRows(next, cells, labelText(cells.length), flash);
    announce(labelText(cells.length), true);
    return cells.length;
  };

  /* Scrolling a cell into view */
  const reveal = useCallback(
    (r: number, c: number, sideways = true) => {
      const el = scrollerRef.current;
      const v = viewRef.current;
      const col = colsRef.current[c];
      if (!el || r < 0 || !col) return;
      const y = v.itemOf[r] * rowH;
      const viewH = el.clientHeight - headH - footH;
      if (y < el.scrollTop) el.scrollTop = y;
      else if (y + rowH > el.scrollTop + viewH) el.scrollTop = y + rowH - viewH;
      if (sideways && !col.pinned) {
        if (col.x - pinRight < el.scrollLeft) el.scrollLeft = col.x - pinRight;
        else if (col.x + col.w > el.scrollLeft + el.clientWidth) el.scrollLeft = col.x + col.w - el.clientWidth;
      }
    },
    [rowH, headH, footH, pinRight],
  );

  const select = useCallback(
    (next: Sel, scroll = true) => {
      setSel(next);
      // A row move scrolls only up or down, so the columns someone scrolled to stay put.
      if (scroll) reveal(next.focus.r, next.focus.c, !rowMode);
    },
    [reveal, rowMode],
  );

  const focusGrid = () => gridRef.current?.focus({ preventScroll: true });
  /** Focus from a press: the focus handler sees `pressed` and leaves the grid in pointer mode. */
  const pressFocus = () => {
    setKeyed(false);
    pressed.current = true;
    focusGrid();
    pressed.current = false;
  };

  /* Editing */
  const startEdit = (r: number, c: number, mode: Edit["mode"], text?: string, open: { list?: boolean; calendar?: boolean } = {}) => {
    const col = cols[c];
    const id = view.ids[r];
    if (!col || !id) return;
    if (!col.editable) {
      announce(`${col.col.label} is read only`);
      return;
    }
    const row = rowById.get(id)!;
    const raw = row[col.key];
    const initial = col.col.type === "date" ? (raw == null ? "" : String(raw)) : col.num ? (raw == null ? "" : String(raw)) : format(raw, col.col);
    const value = text ?? initial;
    const opts = col.options ?? (col.col.type === "select" ? optionsOf(col) : []);
    const hi = Math.max(0, opts.findIndex((o) => o.toLowerCase() === value.toLowerCase()));
    setSel(at(r, c));
    reveal(r, c);
    setEdit({ r, c, text: value, mode, invalid: false, shake: 0, list: !!open.list || (mode === "replace" && col.col.type === "select"), highlight: hi, calendar: !!open.calendar });
  };

  const cancelEdit = () => {
    setEdit(null);
    requestAnimationFrame(focusGrid);
  };

  /** Commits the editor; returns false (and marks it) when the text does not parse. */
  const commitEdit = (move: Pos | null, override?: string) => {
    const e = stateRef.current.edit;
    if (!e) return true;
    const col = cols[e.c];
    const id = view.ids[e.r];
    const text = override ?? e.text;
    const result = parse(text, col.col, col.col.type === "select" ? optionsOf(col) : undefined);
    if (!result.ok) {
      setEdit({ ...e, invalid: true, shake: e.shake + 1 });
      announce(`${col.col.label} needs ${col.col.type === "date" ? "a real day such as 2026-01-31" : col.num ? "a number" : "one of the options"}`);
      return false;
    }
    const row = rowById.get(id);
    if (row && (row[col.key] ?? null) !== result.value) {
      const next = rowsRef.current.map((x) => (x.id === id ? { ...x, [col.key]: result.value } : x));
      commitRows(next, [{ id, key: col.key }], `Edited ${col.col.label}`, false);
      announce(`${col.col.label} set to ${format(result.value, col.col) || "empty"}`);
    }
    setEdit(null);
    // A blur can mean the user has already moved into a different control.
    if (move) {
      select(at(clamp(e.r + move.r, 0, nRows - 1), clamp(e.c + move.c, 0, nCols - 1)));
      requestAnimationFrame(focusGrid);
    }
    return true;
  };

  useLayoutEffect(() => {
    if (edit && !edit.calendar && document.activeElement !== editorRef.current) {
      const el = editorRef.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      const n = el.value.length;
      el.setSelectionRange(n, n);
    }
  }, [edit]);

  /* Clipboard */
  const rangeMatrix = (rect: Rect, raw = false) => {
    const out: string[][] = [];
    for (let r = rect.r0; r <= rect.r1; r++) {
      const row = rowById.get(view.ids[r]);
      const line: string[] = [];
      for (let c = rect.c0; c <= rect.c1; c++) {
        const col = cols[c];
        const v = row?.[col.key];
        line.push(raw && v != null && (col.num || col.col.type === "date") ? String(v) : format(v, col.col));
      }
      out.push(line);
    }
    return out;
  };

  const clearRange = (rect: Rect, labelText: (n: number) => string) => {
    const writes = [];
    for (let r = rect.r0; r <= rect.r1; r++) for (let c = rect.c0; c <= rect.c1; c++) writes.push({ r, c, value: cols[c].col.type === "text" || !cols[c].col.type ? "" : null });
    return writeCells(writes, labelText, false);
  };

  useEffect(() => {
    const inGrid = () => document.activeElement === gridRef.current;
    const onCopy = (e: ClipboardEvent) => {
      if (!inGrid() || stateRef.current.edit || !e.clipboardData) return;
      e.preventDefault();
      const { range: cells, sel: at } = stateRef.current;
      // Without cell selection the active row is what copies.
      const rect = rowMode ? { r0: at.active.r, r1: at.active.r, c0: 0, c1: colsRef.current.length - 1 } : cells;
      // Plain text carries raw numbers and ISO days so spreadsheets read typed values; HTML shows them formatted.
      e.clipboardData.setData("text/plain", toTsv(rangeMatrix(rect, true)));
      e.clipboardData.setData("text/html", toHtml(rangeMatrix(rect)));
      const n = (rect.r1 - rect.r0 + 1) * (rect.c1 - rect.c0 + 1);
      if (e.type === "cut" && !readOnly && !rowMode) clearRange(rect, (k) => `Cleared ${plural(k, "cell")}`);
      else announce(rowMode ? "Copied the row" : `Copied ${plural(n, "cell")}`, true);
    };
    const onPaste = (e: ClipboardEvent) => {
      if (!inGrid() || stateRef.current.edit || !e.clipboardData || readOnly) return;
      e.preventDefault();
      const html = e.clipboardData.getData("text/html");
      const m = (html && parseHtmlTable(html)) || parseTsv(e.clipboardData.getData("text/plain"));
      if (!m.length || !m[0].length) return;
      paste(m);
    };
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCopy);
    document.addEventListener("paste", onPaste);
    return () => {
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCopy);
      document.removeEventListener("paste", onPaste);
    };
  });

  const paste = (m: string[][]) => {
    const rect = stateRef.current.range;
    const mh = m.length;
    const mw = Math.max(...m.map((l) => l.length));
    const rh = rect.r1 - rect.r0 + 1;
    const rw = rect.c1 - rect.c0 + 1;
    // A range that is a whole multiple of the clipboard is tiled; otherwise the clipboard sets its own size.
    const tile = rh % mh === 0 && rw % mw === 0;
    const h = tile ? rh : Math.min(mh, nRows - rect.r0);
    const w = tile ? rw : Math.min(mw, nCols - rect.c0);
    const writes: { r: number; c: number; value: DataGridValue }[] = [];
    let skipped = 0;
    for (let i = 0; i < h; i++)
      for (let j = 0; j < w; j++) {
        const c = cols[rect.c0 + j];
        if (!c.editable) continue;
        const text = m[i % mh][j % mw] ?? "";
        const res = parse(text, c.col, c.col.type === "select" ? optionsOf(c) : undefined);
        if (!res.ok) {
          skipped++;
          continue;
        }
        writes.push({ r: rect.r0 + i, c: rect.c0 + j, value: res.value });
      }
    select({ anchor: { r: rect.r0, c: rect.c0 }, focus: { r: rect.r0 + h - 1, c: rect.c0 + w - 1 }, active: { r: rect.r0, c: rect.c0 } }, false);
    writeCells(writes, (n) => `Pasted ${plural(n, "cell")}${skipped ? `, skipped ${skipped} that did not fit` : ""}`, true);
  };

  /* Fill */
  const applyFill = (src: Rect, target: Rect) => {
    const writes: { r: number; c: number; value: DataGridValue }[] = [];
    const vertical = target.c0 === src.c0 && target.c1 === src.c1;
    if (vertical) {
      const down = target.r1 > src.r1;
      const count = down ? target.r1 - src.r1 : src.r0 - target.r0;
      for (let c = src.c0; c <= src.c1; c++) {
        const col = cols[c];
        const source = [];
        for (let r = src.r0; r <= src.r1; r++) source.push(rowById.get(view.ids[r])?.[col.key] ?? null);
        const values = extend(source, count, down, col.col.type);
        values.forEach((value, i) => writes.push({ r: down ? src.r1 + 1 + i : target.r0 + i, c, value }));
      }
    } else {
      const right = target.c1 > src.c1;
      const count = right ? target.c1 - src.c1 : src.c0 - target.c0;
      for (let r = src.r0; r <= src.r1; r++) {
        const row = rowById.get(view.ids[r]);
        const source = [];
        for (let c = src.c0; c <= src.c1; c++) source.push(row?.[cols[c].key] ?? null);
        const values = extend(source, count, right);
        values.forEach((value, i) => {
          const c = right ? src.c1 + 1 + i : target.c0 + i;
          const res = value === null ? { ok: true as const, value } : parse(String(value), cols[c].col, cols[c].col.type === "select" ? optionsOf(cols[c]) : undefined);
          if (res.ok) writes.push({ r, c, value: res.value });
        });
      }
    }
    select({ anchor: { r: target.r0, c: target.c0 }, focus: { r: target.r1, c: target.c1 }, active: { ...stateRef.current.sel.active } }, false);
    writeCells(writes, (n) => `Filled ${plural(n, "cell")}`, true);
  };

  const fillDown = () => {
    const rect = range;
    if (rect.r0 === rect.r1) {
      if (rect.r0 === 0) return;
      applyFillDown({ ...rect, r0: rect.r0 - 1 });
    } else applyFillDown(rect);
  };
  const applyFillDown = (rect: Rect) => {
    const writes: { r: number; c: number; value: DataGridValue }[] = [];
    const top = rowById.get(view.ids[rect.r0]);
    for (let r = rect.r0 + 1; r <= rect.r1; r++) for (let c = rect.c0; c <= rect.c1; c++) writes.push({ r, c, value: top?.[cols[c].key] ?? null });
    writeCells(writes, (n) => `Filled down ${plural(n, "cell")}`, true);
  };

  /* Row checks */
  const setChecks = (ids: Set<string>) => {
    const source = dataSource ? [...view.ids, ...checkedIds.filter((id) => !view.ids.includes(id))] : rows.map((r) => r.id);
    const order = source.filter((id) => ids.has(id) && !id.startsWith(PLACEHOLDER));
    setCheckedIds(order);
  };
  // Shift with a toggle sets every row from the last toggled one to this one, in the view's order, to this row's new state.
  const checkAnchor = useRef<string | null>(null);
  const toggleCheck = (r: number, range = false) => {
    const id = view.ids[r];
    if (!id) return;
    const next = new Set(checked);
    const on = !next.has(id);
    const from = range && checkAnchor.current ? view.ids.indexOf(checkAnchor.current) : -1;
    const span = from < 0 ? [id] : view.ids.slice(Math.min(from, r), Math.max(from, r) + 1);
    for (const each of span) {
      if (each.startsWith(PLACEHOLDER)) continue;
      if (on) next.add(each);
      else next.delete(each);
    }
    checkAnchor.current = id;
    setChecks(next);
    announce(span.length > 1 ? `${on ? "Checked" : "Unchecked"} rows ${Math.min(from, r) + 1} to ${Math.max(from, r) + 1}`
      : `${on ? "Checked" : "Unchecked"} row ${r + 1}`);
  };
  const allChecked = view.filteredIds.length > 0 && view.filteredIds.every((id) => checked.has(id));
  const someChecked = !allChecked && view.filteredIds.some((id) => checked.has(id));
  const toggleAll = () => {
    if (allChecked) setChecks(new Set([...checked].filter((id) => !view.filteredIds.includes(id))));
    else setChecks(new Set([...checked, ...view.filteredIds]));
    announce(allChecked ? "Unchecked all rows" : `Checked ${plural(view.filteredIds.length, "row")}`);
  };
  const checkedRows = dataSource ? [...remoteById.values()].filter((r) => checked.has(r.id)) : rows.filter((r) => checked.has(r.id));

  const deleteChecked = () => {
    if (!checkedRows.length) return;
    const n = checkedRows.length;
    const next = rows.filter((r) => !checked.has(r.id));
    commitRows(next, [], `Deleted ${plural(n, "row")}`, false);
    setCheckedIds([]);
    focusGrid();
    announce(`Deleted ${plural(n, "row")}`, true, { label: "Undo", run: () => doUndo(false) });
  };

  /* Sort and view state */
  const changeSort = (next: DataGridSort[]) => {
    snapshotPositions();
    setSort(next);
    const first = next[0];
    const col = first && columns.find((c) => c.key === first.key);
    announce(col ? `Sorted by ${col.label}, ${first.dir === "asc" ? "ascending" : "descending"}${next.length > 1 ? `, then ${next.length - 1} more` : ""}` : "Sort cleared");
  };
  const cycleSort = (key: string, additive: boolean) => {
    const i = sort.findIndex((s) => s.key === key);
    const cur = i >= 0 ? sort[i].dir : null;
    const dir = cur === null ? "asc" : cur === "asc" ? "desc" : null;
    if (!additive) return changeSort(dir ? [{ key, dir }] : []);
    if (i < 0) return changeSort([...sort, { key, dir: "asc" }]);
    changeSort(dir ? sort.map((s) => (s.key === key ? { key, dir } : s)) : sort.filter((s) => s.key !== key));
  };

  const setFilter = (key: string, value: string | string[] | undefined) => {
    const next = { ...filters };
    if (value === undefined || value === "") delete next[key];
    else next[key] = value;
    setFilters(next);
  };
  const clearFilters = () => {
    setFilters({});
    setSearch("");
    announce("Filters cleared");
  };

  const resizeColumn = (c: Col, w: number) => {
    setWidths((ws) => ({ ...ws, [c.key]: clamp(Math.round(w), c.col.minWidth ?? 72, MAX_W) }));
  };

  /* Exports */
  const fileName = exportFileName ?? slug(label);
  const exportRows = (format_: DataGridExportFormat, list: DataGridRow[], grouped: boolean) => {
    const visible = cols.map((c) => c.col);
    if (format_ === "csv") {
      download(`${fileName}.csv`, toCsv(visible, list), "text/csv;charset=utf-8");
    } else {
      let nodes: DataGridExportNode[] = list;
      if (grouped && groupKeys.length) {
        const byId = new Map(list.map((r) => [r.id, r]));
        const build = (start: number, level: number): DataGridExportNode[] => {
          const out: DataGridExportNode[] = [];
          let i = start;
          while (i < view.items.length) {
            const it = view.items[i];
            if (it.level < level) break;
            if (it.kind === "group") {
              out.push({ label: it.label, children: it.expanded ? build(i + 1, level + 1) : it.ids.map((id) => byId.get(id)!).filter(Boolean) });
              i++;
              while (i < view.items.length && view.items[i].level > level) i++;
            } else {
              out.push(byId.get(it.id)!);
              i++;
            }
          }
          return out;
        };
        nodes = build(0, 0);
      }
      const bytes = toXlsx(visible, nodes, { sheetName: label, freezeColumns: cols.filter((c) => c.pinned).length, totals: showTotals, widths: cols.map((c) => c.w) });
      download(`${fileName}.xlsx`, bytes as BlobPart, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    announce(`Exported ${plural(list.length, "row")}`, true);
  };
  const exportView = (f: DataGridExportFormat) => exportRows(f, view.filteredIds.map((id) => rowById.get(id)!).filter(Boolean), true);
  const exportChecked = (f: DataGridExportFormat) => exportRows(f, checkedRows, false);

  const copyChecked = async () => {
    const m = [cols.map((c) => c.col.label), ...checkedRows.map((row) => cols.map((c) => format(row[c.key], c.col)))];
    try {
      await navigator.clipboard.writeText(toTsv(m));
      announce(`Copied ${plural(checkedRows.length, "row")}`, true);
    } catch {
      announce("Copy was blocked by the browser", true);
    }
  };

  /* Keyboard */
  const pageRows = Math.max(1, Math.floor((vp.height - headH - footH) / rowH) - 1);
  const onGridKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (isComposing(e)) return;
    if (e.target !== e.currentTarget || empty) return;
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key;
    const { anchor, focus, active: act } = safeSel;
    const lastR = nRows - 1;
    const lastC = nCols - 1;
    const move = (r: number, c: number, extendRange: boolean) => {
      e.preventDefault();
      setKeyed(true);
      r = clamp(r, 0, lastR);
      c = clamp(c, 0, lastC);
      if (extendRange) select({ anchor, focus: { r, c }, active: act });
      else select(at(r, c));
    };
    if (rowMode) {
      const to = (r: number) => {
        e.preventDefault();
        setKeyed(true);
        select(at(clamp(r, 0, lastR), 0));
      };
      switch (k) {
        case "ArrowUp":
          return to(mod ? 0 : act.r - 1);
        case "ArrowDown":
          return to(mod ? lastR : act.r + 1);
        case "Home":
          return to(0);
        case "End":
          return to(lastR);
        case "PageUp":
          return to(act.r - pageRows);
        case "PageDown":
          return to(act.r + pageRows);
        case " ":
          if (!rowSelection || mod) return;
          e.preventDefault();
          return toggleCheck(act.r, e.shiftKey);
        case "Escape":
          if (!checkedIds.length) return;
          e.preventDefault();
          setCheckedIds([]);
          return announce("Cleared row checks");
      }
      if (rowSelection && command(e, "a")) {
        e.preventDefault();
        if (!allChecked) toggleAll();
      }
      return;
    }
    const from = e.shiftKey ? focus : act;
    if (k === "ArrowDown" && e.altKey) {
      const col = cols[act.c];
      if (col.col.type === "select") return e.preventDefault(), startEdit(act.r, act.c, "edit", undefined, { list: true });
      if (col.col.type === "date") return e.preventDefault(), startEdit(act.r, act.c, "edit", undefined, { calendar: true });
    }
    switch (k) {
      case "ArrowUp":
        return move(mod ? 0 : from.r - 1, from.c, e.shiftKey);
      case "ArrowDown":
        return move(mod ? lastR : from.r + 1, from.c, e.shiftKey);
      case "ArrowLeft":
        return move(from.r, mod ? 0 : from.c - 1, e.shiftKey);
      case "ArrowRight":
        return move(from.r, mod ? lastC : from.c + 1, e.shiftKey);
      case "Home":
        return move(mod ? 0 : from.r, 0, e.shiftKey);
      case "End":
        return move(mod ? lastR : from.r, lastC, e.shiftKey);
      case "PageUp":
        return move(from.r - pageRows, from.c, e.shiftKey);
      case "PageDown":
        return move(from.r + pageRows, from.c, e.shiftKey);
      case "Enter":
      case "F2":
        e.preventDefault();
        if (k === "Enter" && e.shiftKey) return move(act.r - 1, act.c, false);
        return startEdit(act.r, act.c, "edit");
      case "Escape":
        if (range.r0 !== range.r1 || range.c0 !== range.c1) return e.preventDefault(), select(at(act.r, act.c), false);
        if (checkedIds.length) {
          e.preventDefault();
          setCheckedIds([]);
          announce("Cleared row checks");
        }
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault();
        if (!readOnly) clearRange(range, (n) => `Cleared ${plural(n, "cell")}`);
        return;
    }
    if (k === " " && e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      return select({ anchor: { r: 0, c: range.c0 }, focus: { r: lastR, c: range.c1 }, active: { r: 0, c: range.c0 } }, false);
    }
    if (k === " " && e.shiftKey && rowSelection) {
      e.preventDefault();
      const ids = view.ids.slice(range.r0, range.r1 + 1);
      const all = ids.every((id) => checked.has(id));
      const next = new Set(checked);
      for (const id of ids) {
        if (all) next.delete(id);
        else next.add(id);
      }
      setChecks(next);
      announce(`${all ? "Unchecked" : "Checked"} ${plural(ids.length, "row")}`);
      return;
    }
    if (mod) {
      if (command(e, "a")) return e.preventDefault(), select({ anchor: { r: 0, c: 0 }, focus: { r: lastR, c: lastC }, active: { r: 0, c: 0 } }, false);
      if (command(e, "d") && !readOnly) return e.preventDefault(), fillDown();
      if (command(e, e.shiftKey ? "shift+z" : "z") && !readOnly) return e.preventDefault(), doUndo(e.shiftKey);
      if (command(e, "y") && !readOnly) return e.preventDefault(), doUndo(true);
      return;
    }
    if (k.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !readOnly) {
      e.preventDefault();
      startEdit(act.r, act.c, "replace", k);
    }
  };

  const onEditorKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (isComposing(e)) return;
    const ed = stateRef.current.edit;
    if (!ed) return;
    const col = cols[ed.c];
    const isSelect = col.col.type === "select";
    const opts = isSelect ? listOptions(ed) : [];
    if (isSelect && ed.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const n = opts.length;
      if (n) setEdit({ ...ed, highlight: (ed.highlight + (e.key === "ArrowDown" ? 1 : -1) + n) % n });
      return;
    }
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault();
      if (isSelect) setEdit({ ...ed, list: true });
      if (col.col.type === "date") setEdit({ ...ed, calendar: true });
      return;
    }
    const pick = () => (isSelect && ed.list && opts[ed.highlight] !== undefined ? opts[ed.highlight] : undefined);
    switch (e.key) {
      case "Enter":
        e.preventDefault();
        commitEdit({ r: e.shiftKey ? -1 : 1, c: 0 }, pick());
        return;
      case "Tab":
        e.preventDefault();
        commitEdit({ r: 0, c: e.shiftKey ? -1 : 1 }, pick());
        return;
      case "Escape":
        e.preventDefault();
        e.stopPropagation();
        if (ed.list && isSelect) setEdit({ ...ed, list: false });
        else cancelEdit();
        return;
    }
    if (ed.mode === "replace" && e.key.startsWith("Arrow") && !(isSelect && ed.list)) {
      e.preventDefault();
      const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]!;
      commitEdit({ r: d[0], c: d[1] });
    }
  };

  // The option list narrows to what was typed when the editing started by typing.
  const listOptions = (ed: Edit) => {
    const col = cols[ed.c];
    const all = optionsOf(col);
    if (ed.mode !== "replace") return all;
    const q = ed.text.trim().toLowerCase();
    const hits = all.filter((o) => o.toLowerCase().includes(q));
    return hits.length ? hits : all;
  };

  /* Pointer: select, drag a range, drag the fill handle */
  const drag = useRef<{ kind: "range" | "fill"; pointerId: number; start: Pos; moved: boolean; touch: boolean; raf: number; x: number; y: number } | null>(null);

  const hit = (clientX: number, clientY: number): Pos => {
    const el = scrollerRef.current!;
    const box = el.getBoundingClientRect();
    const vx = clientX - box.left;
    const x = vx < pinRight ? vx : vx + el.scrollLeft;
    const y = clientY - box.top + el.scrollTop - headH;
    const v = viewRef.current;
    let item = clamp(Math.floor(y / rowH), 0, v.items.length - 1);
    // Group rows hold no cells: land on the next data row.
    while (item < v.items.length - 1 && v.items[item].kind === "group") item++;
    const it = v.items[item];
    let r = it?.kind === "row" ? it.r : v.ids.length - 1;
    r = clamp(r, 0, v.ids.length - 1);
    const cs = colsRef.current;
    let c = cs.findIndex((col) => x >= col.x && x < col.x + col.w);
    if (c < 0) c = x < gutterW ? 0 : cs.length - 1;
    if (vx >= pinRight && cs[c]?.pinned) c = cs.findIndex((col) => !col.pinned);
    return { r, c: Math.max(0, c) };
  };

  const autoScroll = () => {
    const d = drag.current;
    const el = scrollerRef.current;
    if (!d || !el) return;
    const box = el.getBoundingClientRect();
    const edge = 28;
    const dy = d.y < box.top + headH + edge ? -1 : d.y > box.bottom - footH - edge ? 1 : 0;
    const dx = d.x < box.left + pinRight + edge && el.scrollLeft > 0 ? -1 : d.x > box.right - edge ? 1 : 0;
    if (dy || dx) {
      el.scrollTop += dy * 14;
      el.scrollLeft += dx * 14;
      dragTo(d.x, d.y);
    }
    d.raf = requestAnimationFrame(autoScroll);
  };

  const dragTo = (x: number, y: number) => {
    const d = drag.current;
    if (!d) return;
    const p = hit(x, y);
    const { sel: s, range: rg } = stateRef.current;
    if (d.kind === "range") {
      if (p.r !== s.focus.r || p.c !== s.focus.c) setSel({ anchor: s.anchor, focus: p, active: s.active });
    } else {
      const below = p.r - rg.r1;
      const above = rg.r0 - p.r;
      const right = p.c - rg.c1;
      const left = rg.c0 - p.c;
      const v = Math.max(below, above);
      const h = Math.max(right, left);
      let target: Rect | null = null;
      if (v > 0 && v >= h) target = below > 0 ? { ...rg, r1: p.r } : { ...rg, r0: p.r };
      else if (h > 0) target = right > 0 ? { ...rg, c1: p.c } : { ...rg, c0: p.c };
      setFill(target);
    }
  };

  const onBodyPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || empty) return;
    const t = e.target as HTMLElement;
    const check = t.closest<HTMLElement>("[data-check]");
    if (check) {
      e.preventDefault();
      toggleCheck(Number(check.dataset.check), e.shiftKey);
      return;
    }
    if (t.closest(`.${styles.groupToggle}`) || t.closest("input")) return;
    const touch = e.pointerType === "touch";
    if (t.closest("[data-fill-handle]")) {
      if (readOnly) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { kind: "fill", pointerId: e.pointerId, start: active, moved: false, touch, raf: 0, x: e.clientX, y: e.clientY };
      drag.current.raf = requestAnimationFrame(autoScroll);
      return;
    }
    const cell = t.closest<HTMLElement>("[data-r]");
    if (!cell) return;
    if (edit) {
      if (!commitEdit(null)) return;
    }
    const p = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
    if (rowMode) {
      // A press only moves the active row; nothing drags out a range.
      select(at(p.r, 0), false);
      if (!touch) {
        e.preventDefault();
        pressFocus();
      }
      return;
    }
    if (touch) {
      drag.current = { kind: "range", pointerId: e.pointerId, start: p, moved: false, touch, raf: 0, x: e.clientX, y: e.clientY };
      return;
    }
    e.preventDefault();
    pressFocus();
    if (e.shiftKey) select({ anchor: safeSel.anchor, focus: p, active: safeSel.active }, false);
    else select(at(p.r, p.c), false);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { kind: "range", pointerId: e.pointerId, start: p, moved: false, touch, raf: 0, x: e.clientX, y: e.clientY };
    drag.current.raf = requestAnimationFrame(autoScroll);
  };

  const onBodyPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 4) d.moved = true;
    if (d.touch && d.kind === "range") return; // a pan scrolls the grid
    d.x = e.clientX;
    d.y = e.clientY;
    dragTo(e.clientX, e.clientY);
  };

  const onBodyPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    cancelAnimationFrame(d.raf);
    drag.current = null;
    if (d.kind === "fill") {
      const target = fill;
      setFill(null);
      if (target) applyFill(range, target);
      return;
    }
    if (d.touch && !d.moved) {
      // A tap selects on release; a second tap on the active cell edits it.
      if (d.start.r === active.r && d.start.c === active.c && range.r0 === range.r1 && range.c0 === range.c1) startEdit(d.start.r, d.start.c, "edit");
      else select(at(d.start.r, d.start.c), false);
      pressFocus();
    }
  };

  const onBodyDoubleClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const cell = (e.target as HTMLElement).closest<HTMLElement>("[data-r]");
    if (!cell || edit || rowMode) return;
    startEdit(Number(cell.dataset.r), Number(cell.dataset.c), "edit");
  };

  /* Column resize by pointer */
  const dragColumn = useDrag();
  const startResize = (e: ReactPointerEvent<HTMLDivElement>, c: Col) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.preventDefault();
    e.stopPropagation();
    const el = e.currentTarget;
    const start = e.clientX;
    el.setAttribute("data-active", "");
    dragColumn(e, {
      onMove: ({ x }) => resizeColumn(c, c.w + x - start),
      onEnd: (_, canceled) => {
        el.removeAttribute("data-active");
        if (canceled) setWidths(widths);
      },
    });
  };

  /* Menus */
  const openMenu = (id: string, anchor: HTMLElement, byPointer = true) => setMenu((m) => (m?.id === id ? null : { id, anchor, byPointer }));
  const closeMenu = (reason: string) => {
    const anchor = menu?.anchor;
    setMenu(null);
    if (reason !== "outside" && reason !== "select") anchor?.focus();
    if (reason === "select" && anchor && document.contains(anchor)) anchor.focus();
  };

  const headerMenu = (c: Col): MenuEntry[] => {
    const col = c.col;
    const out: MenuEntry[] = [];
    if (col.sortable !== false) {
      out.push(
        { kind: "item", label: "Sort ascending", icon: "arrow-up-narrow-wide", onSelect: () => changeSort([{ key: c.key, dir: "asc" }]) },
        { kind: "item", label: "Sort descending", icon: "arrow-down-wide-narrow", onSelect: () => changeSort([{ key: c.key, dir: "desc" }]) },
        { kind: "separator" },
      );
    }
    if (col.filterable !== false)
      out.push({
        kind: "item",
        label: "Filter",
        icon: "list-filter",
        onSelect: () => {
          setFilterOpen(true);
          requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>(`[data-filter-key="${CSS.escape(c.key)}"]`)?.focus());
        },
      });
    const groupable = col.groupable ?? !isNumericType(col.type);
    if (groupable && !readOnly) {
      const on = groupKeys.includes(c.key);
      out.push({ kind: "item", label: on ? `Stop grouping by ${col.label}` : `Group by ${col.label}`, icon: "group", onSelect: () => setGroupBy(on ? groupKeys.filter((k) => k !== c.key) : [...groupKeys, c.key]) });
    }
    out.push(
      c.pinned
        ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => setPinnedKeys(pinnedKeys.filter((k) => k !== c.key)) }
        : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => setPinnedKeys([...pinnedKeys, c.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: cols.length <= 1, onSelect: () => setHidden([...hidden, c.key]) },
    );
    if (out[out.length - 1]?.kind === "separator") out.pop();
    return out;
  };

  const exportEntries = (run: (f: DataGridExportFormat) => void): MenuEntry[] =>
    exportFormats.map((f) =>
      f === "csv"
        ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => run("csv") }
        : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => run("xlsx") },
    );

  /* Derived text */
  const totalText = dataSource
    ? remote.rowCount === null
      ? "Loading rows"
      : plural(remote.rowCount, "row")
    : filtered
      ? `${view.filteredIds.length.toLocaleString("en-US")} of ${plural(rows.length, "row")}`
      : plural(rows.length, "row");
  const address =
    empty ? "" : range.r0 === range.r1 && range.c0 === range.c1 ? `${letters(active.c)}${active.r + 1}` : `${letters(range.c0)}${range.r0 + 1}:${letters(range.c1)}${range.r1 + 1}`;

  const stats = useMemo(() => {
    if (empty) return null;
    let count = 0;
    let sum = 0;
    let nums = 0;
    const numCols = new Set<string>();
    for (let r = range.r0; r <= range.r1; r++) {
      const row = rowById.get(view.ids[r]);
      if (!row) continue;
      for (let c = range.c0; c <= range.c1; c++) {
        const v = row[cols[c].key];
        if (v === null || v === undefined || v === "") continue;
        count++;
        if (typeof v === "number" && cols[c].num) {
          sum += v;
          nums++;
          numCols.add(cols[c].col.type ?? "number");
        }
      }
    }
    // Sum and average keep a shared column format; mixed numeric columns read as plain numbers.
    const kind = numCols.size === 1 ? [...numCols][0] : "number";
    const fmtCol: DataGridColumn = { key: "", label: "", type: kind as DataGridColumn["type"], decimals: Math.max(0, ...cols.slice(range.c0, range.c1 + 1).filter((c) => c.num).map((c) => c.col.decimals ?? 0)) };
    const d = fmtCol.decimals ?? 0;
    const avg = Math.round((sum / nums) * 10 ** (d + 1)) / 10 ** (d + 1);
    return {
      count,
      sum: nums > 1 ? format(sum, fmtCol) : null,
      avg: nums > 1 ? format(avg, { ...fmtCol, decimals: Number.isInteger(avg * 10 ** d) ? d : d + 1 }) : null,
    };
  }, [range.r0, range.r1, range.c0, range.c1, rowById, view.ids, cols, empty]);

  const totalsValues = useMemo(() => {
    if (!showTotals) return [];
    if (dataSource)
      return cols.map((c) => {
        const kind = aggregateOf(c.col);
        const v = remote.totals?.[c.key];
        return kind === "none" || v === undefined ? null : { kind, value: v };
      });
    const list = view.filteredIds.map((id) => rowById.get(id)!).filter(Boolean);
    return cols.map((c) => {
      const kind = aggregateOf(c.col);
      return kind === "none" ? null : { kind, value: aggregateRows(list, c.col, kind) };
    });
  }, [showTotals, view.filteredIds, rowById, cols, dataSource, remote.totals]);

  /* Rendering helpers */
  const ariaBase = 2 + (filterOpen ? 1 : 0);
  const off = rowSelection ? 2 : 1;
  const grouped = groupKeys.length > 0 && !readOnly;

  const editingCol = edit ? cols[edit.c] : null;
  const editorId = edit ? `${baseId}-editor` : "";
  const editorNode = (() => {
    if (!edit || !editingCol) return null;
    const row = rowById.get(view.ids[edit.r]);
    const name = row ? String(row[cols[0]?.key] ?? row.id) : "";
    const isSelect = editingCol.col.type === "select";
    const isDate = editingCol.col.type === "date";
    const opts = isSelect ? listOptions(edit) : [];
    const listId = `${editorId}-options`;
    return (
      <>
        <input
          key={edit.shake}
          ref={editorRef}
          className={styles.editor}
          aria-label={`${editingCol.col.label} for ${name}`}
          aria-invalid={edit.invalid || undefined}
          spellCheck={false}
          autoComplete="off"
          {...(editingCol.num && inputHints("decimal", { enter: "done" }))}
          placeholder={isDate ? "YYYY-MM-DD" : undefined}
          role={isSelect || isDate ? "combobox" : undefined}
          aria-haspopup={isDate ? "dialog" : undefined}
          aria-expanded={isSelect ? edit.list : isDate ? edit.calendar : undefined}
          aria-controls={isSelect || isDate ? listId : undefined}
          aria-activedescendant={isSelect && edit.list && opts.length ? `${listId}-${edit.highlight}` : undefined}
          value={edit.text}
          onChange={(e) => setEdit({ ...edit, text: e.target.value, invalid: false, highlight: 0, list: isSelect ? edit.list || edit.mode === "replace" : false })}
          onKeyDown={onEditorKey}
          onBlur={(e) => {
            const to = e.relatedTarget as HTMLElement | null;
            if (to?.closest(`.${styles.popover}`) || to === gridRef.current || stateRef.current.edit?.calendar) return;
            if (stateRef.current.edit && !commitEdit(null)) setEdit(null);
          }}
        />
        {isSelect && edit.list && (
          <EditorOptions
            id={listId}
            label={`${editingCol.col.label} options`}
            options={opts}
            active={edit.highlight}
            onHighlight={highlight => setEdit({ ...edit, highlight })}
            onSelect={option => commitEdit({ r: 0, c: 0 }, option)}
          />
        )}
      </>
    );
  })();

  const groupCells = (g: GroupItem) => {
    const list = g.ids.map((id) => rowById.get(id)!).filter(Boolean);
    return cols.map((c, i) => {
      const kind = aggregateOf(c.col);
      const value = i > 0 && kind !== "none" ? aggregateRows(list, c.col, kind) : null;
      const text = value === null ? "" : aggText(value, c.col, kind);
      return (
        <div
          key={c.key}
          role="gridcell"
          aria-colindex={c.index + off}
          className={styles.cell}
          data-group-cell=""
          data-pinned={c.pinned || undefined}
          data-pin-edge={c.pinEdge || undefined}
          data-num={c.num || undefined}
          aria-label={text ? `${g.label} ${c.col.label} ${AGG_WORD[kind].toLowerCase()} ${text}` : undefined}
          style={{ width: c.w, left: c.pinned ? c.x : undefined }}
        >
          {i === 0 ? (
            <button
              type="button"
              className={styles.groupToggle}
              aria-expanded={g.expanded}
              aria-label={`${columns.find((x) => x.key === g.key)?.label} ${g.label}, ${plural(g.ids.length, "row")}. ${g.expanded ? "Collapse" : "Expand"}`}
              style={{ paddingLeft: 4 + g.level * 16 }}
              onClick={() =>
                setCollapsed((s) => {
                  const n = new Set(s);
                  if (n.has(g.path)) n.delete(g.path);
                  else n.add(g.path);
                  return n;
                })
              }
            >
              <Icon name="chevron-right" size={14} />
              <span className={styles.groupLabel}>{g.label}</span>
              <span className={styles.groupCount}>{g.ids.length.toLocaleString("en-US")}</span>
            </button>
          ) : (
            text && (
              <span className={styles.value} aria-hidden>
                {text}
              </span>
            )
          )}
        </div>
      );
    });
  };

  const bulk = checkedIds.length > 0;
  const canUndo = history.canUndo() && !readOnly;
  const canRedo = history.canRedo() && !readOnly;
  const anyFilter = Object.keys(filters).length > 0;

  const rootStyle = { "--row-h": `${rowH}px`, "--gutter-w": `${gutterW}px` } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={styles.root}
      data-density={density}
      data-checking={bulk || undefined}
      data-row-numbers={rowNumbers ? undefined : "false"}
      data-cell-selection={rowMode ? "false" : undefined}
      data-keyboard={keyed || undefined}
      data-menu-open={menu ? "" : undefined}
      data-locked={anyEditable ? undefined : ""}
      style={rootStyle}
    >
      {toolbar && (
        <div className={styles.toolbar}>
          <SwapIn swapKey={bulk ? "bulk" : "tools"} reduced={reduced} className={styles.toolbarRow}>
            {bulk ? (
              <>
                <button
                  type="button"
                  className={styles.toolIcon}
                  aria-label="Clear row selection"
                  onClick={() => {
                    setCheckedIds([]);
                    focusGrid();
                  }}
                >
                  <Icon name="x" />
                </button>
                <span className={styles.bulkCount}>
                  <Counter text={checkedIds.length.toLocaleString("en-US")} /> selected
                </span>
                <span className={styles.toolSpacer} />
                <button type="button" className={styles.toolButton} aria-label="Copy" onClick={copyChecked}>
                  <Icon name="copy" />
                  <span className={styles.toolLabel}>Copy</span>
                </button>
                <ExportButton id="bulk-export" menu={menu} formats={exportFormats} onOpen={openMenu} onExport={exportChecked} />
                {bulkActions?.map((a) => (
                  <button key={a.label} type="button" className={styles.toolButton} data-tone={a.tone} aria-label={a.label} onClick={() => a.onAction(checkedRows)}>
                    {a.icon}
                    <span className={styles.toolLabel}>{a.label}</span>
                  </button>
                ))}
                {canDeleteRows && !readOnly && (
                  <button type="button" className={styles.toolButton} data-tone="danger" aria-label="Delete" onClick={deleteChecked}>
                    <Icon name="trash" />
                    <span className={styles.toolLabel}>Delete</span>
                  </button>
                )}
              </>
            ) : (
              <>
                <label className={styles.search}>
                  <Icon name="search" />
                  <input
                    placeholder="Search"
                    {...inputHints("search")}
                    aria-label={`Search ${label}`}
                    spellCheck={false}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (isComposing(e)) return;
                      if (e.key === "Enter" || e.key === "ArrowDown") {
                        e.preventDefault();
                        focusGrid();
                      } else if (e.key === "Escape") {
                        e.preventDefault();
                        if (search) setSearch("");
                        else focusGrid();
                      }
                    }}
                  />
                </label>
                <span className={styles.rowCount} aria-live="polite">
                  {totalText}
                </span>
                <span className={styles.toolSpacer} />
                {anyEditable && (
                  <span className={styles.toolGroup}>
                    <button type="button" className={styles.toolIcon} aria-label="Undo" disabled={!canUndo} onClick={() => doUndo(false)}>
                      <Icon name="undo-2" />
                    </button>
                    <button type="button" className={styles.toolIcon} aria-label="Redo" disabled={!canRedo} onClick={() => doUndo(true)}>
                      <Icon name="redo-2" />
                    </button>
                  </span>
                )}
                <button type="button" className={styles.toolButton} aria-pressed={filterOpen} aria-label="Filters" onClick={() => setFilterOpen(!filterOpen)}>
                  <Icon name="list-filter" />
                  <span className={styles.toolLabel}>Filter</span>
                </button>
                <button
                  type="button"
                  className={styles.toolButton}
                  aria-haspopup="menu"
                  aria-expanded={menu?.id === "columns"}
                  aria-label="Columns"
                  onClick={(e) => openMenu("columns", e.currentTarget, e.detail > 0)}
                >
                  <Icon name="columns-3" />
                  <span className={styles.toolLabel}>Columns</span>
                </button>
                <button
                  type="button"
                  className={styles.toolButton}
                  aria-haspopup="menu"
                  aria-expanded={menu?.id === "density"}
                  aria-label={`Row density, ${density}`}
                  onClick={(e) => openMenu("density", e.currentTarget, e.detail > 0)}
                >
                  <Icon name="rows-3" />
                </button>
                {grouped && (
                  <button
                    type="button"
                    className={styles.toolButton}
                    aria-label={collapsed.size ? "Expand all groups" : "Collapse all groups"}
                    onClick={() => setCollapsed(collapsed.size ? new Set() : new Set(view.items.filter((i) => i.kind === "group").map((i) => (i as GroupItem).path)))}
                  >
                    <Icon name={collapsed.size ? "chevrons-up-down" : "chevrons-down-up"} />
                  </button>
                )}
                {!dataSource && <ExportButton id="export" menu={menu} formats={exportFormats} onOpen={openMenu} onExport={exportView} />}
              </>
            )}
          </SwapIn>
        </div>
      )}

      <div ref={scrollerRef} className={styles.scroller} style={{ maxHeight }}>
        <div
          ref={gridRef}
          className={styles.grid}
          role={grouped ? "treegrid" : "grid"}
          tabIndex={0}
          aria-label={label}
          aria-multiselectable
          aria-rowcount={view.items.length + 1 + (filterOpen ? 1 : 0) + (showTotals ? 1 : 0)}
          aria-colcount={nCols + (rowSelection ? 1 : 0)}
          aria-busy={loading || undefined}
          aria-activedescendant={!empty && !edit && !loading ? `${baseId}-${active.r}-${active.c}` : undefined}
          style={{ width: gridW }}
          onKeyDown={onGridKey}
          onFocus={(e) => {
            // Tabbing in counts as the keyboard; a press that focuses the grid doesn't.
            if (e.target === e.currentTarget && !pressed.current) setKeyed(true);
          }}
        >
          <div role="rowgroup" className={styles.head}>
            <div role="row" aria-rowindex={1} className={styles.headRow}>
              {rowSelection && (
                <div role="columnheader" aria-colindex={1} className={styles.gutterHead}>
                  {!dataSource && (
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={allChecked ? true : someChecked ? "mixed" : false}
                      aria-label={allChecked ? "Clear row selection" : "Select all rows"}
                      className={styles.checkbox}
                      data-state={allChecked ? "on" : someChecked ? "mixed" : "off"}
                      onClick={toggleAll}
                    >
                      <span className={styles.checkboxMark} aria-hidden>
                        <Icon name={someChecked ? "minus" : "check"} size={12} strokeWidth={2.25} />
                      </span>
                    </button>
                  )}
                </div>
              )}
              {cols.map((c) => (
                <HeaderCell
                  key={c.key}
                  c={c}
                  ariaCol={c.index + off}
                  selected={!rowMode && !empty && c.index >= range.c0 && c.index <= range.c1}
                  sort={sort}
                  menuOpen={menu?.id === `head:${c.key}`}
                  onSort={(additive) => cycleSort(c.key, additive)}
                  onMenu={(el, byPointer) => openMenu(`head:${c.key}`, el, byPointer)}
                  onResize={(w) => resizeColumn(c, w)}
                  onResizeStart={(e) => startResize(e, c)}
                />
              ))}
            </div>
            {filterOpen && (
              <div role="row" aria-rowindex={2} className={styles.filterRow}>
                {rowSelection && <div role="gridcell" aria-colindex={1} className={styles.gutterHead} />}
                {cols.map((c) => (
                  <FilterCell
                    key={c.key}
                    c={c}
                    ariaCol={c.index + off}
                    value={filters[c.key]}
                    options={c.col.type === "select" ? optionsOf(c) : []}
                    menu={menu}
                    onOpen={openMenu}
                    onClose={closeMenu}
                    onChange={(v) => setFilter(c.key, v)}
                    onDone={focusGrid}
                  />
                ))}
              </div>
            )}
          </div>

          <div
            role="rowgroup"
            className={styles.body}
            style={{ height: loading ? 6 * rowH : empty ? 160 : bodyH }}
            onPointerDown={onBodyPointerDown}
            onPointerMove={onBodyPointerMove}
            onPointerUp={onBodyPointerUp}
            onPointerCancel={onBodyPointerUp}
            onDoubleClick={onBodyDoubleClick}
          >
            {loading &&
              [0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} role="row" aria-busy className={styles.row} style={{ transform: `translateY(${i * rowH}px)` }}>
                  {rowSelection && <div className={styles.gutter} />}
                  {cols.map((c) => (
                    <div key={c.key} className={styles.cell} data-pinned={c.pinned || undefined} data-pin-edge={c.pinEdge || undefined} style={{ width: c.w, left: c.pinned ? c.x : undefined }}>
                      <span className={styles.skeleton} />
                    </div>
                  ))}
                </div>
              ))}
            {!loading && empty && (
              <div className={styles.empty} style={{ width: vp.width || undefined }}>
                <span>{rows.length === 0 ? emptyMessage : "No rows match"}</span>
                {rows.length > 0 && (anyFilter || search) && (
                  <button type="button" className={styles.emptyButton} onClick={clearFilters}>
                    Clear filters
                  </button>
                )}
              </div>
            )}
            {visibleItems.map((i) => {
              const item = view.items[i];
              const r = item.kind === "row" ? item.r : -1;
              const inRange = r >= range.r0 && r <= range.r1 && !empty;
              const editingHere = edit && edit.r === r ? edit.c : -1;
              return (
                <GridRow
                  key={item.kind === "row" ? item.id : item.path}
                  item={item}
                  row={item.kind === "row" ? rowById.get(item.id) : undefined}
                  cols={cols}
                  y={i * rowH}
                  gutter={rowSelection}
                  rowNumbers={rowNumbers}
                  baseId={baseId}
                  ariaRow={i + ariaBase}
                  rangeC0={inRange && !rowMode ? range.c0 : -1}
                  rangeC1={inRange && !rowMode ? range.c1 : -1}
                  cellSelection={!rowMode}
                  active={rowMode && r === active.r}
                  checked={item.kind === "row" && checked.has(item.id)}
                  editor={editingHere >= 0 ? editorNode : null}
                  editC={editingHere}
                  groupCells={item.kind === "group" ? groupCells(item) : null}
                  grouped={grouped}
                />
              );
            })}
            {!empty && !loading && (
              <>
                <div ref={(el) => void (motion.current.el.selLayer = el)} className={styles.rectLayer}>
                  <div ref={(el) => void (motion.current.el.sel = el)} className={styles.selection} data-editing={edit ? "" : undefined} aria-hidden>
                    {!edit && anyEditable && <span className={styles.fillHandle} data-fill-handle="" />}
                  </div>
                  <div ref={fillPreviewRef} className={styles.fillPreview} aria-hidden style={{ display: "none" }} />
                </div>
                <div ref={(el) => void (motion.current.el.actLayer = el)} className={styles.rectLayer}>
                  <div ref={(el) => void (motion.current.el.act = el)} className={styles.activeCell} aria-hidden />
                </div>
              </>
            )}
          </div>

          {showTotals && (
            <div role="rowgroup" className={styles.foot}>
              <div role="row" aria-rowindex={view.items.length + ariaBase} className={styles.totalsRow}>
                {rowSelection && <div role="gridcell" aria-colindex={1} className={styles.gutterHead} />}
                {cols.map((c, i) => {
                  const t = totalsValues[i];
                  const first = i === 0;
                  const full = t ? aggText(t.value, c.col, t.kind) : "";
                  return (
                    <div
                      key={c.key}
                      role="gridcell"
                      aria-colindex={c.index + off}
                      className={styles.totalCell}
                      data-pinned={c.pinned || undefined}
                      data-pin-edge={c.pinEdge || undefined}
                      data-num={c.num || undefined}
                      aria-label={first ? totalText : t ? `${c.col.label} ${AGG_WORD[t.kind].toLowerCase()} ${full}` : undefined}
                      style={{ width: c.w, left: c.pinned ? c.x : undefined }}
                    >
                      {first ? (
                        <span className={styles.totalLabel}>{totalText}</span>
                      ) : (
                        t && (
                          <>
                            <span className={styles.totalLabel} aria-hidden>
                              {AGG_WORD[t.kind]}
                            </span>
                            <span className={styles.totalValue} aria-hidden>
                              <Counter text={aggShort(t.value, c.col, t.kind)} />
                            </span>
                          </>
                        )
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* The bar shows only while it has something to say: the selection's stats or a passing message. */}
      {((showStats && !empty) || status) && <div className={styles.statusBar}>
        {showStats && !empty && (
          <>
            <span className={styles.address} aria-label={`Selection ${address}`}>
              {address}
            </span>
            {stats && (
              <span className={styles.stats}>
                {stats.sum !== null && (
                  <span className={styles.stat}>
                    <span className={styles.statLabel}>Sum</span>
                    <span className={styles.statValue}>
                      <Counter text={stats.sum} />
                    </span>
                  </span>
                )}
                {stats.avg !== null && (
                  <span className={styles.stat}>
                    <span className={styles.statLabel}>Average</span>
                    <span className={styles.statValue}>
                      <Counter text={stats.avg} />
                    </span>
                  </span>
                )}
                <span className={styles.stat}>
                  <span className={styles.statLabel}>Count</span>
                  <span className={styles.statValue}>
                    <Counter text={stats.count.toLocaleString("en-US")} />
                  </span>
                </span>
              </span>
            )}
          </>
        )}
        <span className={styles.status}>
          {status && (
            <SwapIn swapKey={String(status.key)} reduced={reduced} className={styles.statusText}>
              {status.text}
              {status.action && (
                <button
                  type="button"
                  className={styles.statusAction}
                  onClick={() => {
                    status.action!.run();
                    setStatus(null);
                  }}
                >
                  {status.action.label}
                </button>
              )}
            </SwapIn>
          )}
        </span>
      </div>}
      <p className={styles.srOnly} aria-live="polite">
        {live}
      </p>

      {menu?.id === "columns" && (
        <Menu
          anchor={menu.anchor}
          onClose={closeMenu}
          label="Columns"
          offset={6}
          byPointer={menu.byPointer}
          entries={[...columns.map((col): MenuEntry => {
            const on = !hidden.includes(col.key);
            return {
              kind: "checkbox",
              label: col.label,
              checked: on,
              keepOpen: true,
              trailing: pinnedKeys.includes(col.key) ? "pin" : undefined,
              disabled: on && cols.length <= 1,
              onSelect: () => setHidden(on ? [...hidden, col.key] : hidden.filter((k) => k !== col.key)),
            };
          }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: hidden.length === 0, onSelect: () => setHidden([]) }]}
        />
      )}
      {menu?.id === "density" && (
        <Menu
          anchor={menu.anchor}
          onClose={closeMenu}
          label="Row density"
          offset={6}
          byPointer={menu.byPointer}
          entries={(["compact", "standard", "comfortable"] as const).map((d) => ({
            kind: "radio",
            label: d[0].toUpperCase() + d.slice(1),
            icon: d === "compact" ? "rows-4" : d === "standard" ? "rows-3" : "rows-2",
            checked: density === d,
            onSelect: () => setDensity(d),
          }))}
        />
      )}
      {(menu?.id === "export" || menu?.id === "bulk-export") && (
        <Menu anchor={menu.anchor} onClose={closeMenu} label="Export" offset={6} byPointer={menu.byPointer} entries={exportEntries(menu.id === "export" ? exportView : exportChecked)} />
      )}
      {menu?.id.startsWith("head:") &&
        (() => {
          const c = cols.find((x) => `head:${x.key}` === menu.id);
          return c ? <Menu anchor={menu.anchor} onClose={closeMenu} label={`${c.col.label} column`} byPointer={menu.byPointer} entries={headerMenu(c)} /> : null;
        })()}
      {edit?.calendar && editingCol && (
        <CalendarPopover
          anchor={editorRef.current}
          id={`${editorId}-options`}
          label={`${editingCol.col.label} calendar`}
          value={edit.text}
          onPick={(iso) => commitEdit({ r: 0, c: 0 }, iso)}
          onCancel={() => {
            setEdit({ ...edit, calendar: false });
            requestAnimationFrame(() => editorRef.current?.focus());
          }}
        />
      )}
    </div>
  );
}

/* ---------- Header and filter cells ---------- */

function HeaderCell({
  c,
  ariaCol,
  selected,
  sort,
  menuOpen,
  onSort,
  onMenu,
  onResize,
  onResizeStart,
}: {
  c: Col;
  ariaCol: number;
  selected: boolean;
  sort: DataGridSort[];
  menuOpen: boolean;
  onSort: (additive: boolean) => void;
  onMenu: (el: HTMLElement, byPointer: boolean) => void;
  onResize: (w: number) => void;
  onResizeStart: (e: ReactPointerEvent<HTMLDivElement>) => void;
}) {
  const i = sort.findIndex((s) => s.key === c.key);
  const dir = i >= 0 ? sort[i].dir : null;
  const sortable = c.col.sortable !== false;
  const word = dir === "asc" ? "ascending" : "descending";
  const name = `${c.col.label}${dir ? `, sorted ${word}${sort.length > 1 ? `, priority ${i + 1}` : ""}` : ""}. ${sortable ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return (
    <div
      role="columnheader"
      aria-colindex={ariaCol}
      aria-sort={dir ? word : undefined}
      className={styles.headCell}
      data-pinned={c.pinned || undefined}
      data-pin-edge={c.pinEdge || undefined}
      data-num={c.num || undefined}
      data-selected={selected || undefined}
      data-sorted={dir ?? undefined}
      style={{ width: c.w, left: c.pinned ? c.x : undefined }}
    >
      <button
        type="button"
        className={styles.sortButton}
        aria-label={name}
        aria-disabled={!sortable || undefined}
        onClick={(e) => sortable && onSort(e.shiftKey)}
        onKeyDown={(e) => {
          if (isComposing(e)) return;
          if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
            e.preventDefault();
            onResize(c.w + (e.key === "ArrowRight" ? 16 : -16));
          }
        }}
      >
        <span className={styles.headLabel}>{c.col.label}</span>
        <span className={styles.sortIcon} aria-hidden data-dir={dir ?? undefined}>
          <Icon name="arrow-up" size={14} />
          {dir && sort.length > 1 && <span className={styles.sortPriority}>{i + 1}</span>}
        </span>
      </button>
      <button
        type="button"
        className={styles.headMenuButton}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-label={`${c.col.label} column options`}
        onClick={(e) => onMenu(e.currentTarget, e.detail > 0)}
      >
        <Icon name="chevron-down" size={14} />
      </button>
      <div className={styles.resizer} aria-hidden onPointerDown={onResizeStart} />
    </div>
  );
}

function FilterCell({
  c,
  ariaCol,
  value,
  options,
  menu,
  onOpen,
  onClose,
  onChange,
  onDone,
}: {
  c: Col;
  ariaCol: number;
  value: string | string[] | undefined;
  options: string[];
  menu: MenuState | null;
  onOpen: (id: string, anchor: HTMLElement, byPointer: boolean) => void;
  onClose: (reason: string) => void;
  onChange: (v: string | string[] | undefined) => void;
  onDone: () => void;
}) {
  const style = { width: c.w, left: c.pinned ? c.x : undefined };
  const type = c.col.type ?? "text";
  const common = { role: "gridcell", "aria-colindex": ariaCol, className: styles.filterCell, "data-pinned": c.pinned || undefined, "data-pin-edge": c.pinEdge || undefined, style } as const;
  if (c.col.filterable === false) return <div {...common} />;
  if (type === "select") {
    const kept = Array.isArray(value) ? value : null;
    const text = !kept ? "All" : kept.length === 0 ? "None" : `${kept.length} of ${options.length}`;
    const open = menu?.id === `filter:${c.key}`;
    const set = new Set(kept ?? options);
    const toggle = (o: string) => {
      const next = new Set(set);
      if (next.has(o)) next.delete(o);
      else next.add(o);
      onChange(next.size === options.length ? undefined : options.filter((x) => next.has(x)));
    };
    return (
      <div {...common}>
        <button
          type="button"
          className={styles.filterSelect}
          aria-haspopup="dialog"
          aria-expanded={open}
          data-filter-key={c.key}
          data-active={kept ? "" : undefined}
          aria-label={`Filter ${c.col.label}, ${text}`}
          onClick={(e) => onOpen(`filter:${c.key}`, e.currentTarget, e.detail > 0)}
        >
          <span className={styles.filterSelectText}>{text}</span>
          <Icon name="chevron-down" size={14} />
        </button>
        {open && menu && (
          <Popover anchor={menu.anchor} onClose={onClose} role="dialog" label={`Filter ${c.col.label}`} align="start">
            <div
              className={styles.menuScroll}
              role="group"
              aria-label={`${c.col.label} values`}
              onKeyDown={(e) => {
                focusGroup(e, [...e.currentTarget.querySelectorAll<HTMLElement>("[role=checkbox]")]);
              }}
            >
              {options.map((o) => (
                <button key={o} type="button" role="checkbox" aria-checked={set.has(o)} className={styles.menuItem} onClick={() => toggle(o)}>
                  <span className={styles.menuCheck} data-on={set.has(o) || undefined} aria-hidden>
                    <Icon name="check" size={12} strokeWidth={2.25} />
                  </span>
                  <span className={styles.menuText}>{o}</span>
                </button>
              ))}
            </div>
            <div className={styles.menuFooter}>
              <button type="button" className={styles.menuLink} disabled={!kept} onClick={() => onChange(undefined)}>
                Select all
              </button>
              <button type="button" className={styles.menuLink} disabled={kept?.length === 0} onClick={() => onChange([])}>
                Clear
              </button>
            </div>
          </Popover>
        )}
      </div>
    );
  }
  const text = typeof value === "string" ? value : "";
  const num = isNumericType(type);
  const invalid = text.trim() !== "" && (num ? numberFilter(text) === "invalid" : type === "date" ? dateFilter(text) === "invalid" : false);
  return (
    <div {...common}>
      <input
        className={styles.filterInput}
        data-filter-key={c.key}
        data-num={num || undefined}
        spellCheck={false}
        autoComplete="off"
        placeholder={num ? "> 100, 10..50" : type === "date" ? "2026-03, > 2026-01-31" : "Contains"}
        aria-label={num ? `Filter ${c.col.label}. Use > < = or a range like 10..50` : type === "date" ? `Filter ${c.col.label}. Use a day, month or year with > < = or a range` : `Filter ${c.col.label}`}
        aria-invalid={invalid || undefined}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (isComposing(e)) return;
          if (e.key === "Enter" || e.key === "ArrowDown") {
            e.preventDefault();
            onDone();
          } else if (e.key === "Escape") {
            e.preventDefault();
            if (text) onChange(undefined);
            else onDone();
          }
        }}
      />
    </div>
  );
}

function ExportButton({
  id,
  menu,
  formats,
  onOpen,
  onExport,
}: {
  id: string;
  menu: MenuState | null;
  formats: DataGridExportFormat[];
  onOpen: (id: string, anchor: HTMLElement, byPointer: boolean) => void;
  onExport: (f: DataGridExportFormat) => void;
}) {
  const many = formats.length > 1;
  return (
    <button
      type="button"
      className={styles.toolButton}
      aria-haspopup={many ? "menu" : undefined}
      aria-expanded={many ? menu?.id === id : undefined}
      aria-label="Export"
      onClick={(e) => (many ? onOpen(id, e.currentTarget, e.detail > 0) : onExport(formats[0] ?? "csv"))}
    >
      <Icon name="download" />
      <span className={styles.toolLabel}>Export</span>
    </button>
  );
}

function CalendarPopover({ anchor, id, label, value, onPick, onCancel }: { anchor: HTMLElement | null; id: string; label: string; value: string; onPick: (iso: string) => void; onCancel: () => void }) {
  if (!anchor) return null;
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(value.trim()) ? value.trim() : null;
  return (
    <Popover anchor={anchor} onClose={(reason) => reason !== "tab" && onCancel()} role="dialog" label={label} id={id} focusFirst={false} offset={6} className={styles.datePopover}>
      <Calendar value={iso} label={label} onPick={onPick} onCancel={onCancel} />
    </Popover>
  );
}
