import "./date-range-picker.css";
import "./pui-foundation.css";
import { jsxs as k, jsx as s, Fragment as J } from "react/jsx-runtime";
import { useState as c, useEffect as K } from "react";
import { Popover as I } from "@base-ui/react/popover";
import { IconCalendarWeek as Q } from "@tabler/icons-react";
import { Button as T } from "./button.js";
import { u as V, e as Y, o as n, b as P, a as d, c as X, s as F, d as U, D as Z } from "./chunks/use-today-C3p6Ndg9.js";
import { D as $ } from "./chunks/date-popup-KDRc0yki.js";
import { u as ee } from "./chunks/use-controllable-DzgEVa4i.js";
/* empty css                               */
const te = "_trigger_dt0y5_1", ne = "_popup_dt0y5_5", oe = "_presets_dt0y5_7", se = "_body_dt0y5_8", ae = "_choice_dt0y5_11", re = "_days_dt0y5_14", de = "_footer_dt0y5_15", u = {
  trigger: te,
  popup: ne,
  presets: oe,
  body: se,
  choice: ae,
  days: re,
  footer: de
}, ie = [
  { label: "Today", range: (e) => n(e, e) },
  { label: "Yesterday", range: (e) => n(P(e, -1), P(e, -1)) },
  { label: "Last 7 days", range: (e) => n(P(e, -6), e) },
  { label: "Last 30 days", range: (e) => n(P(e, -29), e) },
  { label: "This month", range: (e) => n(d(e, 0), e) },
  { label: "Last month", range: (e) => n(d(e, -1), P(d(e, 0), -1)) },
  { label: "This quarter", range: (e) => n(d(e, -(e.getMonth() % 3)), e) },
  { label: "Year to date", range: (e) => n(d(e, -e.getMonth()), e) }
];
function ce({
  value: e,
  minDate: r,
  maxDate: f,
  locale: z = "en-US",
  months: L = "auto",
  presets: M = ie,
  limit: i,
  weekStartsOn: D,
  messages: l,
  today: h,
  onChange: v
}) {
  const _ = () => Math.min(window.innerWidth, i?.clientWidth ?? 1 / 0), [E, O] = c(_);
  K(() => {
    const t = () => O(_()), S = i && new ResizeObserver(t);
    return i && S?.observe(i), window.addEventListener("resize", t), () => {
      S?.disconnect(), window.removeEventListener("resize", t);
    };
  }, [i]);
  const g = L === "auto" ? E >= 760 ? 2 : 1 : L, [W, y] = c(e?.end ?? h), m = d(X(W, r, f), 1 - g), j = r && m < d(r, 0) ? d(r, 0) : m, [w, p] = c(e && n(e.start, e.end)), [o, a] = c(), [N, A] = c(), b = o ? n(o, o) : w, R = o && N ? n(o, N) : b, q = Y(z, { dateStyle: "medium" }), B = (t) => (!r || t.start >= F(r)) && (!f || t.end <= F(f));
  function G(t) {
    A(void 0), o ? (p(n(o, t)), a(void 0)) : a(t);
  }
  return /* @__PURE__ */ k(J, { children: [
    /* @__PURE__ */ k("div", { className: u.body, "data-count": g, children: [
      M.length > 0 && /* @__PURE__ */ s("div", { className: u.presets, children: M.map((t) => {
        const { start: S, end: H } = t.range(F(h)), C = n(S, H), x = !o && U(w?.start, C.start) && U(w?.end, C.end);
        return /* @__PURE__ */ s(
          T,
          {
            size: "sm",
            variant: "ghost",
            className: u.choice,
            "aria-pressed": x,
            disabled: !B(C),
            onClick: () => {
              p(C), A(void 0), a(void 0), y(C.end);
            },
            children: t.label
          },
          t.label
        );
      }) }),
      /* @__PURE__ */ s("div", { className: u.days, children: /* @__PURE__ */ s(
        Z,
        {
          locale: z,
          minDate: r,
          maxDate: f,
          today: h,
          count: g,
          weekStartsOn: D,
          messages: l,
          month: j,
          onMonthChange: (t) => y(d(t, g - 1)),
          selected: R ?? void 0,
          onPick: G,
          onPreview: o ? A : void 0
        }
      ) })
    ] }),
    /* @__PURE__ */ k("div", { className: u.footer, children: [
      /* @__PURE__ */ s("span", { role: "status", children: o ? l?.endDate ?? "Choose an end date" : R && q.formatRange(R.start, R.end) }),
      /* @__PURE__ */ s(I.Close, { render: /* @__PURE__ */ s(T, { size: "sm", variant: "ghost" }), children: l?.cancel ?? "Cancel" }),
      /* @__PURE__ */ s(T, { size: "sm", disabled: !b || !B(b), onClick: () => {
        b && B(b) && v?.(b);
      }, children: l?.apply ?? "Apply" })
    ] })
  ] });
}
function _e({
  value: e,
  defaultValue: r = null,
  onChange: f,
  className: z,
  size: L,
  disabled: M,
  label: i = "Date range",
  placeholder: D = "Select dates",
  locale: l = "en-US",
  ...h
}) {
  const v = V(), [_, E] = c(null), [O, g] = c(null), [W, y] = c(!1), [m, j] = ee(e, r, (a) => {
    a && f?.(a);
  }), w = Y(l, { dateStyle: "medium" }), p = m && n(m.start, m.end), o = p ? w.formatRange(p.start, p.end) : D;
  return /* @__PURE__ */ k(I.Root, { open: W, onOpenChange: (a, N) => {
    a && (g(N.trigger?.parentElement ?? null), E(h.boundary?.() ?? null)), y(a);
  }, children: [
    /* @__PURE__ */ s(I.Trigger, { render: /* @__PURE__ */ k(
      T,
      {
        variant: "secondary",
        size: L,
        disabled: M || !v,
        "data-slot": "date-range-picker",
        className: [u.trigger, z].filter(Boolean).join(" "),
        "aria-label": i + ": " + o,
        children: [
          /* @__PURE__ */ s(Q, { "aria-hidden": !0, size: "var(--_pui-icon)" }),
          /* @__PURE__ */ s("span", { children: o })
        ]
      }
    ) }),
    /* @__PURE__ */ s($, { label: i, boundary: _, container: h.container ?? O, className: u.popup, children: v && /* @__PURE__ */ s(
      ce,
      {
        ...h,
        limit: _,
        locale: l,
        today: v,
        value: p,
        onChange: (a) => {
          j(a), y(!1);
        }
      }
    ) })
  ] });
}
export {
  _e as DateRangePicker,
  ie as defaultDateRangePresets,
  V as useToday
};
