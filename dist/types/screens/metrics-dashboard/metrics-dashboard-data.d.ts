export type SiteId = "web" | "docs" | "status";
export type Dim = "page" | "entry" | "source" | "campaign" | "country" | "city" | "device" | "browser" | "os";
/** One breakdown row: `p` share of visitors, `c` growth against the site, `bf`/`bo` bounce factor and offset, `df` duration factor, `sf` signup factor. */
export interface Row {
    id: string;
    label: string;
    code?: string;
    p: number;
    c: number;
    bf: number;
    bo?: number;
    df: number;
    sf: number;
    /** The detail panel's related breakdown: ids in the related dimension with their share of this row. */
    rel?: [string, number][];
}
export interface Site {
    id: SiteId;
    name: string;
    detail: string;
    tone: string;
    /** Visitors, page views, signups, bounce rate (%) and visit duration (s), one value per day from 16 May 2026. */
    series: number[][];
    rows: Record<Dim, Row[]>;
}
export interface Goal {
    id: string;
    name: string;
    detail: string;
    event: string;
    basis: "signups" | "visitors";
    factor: number;
    perVisitor: number;
}
/** Day 0 of every series, as a UTC timestamp. */
export declare const FIRST_DAY: number;
export declare const SITES: Site[];
export declare const GOALS: Goal[];
