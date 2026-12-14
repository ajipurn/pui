import { IconAlertCircle, IconCheck, IconUserMinus, IconX } from "@tabler/icons-react";

/* Tabler icons at the size and stroke each slot draws them, hidden from assistive tech. */

export const Check = ({ size = 16 }: { size?: number }) => <IconCheck size={size} aria-hidden="true" />;

export const X = ({ size }: { size: number }) => <IconX size={size} aria-hidden="true" />;

export const UserMinus = () => <IconUserMinus size={16} strokeWidth={1.75} aria-hidden="true" />;

export const CircleAlert = () => <IconAlertCircle size={14} strokeWidth={1.75} aria-hidden="true" />;
