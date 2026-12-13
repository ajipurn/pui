import "../lib/pui-foundation.css";
import { type CSSProperties } from "react";
import { type GhostStatus } from "./ghost-model";
export type { GhostStatus };
export type GhostTone = "accent" | "sheet" | "ink";
export interface GhostMascotProps {
    /** What the assistant is doing. Leave unset to play through every state on a loop. */
    status?: GhostStatus;
    /** Width and height in px. Below 56 a compact drawing takes over. */
    size?: number;
    tone?: GhostTone;
    /** Any CSS color for the sheet. Overrides tone; the eyes become a dark mix of it unless eyeColor is set. */
    color?: string;
    eyeColor?: string;
    /** The soft floating shadow, drawn at 56px and up. */
    ground?: boolean;
    /** Freeze on the current frame. */
    paused?: boolean;
    name?: string;
    /** Overrides the whole accessible label. */
    label?: string;
    /** Announce status changes in a polite live region. */
    announce?: boolean;
    /** Called when the self-playing loop (status unset) moves to the next state. */
    onStatusChange?: (status: GhostStatus) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * A floating ghost drawn in SVG whose sheet ripples at the hem. One requestAnimationFrame loop writes
 * SVG attributes directly; React renders once per status. The loop stops off screen and in hidden
 * tabs, and its clock only runs while it does, so it resumes on the same frame.
 */
export declare function GhostMascot({ status, size, tone, color, eyeColor, ground, paused, name, label, announce, onStatusChange, className, style, }: GhostMascotProps): import("react").JSX.Element;
