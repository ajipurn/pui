import type { ChatSource } from "./types";
type Inline = {
    kind: "text";
    at: number;
    text: string;
} | {
    kind: "strong";
    at: number;
    children: Inline[];
} | {
    kind: "code";
    at: number;
    text: string;
} | {
    kind: "cite";
    at: number;
    n: number;
};
interface Item {
    at: number;
    inlines: Inline[];
}
type Block = {
    kind: "paragraph";
    at: number;
    inlines: Inline[];
} | {
    kind: "heading";
    at: number;
    inlines: Inline[];
} | {
    kind: "list";
    at: number;
    ordered: boolean;
    start: number;
    items: Item[];
} | {
    kind: "code";
    at: number;
    lang: string;
    code: string;
    codeAt: number;
};
/** Inline nodes of `src` between `from` and `to`. An open slice (text still arriving) treats an unclosed ** as bold to its end. */
export declare function parseInline(src: string, from: number, to: number, open?: boolean): Inline[];
export declare function parseMarkdown(src: string, open?: boolean): Block[];
export declare const domainOf: (source: ChatSource) => string | undefined;
export interface MarkdownProps {
    text: string;
    sources?: ChatSource[];
    /** Chunk boundaries while the text streams; null once it settled into plain text. */
    cuts: number[] | null;
    /** The text is still arriving, so an unclosed ** is bold to its end. Defaults to whether there are cuts. */
    open?: boolean;
}
export declare const Markdown: import("react").NamedExoticComponent<MarkdownProps>;
export {};
