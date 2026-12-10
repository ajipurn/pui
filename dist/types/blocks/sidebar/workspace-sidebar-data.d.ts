import type { IconName } from "./icons";
export type Tone = "blue" | "green" | "violet" | "amber" | "coral" | "slate";
/** New projects take the next colour in this cycle. */
export declare const TONES: Tone[];
export interface Favorite {
    id: string;
    name: string;
    icon: IconName;
}
export interface Project {
    id: string;
    name: string;
    tone: Tone;
    unread?: boolean;
}
export interface Workspace {
    id: string;
    name: string;
    /** Plan name, shortened in the switcher ("Business") and spelled out in the menu ("Business plan"). */
    plan: string;
    members: string;
    logo: {
        kind: "wind";
        color: string;
    } | {
        kind: "leaf";
        color: string;
    } | {
        kind: "photo";
    };
    favorites: Favorite[];
    projects: Project[];
    storage: {
        used: number;
        total: number;
    };
}
export declare const WORKSPACES: Workspace[];
/** Storage turns into a warning from this share up. */
export declare const STORAGE_WARNING = 0.9;
