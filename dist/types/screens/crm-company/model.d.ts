import type { ReactNode } from "react";
/** A key into the screen's `people`. */
export type PersonId = string;
export interface CrmPerson {
    name: string;
    role: string;
    email: string;
}
export type Strength = "Very strong" | "Strong" | "Good" | "Weak";
export type Stage = "Proposal" | "Negotiation" | "Won";
/** A workspace in the sidebar's switcher: its logo drawn on a coloured tile. */
export interface CrmWorkspace {
    id: string;
    name: string;
    /** A second line in the switcher's menu, such as the member count. */
    members?: string;
    /** The tile's colours; the logo draws in `color`. */
    tile: {
        background: string;
        color: string;
    };
    /** A glyph that draws in the current colour (an SVG with `fill="currentColor"`). Defaults to the name's initial. */
    logo?: ReactNode;
}
/** The company the page is about. */
export interface CrmCompanyRecord {
    name: string;
    /** Its page; the company token in the timeline links here. */
    href?: string;
    /** A glyph that draws in the current colour, shown on a white tile. Defaults to the name's initial. */
    logo?: ReactNode;
    domain: string;
    about: string;
    categories: string[];
    location: string;
    employees: string;
    arr: string;
    founded: string;
    owner: PersonId;
    /** Who on your side knows them best, and the evidence behind it. */
    strength: {
        level: Strength;
        with: PersonId;
        basis: string;
    };
    lastEmail: {
        from: PersonId;
        when: string;
    };
    deal: {
        name: string;
        href?: string;
        seats: number;
        value: number;
        stage: Stage;
        closed: string;
    };
    lists: {
        name: string;
        href?: string;
        status: string;
    }[];
    /** People at the company (the Team tab), closest first. */
    team: {
        id: PersonId;
        strength: Strength;
    }[];
}
export type Rsvp = "yes" | "maybe" | "pending";
/** `at` is local time (no zone) so the server and the browser agree; `when` is how the row says it. */
type Base = {
    id: string;
    at: string;
    when: string;
};
export type CrmActivityItem = Base & ({
    kind: "event";
    title: string;
    time: string;
    status: "Scheduled" | "Completed";
    guests: {
        id: PersonId;
        rsvp: Rsvp;
    }[];
} | {
    kind: "task";
    actor: PersonId;
    title: string;
    done: boolean;
} | {
    kind: "file";
    actor: PersonId;
    file: string;
    href?: string;
} | {
    kind: "list";
    actor: PersonId;
    list: string;
    href?: string;
} | {
    kind: "comment";
    actor: PersonId;
    text: string;
} | {
    kind: "note";
    actor: PersonId;
    title: string;
    text: string;
} | {
    kind: "email";
    actor: PersonId;
    subject: string;
    snippet: string;
    replies?: number;
} | {
    kind: "stage";
    actor: PersonId;
    deal: string;
    from: Stage;
    to: Stage;
});
export type Kind = CrmActivityItem["kind"];
/** A run of the timeline under one pill. `upcoming` leads with the next item and folds the rest; `year` heads the first group of each year. */
export interface CrmActivityGroup {
    id: string;
    label: string;
    upcoming?: boolean;
    year?: number;
    items: CrmActivityItem[];
}
/** A link in the top bar's trail, before the company's own name. */
export interface CrmBreadcrumb {
    label: string;
    href: string;
    icon?: ReactNode;
}
/** What the Filters menu and the tabs sort rows by. A filter can cover several kinds of row. */
export type Filter = "events" | "emails" | "notes" | "files" | "tasks" | "changes";
export declare const FILTERS: {
    id: Filter;
    label: string;
    kinds: Kind[];
}[];
export declare const kindsOf: (ids: Filter[]) => ("list" | "note" | "email" | "stage" | "event" | "file" | "task" | "comment")[];
export declare const countOf: (groups: CrmActivityGroup[], kinds: Kind[]) => number;
/** Keeps the rows of `kinds`, dropping groups left empty. */
export declare const cut: (groups: CrmActivityGroup[], kinds: Kind[]) => {
    items: CrmActivityItem[];
    id: string;
    label: string;
    upcoming?: boolean;
    year?: number;
}[];
export declare const initials: (name: string) => string;
export declare const usd: (n: number) => string;
export {};
