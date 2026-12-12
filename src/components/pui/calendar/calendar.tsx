"use client";

import { useState } from "react";
import { DayGrid, type DayOptions } from "../lib/day-grid";
import { addMonths, clampDay, startOfDay } from "../lib/dates";
import { useToday } from "../lib/use-today";
import "../lib/pui-foundation.css";
import s from "./calendar.module.css";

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

export function Calendar({ value, onChange, month, onMonthChange, className, ...props }: CalendarProps) {
  const today = useToday();
  const [view, setView] = useState<Date>();
  const initial = value ?? today;
  const visible = month ?? view ?? (initial && addMonths(clampDay(initial, props.minDate, props.maxDate), 0));
  const selected = value && startOfDay(value);
  return (
    <div data-slot="calendar" className={[s.calendar, className].filter(Boolean).join(" ")}>
      {visible && <DayGrid {...props} month={visible} today={today}
        selected={selected && { start: selected, end: selected }}
        onPick={(day) => onChange?.(startOfDay(day))}
        onMonthChange={(next) => { if (!month) setView(next); onMonthChange?.(next); }} />}
    </div>
  );
}
