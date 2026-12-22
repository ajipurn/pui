import type { AiChatMessage, ChatStreamEvent } from "./types";
/** Folds one stream event into the reply. `elapsed` is seconds since the reply started. */
export declare function foldEvent(reply: AiChatMessage, event: ChatStreamEvent, elapsed: number): AiChatMessage;
export declare const finishReply: (reply: AiChatMessage, elapsed: number) => AiChatMessage;
export declare const failReply: (reply: AiChatMessage, message: string, elapsed: number) => AiChatMessage;
/** A stopped reply keeps the text that was on screen. */
export declare const stopReply: (reply: AiChatMessage, shown: number, elapsed: number) => AiChatMessage;
export declare const isActive: (reply: AiChatMessage | undefined) => boolean;
/**
 * The end of the next `count` whole words after `from`, trailing whitespace included, so every chunk starts on a word.
 * Null when not one whole word is ready yet.
 */
export declare function nextCut(text: string, from: number, count: number, final: boolean): number | null;
/** Revealing 3 or 4 words per tick of this many ms reads at about 90 to 120 words a second. */
export declare const CHUNK_MS = 34;
/** After the last chunk the reply settles into plain text. */
export declare const SETTLE_MS = 240;
export interface RevealTarget {
    id: string;
    content: string;
    /** No more text will arrive. */
    final: boolean;
}
export interface Reveal {
    id: string;
    /** Characters of the content on screen. */
    shown: number;
    /** Chunk boundaries so far, ascending; each chunk renders as its own span that fades in once. */
    cuts: number[];
    /** False once the reply settled. */
    live: boolean;
}
/**
 * Paces one reply's text on a requestAnimationFrame clock, 3 or 4 whole words every 34ms. The clock runs only while
 * there are whole words to show, and calls `onSettle` 240ms after the last chunk of a final reply.
 */
export declare function useReveal(target: RevealTarget | null, onSettle: (id: string) => void): Reveal | null;
