import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconCurrencyDollar,
  IconMessageReport,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconRotate,
  IconSwords,
  type TablerIcon,
} from "@tabler/icons-react";
import type { ReactNode, SVGProps } from "react";
import type { DealRisk, MomentType } from "./types";

type IconProps = SVGProps<SVGSVGElement>;

/** A Tabler icon at 14px with the theme's icon stroke, the size every glyph in the block uses. */
const glyph = (Icon: TablerIcon) => (p: IconProps) => <Icon size={14} strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" {...p} />;

export const DollarIcon = glyph(IconCurrencyDollar);
export const SwordsIcon = glyph(IconSwords);
export const MessageWarningIcon = glyph(IconMessageReport);
export const TriangleAlertIcon = glyph(IconAlertTriangle);
export const CircleAlertIcon = glyph(IconAlertCircle);
export const CircleCheckIcon = glyph(IconCircleCheck);
export const PlayIcon = glyph(IconPlayerPlayFilled);
export const PauseIcon = glyph(IconPlayerPauseFilled);
export const RotateCcwIcon = glyph(IconRotate);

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
