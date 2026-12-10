import { type IconName } from "./icons";
import { type SiteId } from "./metrics-dashboard-data";
export type View = "overview" | "pages" | "sources" | "locations" | "devices" | "goals";
export declare const NAV: {
    view: View;
    label: string;
    icon: IconName;
    count?: string;
}[];
export interface SavedView {
    id: string;
    label: string;
    glyph: "calendar" | "page" | "google" | "pin";
    meta: string;
    aria: string;
}
interface Props {
    siteId: SiteId;
    onSite: (id: SiteId) => void;
    view: View;
    onView: (v: View) => void;
    views: SavedView[];
    currentView: string | null;
    onOpenView: (id: string) => void;
    onSaveView: () => void;
    collapsed: boolean;
    onCollapse: (c: boolean) => void;
    reduced: boolean;
}
export declare function Sidebar({ siteId, onSite, view, onView, views, currentView, onOpenView, onSaveView, collapsed, onCollapse, reduced }: Props): import("react").JSX.Element;
export {};
