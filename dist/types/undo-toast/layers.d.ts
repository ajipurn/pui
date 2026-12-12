import { type ReactNode, type RefObject } from "react";
import { type Transition } from "./motion";
/** The values a layer animates; at rest every layer shows opacity 1, no blur and no transform. */
export type Visual = {
    opacity: number;
    blur: number;
    x: number;
    y: number;
    scale: number;
    rotate: number;
};
export type VisualKey = keyof Visual;
export declare const REST: Visual;
/** Writes the chosen visual values as inline style, the way the original writes them. */
export declare function paint(el: HTMLElement, v: Visual, keys: readonly VisualKey[], unit?: "px" | "%"): void;
export interface Layer<V> {
    id: number;
    key: string;
    value: V;
    leaving: boolean;
    /** False for the layer present on mount, which shows without animating in. */
    appear: boolean;
}
/**
 * Keeps what was shown under earlier keys while it plays out. A new key adds a layer that animates in;
 * the old ones are marked leaving until they report they are gone.
 */
export declare function useLayers<V>(key: string, value: V): readonly [Layer<V>[], (id: number) => void];
interface MotionLayerProps {
    className: string;
    appear: boolean;
    leaving: boolean;
    /** Where an appearing layer starts. */
    from: Partial<Visual>;
    /** Where a leaving layer ends. */
    exit: Partial<Visual>;
    keys: readonly VisualKey[];
    transition?: Transition;
    unit?: "px" | "%";
    reduced: boolean;
    onExited: () => void;
    attrs?: Record<string, string | undefined>;
    children: ReactNode;
}
/** One layer of a crossfade: animates in on mount when it appears, and out when it starts leaving. */
export declare function MotionLayer({ className, attrs, children, leaving, ...motion }: MotionLayerProps): import("react").JSX.Element;
export type LayerMotion = Omit<MotionLayerProps, "className" | "attrs" | "children">;
/** Drives an element's enter on mount (when `appear`), its exit while `leaving`, and its return if it comes back mid-exit. */
export declare function useLayerMotion(ref: RefObject<HTMLElement | null>, { appear, leaving, from, exit, keys, transition, unit, reduced, onExited }: LayerMotion): void;
/** Keeps something mounted after `show` turns false, until its exit reports it is gone. */
export declare function usePresence(show: boolean): readonly [boolean, () => void];
/** One digit that rolls up when it changes: the old digit lifts out, the new one rises from below. */
export declare function Roll({ digit, reduced }: {
    digit: string;
    reduced: boolean;
}): import("react").JSX.Element;
/** A number whose digits roll one by one; positions are counted from the right so 9 to 10 keeps the ones. */
export declare function RollNumber({ value, reduced }: {
    value: number;
    reduced: boolean;
}): import("react").JSX.Element;
export {};
