import { IconAlertCircle, IconArchive, IconCheck, IconInbox, IconLoader2, IconRotate, IconTrash } from "@tabler/icons-react";

/* Tabler icons at the size and stroke each slot draws them, hidden from assistive tech. */

export const ArchiveIcon = ({ size = 16 }: { size?: number }) => <IconArchive size={size} strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />;

export const TrashIcon = ({ size = 16 }: { size?: number }) => <IconTrash size={size} strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />;

export const CheckIcon = () => <IconCheck size={16} aria-hidden="true" />;

export const AlertIcon = () => <IconAlertCircle size={16} aria-hidden="true" />;

export const SpinnerIcon = ({ className }: { className?: string }) => <IconLoader2 size={16} className={className} aria-hidden="true" />;

export const InboxIcon = () => <IconInbox size={20} strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />;

export const RotateCcwIcon = () => <IconRotate size={14} strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />;
