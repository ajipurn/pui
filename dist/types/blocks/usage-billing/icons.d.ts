import type { SVGProps } from "react";
type IconProps = {
    size?: number;
} & Omit<SVGProps<SVGSVGElement>, "children">;
export declare const AlertIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export declare const CheckIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export declare const MailIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export declare const CloseIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export declare const PlusIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export declare const CardIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export declare const DownloadIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export declare const ArrowRightIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
/** Slack's four-colour mark; the off state greys it in CSS. */
export declare const SlackIcon: ({ size, ...rest }: IconProps) => import("react").JSX.Element;
export {};
