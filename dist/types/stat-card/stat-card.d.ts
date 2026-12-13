import type { HTMLAttributes, ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface StatCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    /** Drawn before the label: an icon or a status dot. */
    icon?: ReactNode;
    label: ReactNode;
    /** A number rolls to each new value like an odometer; any other node renders as is. */
    value: ReactNode | number;
    /** Bar heights from 0 to 1, oldest first. The newest bar is drawn solid. */
    bars?: readonly number[];
    /** Labels under the bars: the start, then the end. */
    axis?: readonly [ReactNode, ReactNode];
}
export declare function StatCard({ icon, label, value, bars, axis, className, ...props }: StatCardProps): import("react").JSX.Element;
