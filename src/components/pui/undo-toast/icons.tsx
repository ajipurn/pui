import type { ReactNode, SVGProps } from "react";

/** Lucide icons, drawn inline as the original renders them. */
function Icon({ size, strokeWidth, name, children, ...rest }: { size: number; strokeWidth?: number; name: string; children: ReactNode } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth ?? "var(--pui-icon-stroke, 2)"}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`lucide lucide-${name}`}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArchiveIcon = ({ size = 16 }: { size?: number }) => (
  <Icon size={size} name="archive">
    <rect width="20" height="5" x="2" y="3" rx="1" />
    <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
    <path d="M10 12h4" />
  </Icon>
);

export const TrashIcon = ({ size = 16 }: { size?: number }) => (
  <Icon size={size} name="trash lucide-trash-2">
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </Icon>
);

export const CheckIcon = () => (
  <Icon size={16} strokeWidth={2} name="check">
    <path d="M20 6 9 17l-5-5" />
  </Icon>
);

export const AlertIcon = () => (
  <Icon size={16} strokeWidth={2} name="circle-alert">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </Icon>
);

export const SpinnerIcon = ({ className }: { className?: string }) => (
  <Icon size={16} strokeWidth={2} name="loader-circle" className={`lucide lucide-loader-circle${className ? ` ${className}` : ""}`}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </Icon>
);

export const InboxIcon = () => (
  <Icon size={20} name="inbox">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </Icon>
);

export const RotateCcwIcon = () => (
  <Icon size={14} name="rotate-ccw">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </Icon>
);
