import { type BreakdownRow, type Dim, type MetricsData } from "./model";
import { type Group } from "./overview";
interface Props {
    data: MetricsData;
    group: Group;
    dim: Dim;
    onTab: (group: Group, dim: Dim) => void;
    openKey: string | null;
    onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void;
    /** The rows as shown, searched and sorted, for Export. */
    onRows: (rows: BreakdownRow[]) => void;
}
/** One dimension as a sortable, searchable table; any row opens its detail panel. */
export declare function TableView({ data, group, dim, onTab, openKey, onOpen, onRows }: Props): import("react").JSX.Element;
/** Goals as a table: uniques, total events, conversion and change. */
export declare function GoalsTable({ data, openKey, onOpen }: {
    data: MetricsData;
    openKey: string | null;
    onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void;
}): import("react").JSX.Element;
export {};
