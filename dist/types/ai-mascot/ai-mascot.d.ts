import "../lib/pui-foundation.css";
import { type CSSProperties } from "react";
import { type MascotStatus } from "./ai-mascot-model";
export type { MascotStatus };
export type MascotTone = "accent" | "ink" | "soft";
export interface AiMascotProps {
    /** What the assistant is doing. Leave unset to play through every state on a loop. */
    status?: MascotStatus;
    /** Width and height in px. Below 56 a compact drawing takes over. */
    size?: number;
    tone?: MascotTone;
    /** Any CSS color for the body. Overrides tone; the eyes become a dark mix of it unless eyeColor is set. */
    color?: string;
    /** Any CSS color for the eyes and brows. */
    eyeColor?: string;
    /** Eyes follow the pointer over the mascot (true), anywhere on the page ("page") or never. */
    followPointer?: boolean | "page";
    /** The companion dot that floats, pulses, orbits, writes and becomes the done sparkle. */
    companion?: boolean;
    /** The contact shadow and the writing line, drawn at 56px and up. */
    ground?: boolean;
    /** Freeze on the current frame. */
    paused?: boolean;
    name?: string;
    /** Overrides the whole accessible label. */
    label?: string;
    /** Announce status changes in a polite live region. */
    announce?: boolean;
    /** Called when the self-playing loop (status unset) moves to the next state. */
    onStatusChange?: (status: MascotStatus) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * A small assistant character drawn in SVG: a soft pebble with pill eyes, a form shade and a companion dot.
 * One requestAnimationFrame loop writes SVG attributes through refs; React renders once per status. The
 * loop stops off screen and in hidden tabs, and its clock only runs while it does, so it resumes on the
 * same frame.
 */
export declare function AiMascot({ status, size, tone, color, eyeColor, followPointer, companion, ground, paused, name, label, announce, onStatusChange, className, style, }: AiMascotProps): import("react").JSX.Element;
