"use client";

import { useId } from "react";
import "../lib/pui-foundation.css";
import s from "./radio-group.module.css";

export interface RadioGroupProps {
  label: string;
  options: { value: string; label: string; description?: string; disabled?: boolean }[];
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export function RadioGroup({ label, options, value, onValueChange, name, disabled, required, className }: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset className={[s.group, className].filter(Boolean).join(" ")} disabled={disabled} data-slot="radio-group">
      <legend className={s.legend}>{label}</legend>
      {options.map((item, index) => {
        const optionId = id + "-" + index;
        return (
          <label key={item.value} className={s.option} data-slot="radio-option">
            <input type="radio" name={name ?? id} value={item.value} checked={value === item.value}
              disabled={item.disabled} required={required} className={s.radio}
              aria-labelledby={optionId} aria-describedby={item.description ? optionId + "-hint" : undefined}
              onChange={() => onValueChange(item.value)} />
            <span>
              <span id={optionId}>{item.label}</span>
              {item.description && <span id={optionId + "-hint"} className={s.description}>{item.description}</span>}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
