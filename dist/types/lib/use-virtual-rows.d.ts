import { type RefObject } from "react";
interface VirtualRowsOptions {
    count: number;
    height: number;
    overscan: number;
    scrollMargin?: number;
    active?: number;
    editing?: number;
}
export declare function useVirtualRows(scroller: RefObject<HTMLDivElement | null>, { count, height, overscan, scrollMargin, active, editing }: VirtualRowsOptions): {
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
    start: number;
    end: number;
};
export {};
