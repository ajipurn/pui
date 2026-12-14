import type { ReactNode } from "react";
import type { Glyph } from "./model";
import type { AgentRunStatus } from "./types";
/**
 * The agent's mark in a thin live ring. The ring spins a short arc while working and freezes when paused; an
 * accent dot pings once when input is needed; at the end the ring closes while the mark morphs into a drawn check
 * or cross, or a stop square.
 */
export declare function Orb({ state, glyph, mark, reduced, }: {
    state: AgentRunStatus;
    glyph: Glyph;
    mark: ReactNode;
    reduced: boolean;
}): import("react").JSX.Element;
