/** Line icons drawn on a 24px grid, copied from the rendered screen. */
declare const LINE: {
    panelLeft: import("react").JSX.Element;
    chevronDown: import("react").JSX.Element;
    chevronRight: import("react").JSX.Element;
    chevronsUpDown: import("react").JSX.Element;
    search: import("react").JSX.Element;
    layoutDashboard: import("react").JSX.Element;
    fileText: import("react").JSX.Element;
    signpost: import("react").JSX.Element;
    mapPin: import("react").JSX.Element;
    monitorSmartphone: import("react").JSX.Element;
    target: import("react").JSX.Element;
    bookmark: import("react").JSX.Element;
    plus: import("react").JSX.Element;
    calendarRange: import("react").JSX.Element;
    calendarDays: import("react").JSX.Element;
    activity: import("react").JSX.Element;
    menu: import("react").JSX.Element;
    download: import("react").JSX.Element;
    listFilter: import("react").JSX.Element;
    arrowUpRight: import("react").JSX.Element;
    arrowDownRight: import("react").JSX.Element;
    arrowDown: import("react").JSX.Element;
    link2: import("react").JSX.Element;
    globe: import("react").JSX.Element;
    check: import("react").JSX.Element;
    mail: import("react").JSX.Element;
    shieldCheck: import("react").JSX.Element;
    x: import("react").JSX.Element;
    copy: import("react").JSX.Element;
    rotateCcw: import("react").JSX.Element;
};
export type IconName = keyof typeof LINE;
export declare function Icon({ name, size, stroke, className }: {
    name: IconName;
    size?: number;
    stroke?: number;
    className?: string;
}): import("react").JSX.Element;
/** A referrer's mark: its brand logo in brand colour, a link for direct traffic, a globe otherwise. */
export declare function SourceLogo({ id, size, logoClass, mutedClass }: {
    id: string;
    size?: number;
    logoClass: string;
    mutedClass: string;
}): import("react").JSX.Element;
/** Halden's wedge mark, shared by every site in the workspace switcher. */
export declare function WedgeMark(): import("react").JSX.Element;
export {};
