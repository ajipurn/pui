import type { ReactNode } from "react";

export interface TableColumn<Row> {
  id: string;
  header: string;
  /** What sorting compares, the filter groups by, and the CSV export writes. */
  value: (row: Row) => string | number;
  /** How the cell draws; defaults to `format(value)`. */
  cell?: (row: Row) => ReactNode;
  /** Text for the default cell, filter labels and the export; defaults to `String(value)`. */
  format?: (value: string | number) => string;
  /** Default true. */
  sortable?: boolean;
  /** Default false. Adds the column to the Filter menu, one checkbox per distinct value, with counts. */
  filterable?: boolean;
  /** Default true. */
  hideable?: boolean;
  /** Hidden at first. */
  hidden?: boolean;
  /** Preferred width in px. The table lays out automatically, so content can widen a column past it. */
  width?: number;
  minWidth?: number;
  align?: "start" | "end";
  /** Draws the cell's text quieter: `soft` in the secondary text colour, `muted` in the muted one. */
  emphasis?: "soft" | "muted";
}

export type TableSortDirection = "asc" | "desc";

export interface TableSort {
  columnId: string;
  direction: TableSortDirection;
}

/** Column id to the values a row must hold, as `String(value)`. A column with no entry, or an empty list, does not filter. */
export type TableFilter = Readonly<Record<string, readonly string[]>>;

export type TableDensity = "compact" | "comfortable";

/** Everything the toolbar changes about how rows show; "Reset view" puts it back to its first value. */
export interface TableView {
  sort: TableSort | null;
  filter: TableFilter;
  hidden: ReadonlySet<string>;
  density: TableDensity;
}

/** One value in the filter menu: `key` goes in `TableFilter`, `label` is what the menu shows. */
export interface TableFacet {
  key: string;
  label: string;
  count: number;
}

export function initialView<Row>(
  columns: readonly TableColumn<Row>[],
  sort: TableSort | null | undefined,
  filter: TableFilter | undefined,
): TableView {
  return {
    sort: sort ?? null,
    filter: filter ?? {},
    hidden: new Set(columns.filter((column) => column.hidden).map((column) => column.id)),
    density: "compact",
  };
}

export function cellText<Row>(column: TableColumn<Row>, row: Row) {
  const value = column.value(row);
  return column.format ? column.format(value) : String(value);
}

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

function compareValues(a: string | number, b: string | number) {
  return typeof a === "number" && typeof b === "number" ? a - b : collator.compare(String(a), String(b));
}

/** Every value a column holds, with how many rows hold it, in the column's ascending order. */
export function facetValues<Row>(column: TableColumn<Row>, rows: readonly Row[]): TableFacet[] {
  const byKey = new Map<string, TableFacet & { value: string | number }>();
  for (const row of rows) {
    const value = column.value(row);
    const key = String(value);
    const seen = byKey.get(key);
    if (seen) seen.count += 1;
    else byKey.set(key, { key, value, label: column.format ? column.format(value) : key, count: 1 });
  }
  return [...byKey.values()]
    .sort((a, b) => compareValues(a.value, b.value))
    .map(({ key, label, count }) => ({ key, label, count }));
}

export function activeFilterCount(filter: TableFilter) {
  return Object.values(filter).filter((keys) => keys.length > 0).length;
}

/** Rows that pass every active filter, in sort order. Ties keep their original order. */
export function visibleRows<Row>(
  rows: readonly Row[],
  columns: readonly TableColumn<Row>[],
  filter: TableFilter,
  sort: TableSort | null,
): Row[] {
  const filtered = columns.filter((column) => (filter[column.id]?.length ?? 0) > 0);
  const kept = rows.filter((row) => filtered.every((column) => filter[column.id]!.includes(String(column.value(row)))));
  const column = sort && columns.find((c) => c.id === sort.columnId);
  if (!column) return kept;
  const sign = sort.direction === "asc" ? 1 : -1;
  return kept
    .map((row, index) => ({ row, index, key: column.value(row) }))
    .sort((a, b) => compareValues(a.key, b.key) * sign || a.index - b.index)
    .map(({ row }) => row);
}

/** Header clicks cycle a column through ascending, descending, and unsorted. */
export function nextSort(current: TableSort | null, columnId: string): TableSort | null {
  if (current?.columnId !== columnId) return { columnId, direction: "asc" };
  return current.direction === "asc" ? { columnId, direction: "desc" } : null;
}

function csvField(text: string) {
  return /[",\r\n]|^\s|\s$/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** RFC 4180 CSV: a header row of column headers, then each row's formatted values, lines ending in CRLF. */
export function toCsv<Row>(columns: readonly TableColumn<Row>[], rows: readonly Row[]) {
  const lines = [columns.map((column) => column.header), ...rows.map((row) => columns.map((column) => cellText(column, row)))];
  return lines.map((fields) => fields.map(csvField).join(",")).join("\r\n") + "\r\n";
}

/** Reads RFC 4180 CSV, as `toCsv` writes it, into rows of fields. Blank lines are skipped. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i]!;
    if (quoted) {
      if (char !== '"') field += char;
      else if (text[i + 1] === '"') {
        field += '"';
        i++;
      } else quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  row.push(field);
  if (row.length > 1 || row[0] !== "") rows.push(row);
  return rows;
}
