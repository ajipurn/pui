export type DataGridValue = string | number | null;
export type DataGridRow = {
    id: string;
    [key: string]: DataGridValue;
};
export type DataGridColumnType = "text" | "number" | "currency" | "percent" | "select" | "date";
export type DataGridAggregate = "sum" | "average" | "min" | "max" | "count" | "none";
export type DataGridDensity = "compact" | "standard" | "comfortable";
export type DataGridSort = {
    key: string;
    dir: "asc" | "desc";
};
export type DataGridFilters = Record<string, string | string[]>;
export type DataGridExportFormat = "csv" | "xlsx";
export interface DataGridColumn {
    key: string;
    label: string;
    width?: number;
    minWidth?: number;
    type?: DataGridColumnType;
    dateFormat?: Intl.DateTimeFormatOptions;
    decimals?: number;
    editable?: boolean;
    options?: string[];
    pinned?: boolean;
    hidden?: boolean;
    aggregate?: DataGridAggregate;
    sortable?: boolean;
    filterable?: boolean;
    groupable?: boolean;
}
export type DataGridExportNode = DataGridRow | {
    label: string;
    children: DataGridExportNode[];
};
export type ParseResult = {
    ok: true;
    value: DataGridValue;
} | {
    ok: false;
};
export declare function isNumericType(type: DataGridColumnType | undefined): boolean;
export declare function isEmptyValue(value: DataGridValue | undefined): value is null | undefined | "";
export declare function format(value: DataGridValue | undefined, column: DataGridColumn): string;
export declare function parse(text: string, column: DataGridColumn, options?: string[]): ParseResult;
export declare function parseDay(text: string): string | null;
export declare function dayNumber(iso: string): number;
export declare function formatDay(iso: string, options?: Intl.DateTimeFormatOptions): string;
export declare function isIsoDay(value: unknown): value is string;
export declare function numberFilter(expression: string): ((value: number) => boolean) | null | "invalid";
export declare function dateFilter(expression: string): ((iso: string) => boolean) | null | "invalid";
export declare function rowMatcher(columns: DataGridColumn[], filters: DataGridFilters, search: string, searchColumns?: DataGridColumn[]): ((row: DataGridRow) => boolean) | null;
export declare function sortRows(rows: DataGridRow[], sort: DataGridSort[], columns: DataGridColumn[]): DataGridRow[];
export declare function defaultAggregate(column: DataGridColumn): DataGridAggregate;
export declare function aggregate(rows: DataGridRow[], column: DataGridColumn, kind: DataGridAggregate): number | null;
export declare function toTsv(matrix: string[][]): string;
export declare function parseTsv(text: string): string[][];
export declare function toHtml(matrix: string[][]): string;
export declare function parseHtmlTable(html: string): string[][] | null;
export declare function toCsv(columns: DataGridColumn[], rows: DataGridRow[]): string;
export declare function extend(source: DataGridValue[], count: number, forward: boolean, type?: DataGridColumnType): DataGridValue[];
