import type { MouseEvent } from "react";
import "../lib/pui-foundation.css";
export interface BreadcrumbItem {
    label: string;
    href?: string;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
}
export interface BreadcrumbProps {
    items: BreadcrumbItem[];
    ariaLabel?: string;
    className?: string;
}
export declare function Breadcrumb({ items, ariaLabel, className }: BreadcrumbProps): import("react").JSX.Element | null;
