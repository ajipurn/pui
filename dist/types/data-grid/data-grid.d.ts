import { type ReactNode } from "react";
import { type DataGridColumn, type DataGridDensity, type DataGridExportFormat, type DataGridFilters, type DataGridRow, type DataGridSort } from "./data-grid-model";
import "../lib/pui-foundation.css";
export type { DataGridAggregate, DataGridColumn, DataGridColumnType, DataGridDensity, DataGridExportFormat, DataGridExportNode, DataGridFilters, DataGridRow, DataGridSort, DataGridValue, } from "./data-grid-model";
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
export declare function DataGrid(props: DataGridProps): import("react").JSX.Element;
