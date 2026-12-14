import type { ReactNode, SVGProps } from "react";
import type { DealRisk, MomentType } from "./types";

type IconProps = SVGProps<SVGSVGElement>;

/** A 24px-grid stroke icon at 14px, the size every glyph in the block uses. */
function Stroke({ children, fill = "none", ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="var(--pui-icon-stroke, 2)"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const DollarIcon = (p: IconProps) => (
  <Stroke {...p}>
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </Stroke>
);

export const SwordsIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m13 19 6-6" />
    <path d="M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5" />
    <path d="m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586" />
    <path d="m16 16 4 4" />
    <path d="m19 21 2-2" />
    <path d="m5 14 4 4" />
    <path d="m5 21-2-2" />
    <path d="M7.5 16.5 4 20" />
  </Stroke>
);

export const MessageWarningIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M12 15h.01" />
    <path d="M12 7v4" />
  </Stroke>
);

export const TriangleAlertIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </Stroke>
);

export const CircleAlertIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </Stroke>
);

export const CircleCheckIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9-5.5 5.5L8 12" />
  </Stroke>
);

export const PlayIcon = (p: IconProps) => (
  <Stroke fill="currentColor" {...p}>
    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
  </Stroke>
);

export const PauseIcon = (p: IconProps) => (
  <Stroke fill="currentColor" {...p}>
    <rect x="14" y="3" width="5" height="18" rx="1" />
    <rect x="5" y="3" width="5" height="18" rx="1" />
  </Stroke>
);

export const RotateCcwIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </Stroke>
);

export const Spinner = (p: IconProps) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...p}>
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" />
    <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const MOMENT_ICON: Record<MomentType, (p: IconProps) => ReactNode> = {
  pricing: DollarIcon,
  competitor: SwordsIcon,
  objection: MessageWarningIcon,
};

export const RISK_ICON: Record<DealRisk, (p: IconProps) => ReactNode> = {
  high: TriangleAlertIcon,
  medium: CircleAlertIcon,
  low: CircleCheckIcon,
};
