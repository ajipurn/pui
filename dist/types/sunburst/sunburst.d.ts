import "../lib/pui-foundation.css";
export interface SunburstNode {
    id: string;
    label: string;
    value?: number;
    children?: SunburstNode[];
}
export interface SunburstProps {
    data: SunburstNode;
    label: string;
    formatValue?: (value: number) => string;
    depth?: number;
    size?: number;
    focus?: string;
    defaultFocus?: string;
    onFocusChange?: (id: string) => void;
    legend?: boolean;
    emptyLabel?: string;
    className?: string;
}
export declare function Sunburst({ data, label, formatValue, depth, size, focus, defaultFocus, onFocusChange, legend, emptyLabel, className, }: SunburstProps): import("react").JSX.Element;
