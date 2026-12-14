import "./date-picker.css";
import "./pui-foundation.css";
import { jsxs as e, jsx as r } from "react/jsx-runtime";
import { useState as g } from "react";
import { Popover as s } from "@base-ui/react/popover";
import { IconCalendarEvent as M } from "@tabler/icons-react";
import { Calendar as R } from "./calendar.js";
import { Button as _ } from "./button.js";
import { D as T } from "./chunks/date-popup-KDRc0yki.js";
import { e as U } from "./chunks/use-today-C3p6Ndg9.js";
import { u as q } from "./chunks/field-DCBXwRzM.js";
/* empty css                               */
import { c as a } from "./chunks/control.module-Dnxrmv0v.js";
const A = "_trigger_iw5uk_1", G = "_popup_iw5uk_5", H = "_calendar_iw5uk_7", J = "_actions_iw5uk_9", i = {
  trigger: A,
  popup: G,
  calendar: H,
  actions: J
};
function or({
  label: l,
  value: t,
  onChange: h,
  description: C,
  placeholder: k = "Select a date",
  minDate: b,
  maxDate: v,
  disabledDates: w,
  locale: d = "en-US",
  format: y = { dateStyle: "medium" },
  showToday: N,
  weekStartsOn: S,
  id: j,
  className: z,
  size: D = "md",
  hideLabel: P,
  error: m,
  rootClassName: x,
  messages: n,
  container: B,
  ...c
}) {
  const [F, p] = g(!1), [O, E] = g(null), u = q(j, { label: l, description: C, error: m, rootClassName: x, hideLabel: P }, c["aria-describedby"]);
  function f(o) {
    h?.(o), p(!1);
  }
  return u.wrap(
    /* @__PURE__ */ e(s.Root, { open: F, onOpenChange: (o, I) => {
      o && E(I.trigger?.closest('[role="dialog"],[role="alertdialog"]') ?? null), p(o);
    }, children: [
      /* @__PURE__ */ r(s.Trigger, { render: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          ...c,
          ...u.attributes,
          "aria-invalid": m ? !0 : c["aria-invalid"],
          "data-slot": "date-picker",
          "data-empty": !t || void 0,
          className: [a.control, a.input, a.focus, a[D], i.trigger, z].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ r("span", { children: t ? U(d, y).format(t) : k }),
            /* @__PURE__ */ r(M, { size: "var(--_pui-icon)", "aria-hidden": !0 })
          ]
        }
      ) }),
      /* @__PURE__ */ e(T, { label: l, className: i.popup, container: B ?? O, children: [
        /* @__PURE__ */ r(
          R,
          {
            minDate: b,
            maxDate: v,
            disabledDates: w,
            locale: d,
            showToday: N,
            weekStartsOn: S,
            messages: n,
            value: t,
            onChange: f,
            className: i.calendar
          }
        ),
        /* @__PURE__ */ e("div", { className: i.actions, children: [
          /* @__PURE__ */ r(_, { variant: "ghost", size: "sm", disabled: !t, onClick: () => f(), children: n?.clear ?? "Clear" }),
          /* @__PURE__ */ r(s.Close, { render: /* @__PURE__ */ r(_, { variant: "secondary", size: "sm" }), children: n?.cancel ?? "Cancel" })
        ] })
      ] })
    ] })
  );
}
export {
  or as DatePicker
};
