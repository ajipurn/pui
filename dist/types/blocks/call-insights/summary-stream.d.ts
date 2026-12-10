interface SummaryStreamProps {
    text: string;
    /** Muted label shown before the text arrives. */
    label: string;
    /** Starts the stream; it runs once. */
    start: boolean;
    reduced: boolean;
}
/**
 * The AI summary: a muted thinking label, then the text streams in chunks over a hidden copy of the full
 * text that reserves its height, so the card never grows.
 */
export declare function SummaryStream({ text, label, start, reduced }: SummaryStreamProps): import("react").JSX.Element;
export {};
