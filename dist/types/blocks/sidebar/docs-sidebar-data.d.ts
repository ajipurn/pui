import type { IconName } from "./icons";
import type { Person } from "./people";
export type Token = "punctuation" | "keyword" | "string" | "function" | "number" | "comment";
export type Inline = string | {
    code: string;
};
export type Block = {
    kind: "p";
    text: Inline[];
} | {
    kind: "note";
    text: Inline[];
} | {
    kind: "steps";
    items: Inline[][];
} | {
    kind: "code";
    title: string;
    lang: string;
    tokens: [Token | null, string][];
};
export interface DocPage {
    title: string;
    lede: string;
    author: Person;
    updated: string;
    sections: {
        id: string;
        title: string;
        blocks: Block[];
    }[];
}
export interface DocGroup {
    id: string;
    title: string;
    icon: IconName;
    pages: {
        id: string;
        title: string;
        isNew?: boolean;
    }[];
}
export declare const GROUPS: DocGroup[];
/** Versions in the switcher, newest first. Only the first two are confirmed by the original; the rest are sample data. */
export declare const VERSIONS: string[];
export declare const ORDER: {
    id: string;
    title: string;
    isNew?: boolean;
}[];
