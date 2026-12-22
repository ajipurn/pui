import "./calendar.css";
import "./pui-foundation.css";
import { jsx as d } from "react/jsx-runtime";
import { useState as h } from "react";
import { u as p, a as u, c as x, s as i, D as _ } from "./chunks/use-today-vcP_YVCL.js";
import { b as B, d as G } from "./chunks/use-today-vcP_YVCL.js";
/* empty css                               */
const b = "_calendar_1cyqk_1", j = {
  calendar: b
};
function g({ value: t, onChange: l, month: n, onMonthChange: m, className: f, ...s }) {
  const o = p(), [y, D] = h(), c = t ?? o, r = n ?? y ?? (c && u(x(c, s.minDate, s.maxDate), 0)), e = t && i(t);
  return /* @__PURE__ */ d("div", { "data-slot": "calendar", className: [j.calendar, f].filter(Boolean).join(" "), children: r && /* @__PURE__ */ d(
    _,
    {
      ...s,
      month: r,
      today: o,
      selected: e && { start: e, end: e },
      onPick: (a) => l?.(i(a)),
      onMonthChange: (a) => {
        n || D(a), m?.(a);
      }
    }
  ) });
}
export {
  g as Calendar,
  B as addDays,
  u as addMonths,
  G as sameDay,
  i as startOfDay,
  p as useToday
};
