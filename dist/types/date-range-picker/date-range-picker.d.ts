import { type ButtonSize } from "../button/button";
import { type CalendarMessages } from "../lib/day-grid";
import { useToday } from "../lib/use-today";
import "../lib/pui-foundation.css";
export { useToday };
export interface DateRange {
    start: Date;
    end: Date;
}
export interface DateRangePreset {
    label: string;
    range: (today: Date) => DateRange;
}
export interface DateRangePickerProps {
    value?: DateRange | null;
    defaultValue?: DateRange | null;
    onChange?: (range: DateRange) => void;
    label?: string;
    placeholder?: string;
    presets?: readonly DateRangePreset[];
    minDate?: Date;
    maxDate?: Date;
    weekStartsOn?: 0 | 1;
    locale?: string;
    months?: "auto" | 1 | 2;
    boundary?: () => HTMLElement | null;
    /** Defaults to the trigger's parent. Use document.body to escape a transformed, clipping ancestor. */
    container?: HTMLElement | null;
    className?: string;
    size?: ButtonSize;
    disabled?: boolean;
    messages?: Partial<CalendarMessages & {
        apply: string;
        cancel: string;
        endDate: string;
    }>;
}
export declare const defaultDateRangePresets: DateRangePreset[];
export declare function DateRangePicker({ value, defaultValue, onChange, className, size, disabled, label, placeholder, locale, ...props }: DateRangePickerProps): import("react").JSX.Element;
