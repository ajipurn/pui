import type { SVGProps } from "react";
export type IconProps = {
    size?: number;
} & Omit<SVGProps<SVGSVGElement>, "children">;
export declare const CheckIcon: ({ size, stroke, strokeWidth, ...rest }: IconProps) => import("react").JSX.Element;
export declare const DownloadIcon: ({ size, stroke, strokeWidth, ...rest }: IconProps) => import("react").JSX.Element;
export declare const AlertTriangleIcon: ({ size, stroke, strokeWidth, ...rest }: IconProps) => import("react").JSX.Element;
