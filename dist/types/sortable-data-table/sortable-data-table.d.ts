import { type ReactNode } from "react";
import "../lib/pui-foundation.css";
export type SortDirection = "asc" | "desc";
export type SortState = {
    key: string;
    direction: SortDirection;
};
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
    itemName?: {
        one: string;
        other: string;
    };
    className?: string;
}
export declare function SortableDataTable<T extends Record<string, unknown>>({ rows, columns, rowKey, caption, emptyMessage, defaultSort, onSortChange, selectable, selectedKeys, defaultSelectedKeys, onSelectionChange, itemName, className, }: SortableDataTableProps<T>): import("react").JSX.Element;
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
    /** The column's width in pixels: the least it takes until a resize, and exact after one. */
    width?: number;
    /** The narrowest a resize makes the column, in pixels. Defaults to 64. */
    minWidth?: number;
    /** Overrides the table's `resizable` for this column. */
    resizable?: boolean;
} & ({
    /** The header sorts the rows here by this value: text numeric-aware and case-insensitive, empty values last, ties in the given order. */
    sortValue: (row: T) => SortValue;
    sortable?: never;
} | {
    sortValue?: never;
    /** The header sorts, but the rows stay in the order given: the caller sorts them (on the server) from `onSortChange`. */
    sortable?: boolean;
});
type DataTableRowKey<T> = [T] extends [{
    id: string | number;
}] ? {
    /** A row's id, for selection and React keys. Defaults to `row.id`. */
    rowKey?: (row: T) => string;
} : {
    rowKey: (row: T) => string;
};
type DataTableSelection<T> = {
    /** Ticked row ids. Ids not among the rows (ticked on another page) stay ticked. Adds a checkbox column. */
    selectedKeys: ReadonlySet<string>;
    onSelectionChange: (keys: Set<string>) => void;
    /** Rows it returns false for get no tick; they still open. */
    canSelect?: (row: T) => boolean;
} | {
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
    /**
     * Adds a handle on each header's trailing edge: drag it to change the column's width, double-click it to give the
     * column back its natural width, or press Alt+←/→ on a focused header. Escape mid-drag puts the width back.
     */
    resizable?: boolean;
    /** Column widths in pixels by key (controlled). Any width switches the table to fixed widths. */
    columnWidths?: Readonly<Record<string, number>>;
    defaultColumnWidths?: Readonly<Record<string, number>>;
    onColumnWidthsChange?: (widths: Record<string, number>) => void;
    className?: string;
} & DataTableRowKey<T> & DataTableSelection<T>;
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
export declare function DataTable<T>(props: DataTableProps<T>): import("react").JSX.Element;
export default SortableDataTable;
