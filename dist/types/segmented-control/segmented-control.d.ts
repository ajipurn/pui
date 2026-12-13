import { type ReactNode } from "react";
import type { ControlSize } from "../lib/field";
import "../lib/pui-foundation.css";
export interface Segment<V extends string = string> {
    value: V;
    label: string;
    accessory?: ReactNode;
    disabled?: boolean;
}
export interface SegmentedControlProps<V extends string = string> {
    options: readonly Segment<V>[];
    value: V;
    onValueChange: (value: V) => void;
    label?: string;
    onOptionIntent?: (value: V) => void;
    size?: ControlSize;
    fullWidth?: boolean;
    className?: string;
}
export declare function SegmentedControl<V extends string = string>({ options, value, onValueChange, label, onOptionIntent, size, fullWidth, className, }: SegmentedControlProps<V>): import("react").JSX.Element;
export default SegmentedControl;
