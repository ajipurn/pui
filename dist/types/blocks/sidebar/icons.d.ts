/** Lucide glyphs, copied from the rendered original, keyed by their Lucide name. */
declare const GLYPHS: {
    house: import("react").JSX.Element;
    inbox: import("react").JSX.Element;
    folder: import("react").JSX.Element;
    "chevron-right": import("react").JSX.Element;
    route: import("react").JSX.Element;
    "flask-conical": import("react").JSX.Element;
    "file-text": import("react").JSX.Element;
    "message-square-text": import("react").JSX.Element;
    settings: import("react").JSX.Element;
    frame: import("react").JSX.Element;
    map: import("react").JSX.Element;
    "layout-grid": import("react").JSX.Element;
    "chevrons-up-down": import("react").JSX.Element;
    search: import("react").JSX.Element;
    plus: import("react").JSX.Element;
    check: import("react").JSX.Element;
    "square-pen": import("react").JSX.Element;
    star: import("react").JSX.Element;
    "clock-3": import("react").JSX.Element;
    send: import("react").JSX.Element;
    archive: import("react").JSX.Element;
    tag: import("react").JSX.Element;
    ellipsis: import("react").JSX.Element;
    "folder-input": import("react").JSX.Element;
    mail: import("react").JSX.Element;
    "shield-alert": import("react").JSX.Element;
    trash: import("react").JSX.Element;
    "undo-2": import("react").JSX.Element;
    "chevron-down": import("react").JSX.Element;
    "chevron-left": import("react").JSX.Element;
    menu: import("react").JSX.Element;
    rocket: import("react").JSX.Element;
    boxes: import("react").JSX.Element;
    "credit-card": import("react").JSX.Element;
    webhook: import("react").JSX.Element;
    code: import("react").JSX.Element;
    "table-of-contents": import("react").JSX.Element;
    copy: import("react").JSX.Element;
    "file-code-corner": import("react").JSX.Element;
    info: import("react").JSX.Element;
    x: import("react").JSX.Element;
};
export type IconName = keyof typeof GLYPHS;
interface IconProps {
    name: IconName;
    size?: number;
    strokeWidth?: number;
    className?: string;
}
export declare function Icon({ name, size, strokeWidth, className }: IconProps): import("react").JSX.Element;
/** The panel glyph on every rail toggle; its divider slides left as the panel folds. */
export declare function PanelIcon({ folded, className }: {
    folded: boolean;
    className?: string;
}): import("react").JSX.Element;
export {};
