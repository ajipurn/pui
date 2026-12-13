/** Calendar arithmetic uses local civil days, including across daylight-saving changes. */
export declare function startOfDay(value: Date): Date;
export declare function addDays(value: Date, days: number): Date;
/** First day of the target month, matching the public Calendar helper. */
export declare function addMonths(value: Date, months: number): Date;
export declare function sameDay(a?: Date, b?: Date): boolean;
export declare function moveMonth(day: Date, months: number): Date;
export declare function clampDay(value: Date, min?: Date, max?: Date): Date;
export declare function ordered(a: Date, b: Date): {
    start: Date;
    end: Date;
};
export declare function dateFormatter(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat;
