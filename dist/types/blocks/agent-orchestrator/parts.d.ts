import { type CSSProperties, type ReactNode } from "react";
type Attrs = Record<string, string | undefined>;
/**
 * A minimal crossfade: when `id` changes, the old content fades out in 100ms while the new one
 * fades in over 160ms from 2px below, both in one grid cell so the box never jumps.
 */
export declare function Swap({ id, className, attrs, as, children, }: {
    id: string;
    className: string;
    attrs?: Attrs;
    as?: "span" | "div";
    children: ReactNode;
}): import("react").JSX.Element;
/**
 * Height and opacity on a spring without bounce. Closed content stays mounted and inert unless
 * `unmountClosed`, which drops it once the close has finished.
 */
export declare function Collapse({ open, appear, delay, unmountClosed, as: Tag, className, id, style, children, }: {
    open: boolean;
    appear?: boolean;
    delay?: number;
    unmountClosed?: boolean;
    as?: "div" | "li" | "p";
    className?: string;
    id?: string;
    style?: CSSProperties;
    children: ReactNode;
}): import("react").JSX.Element | null;
export declare const CHUNK_MS = 31;
/** Splits text into runs of a few words, the unit that streams in. */
export declare function chunkWords(text: string): string[];
/** Reveals `total` items one per chunk tick; everything at once when not streaming. */
export declare function useReveal(total: number, streaming: boolean): number;
/** Text that streams in chunks which only fade in. */
export declare function ChunkText({ text, streaming }: {
    text: string;
    streaming: boolean;
}): import("react").JSX.Element;
/**
 * One line of output. While it streams it glides left under a soft edge so the newest words stay
 * in view; a settled line rests at the start with an ellipsis.
 */
export declare function OutputLine({ text, streaming, settled }: {
    text: string;
    streaming: boolean;
    settled: boolean;
}): import("react").JSX.Element;
/** A number that counts to each new value with tabular digits; it writes its own text. */
export declare function Counter({ value, format, className }: {
    value: number;
    format: (n: number) => string;
    className?: string;
}): import("react").JSX.Element;
/** Elapsed time in tenths, ticking from `from` until `to` is set. */
export declare function Elapsed({ from, to, className }: {
    from: number | null;
    to: number | null;
    className?: string;
}): import("react").JSX.Element;
/** Whole seconds left until `at`. */
export declare function Countdown({ at, className }: {
    at: number;
    className?: string;
}): import("react").JSX.Element;
/** A calm highlight that sweeps across a running label; plain text with reduced motion. */
export declare function Shimmer({ children }: {
    children: string;
}): import("react").JSX.Element;
export type GlyphKind = "idle" | "spin" | "done" | "error" | "queued" | "stop";
/** Status glyphs; each pairs with a word, so state never rests on colour alone. */
export declare function Glyph({ kind }: {
    kind: GlyphKind;
}): import("react").JSX.Element;
export {};
