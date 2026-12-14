"use client";

import { useState, type ComponentPropsWithRef } from "react";
import { Popover } from "@base-ui/react/popover";
import { IconCalendarEvent } from "@tabler/icons-react";
import { Calendar } from "../calendar/calendar";
import { Button } from "../button/button";
import { DatePopup } from "../lib/date-popup";
import { dateFormatter } from "../lib/dates";
import { useField, type ControlSize } from "../lib/field";
import type { DayOptions, CalendarMessages } from "../lib/day-grid";
import "../lib/pui-foundation.css";
import control from "../lib/control.module.css";
import s from "./date-picker.module.css";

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
  messages?: Partial<CalendarMessages & { clear: string; cancel: string }>;
}

export function DatePicker({
  label, value, onChange, description, placeholder = "Select a date", minDate, maxDate,
  disabledDates, locale = "en-US", format = { dateStyle: "medium" }, showToday, weekStartsOn,
  id, className, size = "md", hideLabel, error, rootClassName, messages, container, ...props
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState<HTMLElement | null>(null);
  const field = useField(id, { label, description, error, rootClassName, hideLabel }, props["aria-describedby"]);
  function commit(day?: Date) {
    onChange?.(day);
    setOpen(false);
  }
  return field.wrap(
    <Popover.Root open={open} onOpenChange={(next, details) => {
      if (next) setModal(details.trigger?.closest<HTMLElement>('[role="dialog"],[role="alertdialog"]') ?? null);
      setOpen(next);
    }}>
      <Popover.Trigger render={
        <button type="button" {...props} {...field.attributes} aria-invalid={error ? true : props["aria-invalid"]}
          data-slot="date-picker" data-empty={!value || undefined}
          className={[control.control, control.input, control.focus, control[size], s.trigger, className].filter(Boolean).join(" ")}>
          <span>{value ? dateFormatter(locale, format).format(value) : placeholder}</span>
          <IconCalendarEvent size="var(--_pui-icon)" aria-hidden />
        </button>
      } />
      <DatePopup label={label} className={s.popup} container={container ?? modal}>
        <Calendar {...{ minDate, maxDate, disabledDates, locale, showToday, weekStartsOn, messages }}
          value={value} onChange={commit} className={s.calendar} />
        <div className={s.actions}>
          <Button variant="ghost" size="sm" disabled={!value} onClick={() => commit()}>{messages?.clear ?? "Clear"}</Button>
          <Popover.Close render={<Button variant="secondary" size="sm" />}>{messages?.cancel ?? "Cancel"}</Popover.Close>
        </div>
      </DatePopup>
    </Popover.Root>,
  );
}
