import "../use-today.css";
import { jsxs as tt, jsx as c } from "react/jsx-runtime";
import { isRTL as pt } from "@ui-sdk/core";
import { useRef as et, useState as rt, useLayoutEffect as ht, useEffect as Yt } from "react";
import { IconChevronLeft as zt, IconChevronRight as Ot } from "@tabler/icons-react";
import { IconButton as ft, Button as Pt } from "../button.js";
import { m as $ } from "./motion-tokens-BnCD0Kfo.js";
import { u as Rt } from "./use-reduced-motion-D6botKIT.js";
function v(n) {
  const e = new Date(n);
  return e.setHours(0, 0, 0, 0), e;
}
function K(n, e) {
  const o = v(n);
  return o.setDate(o.getDate() + e), o;
}
function b(n, e) {
  const o = v(n);
  return o.setMonth(o.getMonth() + e, 1), o;
}
function U(n, e) {
  return !!n && !!e && n.getDate() === e.getDate() && n.getMonth() === e.getMonth() && n.getFullYear() === e.getFullYear();
}
function yt(n, e) {
  const o = K(b(n, e + 1), -1);
  return K(b(n, e), Math.min(n.getDate(), o.getDate()) - 1);
}
function nt(n, e, o) {
  const y = v(n);
  return e && y < v(e) ? v(e) : o && y > v(o) ? v(o) : y;
}
function ee(n, e) {
  return n <= e ? { start: v(n), end: v(e) } : { start: v(e), end: v(n) };
}
function _(n, e) {
  return new Intl.DateTimeFormat(n, { calendar: "gregory", ...e });
}
const $t = "_grid_109ai_1", Ut = "_nav_109ai_8", Ft = "_titles_109ai_8", St = "_months_109ai_8", jt = "_month_109ai_8", Ht = "_part_109ai_23", qt = "_day_109ai_39", Bt = "_picks_109ai_46", g = {
  grid: $t,
  nav: Ut,
  titles: Ft,
  months: St,
  month: jt,
  part: Ht,
  day: qt,
  picks: Bt
}, Gt = {
  previousMonth: "Previous month",
  nextMonth: "Next month",
  today: "Today",
  chooseMonth: "Choose month",
  chooseYear: "Choose year",
  previousYear: "Previous year",
  nextYear: "Next year",
  previousDecade: "Previous decade",
  nextDecade: "Next decade"
}, Z = {
  months: {
    span: 1,
    step: 12,
    pad: 0,
    choose: "chooseMonth",
    previous: "previousYear",
    next: "nextYear",
    part: { month: "long" },
    name: { month: "long", year: "numeric" }
  },
  // A decade page shows the year on each side of it, like a month shows neighbouring days.
  years: {
    span: 12,
    step: 10,
    pad: 1,
    choose: "chooseYear",
    previous: "previousDecade",
    next: "nextDecade",
    part: { year: "numeric" },
    name: { year: "numeric" }
  }
}, I = (n) => n.getFullYear() * 12 + n.getMonth(), F = (n, e) => Math.floor(I(e) / Z[n].span);
function ne({
  month: n,
  count: e = 1,
  locale: o = "en-US",
  weekStartsOn: y = 0,
  today: m,
  minDate: M,
  maxDate: N,
  disabledDates: gt,
  selected: T,
  onPick: ot,
  onMonthChange: J,
  showToday: vt,
  onPreview: Y,
  messages: bt
}) {
  const Q = et(null), z = et(!1), [wt, S] = rt(), [s, V] = rt(), h = b(n, 0), at = Rt(), E = { ...Gt, ...bt }, d = s && Z[s.view], O = (t) => b(h, t * (d?.span ?? 1) - I(h)), x = s && d ? Math.floor(s.at / d.step) * d.step : 0, P = s?.view ?? "days", j = s ? x : +h, st = et({ view: P, page: j });
  ht(() => {
    const t = st.current;
    st.current = { view: P, page: j };
    const r = Q.current;
    if (!r || at || !r.animate) return;
    const [u, f] = [g.titles, g.months].map((l) => r.querySelector("." + l));
    if (t.view !== P) {
      const l = f?.animate([{ opacity: 0, scale: P === "days" ? 0.96 : 1.04 }, { opacity: 1, scale: 1 }], {
        duration: 1e3 * $.spring.morph.visualDuration,
        easing: `cubic-bezier(${$.ease.enter})`
      });
      return () => l?.cancel();
    }
    const p = Math.sign(j - t.page);
    if (!p) return;
    const i = r.matches(":dir(rtl)") ? -p : p, A = [u, f].map((l, a) => l?.animate([
      { opacity: 0.28, translate: i * (a ? 5 : 3) + "% 0" },
      { opacity: 1, translate: "0 0" }
    ], {
      duration: 1e3 * (a ? $.spring.smooth : $.spring.morph).visualDuration,
      easing: `cubic-bezier(${$.ease.enter})`
    }));
    return () => A.forEach((l) => l?.cancel());
  }, [P, j, at]);
  const it = b(h, e), H = (t) => t && t >= h && t < it, Dt = [wt, T?.start, T?.end, m].find(H) ?? h, ct = nt(Dt, M, N), dt = H(ct) ? ct : h, w = M && v(M), D = N && v(N), W = (t) => !!(w && t < w || D && t > D || gt?.(t)), ut = _(o, { month: "long", year: "numeric" }), _t = _(o, { weekday: "short" }), xt = _(o, { weekday: "long" }), kt = _(o, { dateStyle: "full" }), Mt = _(o, { day: "numeric" }), Tt = _(o, { year: "numeric" }), q = Array.from({ length: e }, (t, r) => b(h, r)), lt = ut.formatToParts(h).map((t) => t.type), At = lt.indexOf("year") < lt.indexOf("month") ? ["years", "months"] : ["months", "years"], L = e === 1 ? 3 : 4, C = s && d ? {
    start: O(x),
    end: O(x + d.step),
    previous: E[d.previous],
    next: E[d.next],
    label: Tt.formatRange(O(x), O(x + d.step - 1))
  } : { start: h, end: it, previous: E.previousMonth, next: E.nextMonth };
  ht(() => {
    z.current && (z.current = !1, Q.current?.querySelector(`.${g.months} [tabindex="0"]`)?.focus());
  });
  function Nt(t, r) {
    if (t.metaKey || t.ctrlKey || t.altKey) return;
    const u = pt(t.currentTarget) ? -1 : 1, f = (r.getDay() - y + 7) % 7, p = {
      ArrowLeft: -u,
      ArrowRight: u,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -f,
      End: 6 - f
    };
    let i;
    if (Object.hasOwn(p, t.key)) i = K(r, p[t.key]);
    else if (t.key === "PageUp" || t.key === "PageDown")
      i = yt(r, (t.shiftKey ? 12 : 1) * (t.key === "PageUp" ? -1 : 1));
    else return;
    t.preventDefault(), i = nt(i, w, D), !U(i, r) && (H(i) || J(b(i, i < h ? 0 : 1 - e)), z.current = !0, S(i), Y?.(W(i) ? void 0 : i));
  }
  function X(t) {
    S(yt(dt, t)), J(b(h, t)), Y?.();
  }
  function B(t, r, u) {
    const f = w ? F(t, w) : -1 / 0, p = D ? F(t, D) : 1 / 0;
    z.current = !0, V({ view: t, panel: u, at: Math.min(Math.max(r, f), p) });
  }
  function mt() {
    z.current = !0, V(void 0);
  }
  function Et(t) {
    if (!s || !d) return;
    const r = b(h, t * d.span + I(q[s.panel]) % d.span - I(h));
    mt(), X(I(nt(r, w, D)) - s.panel - I(h));
  }
  function Lt(t) {
    if (!s || !d || t.metaKey || t.ctrlKey || t.altKey) return;
    if (t.key === "Escape") {
      t.preventDefault(), t.stopPropagation(), mt();
      return;
    }
    const r = pt(t.currentTarget) ? -1 : 1, u = {
      ArrowLeft: -r,
      ArrowRight: r,
      ArrowUp: -L,
      ArrowDown: L,
      PageUp: -d.step,
      PageDown: d.step
    };
    Object.hasOwn(u, t.key) && (t.preventDefault(), B(s.view, s.at + u[t.key], s.panel));
  }
  function Ct(t, r) {
    const u = _(o, r.part), f = _(o, r.name), p = Array.from({ length: r.step + 2 * r.pad }, (A, l) => x - r.pad + l), i = F(t.view, q[t.panel]);
    return /* @__PURE__ */ c(
      "table",
      {
        role: "grid",
        "aria-label": C.label,
        className: `${g.month} ${g.picks}`,
        "data-columns": L,
        children: /* @__PURE__ */ c("tbody", { children: Array.from({ length: p.length / L }, (A, l) => /* @__PURE__ */ c("tr", { children: p.slice(l * L, (l + 1) * L).map((a) => {
          const k = O(a), G = !!(w && b(k, r.span) <= w || D && k > D), R = a === i;
          return /* @__PURE__ */ c("td", { "aria-selected": R, "data-start": R || void 0, "data-end": R || void 0, children: /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              "data-slot": t.view === "months" ? "month" : "year",
              className: g.day,
              "data-outside": a < x || a >= x + r.step || void 0,
              "aria-label": f.format(k),
              "aria-disabled": G || void 0,
              "aria-current": m && a === F(t.view, m) ? "date" : void 0,
              tabIndex: a === t.at ? 0 : -1,
              onKeyDown: Lt,
              onClick: () => {
                G || Et(a);
              },
              children: u.format(k)
            }
          ) }, a);
        }) }, l)) })
      }
    );
  }
  return /* @__PURE__ */ tt("div", { ref: Q, className: g.grid, "data-slot": "day-grid", children: [
    /* @__PURE__ */ tt("div", { className: g.nav, children: [
      /* @__PURE__ */ c(
        ft,
        {
          variant: "ghost",
          size: "sm",
          "aria-label": C.previous,
          disabled: !!w && C.start <= w,
          onClick: () => s && d ? B(s.view, s.at - d.step, s.panel) : X(-1),
          children: /* @__PURE__ */ c(zt, { "aria-hidden": "true", size: "var(--_pui-icon)" })
        }
      ),
      /* @__PURE__ */ c("div", { "aria-live": "polite", className: g.titles, children: s ? /* @__PURE__ */ c("span", { children: C.label }) : q.map((t, r) => /* @__PURE__ */ c("span", { children: At.map((u) => {
        const f = _(o, Z[u].part).format(t);
        return /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: g.part,
            "aria-label": `${E[Z[u].choose]}: ${f}`,
            onClick: () => {
              Y?.(), B(u, F(u, t), r);
            },
            children: f
          },
          u
        );
      }) }, +t)) }),
      vt && e === 1 && /* @__PURE__ */ c(
        Pt,
        {
          variant: "ghost",
          size: "sm",
          disabled: !m || W(m),
          onClick: () => {
            m && (V(void 0), H(m) || J(b(m, 0)), S(m), ot(m));
          },
          children: E.today
        }
      ),
      /* @__PURE__ */ c(
        ft,
        {
          variant: "ghost",
          size: "sm",
          "aria-label": C.next,
          disabled: !!D && C.end > D,
          onClick: () => s && d ? B(s.view, s.at + d.step, s.panel) : X(1),
          children: /* @__PURE__ */ c(Ot, { "aria-hidden": "true", size: "var(--_pui-icon)" })
        }
      )
    ] }),
    /* @__PURE__ */ c("div", { className: g.months, onPointerLeave: () => Y?.(), children: s && d ? Ct(s, d) : q.map((t) => {
      const r = (t.getDay() - y + 7) % 7, u = K(b(t, 1), -1).getDate(), f = Array.from({ length: 7 }, (p, i) => i);
      return /* @__PURE__ */ tt("table", { role: "grid", "aria-label": ut.format(t), className: g.month, children: [
        /* @__PURE__ */ c("thead", { children: /* @__PURE__ */ c("tr", { children: f.map((p) => {
          const i = K(t, p - r);
          return /* @__PURE__ */ c("th", { scope: "col", "aria-label": xt.format(i), children: _t.format(i) }, p);
        }) }) }),
        /* @__PURE__ */ c("tbody", { children: Array.from({ length: 6 }, (p, i) => /* @__PURE__ */ c("tr", { children: f.map((A) => {
          const l = i * 7 + A - r;
          if (l < 0 || l >= u) return /* @__PURE__ */ c("td", {}, A);
          const a = K(t, l), k = W(a), G = !!T && a >= T.start && a <= T.end, R = U(a, T?.start), It = U(a, T?.end);
          return /* @__PURE__ */ c("td", { "aria-selected": G, "data-start": R || void 0, "data-end": It || void 0, children: /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              "data-day": +a,
              "data-slot": "day",
              className: g.day,
              "aria-label": kt.format(a),
              "aria-disabled": k || void 0,
              "aria-current": U(a, m) ? "date" : void 0,
              tabIndex: U(dt, a) ? 0 : -1,
              onKeyDown: (Kt) => Nt(Kt, a),
              onPointerEnter: () => Y?.(k ? void 0 : a),
              onClick: () => {
                k || (S(a), ot(a));
              },
              children: Mt.format(a)
            }
          ) }, A);
        }) }, i)) })
      ] }, +t);
    }) })
  ] });
}
function re() {
  const [n, e] = rt();
  return Yt(() => {
    let o;
    function y() {
      window.clearTimeout(o);
      const m = /* @__PURE__ */ new Date();
      m.setHours(0, 0, 0, 0), e((N) => N?.getTime() === m.getTime() ? N : m);
      const M = new Date(m);
      M.setDate(M.getDate() + 1), o = window.setTimeout(y, Math.max(1, M.getTime() - Date.now()));
    }
    return y(), window.addEventListener("focus", y), document.addEventListener("visibilitychange", y), () => {
      window.clearTimeout(o), window.removeEventListener("focus", y), document.removeEventListener("visibilitychange", y);
    };
  }, []), n;
}
export {
  ne as D,
  b as a,
  K as b,
  nt as c,
  U as d,
  _ as e,
  ee as o,
  v as s,
  re as u
};
