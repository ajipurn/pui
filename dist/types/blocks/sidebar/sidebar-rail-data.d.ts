import type { BadgeTone } from "./badge";
import type { IconName } from "./icons";
import type { Person } from "./people";
export interface RailRow {
    person: Person;
    title: string;
    detail: string;
    status: string;
    tone: BadgeTone;
    when: string;
}
/** One destination: the nav entry's page, with the breadcrumb parent it sits under. */
export interface RailPage {
    title: string;
    /** The middle breadcrumb, or null when the page sits right under the workspace. */
    parent: "Projects" | "Pinned" | null;
    summary: string;
    stats: [label: string, value: string][];
    listTitle: string;
    rows: RailRow[];
    /** People on the page beyond the ones in its rows, shown as "+N" in the topbar. */
    extra?: number;
}
export interface RailItem {
    id: PageId;
    icon?: IconName;
    count?: number;
}
export interface RailGroup {
    id: "projects";
    label: string;
    icon: IconName;
    children: PageId[];
}
export interface RailSection {
    id: string;
    heading?: string;
    entries: (RailItem | RailGroup)[];
}
export declare const PAGES: {
    home: {
        title: string;
        parent: null;
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Marcus Johnson";
            title: string;
            detail: string;
            status: string;
            tone: "info";
            when: string;
        } | {
            person: "Sofia Ramirez";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        } | {
            person: "Ava Mitchell";
            title: string;
            detail: string;
            status: string;
            tone: "warning";
            when: string;
        })[];
    };
    inbox: {
        title: string;
        parent: null;
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Marcus Johnson";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        } | {
            person: "Jasmine Brooks";
            title: string;
            detail: string;
            status: string;
            tone: "info";
            when: string;
        } | {
            person: "Ava Mitchell";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        })[];
    };
    checkout: {
        title: string;
        parent: "Projects";
        summary: string;
        stats: [string, string][];
        listTitle: string;
        extra: number;
        rows: ({
            person: "Marcus Johnson";
            title: string;
            detail: string;
            status: string;
            tone: "info";
            when: string;
        } | {
            person: "Jasmine Brooks";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        } | {
            person: "Emma Collins";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        })[];
    };
    onboarding: {
        title: string;
        parent: "Projects";
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Sofia Ramirez";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Sofia Ramirez";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        } | {
            person: "Emma Collins";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        })[];
    };
    system: {
        title: string;
        parent: "Projects";
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Ava Mitchell";
            title: string;
            detail: string;
            status: string;
            tone: "warning";
            when: string;
        } | {
            person: "Jasmine Brooks";
            title: string;
            detail: string;
            status: string;
            tone: "info";
            when: string;
        } | {
            person: "Emma Collins";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        })[];
    };
    roadmap: {
        title: string;
        parent: null;
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Marcus Johnson";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Sofia Ramirez";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Jasmine Brooks";
            title: string;
            detail: string;
            status: string;
            tone: "warning";
            when: string;
        })[];
    };
    research: {
        title: string;
        parent: null;
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Ava Mitchell";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Sofia Ramirez";
            title: string;
            detail: string;
            status: string;
            tone: "info";
            when: string;
        } | {
            person: "Emma Collins";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        })[];
    };
    launch: {
        title: string;
        parent: "Pinned";
        summary: string;
        stats: [string, string][];
        listTitle: string;
        extra: number;
        rows: ({
            person: "Jasmine Brooks";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Emma Collins";
            title: string;
            detail: string;
            status: string;
            tone: "info";
            when: string;
        } | {
            person: "Sofia Ramirez";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        })[];
    };
    critique: {
        title: string;
        parent: "Pinned";
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Jasmine Brooks";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Sofia Ramirez";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Ava Mitchell";
            title: string;
            detail: string;
            status: string;
            tone: "warning";
            when: string;
        })[];
    };
    settings: {
        title: string;
        parent: null;
        summary: string;
        stats: [string, string][];
        listTitle: string;
        rows: ({
            person: "Emma Collins";
            title: string;
            detail: string;
            status: string;
            tone: "success";
            when: string;
        } | {
            person: "Marcus Johnson";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        } | {
            person: "Emma Collins";
            title: string;
            detail: string;
            status: string;
            tone: "neutral";
            when: string;
        })[];
    };
};
export type PageId = keyof typeof PAGES;
export declare const SECTIONS: RailSection[];
export declare const FOOTER: RailItem;
/** The topbar shows everyone the page's rows mention, in order of appearance. */
export declare const peopleOn: (page: RailPage) => Person[];
