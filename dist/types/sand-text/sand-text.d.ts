import { type CSSProperties } from "react";
import "../lib/pui-foundation.css";
export interface SandTextProps {
    /** The text to form. Keep it to one short line. */
    text: string;
    /** Grain size in CSS px. */
    grain?: number;
    /** Radius the pointer digs through, in CSS px. */
    radius?: number;
    /** Grain colors. Each grain picks one and varies it slightly. Defaults to the text color. */
    palette?: string[];
    /** Element for the visually hidden text. */
    as?: "h1" | "h2" | "h3" | "p";
    /** Extra class on the root. Set font-size here to size the letters. */
    className?: string;
    style?: CSSProperties;
}
/**
 * A headline made of sand. Grains pour in and pack into the letters, the pointer digs through them and
 * throws grains that tumble and pile, and at rest the letters heal while the extra sand drifts away.
 */
export declare function SandText({ text, grain, radius, palette, as: Tag, className, style }: SandTextProps): import("react").JSX.Element;
