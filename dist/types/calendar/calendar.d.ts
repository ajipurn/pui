import { type DayOptions } from "../lib/day-grid";
import "../lib/pui-foundation.css";
export { addDays, addMonths, sameDay, startOfDay } from "../lib/dates";
export { useToday } from "../lib/use-today";
export type CalendarDateMatcher = NonNullable<DayOptions["disabledDates"]>;
export interface CalendarProps extends DayOptions {
    value?: Date;
    onChange?: (date: Date) => void;
    month?: Date;
    onMonthChange?: (month: Date) => void;
    className?: string;
    showToday?: boolean;
}
export declare function Calendar({ value, onChange, month, onMonthChange, className, ...props }: CalendarProps): import("react").JSX.Element;
