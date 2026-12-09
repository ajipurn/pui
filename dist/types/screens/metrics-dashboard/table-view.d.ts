import type { Dim, Site } from "./metrics-dashboard-data";
import { type Filter, type RowFigures, type Slice } from "./model";
import { type Group } from "./overview";
interface Props {
    uid: string;
    site: Site;
    slice: Slice;
    filters: Filter[];
    group: Group;
    dim: Dim;
    onTab: (group: Group, dim: Dim) => void;
    openKey: string | null;
    onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void;
    onRows: (rows: RowFigures[]) => void;
}
/** One dimension as a sortable, searchable table; any row opens its detail panel. */
export declare function TableView({ uid, site, slice, filters, group, dim, onTab, openKey, onOpen, onRows }: Props): import("react").JSX.Element;
/** Goals as a table: uniques, total events, conversion and change. */
export declare function GoalsTable({ slice, openKey, onOpen }: {
    slice: Slice;
    openKey: string | null;
    onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void;
}): import("react").JSX.Element;
export {};
