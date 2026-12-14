import type { SVGProps } from "react";
import {
  IconArrowBackUp, IconArrowForwardUp, IconArrowUp, IconBaselineDensityLarge, IconBaselineDensityMedium,
  IconBaselineDensitySmall, IconCheck, IconChevronDown, IconChevronLeft, IconChevronRight, IconColumns3, IconCopy,
  IconDownload, IconEyeOff, IconFileSpreadsheet, IconFileText, IconFilter, IconFold, IconListTree, IconMinus, IconPin,
  IconPinOff, IconRotate, IconSearch, IconSelector, IconSortAscending, IconSortDescending, IconTrash, IconX,
  type TablerIcon,
} from "@tabler/icons-react";

// Tabler icons under the names the grid asks for, drawn with the theme's icon stroke.
const ICONS = {
  "search": IconSearch,
  "rotate-ccw": IconRotate,
  "undo-2": IconArrowBackUp,
  "redo-2": IconArrowForwardUp,
  "list-filter": IconFilter,
  "columns-3": IconColumns3,
  "rows-3": IconBaselineDensityMedium,
  "rows-4": IconBaselineDensitySmall,
  "rows-2": IconBaselineDensityLarge,
  "download": IconDownload,
  "check": IconCheck,
  "arrow-up": IconArrowUp,
  "chevron-down": IconChevronDown,
  "chevron-right": IconChevronRight,
  "chevron-left": IconChevronLeft,
  "x": IconX,
  "copy": IconCopy,
  "trash": IconTrash,
  "minus": IconMinus,
  "pin": IconPin,
  "pin-off": IconPinOff,
  "eye-off": IconEyeOff,
  "group": IconListTree,
  "arrow-up-narrow-wide": IconSortAscending,
  "arrow-down-wide-narrow": IconSortDescending,
  "file-text": IconFileText,
  "file-spreadsheet": IconFileSpreadsheet,
  "chevrons-up-down": IconSelector,
  "chevrons-down-up": IconFold,
} satisfies Record<string, TablerIcon>;

export type IconName = keyof typeof ICONS;

// No `stroke`: Tabler reads it as the stroke width, not the SVG colour.
export function Icon({ name, size = 16, strokeWidth, ...rest }: { name: IconName; size?: number; strokeWidth?: number } & Omit<SVGProps<SVGSVGElement>, "stroke">) {
  const Glyph = ICONS[name];
  return <Glyph size={size} strokeWidth={strokeWidth ?? "var(--pui-icon-stroke, 2)"} aria-hidden="true" {...rest} />;
}
