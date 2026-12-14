import type { MorphSelectItem, MorphSelectOption } from "./morph-select";
type Section = {
    key: string;
    label?: string;
    options: MorphSelectOption[];
};
type Group = Section & {
    start: number;
    size: number;
};
export declare function sectionsOf(items: MorphSelectItem[]): Section[];
export declare function indexMenu(sections: Section[], query?: string): {
    groups: Group[];
    rows: Group[];
    enabled: MorphSelectOption[];
    byValue: Map<string, {
        row: number;
        at: number;
        option: MorphSelectOption;
    }>;
};
export declare function visibleGroups(rows: Group[], indices: number[]): {
    options: MorphSelectOption[];
    key: string;
    label?: string;
    start: number;
    size: number;
}[];
export {};
