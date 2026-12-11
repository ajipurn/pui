import type { ButtonHTMLAttributes } from "react";
import { type CalendarDateMatcher } from "../calendar/calendar";
import "../lib/pui-foundation.css";
export interface DatePickerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onChange"> {
    label: string;
    value?: Date;
    onChange?: (date: Date | undefined) => void;
    description?: string;
    placeholder?: string;
    minDate?: Date;
    maxDate?: Date;
    disabledDates?: CalendarDateMatcher;
    locale?: string;
    format?: Intl.DateTimeFormatOptions;
    /** Adds a Today button to the calendar header. */
    showToday?: boolean;
}
export declare function DatePicker({ label, value, onChange, description, placeholder, minDate, maxDate, disabledDates, locale, format, showToday, id, className, disabled, ...buttonProps }: DatePickerProps): import("react").JSX.Element;
