import { type RefObject } from "react";
export interface WiresHandle {
    pulse: (lane: number, direction: "down" | "up") => void;
}
/** How long a packet takes to run down or up a connector. */
export declare const PULSE_MS = 460;
/**
 * Connectors from the lead to each lane and from each lane to the summary, measured from the
 * rendered layout so they follow either arrangement, wrapping text and opened transcripts.
 */
export declare function Wires({ mark, summary, lanes, colors, on, handle, reduced, }: {
    mark: RefObject<HTMLElement | null>;
    summary: RefObject<HTMLElement | null>;
    lanes: RefObject<(HTMLElement | null)[]>;
    colors: string[];
    on: {
        top: boolean;
        bottom: boolean;
    }[];
    handle: RefObject<WiresHandle | null>;
    reduced: boolean;
}): import("react").JSX.Element;
