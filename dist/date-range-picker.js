import "./date-range-picker.css";
import "./pui-foundation.css";
import { jsxs as R, jsx as s, Fragment as J } from "react/jsx-runtime";
import { useState as c, useEffect as K } from "react";
import { Popover as U } from "@base-ui/react/popover";
import { CalendarRange as Q } from "lucide-react";
import { Button as T } from "./button.js";
import { u as V, e as q, o as n, b as P, a as d, c as X, s as F, d as Y, D as Z } from "./chunks/use-today-CMaO2K9i.js";
import { D as $ } from "./chunks/date-popup-KDRc0yki.js";
import { u as ee } from "./chunks/use-controllable-DzgEVa4i.js";
/* empty css                               */
const te = "_trigger_dt0y5_1", ne = "_popup_dt0y5_5", oe = "_presets_dt0y5_7", se = "_body_dt0y5_8", ae = "_choice_dt0y5_11", re = "_days_dt0y5_14", de = "_footer_dt0y5_15", g = {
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
  maxDate: u,
  locale: z = "en-US",
  months: L = "auto",
  presets: M = ie,
  limit: i,
  weekStartsOn: D,
  messages: l,
  today: h,
  onChange: v
}) {
  const y = () => Math.min(window.innerWidth, i?.clientWidth ?? 1 / 0), [E, O] = c(y);
  K(() => {
    const t = () => O(y()), k = i && new ResizeObserver(t);
    return i && k?.observe(i), window.addEventListener("resize", t), () => {
      k?.disconnect(), window.removeEventListener("resize", t);
    };
  }, [i]);
  const f = L === "auto" ? E >= 760 ? 2 : 1 : L, [j, _] = c(e?.end ?? h), m = d(X(j, r, u), 1 - f), W = r && m < d(r, 0) ? d(r, 0) : m, [w, p] = c(e && n(e.start, e.end)), [o, a] = c(), [N, A] = c(), b = o ? n(o, o) : w, S = o && N ? n(o, N) : b, G = q(z, { dateStyle: "medium" }), B = (t) => (!r || t.start >= F(r)) && (!u || t.end <= F(u));
  function H(t) {
    A(void 0), o ? (p(n(o, t)), a(void 0)) : a(t);
  }
  return /* @__PURE__ */ R(J, { children: [
    /* @__PURE__ */ R("div", { className: g.body, "data-count": f, children: [
      M.length > 0 && /* @__PURE__ */ s("div", { className: g.presets, children: M.map((t) => {
        const { start: k, end: I } = t.range(F(h)), C = n(k, I), x = !o && Y(w?.start, C.start) && Y(w?.end, C.end);
        return /* @__PURE__ */ s(
          T,
          {
            size: "sm",
            variant: "ghost",
            className: g.choice,
            "aria-pressed": x,
            disabled: !B(C),
            onClick: () => {
              p(C), A(void 0), a(void 0), _(C.end);
            },
            children: t.label
          },
          t.label
        );
      }) }),
      /* @__PURE__ */ s("div", { className: g.days, children: /* @__PURE__ */ s(
        Z,
        {
          locale: z,
          minDate: r,
          maxDate: u,
          today: h,
          count: f,
          weekStartsOn: D,
          messages: l,
          month: W,
          onMonthChange: (t) => _(d(t, f - 1)),
          selected: S ?? void 0,
          onPick: H,
          onPreview: o ? A : void 0
        }
      ) })
    ] }),
    /* @__PURE__ */ R("div", { className: g.footer, children: [
      /* @__PURE__ */ s("span", { role: "status", children: o ? l?.endDate ?? "Choose an end date" : S && G.formatRange(S.start, S.end) }),
      /* @__PURE__ */ s(U.Close, { render: /* @__PURE__ */ s(T, { size: "sm", variant: "ghost" }), children: l?.cancel ?? "Cancel" }),
      /* @__PURE__ */ s(T, { size: "sm", disabled: !b || !B(b), onClick: () => {
        b && B(b) && v?.(b);
      }, children: l?.apply ?? "Apply" })
    ] })
  ] });
}
function ye({
  value: e,
  defaultValue: r = null,
  onChange: u,
  className: z,
  size: L,
  disabled: M,
  label: i = "Date range",
  placeholder: D = "Select dates",
  locale: l = "en-US",
  ...h
}) {
  const v = V(), [y, E] = c(null), [O, f] = c(null), [j, _] = c(!1), [m, W] = ee(e, r, (a) => {
    a && u?.(a);
  }), w = q(l, { dateStyle: "medium" }), p = m && n(m.start, m.end), o = p ? w.formatRange(p.start, p.end) : D;
  return /* @__PURE__ */ R(U.Root, { open: j, onOpenChange: (a, N) => {
    a && (f(N.trigger?.parentElement ?? null), E(h.boundary?.() ?? null)), _(a);
  }, children: [
    /* @__PURE__ */ s(U.Trigger, { render: /* @__PURE__ */ R(
      T,
      {
        variant: "secondary",
        size: L,
        disabled: M || !v,
        "data-slot": "date-range-picker",
        className: [g.trigger, z].filter(Boolean).join(" "),
        "aria-label": i + ": " + o,
        children: [
          /* @__PURE__ */ s(Q, { "aria-hidden": !0, size: "1.15em" }),
          /* @__PURE__ */ s("span", { children: o })
        ]
      }
    ) }),
    /* @__PURE__ */ s($, { label: i, boundary: y, container: h.container ?? O, className: g.popup, children: v && /* @__PURE__ */ s(
      ce,
      {
        ...h,
        limit: y,
        locale: l,
        today: v,
        value: p,
        onChange: (a) => {
          W(a), _(!1);
        }
      }
    ) })
  ] });
}
export {
  ye as DateRangePicker,
  ie as defaultDateRangePresets,
  V as useToday
};
