export declare const PAD = 4;
export declare const GAP = 2;
export declare const HEIGHT = 40;
export declare const SLOT = 44;
export type LabelMode = "active" | "always" | "none";
/** The parts of the bar the engine writes to on every frame. */
export interface LiquidParts {
    bar: HTMLElement;
    lens: HTMLElement;
    tabs: HTMLElement[];
    copies: HTMLElement[];
    labels: (HTMLElement | null)[];
    rowLabels: (HTMLElement | null)[];
}
export interface LiquidConfig {
    selected: number;
    mode: LabelMode;
    reduced: boolean;
    /** Each label's open width: the measured label plus its padding, 0 when it never opens. */
    openWidths: number[];
}
/**
 * Owns every moving part of the bar. Each tab has an open spring (its label's share of the width); the lens is two
 * edge springs in tab-index space, so it always takes the shape of the tabs it spans; a lean spring stretches the
 * edge facing a hovered tab and a press spring draws the lens in while it is held. Every frame recomputes the
 * layout from those springs and writes widths, label fades and the lens clip-path straight to the DOM.
 */
export declare class LiquidEngine {
    parts: LiquidParts | null;
    config: LiquidConfig;
    onSelect: (index: number) => void;
    private open;
    private left;
    private right;
    private lean;
    private press;
    private drag;
    /** After a release the trailing edge settles on a softer spring until the lens comes to rest. */
    private thrown;
    private swallowClick;
    private placed;
    private ticker;
    /** Applies new props: snaps on first placement and under reduced motion, springs otherwise. */
    update(config: LiquidConfig): void;
    stop(): void;
    private openTarget;
    private layout;
    private frame;
    private draw;
    private barX;
    /** Hover lean: mouse only, toward the hovered tab, never under reduced motion. */
    hover(clientX: number | null, pointerType: string): void;
    /** Starts a drag when the press lands on the selected tab. Returns whether it did. */
    down(pointer: number, clientX: number): boolean;
    move(pointer: number, clientX: number): void;
    /** Lands the lens where its momentum reaches; a quick flick always moves at least one tab. */
    up(pointer: number, clientX: number | null): void;
    /** True once for the click that ends a drag, so it does not select the pressed tab. */
    takeSwallowedClick(): boolean;
    get dragging(): boolean;
}
