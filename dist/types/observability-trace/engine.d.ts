import { type Layout } from "./layout";
import type { TraceModel } from "./model";
import { type Cues } from "./story";
/** DOM nodes the loop writes to; filled by callback refs as React renders the static structure. */
export interface Parts {
    live: HTMLElement | null;
    count: HTMLElement | null;
    head: SVGGElement | null;
    rows: (HTMLElement | null)[];
    groups: (SVGGElement | null)[];
    bars: (SVGRectElement | null)[];
    ons: (SVGRectElement | null)[];
    bads: (SVGRectElement | null)[];
    durs: (SVGTextElement | null)[];
    chips: (SVGGElement | null)[];
    edges: (SVGPathElement | null)[];
    draws: (SVGPathElement | null)[];
    packets: (SVGCircleElement | null)[];
    nodes: (SVGGElement | null)[];
    discs: (SVGGElement | null)[];
    badges: (SVGGElement | null)[];
}
export declare const emptyParts: () => Parts;
interface Scene {
    model: TraceModel;
    layout: Layout;
    cue: Cues;
}
/**
 * One rAF loop advances story time and writes SVG attributes, transforms, opacity and the header count straight
 * to the DOM, and only when a value changed. React renders the structure and never re-renders per frame.
 */
export declare class Engine {
    private t;
    private rate;
    private rateV;
    private target;
    private last;
    private raf;
    private scene;
    private written;
    visible: boolean;
    reduced: boolean;
    private readonly parts;
    constructor(parts: Parts);
    setScene(scene: Scene | null): void;
    /** The pace the story eases to; `snap` jumps there, as on first mount. Mounted still, the story rests on the settled trace. */
    setTarget(target: number, snap?: boolean): void;
    setReduced(reduced: boolean): void;
    setVisible(visible: boolean): void;
    stop(): void;
    kick(): void;
    private shouldRun;
    private frame;
    private set;
    paint(): void;
}
export {};
