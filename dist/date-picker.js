import "./date-picker.css";
import "./pui-foundation.css";
import { jsxs as e, jsx as o } from "react/jsx-runtime";
import { useState as g } from "react";
import { Popover as s } from "@base-ui/react/popover";
import { CalendarDays as T } from "lucide-react";
import { Calendar as U } from "./calendar.js";
import { Button as _ } from "./button.js";
import { D as q } from "./chunks/date-popup-KDRc0yki.js";
import { e as A } from "./chunks/use-today-CMaO2K9i.js";
import { u as E } from "./chunks/field-mVbGGT5m.js";
/* empty css                               */
import { c as a } from "./chunks/control.module-Cw6XsFy9.js";
const G = "_trigger_1oxc8_1", H = "_popup_1oxc8_5", I = "_calendar_1oxc8_7", J = "_actions_1oxc8_9", i = {
  trigger: G,
  popup: H,
  calendar: I,
  actions: J
};
function to({
  label: l,
  value: r,
  onChange: h,
  description: C,
  placeholder: x = "Select a date",
  minDate: y,
  maxDate: b,
  disabledDates: D,
  locale: d = "en-US",
  format: N = { dateStyle: "medium" },
  showToday: S,
  weekStartsOn: j,
  id: k,
  className: v,
  size: z = "md",
  hideLabel: P,
  error: m,
  rootClassName: B,
  messages: n,
  container: F,
  ...c
}) {
  const [O, p] = g(!1), [w, M] = g(null), f = E(k, { label: l, description: C, error: m, rootClassName: B, hideLabel: P }, c["aria-describedby"]);
  function u(t) {
    h?.(t), p(!1);
  }
  return f.wrap(
    /* @__PURE__ */ e(s.Root, { open: O, onOpenChange: (t, R) => {
      t && M(R.trigger?.closest('[role="dialog"],[role="alertdialog"]') ?? null), p(t);
    }, children: [
      /* @__PURE__ */ o(s.Trigger, { render: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          ...c,
          ...f.attributes,
          "aria-invalid": m ? !0 : c["aria-invalid"],
          "data-slot": "date-picker",
          "data-empty": !r || void 0,
          className: [a.control, a.input, a.focus, a[z], i.trigger, v].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ o("span", { children: r ? A(d, N).format(r) : x }),
            /* @__PURE__ */ o(T, { size: "1.12em", "aria-hidden": !0 })
          ]
        }
      ) }),
      /* @__PURE__ */ e(q, { label: l, className: i.popup, container: F ?? w, children: [
        /* @__PURE__ */ o(
          U,
          {
            minDate: y,
            maxDate: b,
            disabledDates: D,
            locale: d,
            showToday: S,
            weekStartsOn: j,
            messages: n,
            value: r,
            onChange: u,
            className: i.calendar
          }
        ),
        /* @__PURE__ */ e("div", { className: i.actions, children: [
          /* @__PURE__ */ o(_, { variant: "ghost", size: "sm", disabled: !r, onClick: () => u(), children: n?.clear ?? "Clear" }),
          /* @__PURE__ */ o(s.Close, { render: /* @__PURE__ */ o(_, { variant: "secondary", size: "sm" }), children: n?.cancel ?? "Cancel" })
        ] })
      ] })
    ] })
  );
}
export {
  to as DatePicker
};
