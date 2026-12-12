import type { MeterView } from "./billing-math";
/**
 * Each meter's bar shows what is used and, fainter, where the period's projection lands. Bars fill with a
 * short stagger on mount and glide when a limit changes, so an upgrade shrinks them in place.
 */
export declare function MeterList({ views, reduced }: {
    views: MeterView[];
    reduced: boolean;
}): import("react").JSX.Element;
