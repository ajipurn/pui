import { type Dim, type Filter, type FilterOption, type Range, type RangeKey } from "./model";
/** The date range: pui's dropdown menu with the presets as a radio group. Narrow screens show the short label. */
export declare function DateMenu({ range, onChange }: {
    range: Range;
    onChange: (key: RangeKey) => void;
}): import("react").JSX.Element;
/** Arc's popover holding a combobox over a listbox of filter values, grouped by dimension. */
export declare function FilterPopover({ options, filters, onAdd }: {
    options: (dim: Dim) => FilterOption[];
    filters: Filter[];
    onAdd: (filter: Filter) => void;
}): import("react").JSX.Element;
