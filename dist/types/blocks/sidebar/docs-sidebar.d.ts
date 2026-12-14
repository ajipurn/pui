import { type ReactNode } from "react";
import type { SidebarPerson } from "./model";
/** The colour classes a code token can take; untyped text draws in the body colour. */
export type DocsToken = "punctuation" | "keyword" | "string" | "function" | "number" | "comment";
/** Running text, or a span of inline code. */
export type DocsInline = string | {
    code: string;
};
/** One block of a section: a paragraph, an info note, numbered steps, or a highlighted code sample. */
export type DocsBlock = {
    kind: "p";
    text: DocsInline[];
} | {
    kind: "note";
    text: DocsInline[];
} | {
    kind: "steps";
    items: DocsInline[][];
}
/** `title` is the file name in the header; "Source code" names the block by its language instead. */
 | {
    kind: "code";
    title: string;
    lang: string;
    tokens: [DocsToken | null, string][];
};
export interface DocsPage {
    id: string;
    title: string;
    /** Exists only in the latest version, and carries a New badge. */
    isNew?: boolean;
    lede: string;
    author: SidebarPerson;
    /** Shown as "Updated {updated}". */
    updated: string;
    /** Each section is a heading in the article and an entry in On this page. A page needs at least one. */
    sections: {
        id: string;
        title: string;
        blocks: DocsBlock[];
    }[];
}
export interface DocsGroup {
    id: string;
    title: string;
    icon: ReactNode;
    pages: DocsPage[];
    /** Starts open. The group holding the active page opens whatever this says. */
    defaultOpen?: boolean;
}
export interface DocsBrand {
    name: string;
    /** The lighter word after the name, such as "docs". */
    suffix?: string;
}
export interface DocsSidebarProps {
    brand: DocsBrand;
    /** Accessible name of the whole layout. Default "Documentation". */
    label?: string;
    /** The nav tree. Page ids must be unique across groups. */
    groups: DocsGroup[];
    /** Newest first. Leave it out to hide the version menu. */
    versions?: string[];
    version?: string;
    /** Default: the newest, `versions[0]`. */
    defaultVersion?: string;
    onVersionChange?: (version: string) => void;
    /** What the newest version adds, told to readers of an older one: "Version 4.12 adds disputes and the Go SDK." */
    latestNote?: string;
    /** The open page. */
    activeId?: string;
    /** Default: the first page. */
    defaultActiveId?: string;
    /** Called when the reader opens a page, including the page a version switch lands on. */
    onActiveIdChange?: (id: string, page: DocsPage) => void;
    /** The address "Copy link" copies. Without it there is no Copy link button. */
    pageUrl?: (page: DocsPage) => string;
    /** The line under "No pages match …". Default: "Check the spelling, or try a broader word." */
    searchHint?: string;
    /** Start with the navigation collapsed to its icon rail. */
    defaultCollapsed?: boolean;
    /** Called when the navigation collapses or expands, from the toggle or the [ shortcut. */
    onCollapsedChange?: (collapsed: boolean) => void;
    className?: string;
}
/**
 * A docs layout with a filterable nav tree, version switcher, page content with code blocks, and an
 * on this page outline that tracks scroll. The app passes the tree, pages, and versions.
 */
export declare function DocsSidebar({ brand, label, groups, versions, version: versionProp, defaultVersion, onVersionChange, latestNote, activeId, defaultActiveId, onActiveIdChange, pageUrl, searchHint, defaultCollapsed, onCollapsedChange, className, }: DocsSidebarProps): import("react").JSX.Element;
