import type { ReactNode, SVGProps } from "react";
export type IconProps = {
    size?: number;
} & Omit<SVGProps<SVGSVGElement>, "children">;
/** A Lucide-style stroke icon on a 24-unit grid, drawn inline at `size` px and hidden from assistive tech. */
export declare function StrokeIcon({ size, strokeWidth, children, ...rest }: IconProps & {
    children: ReactNode;
}): import("react").JSX.Element;
export declare const CheckIcon: (props: IconProps) => import("react").JSX.Element;
export declare const DownloadIcon: (props: IconProps) => import("react").JSX.Element;
export declare const AlertTriangleIcon: (props: IconProps) => import("react").JSX.Element;
