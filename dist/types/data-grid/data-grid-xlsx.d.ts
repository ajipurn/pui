import { type DataGridColumn, type DataGridExportNode } from "./data-grid-model";
export interface DataGridXlsxOptions {
    sheetName?: string;
    freezeColumns?: number;
    totals?: boolean;
    widths?: number[];
}
export declare function toXlsx(columns: DataGridColumn[], nodes: DataGridExportNode[], options?: DataGridXlsxOptions): Uint8Array;
