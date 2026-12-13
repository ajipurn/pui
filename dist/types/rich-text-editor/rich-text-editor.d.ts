import type { CSSProperties } from "react";
import "../lib/pui-foundation.css";
export type BlockType = "p" | "h1" | "h2" | "h3" | "ul" | "ol" | "blockquote" | "pre" | "hr";
/** Adds a scheme to bare domains so `example.com/docs` becomes a working link. */
export declare function normalizeUrl(input: string): string;
/** Converts Markdown to the editor's HTML: headings (three levels), lists, quotes, fenced code, rules, and inline marks. */
export declare function markdownToHtml(markdown: string): string;
/** Converts editor HTML (or an element) to Markdown. */
export declare function htmlToMarkdown(input: string | HTMLElement): string;
/** Keeps only the tags the editor understands and drops every attribute except safe link targets. Bold and italic spans from other editors become marks. */
export declare function sanitizeHtml(html: string): string;
export interface RichTextValue {
    html: string;
    markdown: string;
    text: string;
    empty: boolean;
}
export interface RichTextEditorHandle {
    focus: () => void;
    getHTML: () => string;
    getMarkdown: () => string;
    getText: () => string;
    setHTML: (html: string) => void;
    setMarkdown: (markdown: string) => void;
    clear: () => void;
    undo: () => void;
    redo: () => void;
    element: HTMLDivElement | null;
}
export interface RichTextEditorProps {
    /** Controlled HTML. The editor only rewrites its content when this differs from what it last emitted. */
    value?: string;
    defaultValue?: string;
    /** Initial content as Markdown, used when no HTML value is given. */
    defaultMarkdown?: string;
    onChange?: (value: RichTextValue) => void;
    /** Reports whether undo and redo are available, for your own toolbar. */
    onHistoryChange?: (state: {
        canUndo: boolean;
        canRedo: boolean;
    }) => void;
    placeholder?: string;
    /** The hint on an empty line while typing. */
    blockHint?: string;
    readOnly?: boolean;
    autoFocus?: boolean;
    "aria-label"?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A light rich text editor on contentEditable. Markdown shortcuts as you type, a floating selection toolbar that morphs into a link field,
 * a slash menu for blocks, its own undo history, and HTML plus Markdown output. No dependencies beyond Motion and icons.
 */
export declare const RichTextEditor: import("react").ForwardRefExoticComponent<RichTextEditorProps & import("react").RefAttributes<RichTextEditorHandle>>;
export default RichTextEditor;
