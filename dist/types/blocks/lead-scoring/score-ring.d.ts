import type { Band } from "./lead-data";
interface ScoreRingProps {
    value: number;
    band: Band;
    scoring: boolean;
    reduced: boolean;
}
/**
 * The fit score as a ring and a number driven by one value, so they count up together. While the lead
 * is scoring the arc and number hide behind a spinner. Decorative: the row label carries the score.
 */
export declare function ScoreRing({ value, band, scoring, reduced }: ScoreRingProps): import("react").JSX.Element;
export {};
