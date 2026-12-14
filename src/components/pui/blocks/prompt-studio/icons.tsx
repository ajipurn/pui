import type { SVGProps } from "react";

/* Icons drawn as the original renders them: Lucide strokes. */

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const ChevronDown = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Play = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
  </svg>
);

export const Square = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const CircleAlert = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </svg>
);

export const CompareArrows = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <circle cx="5" cy="6" r="3" />
    <path d="M12 6h5a2 2 0 0 1 2 2v7" />
    <path d="m15 9-3-3 3-3" />
    <circle cx="19" cy="18" r="3" />
    <path d="M12 18H7a2 2 0 0 1-2-2V9" />
    <path d="m9 15 3 3-3 3" />
  </svg>
);

export const ArrowUpFromLine = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="m18 9-6-6-6 6" />
    <path d="M12 3v14" />
    <path d="M5 21h14" />
  </svg>
);

export const Plus = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

export const Copy = (p: IconProps) => (
  <svg width="var(--pui-icon-md)" height="var(--pui-icon-md)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" />
  </svg>
);

export const FileOpen = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  </svg>
);

export const Trash = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);

export const Pencil = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  </svg>
);
