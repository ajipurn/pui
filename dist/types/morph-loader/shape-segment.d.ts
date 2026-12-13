import type { MorphVariant } from "./morph-engine";
import "../lib/pui-foundation.css";
/**
 * The docs preview's shape picker: a radio group whose thumb lives in the checked option and slides
 * there from the previous one (a FLIP of its centre and width).
 */
export declare function ShapeSegment({ value, onChange, reduced }: {
    value: MorphVariant;
    onChange: (v: MorphVariant) => void;
    reduced: boolean;
}): import("react").JSX.Element;
