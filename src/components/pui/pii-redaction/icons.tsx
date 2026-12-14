// Tabler icons at the theme's icon stroke, and the status spinner. All decorative.
import {
  IconAlertCircle,
  IconAt,
  IconCircleCheck,
  IconCreditCard,
  IconPhone,
  IconRobotFace,
  IconRotate,
  IconSend,
  IconShieldCheck,
  IconSquare,
  IconTextScan2,
  IconUser,
  type IconProps,
  type TablerIcon,
} from "@tabler/icons-react";
import type { SVGProps } from "react";

const icon = (Glyph: TablerIcon, size = 16) => (p: IconProps) => <Glyph size={size} strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" {...p} />;

export const UserRoundIcon = icon(IconUser, 14);
export const AtSignIcon = icon(IconAt, 14);
export const PhoneIcon = icon(IconPhone, 14);
export const CreditCardIcon = icon(IconCreditCard, 14);
export const ShieldCheckIcon = icon(IconShieldCheck);
export const ScanTextIcon = icon(IconTextScan2);
export const CircleCheckIcon = icon(IconCircleCheck);
export const CircleAlertIcon = icon(IconAlertCircle);
export const SendIcon = icon(IconSend);
export const RotateCcwIcon = icon(IconRotate);
/** Stands in for a model without a mark of its own. */
export const BotIcon = icon(IconRobotFace);

export const SquareIcon = (p: IconProps) => <IconSquare size={12} fill="currentColor" strokeWidth={2} aria-hidden="true" {...p} />;

/** The status spinner: a faint ring with a quarter arc that turns. */
export const Spinner = (p: SVGProps<SVGSVGElement>) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...p}>
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.75" />
    <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);
