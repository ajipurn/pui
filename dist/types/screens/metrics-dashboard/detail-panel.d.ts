import { type RefObject } from "react";
import type { Dim, Site } from "./metrics-dashboard-data";
import { type Filter, type Slice } from "./model";
interface Props {
    site: Site;
    slice: Slice;
    filters: Filter[];
    detailKey: string;
    closing: boolean;
    reduced: boolean;
    closeRef: RefObject<HTMLButtonElement | null>;
    onClose: () => void;
    onAddFilter: (dim: Dim, id: string) => void;
}
/** A floating panel over the page with one row's trend, figures, a related breakdown and actions. */
export declare function DetailPanel({ site, slice, filters, detailKey, closing, reduced, closeRef, onClose, onAddFilter }: Props): import("react").JSX.Element;
export {};
