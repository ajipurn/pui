import type { Reel } from "./reels";
export interface EngineHooks {
    /** The entry each reel shows in the lens changed; the summary follows. */
    onShown: (shown: number[]) => void;
    /** Every reel came to rest on these entries. */
    onRest: (indices: number[]) => void;
    /** Whether an entry is drawn dimmed (a day that does not exist in the shown month). */
    dim?: (reel: number, entry: number, shown: number[]) => boolean;
}
export declare class ReelEngine {
    private wheels;
    /** Recycled nodes per reel, attached by the drums before the reels are known. */
    private nodes;
    private raf;
    private last;
    private row;
    private visible;
    private moving;
    private shownKey;
    /** Reduced motion or paused: every change lands at once. */
    instant: boolean;
    speed: number;
    private hooks;
    constructor(hooks: EngineHooks);
    setHooks(hooks: EngineHooks): void;
    setReels(reels: Reel[], indices: number[]): void;
    attach(i: number, drum: HTMLElement[], lens: HTMLElement[]): void;
    setRow(row: number): void;
    setVisible(visible: boolean): void;
    stop(): void;
    /** The entry a reel is headed for, within its range. */
    index(i: number): number;
    indices(): number[];
    get resting(): boolean;
    /** Snap every reel to these entries. */
    place(indices: number[]): void;
    /** Spin every reel to these entries, the short way round, one after another. */
    spinTo(indices: number[]): void;
    /** Turn by a number of entries, adding to any spin already under way. */
    step(i: number, delta: number): void;
    /** Spin to one entry, the short way round. */
    jump(i: number, index: number): void;
    /** A tap on a drawn entry, this many rows from the lens. */
    tap(i: number, rows: number): void;
    wheelBy(i: number, deltaPx: number): void;
    pointerDown(i: number, y: number, t: number): void;
    pointerMove(i: number, y: number, t: number): void;
    /** Release: a flick glides on its velocity and lands on an entry; a slow release settles on the nearest one. */
    pointerUp(i: number, t: number): void;
    /** Spin every reel into place from a little way off, one after another. */
    intro(indices: number[]): void;
    private aim;
    private clampIndex;
    private clampTarget;
    /** The representative of an entry nearest the reel's course: the short way round on a cyclic reel. */
    private nearest;
    private rubberband;
    private run;
    private kick;
    private frame;
    private advance;
    /** All reels are still: fold cyclic positions back into range and report where they landed. */
    private settle;
    private shown;
    private draw;
    private drawWheel;
}
