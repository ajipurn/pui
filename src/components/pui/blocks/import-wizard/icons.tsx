import {
  IconAlertCircle,
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconDownload,
  IconFileSpreadsheet,
  IconRotate,
  IconUpload,
  IconWand,
  IconX,
} from "@tabler/icons-react";

/** Tabler icons. `stroke` is the stroke width, as Tabler reads it, and defaults to 2. */
type P = { size?: number; className?: string; stroke?: number };

export const UploadIcon = ({ size = 20, ...p }: P) => <IconUpload size={size} aria-hidden="true" {...p} />;
export const SheetIcon = ({ size = 15, ...p }: P) => <IconFileSpreadsheet size={size} aria-hidden="true" {...p} />;
export const ArrowRightIcon = ({ size = 15, ...p }: P) => <IconArrowRight size={size} aria-hidden="true" {...p} />;
export const ArrowLeftIcon = ({ size = 15, ...p }: P) => <IconArrowLeft size={size} aria-hidden="true" {...p} />;
export const XIcon = ({ size = 16, ...p }: P) => <IconX size={size} aria-hidden="true" {...p} />;
export const CheckIcon = ({ size = 13, ...p }: P) => <IconCheck size={size} aria-hidden="true" {...p} />;
export const AlertIcon = ({ size = 13, ...p }: P) => <IconAlertCircle size={size} aria-hidden="true" {...p} />;
export const WandIcon = ({ size = 14, ...p }: P) => <IconWand size={size} aria-hidden="true" {...p} />;
export const DownloadIcon = ({ size = 15, ...p }: P) => <IconDownload size={size} aria-hidden="true" {...p} />;
export const RestartIcon = ({ size = 15, ...p }: P) => <IconRotate size={size} aria-hidden="true" {...p} />;
