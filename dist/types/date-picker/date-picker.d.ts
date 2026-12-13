import { type ComponentPropsWithRef } from "react";
import { type ControlSize } from "../lib/field";
import type { DayOptions, CalendarMessages } from "../lib/day-grid";
import "../lib/pui-foundation.css";
export interface DatePickerProps extends Omit<ComponentPropsWithRef<"button">, "value" | "onChange" | "defaultValue">, DayOptions {
    label: string;
    value?: Date;
    onChange?: (date: Date | undefined) => void;
    description?: string;
    placeholder?: string;
    format?: Intl.DateTimeFormatOptions;
    showToday?: boolean;
    size?: ControlSize;
    hideLabel?: boolean;
    error?: string;
    rootClassName?: string;
    container?: HTMLElement | null;
    messages?: Partial<CalendarMessages & {
        clear: string;
        cancel: string;
    }>;
}
export declare function DatePicker({ label, value, onChange, description, placeholder, minDate, maxDate, disabledDates, locale, format, showToday, weekStartsOn, id, className, size, hideLabel, error, rootClassName, messages, container, ...props }: DatePickerProps): import("react").JSX.Element;
