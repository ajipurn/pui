import type { SVGProps } from "react";
import type { SourceKind } from "./model";
type IconProps = SVGProps<SVGSVGElement>;
export declare const SlidersIcon: (p: IconProps) => import("react").JSX.Element;
export declare const PlusIcon: (p: IconProps) => import("react").JSX.Element;
export declare const ChevronDownIcon: (p: IconProps) => import("react").JSX.Element;
export declare const FileTextIcon: (p: IconProps) => import("react").JSX.Element;
export declare const FileIcon: (p: IconProps) => import("react").JSX.Element;
export declare const GlobeIcon: (p: IconProps) => import("react").JSX.Element;
export declare const CheckIcon: (p: IconProps) => import("react").JSX.Element;
export declare const AlertIcon: (p: IconProps) => import("react").JSX.Element;
export declare const UploadIcon: (p: IconProps) => import("react").JSX.Element;
export declare const SearchIcon: (p: IconProps) => import("react").JSX.Element;
export declare const XIcon: (p: IconProps) => import("react").JSX.Element;
export declare const CornerDownLeftIcon: (p: IconProps) => import("react").JSX.Element;
export declare const ArrowUpIcon: (p: IconProps) => import("react").JSX.Element;
export declare const ArrowDownIcon: (p: IconProps) => import("react").JSX.Element;
export declare const CopyIcon: (p: IconProps) => import("react").JSX.Element;
export declare function NotionIcon(props: IconProps): import("react").JSX.Element;
export declare function DriveIcon(props: IconProps): import("react").JSX.Element;
/** The mark that stands for a source kind in rows, suggestions and results. */
export declare function KindIcon({ kind, ...props }: IconProps & {
    kind: SourceKind;
}): import("react").JSX.Element;
export {};
