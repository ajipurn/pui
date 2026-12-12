import type { SVGProps } from "react";
declare const ICONS: {
    search: (["path", {
        d: string;
    }] | ["circle", {
        cx: string;
        cy: string;
        r: string;
    }])[];
    "rotate-ccw": ["path", {
        d: string;
    }][];
    "undo-2": ["path", {
        d: string;
    }][];
    "redo-2": ["path", {
        d: string;
    }][];
    "list-filter": ["path", {
        d: string;
    }][];
    "columns-3": (["rect", {
        width: string;
        height: string;
        x: string;
        y: string;
        rx: string;
    }] | ["path", {
        d: string;
    }])[];
    "rows-3": (["rect", {
        width: string;
        height: string;
        x: string;
        y: string;
        rx: string;
    }] | ["path", {
        d: string;
    }])[];
    "rows-4": (["rect", {
        width: string;
        height: string;
        x: string;
        y: string;
        rx: string;
    }] | ["path", {
        d: string;
    }])[];
    "rows-2": (["rect", {
        width: string;
        height: string;
        x: string;
        y: string;
        rx: string;
    }] | ["path", {
        d: string;
    }])[];
    download: ["path", {
        d: string;
    }][];
    check: ["path", {
        d: string;
    }][];
    "arrow-up": ["path", {
        d: string;
    }][];
    "chevron-down": ["path", {
        d: string;
    }][];
    "chevron-right": ["path", {
        d: string;
    }][];
    "chevron-left": ["path", {
        d: string;
    }][];
    x: ["path", {
        d: string;
    }][];
    copy: (["rect", {
        width: string;
        height: string;
        x: string;
        y: string;
        rx: string;
        ry: string;
    }] | ["path", {
        d: string;
    }])[];
    trash: ["path", {
        d: string;
    }][];
    minus: ["path", {
        d: string;
    }][];
    pin: ["path", {
        d: string;
    }][];
    "pin-off": ["path", {
        d: string;
    }][];
    "eye-off": ["path", {
        d: string;
    }][];
    eye: (["path", {
        d: string;
    }] | ["circle", {
        cx: string;
        cy: string;
        r: string;
    }])[];
    group: (["path", {
        d: string;
    }] | ["rect", {
        width: string;
        height: string;
        x: string;
        y: string;
        rx: string;
    }])[];
    "arrow-up-narrow-wide": ["path", {
        d: string;
    }][];
    "arrow-down-wide-narrow": ["path", {
        d: string;
    }][];
    "file-text": ["path", {
        d: string;
    }][];
    "file-spreadsheet": ["path", {
        d: string;
    }][];
    "chevrons-up-down": ["path", {
        d: string;
    }][];
    "chevrons-down-up": ["path", {
        d: string;
    }][];
};
export type IconName = keyof typeof ICONS;
export declare function Icon({ name, size, strokeWidth, ...rest }: {
    name: IconName;
    size?: number;
    strokeWidth?: number;
} & SVGProps<SVGSVGElement>): import("react").JSX.Element;
export {};
