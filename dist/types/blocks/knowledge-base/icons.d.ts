import type { SVGProps } from "react";
import type { SourceKind } from "./types";
type IconProps = SVGProps<SVGSVGElement>;
export declare const SlidersIcon: (props: IconProps) => import("react").JSX.Element;
export declare const PlusIcon: (props: IconProps) => import("react").JSX.Element;
export declare const ChevronDownIcon: (props: IconProps) => import("react").JSX.Element;
export declare const FileTextIcon: (props: IconProps) => import("react").JSX.Element;
export declare const FileIcon: (props: IconProps) => import("react").JSX.Element;
export declare const GlobeIcon: (props: IconProps) => import("react").JSX.Element;
export declare const CheckIcon: (props: IconProps) => import("react").JSX.Element;
export declare const AlertIcon: (props: IconProps) => import("react").JSX.Element;
export declare const UploadIcon: (props: IconProps) => import("react").JSX.Element;
export declare const SearchIcon: (props: IconProps) => import("react").JSX.Element;
export declare const XIcon: (props: IconProps) => import("react").JSX.Element;
export declare const CornerDownLeftIcon: (props: IconProps) => import("react").JSX.Element;
export declare const ArrowUpIcon: (props: IconProps) => import("react").JSX.Element;
export declare const ArrowDownIcon: (props: IconProps) => import("react").JSX.Element;
export declare const CopyIcon: (props: IconProps) => import("react").JSX.Element;
export declare function NotionIcon(props: IconProps): import("react").JSX.Element;
export declare function DriveIcon(props: IconProps): import("react").JSX.Element;
/** The mark that stands for a source kind in rows, suggestions and results. */
export declare function KindIcon({ kind, ...props }: IconProps & {
    kind: SourceKind;
}): import("react").JSX.Element;
export {};
