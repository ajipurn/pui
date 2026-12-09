import type { Dim } from "./metrics-dashboard-data";
import type { Delta } from "./model";
/** A change with its arrow, coloured by whether it is good, and its direction in words for screen readers. */
export declare function DeltaBadge({ delta, compact }: {
    delta: Delta;
    compact?: boolean;
}): import("react").JSX.Element;
/** What sits before a row's name: a referrer's logo or a country code. */
export declare function RowMarker({ dim, id, code }: {
    dim: Dim;
    id: string;
    code?: string;
}): import("react").JSX.Element | null;
