import type { EmbeddingModel } from "./types";
interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label: string;
}
export declare function Switch({ checked, onCheckedChange, label }: SwitchProps): import("react").JSX.Element;
/** Digits roll to their new value: each glyph sits a line above or below by its distance from the digit shown. */
export declare function RollingNumber({ value, suffix }: {
    value: number;
    suffix?: string;
}): import("react").JSX.Element;
interface SliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    bigStep: number;
    unit?: string;
    onValueChange: (value: number) => void;
}
/**
 * A single-thumb slider. Arrows step, Shift+arrows and Page keys take a larger step, Home and End jump to
 * the ends; the track takes pointer drags. A value bubble shows over the thumb while it changes.
 */
export declare function Slider({ label, value, min, max, step, bigStep, unit, onValueChange }: SliderProps): import("react").JSX.Element;
interface SelectProps {
    id: string;
    value: string;
    options: EmbeddingModel[];
    onValueChange: (value: string) => void;
}
/** A listbox select: Enter, Space or arrows open it on the chosen option, arrows move, Enter picks, Escape closes. */
export declare function Select({ id, value, options, onValueChange }: SelectProps): import("react").JSX.Element;
export {};
