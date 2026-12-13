import type { WorkflowCatalogItem } from "./model";
/**
 * The add step command menu: a search field that owns focus (a combobox pointing at the highlighted
 * option) over a listbox of compact rows with app marks and 1 to 9 shortcuts.
 */
export declare function AddMenu({ label, items, disabled, onAdd }: {
    label: string;
    items: WorkflowCatalogItem[];
    disabled: boolean;
    onAdd: (item: WorkflowCatalogItem) => void;
}): import("react").JSX.Element;
