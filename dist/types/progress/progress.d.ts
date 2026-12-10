import "../lib/pui-foundation.css";
export interface ProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    /** pui: null is work that cannot say how far it is: the value hides and a stripe slides along the track. */
    value?: number | null;
    max?: number;
    label?: string;
    showValue?: boolean;
    /** pui: text shown instead of the counted percentage and read as aria-valuetext, such as "21 of 50". */
    valueLabel?: string;
}
export declare function Progress({ value, max, label, showValue, valueLabel, className, ...props }: ProgressProps): import("react").JSX.Element;
export default Progress;
