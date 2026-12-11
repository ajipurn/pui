import { type ReactNode } from "react";
import "../lib/pui-foundation.css";
/** pui: `V` is the value type, such as a union of string literals; it defaults to `string`. */
export interface Segment<V extends string = string> {
    value: V;
    label: string;
    /** Optional content after the label, such as a badge. */ accessory?: ReactNode;
}
export interface SegmentedControlProps<V extends string = string> {
    options: readonly Segment<V>[];
    value: V;
    onValueChange: (value: V) => void;
    label?: string;
    /** Called when the pointer or focus reaches an option, before it is chosen. Use it to start loading what that option shows. */
    onOptionIntent?: (value: V) => void;
    /** pui: the control's outer height, from the --pui-control-height scale, like a Button of the same size. Defaults to md, Arc's look. */
    size?: "xs" | "sm" | "md" | "lg";
    /** Stretch to the container's width and share it equally between the segments, like an iOS segmented control on a phone. */
    fullWidth?: boolean;
    className?: string;
}
export default function SegmentedControl<V extends string = string>({ options, value, onValueChange, label, onOptionIntent, fullWidth, size, className, }: SegmentedControlProps<V>): import("react").JSX.Element;
export { SegmentedControl };
