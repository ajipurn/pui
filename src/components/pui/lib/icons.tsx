import type { SVGProps } from "react";
import { IconAlertTriangle, IconCheck, IconDownload, type TablerIcon } from "@tabler/icons-react";

export type IconProps = { size?: number } & Omit<SVGProps<SVGSVGElement>, "children">;

// Tabler reads `stroke` as the stroke width, so IconProps' `stroke`, the SVG colour, goes in as `color`.
const tabler = (Glyph: TablerIcon) => ({ size = 16, stroke, strokeWidth = "var(--pui-icon-stroke, 2)", ...rest }: IconProps) => (
  <Glyph data-pui-icon="" size={size} color={stroke} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />
);

export const CheckIcon = tabler(IconCheck);
export const DownloadIcon = tabler(IconDownload);
export const AlertTriangleIcon = tabler(IconAlertTriangle);
