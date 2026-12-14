import { type HTMLAttributes, type ReactNode, type Ref, type RefObject } from "react";
import { type SpringOptions } from "./spring";
/**
 * Crossfades: content that changes identity plays out while its replacement plays in. Two techniques share this
 * module. `useCrossfade` and `<Swap>` keep the outgoing content mounted as a React layer; `useGhostSwap` and
 * `<TextSwap>` lift the node React just removed back in as an inert ghost, for content whose markup must stay as it is.
 */
export type CrossfadePhase = "rest" | "enter" | "exit";
export interface CrossfadeLayer<T> {
    /** Unique per entrance: use it as the React key, so a leaving layer keeps its element. */
    id: number;
    key: string;
    value: T;
    phase: CrossfadePhase;
}
/**
 * Remembers what showed under the previous key so it can play out while the new one plays in. `layers` lists the
 * leaving layers, oldest first, then the current one. A new key enters ("enter") while the old one leaves ("exit"),
 * keeping the value it showed; the same key with a new value updates in place; nothing animates on mount ("rest").
 * A value that is null, undefined or false leaves nothing to play out. Reduced motion swaps at once. Call `drop`
 * when a leaving layer has played out.
 */
export declare function useCrossfade<T>(key: string, value: T, reduced: boolean): {
    layers: {
        id: number;
        key: string;
        value: T;
        phase: CrossfadePhase;
    }[];
    drop: (id: number) => void;
};
export interface SwapProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    /** Changing the key swaps the content: the old copy plays out while the new one plays in. */
    swapKey: string;
    children?: ReactNode;
    /** Swap at once. Defaults to the viewer's reduced-motion preference. */
    reduced?: boolean;
    /** The element for the slot and each layer. */
    as?: "span" | "div" | "p";
    /** Render the layers straight into the parent, with no slot around them. */
    bare?: boolean;
    /** On every layer; a leaving layer keeps the class and attributes it had. */
    itemClassName?: string;
    itemProps?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | undefined>;
    /** Paint order: leaving layers before the current one (it paints on top), or after it. */
    order?: "exit-first" | "enter-first";
    /** Plays the entrance on a new layer. CSS on `[data-phase="enter"]` works as well. */
    onEnter?: (el: HTMLElement) => void;
    /** Plays the exit on a leaving layer. CSS on `[data-phase="exit"]` works as well. */
    onExit?: (el: HTMLElement) => void;
    /** Springs the slot's width from the old content's to the new content's. */
    width?: SpringOptions;
    ref?: Ref<HTMLElement>;
}
/**
 * Crossfades content when `swapKey` changes. Layers carry `data-phase="enter"` or `"exit"` for the entry's CSS; a
 * leaving layer is `aria-hidden` and inert, and unmounts once its animations (CSS or `onExit`'s) have finished.
 */
export declare function Swap({ swapKey, children, reduced: reducedProp, as: Tag, bare, itemClassName, itemProps, order, onEnter, onExit, width, ref, ...slotProps }: SwapProps): import("react").JSX.Element;
export interface GhostSwapMotion {
    /** Plays the entrance on the new node. */
    enter?: (el: HTMLElement) => void;
    /** Plays the exit on the ghost and resolves when it is done; the ghost is removed then. */
    exit: (ghost: HTMLElement) => Promise<unknown>;
    /** Added to the ghost, which is pinned where the old node stood (left, top and width inline). */
    ghostClassName?: string;
}
/**
 * Cross-fades a holder's content whenever `swapKey` changes, without changing its markup. The live child is marked
 * `data-swap`; the node React just removed comes back as an inert ghost at the spot it left and plays `exit`, while
 * the new one plays `enter`. Nothing waits on the exit, so the new layout settles at once.
 */
export declare function useGhostSwap(holder: RefObject<HTMLElement | null>, swapKey: string, reduced: boolean, motion: GhostSwapMotion): void;
export interface TextSwapProps extends GhostSwapMotion {
    text: string;
    reduced: boolean;
    /** The holder: it should be `position: relative`, as the ghost is placed absolutely inside it. */
    className?: string;
    /** The text's own element. */
    textClassName?: string;
    "aria-hidden"?: boolean;
}
/** Text that swaps through `useGhostSwap` whenever it changes. */
export declare function TextSwap({ text, reduced, className, textClassName, enter, exit, ghostClassName, "aria-hidden": ariaHidden }: TextSwapProps): import("react").JSX.Element;
