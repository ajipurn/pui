export interface DayOptions {
    locale?: string;
    weekStartsOn?: 0 | 1;
    minDate?: Date;
    maxDate?: Date;
    disabledDates?: (day: Date) => boolean;
    messages?: Partial<CalendarMessages>;
}
export interface CalendarMessages {
    previousMonth: string;
    nextMonth: string;
    today: string;
    chooseMonth: string;
    chooseYear: string;
    previousYear: string;
    nextYear: string;
    previousDecade: string;
    nextDecade: string;
}
interface GridProps extends DayOptions {
    month: Date;
    today?: Date;
    count?: 1 | 2;
    showToday?: boolean;
    selected?: {
        start: Date;
        end: Date;
    };
    onPick: (day: Date) => void;
    onMonthChange: (month: Date) => void;
    onPreview?: (day?: Date) => void;
}
export declare function DayGrid({ month, count, locale, weekStartsOn, today, minDate, maxDate, disabledDates, selected, onPick, onMonthChange, showToday, onPreview, messages, }: GridProps): import("react").JSX.Element;
export {};
