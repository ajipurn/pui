import { type RefObject } from "react";
export declare function useOptionLayout(scroller: RefObject<HTMLDivElement | null>, count: number, active: number, query?: string, gap?: number): {
    virtual: {
        items(): import("@ui-sdk/core").VirtualItem[];
        size(): number;
        subscribe(listener: () => void): () => undefined;
        connect(el: HTMLElement, connectOptions?: {
            findable?: boolean;
        }): () => void;
        measure(index: number, el: HTMLElement | null): () => void;
        scrollToIndex(index: number, { align, behavior, }?: {
            align?: import("@ui-sdk/core").VirtualAlign;
            behavior?: ScrollBehavior;
        }): void;
        refresh(): void;
        findableText(index: number, el: HTMLElement | null, part?: number): () => void;
        reset(): void;
    } | null;
    indices: number[];
    height: number;
    viewport: number;
    padding: number;
    listStyle: {
        position: "relative";
        height: number;
    } | undefined;
    styleAt: (index: number) => {
        position: "absolute";
        top: number;
        insetInline: number;
    } | undefined;
};
export declare function useOptionWindow(scroller: RefObject<HTMLDivElement | null>, count: number, active: number, selected?: number, query?: string): {
    pageSize: number;
    listStyle: {
        position: "relative";
        height: number;
    } | undefined;
    mapOptions<T>(options: readonly T[], render: (option: T, index: number, style?: React.CSSProperties) => React.ReactNode): import("react").ReactNode[];
};
export declare function nextOption(options: readonly {
    disabled?: boolean;
}[], active: number, key: string, pageSize: number): number;
