import { type ButtonSize } from "../button/button";
import "../lib/pui-foundation.css";
interface PaginationBaseProps {
    page: number;
    pageCount: number;
    onPageChange: (page: number) => void;
    /** The number of items. With `pageSize`, the pager shows the range on screen, such as "41–60 of 156". */
    total?: number;
    label?: string;
    size?: ButtonSize;
    disabled?: boolean;
    className?: string;
    messages?: {
        previous?: string;
        next?: string;
        page?: (number: number) => string;
        goTo?: string;
        range?: (first: number, last: number, total: number) => string;
        pageSize?: string;
        perPage?: (size: number) => string;
    };
}
/** Rows per page appear only with both the size and its handler. The size alone sets the range. */
type PageSizeProps = {
    pageSize?: number;
    pageSizes?: never;
    onPageSizeChange?: never;
} | {
    pageSize: number;
    pageSizes?: readonly number[];
    onPageSizeChange: (size: number) => void;
};
export type PaginationProps = PaginationBaseProps & PageSizeProps;
export declare function Pagination({ page, pageCount, onPageChange, total, label, size, disabled, className, messages, pageSize, pageSizes, onPageSizeChange }: PaginationProps): import("react").JSX.Element;
export {};
