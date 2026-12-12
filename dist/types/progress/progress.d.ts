import type { ComponentPropsWithRef } from "react";
import "../lib/pui-foundation.css";
export interface ProgressProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    value?: number | null;
    max?: number;
    label?: string;
    showValue?: boolean;
    valueLabel?: string;
}
export declare function Progress({ value, max, label, showValue, valueLabel, className, ...props }: ProgressProps): import("react").JSX.Element;
export default Progress;
