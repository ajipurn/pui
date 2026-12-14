import type { SVGProps } from "react";

type Shape = [tag: "path" | "circle" | "rect" | "line" | "polyline", attrs: Record<string, string>];

// Lucide icon geometry (ISC), drawn at 24 units with a 1.75 stroke like the original.
const ICONS = {
  "search": [["path", {"d": "m21 21-4.34-4.34"}], ["circle", {"cx": "11", "cy": "11", "r": "8"}]],
  "rotate-ccw": [["path", {"d": "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}], ["path", {"d": "M3 3v5h5"}]],
  "undo-2": [["path", {"d": "M9 14 4 9l5-5"}], ["path", {"d": "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]],
  "redo-2": [["path", {"d": "m15 14 5-5-5-5"}], ["path", {"d": "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]],
  "list-filter": [["path", {"d": "M2 5h20"}], ["path", {"d": "M6 12h12"}], ["path", {"d": "M9 19h6"}]],
  "columns-3": [["rect", {"width": "18", "height": "18", "x": "3", "y": "3", "rx": "2"}], ["path", {"d": "M9 3v18"}], ["path", {"d": "M15 3v18"}]],
  "rows-3": [["rect", {"width": "18", "height": "18", "x": "3", "y": "3", "rx": "2"}], ["path", {"d": "M21 9H3"}], ["path", {"d": "M21 15H3"}]],
  "rows-4": [["rect", {"width": "18", "height": "18", "x": "3", "y": "3", "rx": "2"}], ["path", {"d": "M21 7.5H3"}], ["path", {"d": "M21 12H3"}], ["path", {"d": "M21 16.5H3"}]],
  "rows-2": [["rect", {"width": "18", "height": "18", "x": "3", "y": "3", "rx": "2"}], ["path", {"d": "M3 12h18"}]],
  "download": [["path", {"d": "M12 15V3"}], ["path", {"d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}], ["path", {"d": "m7 10 5 5 5-5"}]],
  "check": [["path", {"d": "M20 6 9 17l-5-5"}]],
  "arrow-up": [["path", {"d": "m5 12 7-7 7 7"}], ["path", {"d": "M12 19V5"}]],
  "chevron-down": [["path", {"d": "m6 9 6 6 6-6"}]],
  "chevron-right": [["path", {"d": "m9 18 6-6-6-6"}]],
  "chevron-left": [["path", {"d": "m15 18-6-6 6-6"}]],
  "x": [["path", {"d": "M18 6 6 18"}], ["path", {"d": "m6 6 12 12"}]],
  "copy": [["rect", {"width": "14", "height": "14", "x": "8", "y": "8", "rx": "2", "ry": "2"}], ["path", {"d": "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],
  "trash": [["path", {"d": "M10 11v6"}], ["path", {"d": "M14 11v6"}], ["path", {"d": "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}], ["path", {"d": "M3 6h18"}], ["path", {"d": "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],
  "minus": [["path", {"d": "M5 12h14"}]],
  "pin": [["path", {"d": "M12 17v5"}], ["path", {"d": "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]],
  "pin-off": [["path", {"d": "M12 17v5"}], ["path", {"d": "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"}], ["path", {"d": "m2 2 20 20"}], ["path", {"d": "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"}]],
  "eye-off": [["path", {"d": "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}], ["path", {"d": "M14.084 14.158a3 3 0 0 1-4.242-4.242"}], ["path", {"d": "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}], ["path", {"d": "m2 2 20 20"}]],
  "eye": [["path", {"d": "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}], ["circle", {"cx": "12", "cy": "12", "r": "3"}]],
  "group": [["path", {"d": "M3 7V5c0-1.1.9-2 2-2h2"}], ["path", {"d": "M17 3h2c1.1 0 2 .9 2 2v2"}], ["path", {"d": "M21 17v2c0 1.1-.9 2-2 2h-2"}], ["path", {"d": "M7 21H5c-1.1 0-2-.9-2-2v-2"}], ["rect", {"width": "7", "height": "5", "x": "7", "y": "7", "rx": "1"}], ["rect", {"width": "7", "height": "5", "x": "10", "y": "12", "rx": "1"}]],
  "arrow-up-narrow-wide": [["path", {"d": "m3 8 4-4 4 4"}], ["path", {"d": "M7 4v16"}], ["path", {"d": "M11 12h4"}], ["path", {"d": "M11 16h7"}], ["path", {"d": "M11 20h10"}]],
  "arrow-down-wide-narrow": [["path", {"d": "m3 16 4 4 4-4"}], ["path", {"d": "M7 20V4"}], ["path", {"d": "M11 4h10"}], ["path", {"d": "M11 8h7"}], ["path", {"d": "M11 12h4"}]],
  "file-text": [["path", {"d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}], ["path", {"d": "M14 2v5a1 1 0 0 0 1 1h5"}], ["path", {"d": "M10 9H8"}], ["path", {"d": "M16 13H8"}], ["path", {"d": "M16 17H8"}]],
  "file-spreadsheet": [["path", {"d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}], ["path", {"d": "M14 2v5a1 1 0 0 0 1 1h5"}], ["path", {"d": "M8 13h2"}], ["path", {"d": "M14 13h2"}], ["path", {"d": "M8 17h2"}], ["path", {"d": "M14 17h2"}]],
  "chevrons-up-down": [["path", {"d": "m7 15 5 5 5-5"}], ["path", {"d": "m7 9 5-5 5 5"}]],
  "chevrons-down-up": [["path", {"d": "m7 20 5-5 5 5"}], ["path", {"d": "m7 4 5 5 5-5"}]],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 16, strokeWidth, ...rest }: { name: IconName; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth ?? "var(--pui-icon-stroke, 2)"}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {(ICONS[name] as Shape[]).map(([Tag, attrs], i) => (
        <Tag key={i} {...attrs} />
      ))}
    </svg>
  );
}
