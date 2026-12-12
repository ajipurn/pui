import { type KeyboardEvent } from "react";
import { type Segment } from "../../segmented-control/segmented-control";
import { type Dim, type Filter, type Metric, type MetricsData } from "./model";
export type Group = "pages" | "sources" | "locations" | "devices";
export type Tabs = Record<Group, Dim>;
export declare const GROUPS: {
    group: Group;
    label: string;
    tabs: Segment<Dim>[];
}[];
export declare const capitalize: (s: string) => string;
/** Up, Down, Home and End move focus between the rows of one list. */
export declare function moveInList(e: KeyboardEvent<HTMLElement>): void;
interface Props {
    uid: string;
    data: MetricsData;
    filters: Filter[];
    metric: Metric;
    onMetric: (m: Metric) => void;
    compare: boolean;
    onCompare: (on: boolean) => void;
    zoomed: boolean;
    onZoom: (from: string, to: string) => void;
    onResetZoom: () => void;
    dataKey: string;
    reduced: boolean;
    tabs: Tabs;
    onTab: (group: Group, dim: Dim) => void;
    onViewAll: (group: Group) => void;
    openKey: string | null;
    onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void;
}
export declare function Overview(props: Props): import("react").JSX.Element;
export {};
