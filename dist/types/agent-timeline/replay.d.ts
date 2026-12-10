/** playing and paused replay a finished run; finished rests on the summary; live follows a run in progress. */
export type Phase = "playing" | "paused" | "finished" | "live";
export interface ClockState {
    t: number;
    phase: Phase;
}
interface Hooks {
    /** Every frame: write the time to the DOM. */
    frame: (t: number) => void;
    /** About twenty times a second, and at once on every phase change: hand the time to React. */
    sync: (state: ClockState) => void;
    /** Once each time a replay reaches the end. */
    ended: () => void;
}
/**
 * The replay clock. It only ticks while the timeline is in view and the run is playing or live, writes the time
 * to the DOM every frame and hands it to React at most twenty times a second.
 */
export declare class Replay {
    private readonly hooks;
    t: number;
    phase: Phase;
    speed: number;
    duration: number;
    startedAt: number;
    private visible;
    private lastSync;
    private readonly ticker;
    constructor(hooks: Hooks, initial: ClockState, duration: number);
    get state(): ClockState;
    private step;
    private publish;
    private run;
    private set;
    setVisible(visible: boolean): void;
    play(): void;
    pause(): void;
    restart(): void;
    finish(): void;
    follow(startedAt: number): void;
    /** Scrubbing keeps a playing replay playing; reaching the end finishes it, leaving the end pauses it. */
    seek(t: number): void;
    dispose(): void;
}
export {};
