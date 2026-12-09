import type { ReactNode } from "react";

/** Lucide-style stroke icons, drawn as the original renders them. */
function Icon({ size, stroke, className, children }: { size: number; stroke: number; className?: string; children: ReactNode }) {
  return (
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
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const CheckIcon = ({ size = 12, stroke = 2, className }: { size?: number; stroke?: number; className?: string }) => (
  <Icon size={size} stroke={stroke} className={className}>
    <path d="M20 6 9 17l-5-5" />
  </Icon>
);

export const AlertTriangleIcon = () => (
  <Icon size={12} stroke={2}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </Icon>
);

export const AlertCircleIcon = () => (
  <Icon size={12} stroke={2}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </Icon>
);

export const ClockIcon = () => (
  <Icon size={12} stroke={2}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6h4" />
  </Icon>
);

export const DownloadIcon = () => (
  <Icon size={16} stroke={1.75}>
    <path d="M12 15V3" />
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
  </Icon>
);
