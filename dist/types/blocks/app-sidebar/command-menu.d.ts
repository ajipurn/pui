import { type ReactNode, type RefObject } from "react";
export interface CommandEntry {
    key: string;
    group: "Go to" | "Projects" | "Actions";
    label: string;
    icon: ReactNode;
    /** A shortcut shown at the end of the row. */
    kbd?: string;
    run: () => void;
}
interface CommandMenuProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    entries: readonly CommandEntry[];
    /** Called with the typed name when the user picks "Create project". */
    onCreate: (name: string) => void;
    /** The element that had focus when the menu opened; focus goes back to it on close, or stays put when it was the page. */
    opener: RefObject<Element | null>;
}
/** A search box over every page, project and action. Typing filters by substring and always offers to create a project. */
export declare function CommandMenu({ open, onOpenChange, entries, onCreate, opener }: CommandMenuProps): import("react").JSX.Element;
export {};
