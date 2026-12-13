import { type IconName } from "./icons";
import { type AccountOption, type MetricsUser, type Realtime, type SavedView, type Section, type Site } from "./model";
export declare const NAV: {
    section: Section;
    label: string;
    icon: IconName;
}[];
interface Props {
    sites: Site[];
    site: Site;
    onSite: (id: string) => void;
    section: Section;
    onSection: (s: Section) => void;
    goalCount: number;
    views: SavedView[];
    currentView: string | undefined;
    onOpenView: (view: SavedView) => void;
    onSaveView?: () => void;
    collapsed: boolean;
    onCollapse: (c: boolean) => void;
    realtime?: Realtime;
    user: MetricsUser;
    accountOptions: AccountOption[];
    onAccountOption?: (id: string, checked: boolean) => void;
}
export declare function Sidebar({ sites, site, onSite, section, onSection, goalCount, views, currentView, onOpenView, onSaveView, collapsed, onCollapse, realtime, user, accountOptions, onAccountOption }: Props): import("react").JSX.Element;
export {};
