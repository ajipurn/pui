// Icons and marks drawn as inline SVG copied from the rendered docs page. All decorative.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const Lucide = ({ size = 16, children, ...props }: IconProps & { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const UserRoundIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </Lucide>
);
export const AtSignIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </Lucide>
);
export const PhoneIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </Lucide>
);
export const CreditCardIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
    <path d="M6 14h2" />
  </Lucide>
);
export const ShieldCheckIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </Lucide>
);
export const ScanTextIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M7 8h8" />
    <path d="M7 12h10" />
    <path d="M7 16h6" />
  </Lucide>
);
export const SquareIcon = (p: IconProps) => (
  <Lucide size={12} fill="currentColor" strokeWidth="2" {...p}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </Lucide>
);
export const CircleCheckIcon = (p: IconProps & { size?: number }) => (
  <Lucide {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9-5.5 5.5L8 12" />
  </Lucide>
);
export const CircleAlertIcon = (p: IconProps) => (
  <Lucide {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </Lucide>
);
export const SendIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
    <path d="M6 12h16" />
  </Lucide>
);
export const RotateCcwIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </Lucide>
);

/** The status spinner: a faint ring with a quarter arc that turns. */
export const Spinner = (p: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...p}>
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.75" />
    <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

/** Stands in for a model without a mark of its own. */
export const BotIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </Lucide>
);
