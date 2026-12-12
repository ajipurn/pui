import "./date-range-picker.css";
import "./pui-foundation.css";
import { jsxs as R, jsx as n, Fragment as x } from "react/jsx-runtime";
import { useState as l, useEffect as J } from "react";
import { Popover as F } from "@base-ui/react/popover";
import { CalendarRange as K } from "lucide-react";
import { Button as S } from "./button.js";
import { u as Q, e as Y, o, b as P, a as i, c as V, s as B, d as U, D as X } from "./chunks/use-today-CNDnYrEN.js";
import { D as Z } from "./chunks/date-popup-KDRc0yki.js";
import { u as $ } from "./chunks/use-controllable-DzgEVa4i.js";
/* empty css                               */
const ee = "_trigger_dt0y5_1", te = "_popup_dt0y5_5", ne = "_presets_dt0y5_7", oe = "_body_dt0y5_8", ae = "_choice_dt0y5_11", se = "_days_dt0y5_14", re = "_footer_dt0y5_15", f = {
  trigger: ee,
  popup: te,
  presets: ne,
  body: oe,
  choice: ae,
  days: se,
  footer: re
}, de = [
  { label: "Today", range: (e) => o(e, e) },
  { label: "Yesterday", range: (e) => o(P(e, -1), P(e, -1)) },
  { label: "Last 7 days", range: (e) => o(P(e, -6), e) },
  { label: "Last 30 days", range: (e) => o(P(e, -29), e) },
  { label: "This month", range: (e) => o(i(e, 0), e) },
  { label: "Last month", range: (e) => o(i(e, -1), P(i(e, 0), -1)) },
  { label: "This quarter", range: (e) => o(i(e, -(e.getMonth() % 3)), e) },
  { label: "Year to date", range: (e) => o(i(e, -e.getMonth()), e) }
];
function ie({
  value: e,
  minDate: r,
  maxDate: g,
  locale: z = "en-US",
  months: L = "auto",
  presets: M = de,
  limit: c,
  weekStartsOn: k,
  messages: h,
  today: p,
  onChange: v
}) {
  const y = () => Math.min(window.innerWidth, c?.clientWidth ?? 1 / 0), [T, D] = l(y);
  J(() => {
    const t = () => D(y()), N = c && new ResizeObserver(t);
    return c && N?.observe(c), window.addEventListener("resize", t), () => {
      N?.disconnect(), window.removeEventListener("resize", t);
    };
  }, [c]);
  const m = L === "auto" ? T >= 760 ? 2 : 1 : L, [E, _] = l(e?.end ?? p), b = i(V(E, r, g), 1 - m), O = r && b < i(r, 0) ? i(r, 0) : b, [w, u] = l(e && o(e.start, e.end)), [a, s] = l(), [j, W] = l(), d = a ? o(a, j ?? a) : w, q = Y(z, { dateStyle: "medium" }), A = (t) => (!r || t.start >= B(r)) && (!g || t.end <= B(g));
  function G(t) {
    W(void 0), a ? (u(o(a, t)), s(void 0)) : s(t);
  }
  return /* @__PURE__ */ R(x, { children: [
    /* @__PURE__ */ R("div", { className: f.body, "data-count": m, children: [
      M.length > 0 && /* @__PURE__ */ n("div", { className: f.presets, children: M.map((t) => {
        const { start: N, end: H } = t.range(B(p)), C = o(N, H), I = !a && U(w?.start, C.start) && U(w?.end, C.end);
        return /* @__PURE__ */ n(
          S,
          {
            size: "sm",
            variant: "ghost",
            className: f.choice,
            "aria-pressed": I,
            disabled: !A(C),
            onClick: () => {
              u(C), W(void 0), s(void 0), _(C.end);
            },
            children: t.label
          },
          t.label
        );
      }) }),
      /* @__PURE__ */ n("div", { className: f.days, children: /* @__PURE__ */ n(
        X,
        {
          locale: z,
          minDate: r,
          maxDate: g,
          today: p,
          count: m,
          weekStartsOn: k,
          messages: h,
          month: O,
          onMonthChange: (t) => _(i(t, m - 1)),
          selected: d ?? void 0,
          onPick: G,
          onPreview: a ? W : void 0
        }
      ) })
    ] }),
    /* @__PURE__ */ R("div", { className: f.footer, children: [
      /* @__PURE__ */ n("span", { role: "status", children: a ? h?.endDate ?? "Choose an end date" : d && q.formatRange(d.start, d.end) }),
      /* @__PURE__ */ n(F.Close, { render: /* @__PURE__ */ n(S, { size: "sm", variant: "ghost" }), children: h?.cancel ?? "Cancel" }),
      /* @__PURE__ */ n(S, { size: "sm", disabled: !d || !A(d), onClick: () => {
        d && A(d) && v?.(d);
      }, children: h?.apply ?? "Apply" })
    ] })
  ] });
}
function ve({
  value: e,
  defaultValue: r = null,
  onChange: g,
  className: z,
  size: L,
  disabled: M,
  label: c = "Date range",
  placeholder: k = "Select dates",
  locale: h = "en-US",
  ...p
}) {
  const v = Q(), [y, T] = l(null), [D, m] = l(null), [E, _] = l(!1), [b, O] = $(e, r, (s) => {
    s && g?.(s);
  }), w = Y(h, { dateStyle: "medium" }), u = b && o(b.start, b.end), a = u ? w.formatRange(u.start, u.end) : k;
  return /* @__PURE__ */ R(F.Root, { open: E, onOpenChange: (s, j) => {
    s && (m(j.trigger?.parentElement ?? null), T(p.boundary?.() ?? null)), _(s);
  }, children: [
    /* @__PURE__ */ n(F.Trigger, { render: /* @__PURE__ */ R(
      S,
      {
        variant: "secondary",
        size: L,
        disabled: M || !v,
        "data-slot": "date-range-picker",
        className: [f.trigger, z].filter(Boolean).join(" "),
        "aria-label": c + ": " + a,
        children: [
          /* @__PURE__ */ n(K, { "aria-hidden": !0, size: "1.15em" }),
          /* @__PURE__ */ n("span", { children: a })
        ]
      }
    ) }),
    /* @__PURE__ */ n(Z, { label: c, boundary: y, container: p.container ?? D, className: f.popup, children: v && /* @__PURE__ */ n(
      ie,
      {
        ...p,
        limit: y,
        locale: h,
        today: v,
        value: u,
        onChange: (s) => {
          O(s), _(!1);
        }
      }
    ) })
  ] });
}
export {
  ve as DateRangePicker,
  de as defaultDateRangePresets,
  Q as useToday
};
