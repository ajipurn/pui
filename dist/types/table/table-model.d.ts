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
export declare function initialView<Row>(columns: readonly TableColumn<Row>[], sort: TableSort | null | undefined, filter: TableFilter | undefined): TableView;
export declare function cellText<Row>(column: TableColumn<Row>, row: Row): string;
/** Every value a column holds, with how many rows hold it, in the column's ascending order. */
export declare function facetValues<Row>(column: TableColumn<Row>, rows: readonly Row[]): TableFacet[];
export declare function activeFilterCount(filter: TableFilter): number;
/** Rows that pass every active filter, in sort order. Ties keep their original order. */
export declare function visibleRows<Row>(rows: readonly Row[], columns: readonly TableColumn<Row>[], filter: TableFilter, sort: TableSort | null): Row[];
/** Header clicks cycle a column through ascending, descending, and unsorted. */
export declare function nextSort(current: TableSort | null, columnId: string): TableSort | null;
/** RFC 4180 CSV: a header row of column headers, then each row's formatted values, lines ending in CRLF. */
export declare function toCsv<Row>(columns: readonly TableColumn<Row>[], rows: readonly Row[]): string;
/** Reads RFC 4180 CSV, as `toCsv` writes it, into rows of fields. Blank lines are skipped. */
export declare function parseCsv(text: string): string[][];
