"use client";

import { isRTL } from "@ui-sdk/core";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, IconButton } from "../button/button";
import { addDays, addMonths, clampDay, dateFormatter, moveMonth, sameDay, startOfDay } from "./dates";
import { motionTokens } from "./motion-tokens";
import { useReducedMotion } from "./use-reduced-motion";
import s from "./day-grid.module.css";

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
}

interface GridProps extends DayOptions {
  month: Date;
  today?: Date;
  count?: 1 | 2;
  showToday?: boolean;
  selected?: { start: Date; end: Date };
  onPick: (day: Date) => void;
  onMonthChange: (month: Date) => void;
  onPreview?: (day?: Date) => void;
}

export function DayGrid({
  month, count = 1, locale = "en-US", weekStartsOn = 0, today, minDate, maxDate, disabledDates,
  selected, onPick, onMonthChange, showToday, onPreview, messages,
}: GridProps) {
  const grid = useRef<HTMLDivElement>(null);
  const refocus = useRef(false);
  const [cursor, setCursor] = useState<Date>();
  const first = addMonths(month, 0);
  const reduced = useReducedMotion();
  const stamp = +first;
  const previous = useRef(stamp);
  useLayoutEffect(() => {
    const step = Math.sign(stamp - previous.current);
    previous.current = stamp;
    const root = grid.current;
    if (!root || !step || reduced || !root.animate) return;
    // Keep a single live grid so keyboard focus never lands in an outgoing month.
    const direction = root.matches(":dir(rtl)") ? -step : step;
    const slides = [s.titles, s.months].map((part, index) =>
      root.querySelector("." + part)?.animate([
        { opacity: .28, translate: direction * (index ? 5 : 3) + "% 0" },
        { opacity: 1, translate: "0 0" },
      ], {
        duration: 1000 * (index ? motionTokens.spring.smooth : motionTokens.spring.morph).visualDuration,
        easing: `cubic-bezier(${motionTokens.ease.enter})`,
      }));
    return () => slides.forEach((slide) => slide?.cancel());
  }, [stamp, reduced]);
  const after = addMonths(first, count);
  const inside = (day?: Date) => day && day >= first && day < after;
  const preferred = [cursor, selected?.start, selected?.end, today].find(inside) ?? first;
  const bounded = clampDay(preferred, minDate, maxDate);
  const stop = inside(bounded) ? bounded : first;
  const min = minDate && startOfDay(minDate);
  const max = maxDate && startOfDay(maxDate);
  const unavailable = (day: Date) => !!((min && day < min) || (max && day > max) || disabledDates?.(day));
  const title = dateFormatter(locale, { month: "long", year: "numeric" });
  const short = dateFormatter(locale, { weekday: "short" });
  const long = dateFormatter(locale, { weekday: "long" });
  const label = dateFormatter(locale, { dateStyle: "full" });
  const number = dateFormatter(locale, { day: "numeric" });
  const months = Array.from({ length: count }, (_, index) => addMonths(first, index));

  useLayoutEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    grid.current?.querySelector<HTMLButtonElement>('[data-day][tabindex="0"]')?.focus();
  });

  function navigate(event: KeyboardEvent<HTMLButtonElement>, day: Date) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const direction = isRTL(event.currentTarget) ? -1 : 1;
    const offset = (day.getDay() - weekStartsOn + 7) % 7;
    const step: Record<string, number> = {
      ArrowLeft: -direction, ArrowRight: direction, ArrowUp: -7, ArrowDown: 7, Home: -offset, End: 6 - offset,
    };
    let next: Date;
    if (Object.hasOwn(step, event.key)) next = addDays(day, step[event.key]);
    else if (event.key === "PageUp" || event.key === "PageDown") {
      next = moveMonth(day, (event.shiftKey ? 12 : 1) * (event.key === "PageUp" ? -1 : 1));
    } else return;
    event.preventDefault();
    next = clampDay(next, min, max);
    if (sameDay(next, day)) return;
    if (!inside(next)) onMonthChange(addMonths(next, next < first ? 0 : 1 - count));
    refocus.current = true;
    setCursor(next);
    if (!unavailable(next)) onPreview?.(next);
  }

  function browse(delta: number) {
    setCursor(moveMonth(stop, delta));
    onMonthChange(addMonths(first, delta));
    onPreview?.();
  }

  return (
    <div ref={grid} className={s.grid} data-slot="day-grid">
      <div className={s.nav}>
        <IconButton variant="ghost" size="sm" aria-label={messages?.previousMonth ?? "Previous month"}
          disabled={!!min && first <= min} onClick={() => browse(-1)}><ChevronLeft size="1.2em" /></IconButton>
        <div aria-live="polite" className={s.titles}>
          {months.map((date) => <span key={+date}>{title.format(date)}</span>)}
        </div>
        {showToday && count === 1 && (
          <Button variant="ghost" size="sm" disabled={!today || unavailable(today)}
            onClick={() => {
              if (!today) return;
              if (!inside(today)) onMonthChange(addMonths(today, 0));
              setCursor(today);
              onPick(today);
            }}>{messages?.today ?? "Today"}</Button>
        )}
        <IconButton variant="ghost" size="sm" aria-label={messages?.nextMonth ?? "Next month"}
          disabled={!!max && after > max} onClick={() => browse(1)}><ChevronRight size="1.2em" /></IconButton>
      </div>
      <div className={s.months} onPointerLeave={() => onPreview?.()}>
        {months.map((date) => {
          const offset = (date.getDay() - weekStartsOn + 7) % 7;
          const last = addDays(addMonths(date, 1), -1).getDate();
          const columns = Array.from({ length: 7 }, (_, index) => index);
          return (
            <table role="grid" aria-label={title.format(date)} key={+date} className={s.month}>
              <thead><tr>{columns.map((i) => {
                const weekday = addDays(date, i - offset);
                return <th scope="col" key={i} aria-label={long.format(weekday)}>{short.format(weekday)}</th>;
              })}</tr></thead>
              <tbody>
                {Array.from({ length: 6 }, (_, week) => (
                  <tr key={week}>
                    {columns.map((col) => {
                      const index = week * 7 + col - offset;
                      if (index < 0 || index >= last) return <td key={col} />;
                      const day = addDays(date, index);
                      const disabled = unavailable(day);
                      const active = !!selected && day >= selected.start && day <= selected.end;
                      const start = sameDay(day, selected?.start);
                      const end = sameDay(day, selected?.end);
                      return (
                        <td key={col} aria-selected={active} data-start={start || undefined} data-end={end || undefined}>
                          <button type="button" data-day={+day} data-slot="day" className={s.day}
                            aria-label={label.format(day)} aria-disabled={disabled || undefined}
                            aria-current={sameDay(day, today) ? "date" : undefined}
                            tabIndex={sameDay(stop, day) ? 0 : -1}
                            onKeyDown={(event) => navigate(event, day)}
                            onPointerEnter={() => { if (!disabled) onPreview?.(day); }}
                            onClick={() => { if (!disabled) { setCursor(day); onPick(day); } }}>
                            {number.format(day)}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        })}
      </div>
    </div>
  );
}
