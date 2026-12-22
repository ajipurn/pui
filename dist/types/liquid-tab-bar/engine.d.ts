/** The bar's metrics in px as its CSS resolves them for the size and theme: pad around the row, gap between tabs,
 * tab height, and a closed tab's width. */
export interface LiquidGeometry {
    pad: number;
    gap: number;
    height: number;
    slot: number;
}
/** The lg bar at scale 1, used until the bar is measured (and where nothing lays out, as in a test DOM). */
export declare const DEFAULT_GEOMETRY: LiquidGeometry;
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
    geometry: LiquidGeometry;
}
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
