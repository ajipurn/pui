export type Direction = "up" | "down" | "left" | "right";
export interface GooeyParts {
    blobs: HTMLElement[];
    main: HTMLElement;
    items: HTMLElement[];
    icon: HTMLElement;
}
/**
 * Owns the moving parts. Each bubble has a travel spring (0 at the trigger, 1 at its slot), a grow spring (tucked
 * size to full) and a swell spring (hover, focus, press); the trigger has a dip spring and its icon a turn spring.
 * Every frame writes transforms straight to the bubbles, the crisp icon layer and the trigger icon.
 */
export declare class GooeyEngine {
    parts: GooeyParts | null;
    offsets: number[];
    direction: Direction;
    private travel;
    private grow;
    private swell;
    private dip;
    private turn;
    private queue;
    /** Springs started part-way through the current frame, with the time they started. */
    private late;
    private open;
    private placed;
    private ticker;
    /** Sizes the spring set to the items and lays them at rest, open or closed. */
    layout(offsets: number[], direction: Direction, open: boolean): void;
    stop(): void;
    /** Opens with a staggered bounce or closes last-first, critically damped; reduced motion holds bubbles in place. */
    setOpen(open: boolean, reduced: boolean): void;
    /** Swell for hover or focus, dip for press; letting go settles with a slow bounce. */
    setSwell(i: number, state: "rest" | "swell" | "dip"): void;
    setTriggerDip(pressed: boolean): void;
    private flush;
    private frame;
    private draw;
}
