import "./calendar.css";
import { jsxs as Y, jsx as r, Fragment as Vt } from "react/jsx-runtime";
import { useId as Ct, useSyncExternalStore as Pt, useState as j, useRef as U, useMemo as z, useLayoutEffect as tt } from "react";
import { ChevronLeft as zt, ChevronRight as Ut } from "lucide-react";
import { useReducedMotion as Wt, useMotionValue as I, useMotionValueEvent as qt, animate as v, AnimatePresence as Ht, motion as nt, useTransform as et } from "motion/react";
import { m as q } from "./chunks/pui-foundation-BrmobllZ.js";
import { u as Gt } from "./chunks/use-today-kKR9rHd4.js";
const Jt = "_calendar_10ij2_3", Qt = "_header_10ij2_5", Xt = "_heading_10ij2_6", Zt = "_navigation_10ij2_6", te = "_title_10ij2_9", ee = "_titleRow_10ij2_11", ne = "_srOnly_10ij2_13", oe = "_navButton_10ij2_16", se = "_todayButton_10ij2_16", ae = "_weekdays_10ij2_22", re = "_week_10ij2_22", ie = "_monthViewport_10ij2_26", ce = "_monthBody_10ij2_27", le = "_grid_10ij2_29", de = "_placeholderDay_10ij2_30", he = "_day_10ij2_31", me = "_dayNumber_10ij2_34", ue = "_highlight_10ij2_36", ge = "_highlightFill_10ij2_37", ye = "_selected_10ij2_38", fe = "_outside_10ij2_41", pe = "_today_10ij2_16", s = {
  calendar: Jt,
  header: Qt,
  heading: Xt,
  navigation: Zt,
  title: te,
  titleRow: ee,
  srOnly: ne,
  navButton: oe,
  todayButton: se,
  weekdays: ae,
  week: re,
  monthViewport: ie,
  monthBody: ce,
  grid: le,
  placeholderDay: de,
  day: he,
  dayNumber: me,
  highlight: ue,
  highlightFill: ge,
  selected: ye,
  outside: fe,
  today: pe
}, p = (t) => new Date(t.getFullYear(), t.getMonth(), t.getDate()), S = (t) => new Date(t.getFullYear(), t.getMonth(), 1), R = (t, o) => !!(t && o && t.getFullYear() === o.getFullYear() && t.getMonth() === o.getMonth() && t.getDate() === o.getDate()), x = (t, o) => !!(t && o && t.getFullYear() === o.getFullYear() && t.getMonth() === o.getMonth()), f = (t, o) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + o), pt = (t, o) => new Date(t.getFullYear(), t.getMonth() + o, 1), _t = (t, o) => new Date(
  t.getFullYear(),
  t.getMonth() + o,
  Math.min(
    t.getDate(),
    new Date(t.getFullYear(), t.getMonth() + o + 1, 0).getDate()
  )
), wt = (t, o) => !!(o && p(t).getTime() < p(o).getTime()), Dt = (t, o) => !!(o && p(t).getTime() > p(o).getTime()), k = (t) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`, Mt = (t) => {
  const o = f(t, -t.getDay());
  return Array.from(
    { length: 6 },
    (l, y) => Array.from({ length: 7 }, (h, d) => f(o, y * 7 + d))
  );
}, _e = () => () => {
}, we = () => !0, De = () => !1, { spring: Z, duration: bt, ease: W } = q, Me = {
  ...q.spring.smooth,
  restDelta: 2e-3
}, be = (t) => t.getFullYear() * 12 + t.getMonth(), Ne = (t) => new Date(Math.floor(t / 12), (t % 12 + 12) % 12, 1), je = {
  enter: (t) => ({ opacity: 0, x: t * 12 }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: bt.standard, ease: W.enter }
  },
  exit: (t) => ({
    opacity: 0,
    x: t * -12,
    transition: { duration: q.duration.fast, ease: W.standard }
  })
}, ke = {
  enter: { opacity: 1, x: 0 },
  center: { opacity: 1, x: 0, transition: { duration: 0 } },
  exit: { opacity: 0, transition: { duration: 0 } }
};
function ve({ cell: t, reduced: o }) {
  const l = t >= 0, y = I(l ? t % 7 : 0), h = I(l ? Math.floor(t / 7) : 0), d = I(l ? 1 : 0), g = I(l ? 1 : 0.7), _ = et(
    () => `translate(calc(${y.get()} * (100% + 4px)), calc(${h.get()} * (100% + 4px))) scale(${g.get()})`
  ), $ = U(!l);
  return tt(() => {
    if (!l) {
      $.current = !0;
      const B = o ? { duration: 0 } : { duration: q.duration.fast, ease: W.standard }, D = [v(d, 0, B), v(g, 0.7, B)];
      return () => D.forEach((E) => E.stop());
    }
    const K = t % 7, A = Math.floor(t / 7), c = [];
    return $.current || o ? (y.jump(K), h.jump(A)) : c.push(
      v(y, K, Z.morph),
      v(h, A, Z.morph)
    ), $.current = !1, c.push(
      v(
        d,
        1,
        o ? { duration: 0 } : { duration: bt.fast, ease: W.enter }
      ),
      v(g, 1, o ? { duration: 0 } : Z.snappy)
    ), () => c.forEach((B) => B.stop());
  }, [t, l, o, y, h, d, g]), /* @__PURE__ */ r(
    nt.span,
    {
      className: s.highlight,
      style: { transform: _, opacity: d },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: s.highlightFill })
    }
  );
}
function Be({
  index: t,
  position: o,
  present: l,
  children: y
}) {
  const h = et(
    o,
    (g) => `calc(${(t - g) * 100}% + ${(t - g) * 16}px)`
  ), d = et(
    o,
    (g) => 1 - Math.min(1, Math.abs(t - g)) * 0.6
  );
  return /* @__PURE__ */ r(
    nt.div,
    {
      className: s.monthBody,
      style: { x: h, opacity: d },
      "data-present": l || void 0,
      "aria-hidden": l ? void 0 : !0,
      inert: !l,
      children: y
    }
  );
}
function Ye({
  value: t,
  onChange: o,
  month: l,
  onMonthChange: y,
  minDate: h,
  maxDate: d,
  disabledDates: g,
  locale: _ = "en-US",
  className: $,
  showToday: K = !1
}) {
  const A = Ct(), c = Gt(), B = Pt(
    _e,
    we,
    De
  ), D = (Wt() ?? !1) && B, [E, ot] = j(
    () => t ? S(t) : void 0
  ), [Nt, H] = j(t), st = U(null), G = U(null), at = t ?? c, i = l ? S(l) : E ?? (at && S(at));
  !l && !E && i && ot(i);
  const w = i?.getTime(), jt = i ? k(i) : "pending", [J, kt] = j(w), [L, vt] = j(0);
  J !== w && (kt(w), vt(
    J === void 0 || w === void 0 ? 0 : w > J ? 1 : -1
  ));
  const Bt = z(
    () => w === void 0 ? [] : Mt(new Date(w)),
    [w]
  ), u = i ? be(i) : 0, M = I(u), [rt, Tt] = j([u, u]);
  qt(M, "change", (e) => {
    const n = [
      Math.floor(e + 1e-3),
      Math.ceil(e - 1e-3)
    ];
    Tt(
      (m) => m[0] === n[0] && m[1] === n[1] ? m : n
    );
  });
  const Q = i !== void 0, it = U(Q);
  tt(() => {
    if (!Q) return;
    const e = M.get();
    if (e === u) return;
    if (!it.current || D) {
      it.current = !0, M.jump(u);
      return;
    }
    Math.abs(u - e) > 2 && M.jump(u - Math.sign(u - e));
    const n = v(M, u, Me);
    return () => n.stop();
  }, [Q, u, D, M]);
  const Ft = Array.from(/* @__PURE__ */ new Set([rt[0], rt[1], u])).sort(
    (e, n) => e - n
  ), ct = z(
    () => new Intl.DateTimeFormat(_, { month: "long", year: "numeric" }),
    [_]
  ), lt = z(
    () => new Intl.DateTimeFormat(_, { weekday: "short" }),
    [_]
  ), St = z(
    () => Array.from(
      { length: 7 },
      (e, n) => lt.format(new Date(2024, 0, 7 + n))
    ),
    [lt]
  ), X = i ? ct.format(i) : "", O = t ? k(t) : "", [T, xt] = j({ key: O, date: t }), [F, $t] = j({ from: "", to: "", distance: 0 });
  if (T.key !== O) {
    const e = T.date && t ? Math.round(
      (p(t).getTime() - p(T.date).getTime()) / 864e5
    ) : 0, n = T.date && t ? t.getDay() - T.date.getDay() : 0;
    xt({ key: O, date: t }), $t({
      from: T.key,
      to: O,
      distance: Math.hypot(n, (e - n) / 7)
    });
  }
  const At = (e) => {
    if (!F.distance || D || e !== F.to && e !== F.from)
      return;
    const n = e === F.to ? Math.min(260, 95 + 85 * Math.log(F.distance)) : Math.max(20, 130 / F.distance);
    return { "--number-delay": `${Math.round(n)}ms` };
  }, b = (e) => wt(e, h) || Dt(e, d) || !!g?.(e), V = i && pt(i, -1), C = i && pt(i, 1), dt = !!(V && h && V.getTime() < S(h).getTime()), ht = !!(C && d && C.getTime() > S(d).getTime()), mt = !!(c && !b(c) && o), ut = !!(c && x(i, c) && (!mt || R(t, c))), Yt = (() => {
    const e = (n) => n && x(n, i) && !b(n) ? k(n) : "";
    return e(Nt) || e(t) || e(c) || k(
      Bt.flat().find((n) => x(n, i) && !b(n)) ?? /* @__PURE__ */ new Date(0)
    );
  })(), P = (e) => {
    const n = S(e);
    l || ot(n), y?.(n);
  };
  tt(() => {
    const e = G.current;
    if (!e) return;
    const n = st.current?.querySelector(
      `[data-present] [data-date="${e}"]`
    );
    n && (G.current = null, n.focus({ preventScroll: !0 }));
  });
  const Rt = (e, n, m) => {
    let a = wt(n, h) && h ? p(h) : Dt(n, d) && d ? p(d) : n;
    for (let N = 0; N < 42 && b(a); N += 1)
      a = f(a, m);
    b(a) || R(a, e) || (H(a), G.current = k(a), x(a, i) || P(a));
  }, It = (e, n) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault(), b(n) || o?.(n);
      return;
    }
    const a = {
      ArrowLeft: [f(n, -1), -1],
      ArrowRight: [f(n, 1), 1],
      ArrowUp: [f(n, -7), -1],
      ArrowDown: [f(n, 7), 1],
      Home: [f(n, -n.getDay()), 1],
      End: [f(n, 6 - n.getDay()), -1],
      PageUp: [_t(n, e.shiftKey ? -12 : -1), -1],
      PageDown: [_t(n, e.shiftKey ? 12 : 1), 1]
    }[e.key];
    a && (e.preventDefault(), Rt(n, a[0], a[1]));
  }, Kt = () => {
    !c || !i || ut || (H(c), x(c, i) || P(c), mt && !R(t, c) && o?.(c));
  }, gt = (...e) => e.filter(Boolean).join(" "), Et = (e) => {
    if (!t) return -1;
    const n = f(e, -e.getDay()), m = Math.round(
      (p(t).getTime() - n.getTime()) / 864e5
    );
    return m >= 0 && m < 42 ? m : -1;
  }, Lt = (e, n) => /* @__PURE__ */ Y(Vt, { children: [
    /* @__PURE__ */ r(ve, { cell: Et(e), reduced: D }),
    /* @__PURE__ */ r(
      "div",
      {
        className: s.grid,
        role: "grid",
        "aria-label": ct.format(e),
        children: Mt(e).map((m) => /* @__PURE__ */ r("div", { className: s.week, role: "row", children: m.map((a) => {
          const N = k(a), yt = R(a, t), ft = R(a, c);
          return /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              role: "gridcell",
              "data-date": N,
              "aria-label": a.toLocaleDateString(_, {
                dateStyle: "full"
              }),
              "aria-selected": yt,
              "aria-current": ft ? "date" : void 0,
              tabIndex: n && N === Yt ? 0 : -1,
              disabled: b(a),
              style: n ? At(N) : void 0,
              className: gt(
                s.day,
                !x(a, e) && s.outside,
                yt && s.selected,
                ft && s.today
              ),
              onFocus: () => H(a),
              onKeyDown: (Ot) => It(Ot, a),
              onClick: () => o?.(a),
              children: /* @__PURE__ */ r("span", { className: s.dayNumber, children: a.getDate() })
            },
            N
          );
        }) }, k(m[0])))
      }
    )
  ] });
  return /* @__PURE__ */ Y(
    "section",
    {
      className: gt(s.calendar, $),
      "aria-labelledby": A,
      children: [
        /* @__PURE__ */ Y("div", { className: s.header, children: [
          /* @__PURE__ */ Y("h2", { id: A, className: s.heading, children: [
            /* @__PURE__ */ r("span", { className: s.srOnly, children: X }),
            /* @__PURE__ */ r("span", { className: s.title, "aria-hidden": "true", children: /* @__PURE__ */ r(Ht, { initial: !1, custom: L, children: i && /* @__PURE__ */ r(
              nt.span,
              {
                className: s.titleRow,
                custom: L,
                variants: D || !L ? ke : je,
                initial: "enter",
                animate: "center",
                exit: "exit",
                children: X
              },
              jt
            ) }) })
          ] }),
          /* @__PURE__ */ r("span", { className: s.srOnly, "aria-live": "polite", children: L ? X : "" }),
          /* @__PURE__ */ Y("div", { className: s.navigation, children: [
            K && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                className: s.todayButton,
                "aria-disabled": ut || void 0,
                "aria-label": c ? `Today, ${c.toLocaleDateString(_, { dateStyle: "full" })}` : "Today",
                onClick: Kt,
                children: "Today"
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                className: s.navButton,
                "aria-label": "Previous month",
                "aria-disabled": dt || void 0,
                onClick: () => {
                  !dt && V && P(V);
                },
                children: /* @__PURE__ */ r(zt, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                className: s.navButton,
                "aria-label": "Next month",
                "aria-disabled": ht || void 0,
                onClick: () => {
                  !ht && C && P(C);
                },
                children: /* @__PURE__ */ r(Ut, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: s.weekdays, "aria-hidden": "true", children: St.map((e, n) => /* @__PURE__ */ r("span", { children: e.slice(0, 2) }, `${e}-${n}`)) }),
        /* @__PURE__ */ r("div", { className: s.monthViewport, ref: st, children: i ? Ft.map((e) => /* @__PURE__ */ r(
          Be,
          {
            index: e,
            position: M,
            present: e === u,
            children: Lt(Ne(e), e === u)
          },
          e
        )) : /* @__PURE__ */ r("div", { className: s.monthBody, "aria-hidden": "true", children: /* @__PURE__ */ r("div", { className: s.grid, children: Array.from({ length: 6 }, (e, n) => /* @__PURE__ */ r("div", { className: s.week, children: Array.from({ length: 7 }, (m, a) => /* @__PURE__ */ r("span", { className: s.placeholderDay }, a)) }, n)) }) }) })
      ]
    }
  );
}
export {
  Ye as Calendar,
  f as addDays,
  pt as addMonths,
  R as sameDay,
  p as startOfDay,
  Gt as useToday
};
