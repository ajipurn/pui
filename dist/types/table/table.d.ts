import { type ReactNode } from "react";
import type { BadgeColor } from "../badge/badge";
import "../lib/pui-foundation.css";
import { type TableColumn, type TableFilter, type TableSort } from "./table-model";
export type { TableColumn, TableDensity, TableFilter, TableSort, TableSortDirection } from "./table-model";
export { parseCsv } from "./table-model";
export interface TableActionItem<Row> {
    label: string;
    icon?: ReactNode;
    destructive?: boolean;
    onClick: (selected: Row[]) => void;
}
export interface TableAction<Row> {
    label: string;
    icon?: ReactNode;
    onClick?: (selected: Row[]) => void;
    /** A menu instead of a button; each item receives the selected rows. */
    items?: TableActionItem<Row>[];
    /** The primary `Button`. Otherwise secondary, or danger when `destructive`. */
    primary?: boolean;
    destructive?: boolean;
}
export interface TableProps<Row extends {
    id: string;
}> {
    rows: readonly Row[];
    columns: readonly TableColumn<Row>[];
    /** Names the table for screen readers. */
    caption: string;
    /** Controlled selection, as row ids. */
    selectedIds?: readonly string[];
    defaultSelectedIds?: readonly string[];
    /** Selected row ids, in row order. */
    onSelectionChange?: (ids: string[]) => void;
    defaultSort?: TableSort | null;
    onSortChange?: (sort: TableSort | null) => void;
    defaultFilter?: TableFilter;
    onFilterChange?: (filter: TableFilter) => void;
    /** Act on the selected rows; shown after the selection count and disabled while nothing is selected.
     *  In a narrow table they shrink to their icon, like Filter, Sort and Import / Export. */
    bulkActions?: TableAction<Row>[];
    /** Buttons at the toolbar's end, such as Add new. They keep their label at every width. */
    actions?: TableAction<Row>[];
    /** File name of the CSV export, without the extension. */
    exportName?: string;
    /** Adds "Import CSV…" to the data menu; the app parses the file. */
    onImport?: (file: File) => void;
    /** Shown when no row is visible. */
    emptyMessage?: ReactNode;
}
/** A dense data table with its toolbar: selection, bulk actions, filters, sort, CSV export and import, column visibility and density. */
export declare function Table<Row extends {
    id: string;
}>({ rows, columns, caption, selectedIds, defaultSelectedIds, onSelectionChange, defaultSort, onSortChange, defaultFilter, onFilterChange, bulkActions, actions, exportName, onImport, emptyMessage, }: TableProps<Row>): import("react").JSX.Element;
/** A person's initials in a round avatar, then their name. */
export declare function TablePerson({ name }: {
    name: string;
}): import("react").JSX.Element;
/** A company or project: its glyph on a tile tinted like a `Badge` of the same colour, then its name. Neutral without a colour.
 *  A lucide icon fits the glyph. */
export declare function TableEntity({ name, icon, color }: {
    name: string;
    icon: ReactNode;
    color?: BadgeColor;
}): import("react").JSX.Element;
/** Signal bars from 1 to 4, or `"high"` for the danger exclamation tile that outranks them. */
export type TablePriorityLevel = 1 | 2 | 3 | 4 | "high";
export declare function TablePriority({ level }: {
    level: TablePriorityLevel;
}): import("react").JSX.Element;
