import "./calendar.css";
import "./pui-foundation.css";
import { jsxs as R, jsx as r, Fragment as Vt } from "react/jsx-runtime";
import { useId as Ct, useSyncExternalStore as Pt, useState as k, useRef as U, useMemo as z, useLayoutEffect as tt } from "react";
import { ChevronLeft as zt, ChevronRight as Ut } from "lucide-react";
import { useReducedMotion as Wt, useMotionValue as K, useMotionValueEvent as qt, animate as B, AnimatePresence as Ht, motion as nt, useTransform as et } from "motion/react";
/* empty css                               */
import { u as Gt } from "./chunks/use-today-kKR9rHd4.js";
import { m as q } from "./chunks/motion-tokens-CDoU2NWO.js";
const Jt = "_calendar_1no60_3", Qt = "_header_1no60_5", Xt = "_heading_1no60_6", Zt = "_navigation_1no60_6", te = "_title_1no60_9", ee = "_titleRow_1no60_11", ne = "_srOnly_1no60_13", oe = "_navButton_1no60_16", se = "_todayButton_1no60_16", ae = "_weekdays_1no60_22", re = "_week_1no60_22", ie = "_monthViewport_1no60_26", ce = "_monthBody_1no60_27", le = "_grid_1no60_29", de = "_placeholderDay_1no60_30", he = "_day_1no60_31", me = "_dayNumber_1no60_34", ue = "_highlight_1no60_36", ge = "_highlightFill_1no60_37", ye = "_selected_1no60_38", fe = "_outside_1no60_41", pe = "_today_1no60_16", s = {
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
}, p = (t) => new Date(t.getFullYear(), t.getMonth(), t.getDate()), x = (t) => new Date(t.getFullYear(), t.getMonth(), 1), I = (t, o) => !!(t && o && t.getFullYear() === o.getFullYear() && t.getMonth() === o.getMonth() && t.getDate() === o.getDate()), $ = (t, o) => !!(t && o && t.getFullYear() === o.getFullYear() && t.getMonth() === o.getMonth()), f = (t, o) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + o), pt = (t, o) => new Date(t.getFullYear(), t.getMonth() + o, 1), _t = (t, o) => new Date(
  t.getFullYear(),
  t.getMonth() + o,
  Math.min(
    t.getDate(),
    new Date(t.getFullYear(), t.getMonth() + o + 1, 0).getDate()
  )
), wt = (t, o) => !!(o && p(t).getTime() < p(o).getTime()), Dt = (t, o) => !!(o && p(t).getTime() > p(o).getTime()), v = (t) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`, Mt = (t) => {
  const o = f(t, -t.getDay());
  return Array.from(
    { length: 6 },
    (l, y) => Array.from({ length: 7 }, (h, d) => f(o, y * 7 + d))
  );
}, _e = () => () => {
}, we = () => !0, De = () => !1, { spring: Z, duration: bt, ease: W } = q, Me = {
  ...q.spring.smooth,
  restDelta: 2e-3
}, be = (t) => t.getFullYear() * 12 + t.getMonth(), Ne = (t) => new Date(Math.floor(t / 12), (t % 12 + 12) % 12, 1), ke = {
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
}, ve = {
  enter: { opacity: 1, x: 0 },
  center: { opacity: 1, x: 0, transition: { duration: 0 } },
  exit: { opacity: 0, transition: { duration: 0 } }
};
function Be({ cell: t, reduced: o }) {
  const l = t >= 0, y = K(l ? t % 7 : 0), h = K(l ? Math.floor(t / 7) : 0), d = K(l ? 1 : 0), g = K(l ? 1 : 0.7), _ = et(
    () => `translate(calc(${y.get()} * (100% + 4px)), calc(${h.get()} * (100% + 4px))) scale(${g.get()})`
  ), A = U(!l);
  return tt(() => {
    if (!l) {
      A.current = !0;
      const T = o ? { duration: 0 } : { duration: q.duration.fast, ease: W.standard }, D = [B(d, 0, T), B(g, 0.7, T)];
      return () => D.forEach((E) => E.stop());
    }
    const j = t % 7, Y = Math.floor(t / 7), c = [];
    return A.current || o ? (y.jump(j), h.jump(Y)) : c.push(
      B(y, j, Z.morph),
      B(h, Y, Z.morph)
    ), A.current = !1, c.push(
      B(
        d,
        1,
        o ? { duration: 0 } : { duration: bt.fast, ease: W.enter }
      ),
      B(g, 1, o ? { duration: 0 } : Z.snappy)
    ), () => c.forEach((T) => T.stop());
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
function Te({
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
function Ie({
  value: t,
  onChange: o,
  month: l,
  onMonthChange: y,
  minDate: h,
  maxDate: d,
  disabledDates: g,
  locale: _ = "en-US",
  className: A,
  showToday: j = !1
}) {
  const Y = Ct(), c = Gt(), T = Pt(
    _e,
    we,
    De
  ), D = (Wt() ?? !1) && T, [E, ot] = k(
    () => t ? x(t) : void 0
  ), [Nt, H] = k(t), st = U(null), G = U(null), at = t ?? c, i = l ? x(l) : E ?? (at && x(at));
  !l && !E && i && ot(i);
  const w = i?.getTime(), kt = i ? v(i) : "pending", [J, vt] = k(w), [L, Bt] = k(0);
  J !== w && (vt(w), Bt(
    J === void 0 || w === void 0 ? 0 : w > J ? 1 : -1
  ));
  const Tt = z(
    () => w === void 0 ? [] : Mt(new Date(w)),
    [w]
  ), u = i ? be(i) : 0, M = K(u), [rt, Ft] = k([u, u]);
  qt(M, "change", (e) => {
    const n = [
      Math.floor(e + 1e-3),
      Math.ceil(e - 1e-3)
    ];
    Ft(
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
    const n = B(M, u, Me);
    return () => n.stop();
  }, [Q, u, D, M]);
  const St = Array.from(/* @__PURE__ */ new Set([rt[0], rt[1], u])).sort(
    (e, n) => e - n
  ), ct = z(
    () => new Intl.DateTimeFormat(_, { month: "long", year: "numeric" }),
    [_]
  ), lt = z(
    () => new Intl.DateTimeFormat(_, { weekday: "short" }),
    [_]
  ), xt = z(
    () => Array.from(
      { length: 7 },
      (e, n) => lt.format(new Date(2024, 0, 7 + n))
    ),
    [lt]
  ), X = i ? ct.format(i) : "", O = t ? v(t) : "", [F, $t] = k({ key: O, date: t }), [S, At] = k({ from: "", to: "", distance: 0 });
  if (F.key !== O) {
    const e = F.date && t ? Math.round(
      (p(t).getTime() - p(F.date).getTime()) / 864e5
    ) : 0, n = F.date && t ? t.getDay() - F.date.getDay() : 0;
    $t({ key: O, date: t }), At({
      from: F.key,
      to: O,
      distance: Math.hypot(n, (e - n) / 7)
    });
  }
  const Yt = (e) => {
    if (!S.distance || D || e !== S.to && e !== S.from)
      return;
    const n = e === S.to ? Math.min(260, 95 + 85 * Math.log(S.distance)) : Math.max(20, 130 / S.distance);
    return { "--number-delay": `${Math.round(n)}ms` };
  }, b = (e) => wt(e, h) || Dt(e, d) || !!g?.(e), V = i && pt(i, -1), C = i && pt(i, 1), dt = !!(V && h && V.getTime() < x(h).getTime()), ht = !!(C && d && C.getTime() > x(d).getTime()), mt = !!(c && !b(c) && o), ut = !!(c && $(i, c) && (!mt || I(t, c))), Rt = (() => {
    const e = (n) => n && $(n, i) && !b(n) ? v(n) : "";
    return e(Nt) || e(t) || e(c) || v(
      Tt.flat().find((n) => $(n, i) && !b(n)) ?? /* @__PURE__ */ new Date(0)
    );
  })(), P = (e) => {
    const n = x(e);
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
  const It = (e, n, m) => {
    let a = wt(n, h) && h ? p(h) : Dt(n, d) && d ? p(d) : n;
    for (let N = 0; N < 42 && b(a); N += 1)
      a = f(a, m);
    b(a) || I(a, e) || (H(a), G.current = v(a), $(a, i) || P(a));
  }, Kt = (e, n) => {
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
    a && (e.preventDefault(), It(n, a[0], a[1]));
  }, jt = () => {
    !c || !i || ut || (H(c), $(c, i) || P(c), mt && !I(t, c) && o?.(c));
  }, gt = (...e) => e.filter(Boolean).join(" "), Et = (e) => {
    if (!t) return -1;
    const n = f(e, -e.getDay()), m = Math.round(
      (p(t).getTime() - n.getTime()) / 864e5
    );
    return m >= 0 && m < 42 ? m : -1;
  }, Lt = (e, n) => /* @__PURE__ */ R(Vt, { children: [
    /* @__PURE__ */ r(Be, { cell: Et(e), reduced: D }),
    /* @__PURE__ */ r(
      "div",
      {
        className: s.grid,
        role: "grid",
        "aria-label": ct.format(e),
        children: Mt(e).map((m) => /* @__PURE__ */ r("div", { className: s.week, role: "row", children: m.map((a) => {
          const N = v(a), yt = I(a, t), ft = I(a, c);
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
              tabIndex: n && N === Rt ? 0 : -1,
              disabled: b(a),
              style: n ? Yt(N) : void 0,
              className: gt(
                s.day,
                !$(a, e) && s.outside,
                yt && s.selected,
                ft && s.today
              ),
              onFocus: () => H(a),
              onKeyDown: (Ot) => Kt(Ot, a),
              onClick: () => o?.(a),
              children: /* @__PURE__ */ r("span", { className: s.dayNumber, children: a.getDate() })
            },
            N
          );
        }) }, v(m[0])))
      }
    )
  ] });
  return /* @__PURE__ */ R(
    "section",
    {
      className: gt(s.calendar, A),
      "aria-labelledby": Y,
      children: [
        /* @__PURE__ */ R("div", { className: s.header, children: [
          /* @__PURE__ */ R("h2", { id: Y, className: s.heading, children: [
            /* @__PURE__ */ r("span", { className: s.srOnly, children: X }),
            /* @__PURE__ */ r("span", { className: s.title, "aria-hidden": "true", children: /* @__PURE__ */ r(Ht, { initial: !1, custom: L, children: i && /* @__PURE__ */ r(
              nt.span,
              {
                className: s.titleRow,
                custom: L,
                variants: D || !L ? ve : ke,
                initial: "enter",
                animate: "center",
                exit: "exit",
                children: X
              },
              kt
            ) }) })
          ] }),
          /* @__PURE__ */ r("span", { className: s.srOnly, "aria-live": "polite", children: L ? X : "" }),
          /* @__PURE__ */ R("div", { className: s.navigation, children: [
            j && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                className: s.todayButton,
                "aria-disabled": ut || void 0,
                "aria-label": c ? `Today, ${c.toLocaleDateString(_, { dateStyle: "full" })}` : "Today",
                onClick: jt,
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
        /* @__PURE__ */ r("div", { className: s.weekdays, "aria-hidden": "true", children: xt.map((e, n) => /* @__PURE__ */ r("span", { children: e.slice(0, 2) }, `${e}-${n}`)) }),
        /* @__PURE__ */ r("div", { className: s.monthViewport, ref: st, children: i ? St.map((e) => /* @__PURE__ */ r(
          Te,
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
  Ie as Calendar,
  f as addDays,
  pt as addMonths,
  I as sameDay,
  p as startOfDay,
  Gt as useToday
};
