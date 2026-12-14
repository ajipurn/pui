import type { TraceModel } from "./model";
export interface Chip {
    kind: "slow" | "error";
    text: string;
    w: number;
    cx: number;
    cy: number;
    inside: boolean;
}
export interface RowBox {
    top: number;
    left: number;
    width: number;
    height: number;
    labelMax: number;
    band: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
    barX: number;
    barY: number;
    barW: number;
    durX: number;
    durY: number;
    durAnchor: "start" | "end";
    chip: Chip | null;
    elbow: string | null;
}
export interface NodeBox {
    cx: number;
    cy: number;
    r: number;
    labelY: number;
    hit: {
        left: number;
        top: number;
        size: number;
        align: "start" | "end" | null;
    };
}
export interface EdgeBox {
    d: string;
    x0: number;
    y0: number;
    /** x, y and running length per sample, for placing a packet by distance travelled. */
    lut: Float64Array;
}
export interface Layout {
    kind: "wide" | "narrow";
    W: number;
    H: number;
    map: boolean;
    divider: [number, number, number, number] | null;
    x0: number;
    /** Pixels per millisecond of trace time. */
    scale: number;
    ticks: {
        x: number;
        label: string;
        anchor: "start" | "middle";
    }[];
    gridY: [number, number];
    headY: [number, number];
    rows: RowBox[];
    nodes: NodeBox[];
    edges: EdgeBox[];
}
/** The point a fraction q of the way along an edge, by length. */
export declare function pointAt(edge: EdgeBox, q: number): [number, number];
/** Lays the diagram out in real pixels for a root of the given width. */
export declare function computeLayout(model: TraceModel, rootWidth: number, hideMap: boolean): Layout;
