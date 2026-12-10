import type { ReactNode } from "react";

/** One palette for every coloured part: company logos, status pills and collaborator cursors. */
export type CrmTone =
  | "blue"
  | "teal"
  | "violet"
  | "amber"
  | "red"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "zinc-500"
  | "zinc-700"
  | "zinc-800"
  | "zinc-900";

/** Signal bars from 1 to 4, or `"high"` for the red exclamation badge that outranks them. */
export type CrmPriority = 1 | 2 | 3 | 4 | "high";

export interface CrmCompany {
  name: string;
  /** Glyph drawn white on the tone, sized to 10px; a lucide icon element fits. */
  icon: ReactNode;
  tone: CrmTone;
}

export interface CrmStatus {
  label: string;
  tone: CrmTone;
}

/** A calendar date as `YYYY-MM-DD`. It shows as `DD/MM/YYYY`. */
export type CrmDate = `${number}-${number}-${number}`;

type ColumnBase = {
  id: string;
  header: string;
  /** Preferred width in px. The table lays out automatically, so content can widen a column past it. */
  width?: number;
  minWidth?: number;
};

/** A column reads one value per row; its kind decides how the value draws, sorts and filters. */
export type CrmColumn<Row> = ColumnBase &
  (
    | { kind: "priority"; value: (row: Row) => CrmPriority }
    | { kind: "text"; value: (row: Row) => string; /** Draws the text at 80% strength. */ soft?: boolean }
    | { kind: "company"; value: (row: Row) => CrmCompany }
    | { kind: "currency"; value: (row: Row) => number }
    | { kind: "status"; value: (row: Row) => CrmStatus }
    | { kind: "date"; value: (row: Row) => CrmDate }
    | { kind: "person"; value: (row: Row) => string }
  );

export type CrmSortDirection = "asc" | "desc";

export interface CrmSort {
  columnId: string;
  direction: CrmSortDirection;
}

/** Column id to the facet values a row must match. A column with no entry, or an empty list, does not filter. */
export type CrmFilter = Readonly<Record<string, readonly string[]>>;

/** One facet value in the filter menu: `key` goes in `CrmFilter`, `label` is what the menu shows. */
export interface CrmFacetValue {
  key: string;
  label: string;
  count: number;
}

const PRIORITY_RANK: Record<string, number> = { "1": 1, "2": 2, "3": 3, "4": 4, high: 5 };

export function priorityLabel(priority: CrmPriority) {
  return priority === "high" ? "High priority" : `Priority ${priority} of 4`;
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function formatCurrency(value: number) {
  return usd.format(value);
}

export function formatDate(date: CrmDate) {
  const [year, month, day] = date.split("-");
  return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

/** The value a column sorts by. Priority ranks 1 to 4 below high; text compares case-insensitively. */
export function sortKey<Row>(column: CrmColumn<Row>, row: Row): number | string {
  switch (column.kind) {
    case "priority":
      return PRIORITY_RANK[String(column.value(row))]!;
    case "currency":
      return column.value(row);
    case "company":
      return column.value(row).name;
    case "status":
      return column.value(row).label;
    case "text":
    case "date":
    case "person":
      return column.value(row);
  }
}

/** The facet a row falls under for this column, or null when the column's kind is not filterable. */
export function facetOf<Row>(column: CrmColumn<Row>, row: Row): Omit<CrmFacetValue, "count"> | null {
  switch (column.kind) {
    case "priority": {
      const priority = column.value(row);
      return { key: String(priority), label: priority === "high" ? "High" : `${priority} of 4` };
    }
    case "status": {
      const { label } = column.value(row);
      return { key: label, label };
    }
    case "person": {
      const name = column.value(row);
      return { key: name, label: name };
    }
    case "text":
    case "company":
    case "currency":
    case "date":
      return null;
  }
}

export function isFilterable<Row>(column: CrmColumn<Row>) {
  return column.kind === "priority" || column.kind === "status" || column.kind === "person";
}

/** Every value a filterable column holds, with how many rows hold it. Priority lists high first; others keep first-seen order. */
export function facetValues<Row>(column: CrmColumn<Row>, rows: readonly Row[]): CrmFacetValue[] {
  const byKey = new Map<string, CrmFacetValue>();
  for (const row of rows) {
    const facet = facetOf(column, row);
    if (!facet) continue;
    const seen = byKey.get(facet.key);
    if (seen) seen.count += 1;
    else byKey.set(facet.key, { ...facet, count: 1 });
  }
  const values = [...byKey.values()];
  if (column.kind === "priority") values.sort((a, b) => PRIORITY_RANK[b.key]! - PRIORITY_RANK[a.key]!);
  return values;
}

export function activeFilterCount(filter: CrmFilter) {
  return Object.values(filter).filter((keys) => keys.length > 0).length;
}

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

/** Rows that pass every active facet, in sort order. Ties keep their original order. */
export function visibleRows<Row>(
  rows: readonly Row[],
  columns: readonly CrmColumn<Row>[],
  filter: CrmFilter,
  sort: CrmSort | null,
): Row[] {
  const facets = columns.filter((column) => (filter[column.id]?.length ?? 0) > 0);
  const kept = rows.filter((row) => facets.every((column) => filter[column.id]!.includes(facetOf(column, row)!.key)));
  const column = sort && columns.find((c) => c.id === sort.columnId);
  if (!column) return kept;
  const sign = sort.direction === "asc" ? 1 : -1;
  return kept
    .map((row, index) => ({ row, index, key: sortKey(column, row) }))
    .sort((a, b) => {
      const order =
        typeof a.key === "number" && typeof b.key === "number" ? a.key - b.key : collator.compare(String(a.key), String(b.key));
      return order * sign || a.index - b.index;
    })
    .map(({ row }) => row);
}

/** Header clicks cycle a column through ascending, descending, and unsorted. */
export function nextSort(current: CrmSort | null, columnId: string): CrmSort | null {
  if (current?.columnId !== columnId) return { columnId, direction: "asc" };
  return current.direction === "asc" ? { columnId, direction: "desc" } : null;
}
