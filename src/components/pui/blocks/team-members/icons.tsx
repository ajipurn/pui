import type { ReactNode } from "react";

/** Lucide icons as rendered by the original (24-unit viewBox, round caps). */
type IconProps = { size: number; stroke?: number };

const Svg = ({ size, stroke = 2, children }: IconProps & { children: ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const ChevronDown = () => (
  <Svg size={14} stroke={1.75}>
    <path d="m6 9 6 6 6-6" />
  </Svg>
);

export const Check = ({ size = 16 }: { size?: number }) => (
  <Svg size={size}>
    <path d="M20 6 9 17l-5-5" />
  </Svg>
);

export const X = ({ size }: { size: number }) => (
  <Svg size={size}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Svg>
);

export const UserMinus = () => (
  <Svg size={16} stroke={1.75}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="22" x2="16" y1="11" y2="11" />
  </Svg>
);

export const Search = () => (
  <Svg size={18}>
    <path d="m21 21-4.34-4.34" />
    <circle cx="11" cy="11" r="8" />
  </Svg>
);

export const CircleAlert = () => (
  <Svg size={14} stroke={1.75}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </Svg>
);
