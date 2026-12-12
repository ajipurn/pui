import type { Layout } from "./layout";
import type { TraceModel } from "./model";
/**
 * The whole story is a pure function of story time (ms at speed 1), so the loop repeats seamlessly:
 * rows slide in ahead of the playhead, the playhead sweeps the trace, the slow span is highlighted,
 * then rows leave top to bottom and the next trace begins.
 */
export declare const T: {
    /** The playhead leaves the start line. */
    readonly sweep: 500;
    /** The playhead takes this long to cross the trace, easing in and out over 14% at each end. */
    readonly build: 4600;
    readonly ease: 0.14;
    readonly headIn: readonly [350, 200];
    readonly headOut: 350;
    readonly rowLead: 140;
    readonly rowIn: 300;
    readonly barOn: 160;
    readonly barOff: 400;
    readonly minBar: 3;
    readonly durIn: 300;
    readonly badIn: 250;
    readonly errIn: 120;
    readonly errPop: 360;
    readonly badgeIn: 300;
    readonly badgePop: 300;
    readonly travel: 500;
    readonly edgeIn: 60;
    readonly edgeHold: 150;
    readonly edgeOut: 600;
    readonly packetOut: 70;
    readonly nodeIn: 300;
    readonly discIn: 200;
    readonly discHold: 300;
    readonly discOut: 450;
    /** The slow span is highlighted this long after the sweep ends. */
    readonly slowAfter: 250;
    readonly slowIn: 500;
    readonly slowPop: 420;
    readonly dim: 0.32;
    /** The settled trace holds, then everything leaves. */
    readonly exitAfter: 3250;
    readonly exit: 700;
    readonly rowExit: 450;
    readonly rowStagger: 35;
    readonly loop: 9450;
    readonly countIn: 300;
    readonly idleNode: 0.42;
    /** Reduced motion shows the settled trace at this story time. */
    readonly still: 7000;
};
export interface RowFrame {
    o: number;
    tx: number;
    pointer: boolean;
    live: boolean;
    w: number;
    on: number;
    bad: number;
    dur: number;
    chipO: number;
    chipS: number;
}
export interface Frame {
    count: number;
    countO: number;
    live: boolean;
    headX: number;
    headO: number;
    rows: RowFrame[];
    edges: {
        q: number;
        o: number;
        seen: boolean;
        packetO: number;
    }[];
    nodes: {
        o: number;
        on: number;
        badO: number;
        badS: number;
    }[];
}
/** Times the story derives from the trace; computed once per model. */
export interface Cues {
    rows: {
        start: number;
        end: number;
    }[];
    edges: {
        start: number;
        arrive: number;
    }[];
    nodes: {
        arrive: number;
        release: number;
        failed: number;
    }[];
}
export declare function cues(model: TraceModel): Cues;
export declare function sample(model: TraceModel, layout: Layout, cue: Cues, t: number): Frame;
