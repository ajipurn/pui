import {
  IconAlertCircle,
  IconCheck,
  IconCircleCheck,
  IconCircleDashed,
  IconCopy,
  IconEye,
  IconEyeOff,
  IconPlus,
  IconRefresh,
  IconTrash,
  type TablerIcon,
} from "@tabler/icons-react";

/** Tabler icons at stroke 2, hidden from assistive tech. CSS sizes each slot, and sets a lighter stroke where a part needs one. */
const icon = (Glyph: TablerIcon) => ({ className }: { className?: string }) => <Glyph className={className} aria-hidden="true" />;

export const Plus = icon(IconPlus);
export const CircleCheck = icon(IconCircleCheck);
export const CircleAlert = icon(IconAlertCircle);
export const CircleDashed = icon(IconCircleDashed);
export const Eye = icon(IconEye);
export const EyeOff = icon(IconEyeOff);
export const Copy = icon(IconCopy);
export const Check = icon(IconCheck);
export const RefreshCw = icon(IconRefresh);
export const Trash = icon(IconTrash);
