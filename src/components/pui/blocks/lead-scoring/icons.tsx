import {
  IconAlertCircle, IconBriefcase, IconCalendarCheck, IconCheck, IconChevronDown, IconCode, IconEye, IconFileText, IconKey,
  IconMail, IconRotate, IconStar, IconUsers, type TablerIcon,
} from "@tabler/icons-react";
import type { LeadSignalKind } from "./model";

/* Tabler icons at the size each slot draws them, hidden from assistive tech. */

export const RotateIcon = () => <IconRotate size={16} aria-hidden="true" />;

export const ChevronIcon = ({ className }: { className?: string }) => (
  <IconChevronDown size={16} className={className} aria-hidden="true" />
);

export const CheckIcon = () => <IconCheck size={14} aria-hidden="true" />;

export const AlertIcon = () => <IconAlertCircle size={14} aria-hidden="true" />;

const SIGNAL_ICONS: Record<LeadSignalKind, TablerIcon> = {
  pricing: IconEye,
  team: IconUsers,
  hiring: IconBriefcase,
  email: IconMail,
  demo: IconCalendarCheck,
  stack: IconCode,
  docs: IconFileText,
  repo: IconStar,
  security: IconKey,
};

export const SignalIcon = ({ kind }: { kind: LeadSignalKind }) => {
  const Glyph = SIGNAL_ICONS[kind];
  return <Glyph size={14} aria-hidden="true" />;
};
