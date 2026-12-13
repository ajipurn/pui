interface SummaryStreamProps {
    text: string;
    /** Muted label shown before the text arrives. */
    label: string;
    /** Starts the stream; it runs once. */
    start: boolean;
    /** Shows the whole text at once, with no thinking label or stream. */
    instant: boolean;
}
/**
 * The AI summary: a muted thinking label, then the text streams in chunks over a hidden copy of the full
 * text that reserves its height, so the card never grows.
 */
export declare function SummaryStream({ text, label, start, instant }: SummaryStreamProps): import("react").JSX.Element;
export {};
