import "./date-range-picker.css";
import "./pui-foundation.css";
import { jsxs as C, jsx as o } from "react/jsx-runtime";
import { useId as Ae, useState as I, useMemo as X, useCallback as dt, useRef as W, useLayoutEffect as Q, useEffect as Kt, useSyncExternalStore as Se } from "react";
import { useMotionValue as w, animate as m, motion as v, AnimatePresence as ne, useReducedMotion as je, useIsPresent as Ke, useTransform as re } from "motion/react";
import { CalendarDays as We, ChevronDown as Ye, ChevronLeft as He, ChevronRight as ze } from "lucide-react";
/* empty css                               */
import { u as Oe } from "./chunks/use-today-kKR9rHd4.js";
import { m as f } from "./chunks/motion-tokens-CDoU2NWO.js";
const Ve = "_root_b9idq_4", Ue = "_surface_b9idq_18", Ge = "_trigger_b9idq_40", Je = "_triggerIcon_b9idq_60", Qe = "_chevron_b9idq_60", Xe = "_value_b9idq_62", Ze = "_rolling_b9idq_66", tn = "_word_b9idq_67", en = "_wordInner_b9idq_68", nn = "_panel_b9idq_71", rn = "_body_b9idq_72", on = "_rail_b9idq_75", an = "_railHighlight_b9idq_76", sn = "_preset_b9idq_77", ln = "_calendars_b9idq_97", cn = "_navButton_b9idq_98", dn = "_viewport_b9idq_122", un = "_months_b9idq_124", fn = "_month_b9idq_124", hn = "_monthTitle_b9idq_126", mn = "_grid_b9idq_127", pn = "_weekdays_b9idq_128", gn = "_weeks_b9idq_129", yn = "_week_b9idq_128", bn = "_cell_b9idq_131", wn = "_blank_b9idq_131", _n = "_layer_b9idq_134", vn = "_bar_b9idq_135", Dn = "_thumb_b9idq_136", xn = "_day_b9idq_139", kn = "_footer_b9idq_166", qn = "_summary_b9idq_167", Nn = "_summaryValue_b9idq_168", Mn = "_summaryCount_b9idq_169", Tn = "_actions_b9idq_170", $n = "_ghost_b9idq_171", Rn = "_primary_b9idq_171", In = "_srOnly_b9idq_193", i = {
  root: Ve,
  surface: Ue,
  trigger: Ge,
  triggerIcon: Je,
  chevron: Qe,
  value: Xe,
  rolling: Ze,
  word: tn,
  wordInner: en,
  panel: nn,
  body: rn,
  rail: on,
  railHighlight: an,
  preset: sn,
  calendars: ln,
  navButton: cn,
  viewport: dn,
  months: un,
  month: fn,
  monthTitle: hn,
  grid: mn,
  weekdays: pn,
  weeks: gn,
  week: yn,
  cell: bn,
  blank: wn,
  layer: _n,
  bar: vn,
  thumb: Dn,
  day: xn,
  footer: kn,
  summary: qn,
  summaryValue: Nn,
  summaryCount: Mn,
  actions: Tn,
  ghost: $n,
  primary: Rn,
  srOnly: In
}, Cn = 864e5, Ht = (t) => new Date(t.getFullYear(), t.getMonth(), t.getDate()), bt = (t) => new Date(t.getFullYear(), t.getMonth(), 1), Fn = (t) => new Date(t.getFullYear(), t.getMonth() + 1, 0), P = (t, r) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + r), O = (t, r) => new Date(t.getFullYear(), t.getMonth() + r, 1), pe = (t, r) => new Date(
  t.getFullYear(),
  t.getMonth() + r,
  Math.min(
    t.getDate(),
    new Date(t.getFullYear(), t.getMonth() + r + 1, 0).getDate()
  )
), k = (t, r) => Math.round((Ht(t).getTime() - Ht(r).getTime()) / Cn), B = (t, r) => (t.getFullYear() - r.getFullYear()) * 12 + t.getMonth() - r.getMonth(), at = (t, r) => !!(t && r && k(t, r) === 0), T = (t) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`, rt = (t) => {
  const [r, l, h] = t.split("-").map(Number);
  return new Date(r, l - 1, h);
}, ge = (t, r) => k(t, r) <= 0 ? { start: t, end: r } : { start: r, end: t }, Ln = (t, r) => !!(t && r && at(t.start, r.start) && at(t.end, r.end)), En = (t, r, l) => r && k(t, r) < 0 ? Ht(r) : l && k(t, l) > 0 ? Ht(l) : t, Bn = [
  { label: "Today", range: (t) => ({ start: t, end: t }) },
  {
    label: "Yesterday",
    range: (t) => ({ start: P(t, -1), end: P(t, -1) })
  },
  {
    label: "Last 7 days",
    range: (t) => ({ start: P(t, -6), end: t })
  },
  {
    label: "Last 30 days",
    range: (t) => ({ start: P(t, -29), end: t })
  },
  {
    label: "This month",
    range: (t) => ({ start: bt(t), end: t })
  },
  {
    label: "Last month",
    range: (t) => ({
      start: O(t, -1),
      end: Fn(O(t, -1))
    })
  },
  {
    label: "This quarter",
    range: (t) => ({
      start: new Date(
        t.getFullYear(),
        Math.floor(t.getMonth() / 3) * 3,
        1
      ),
      end: t
    })
  },
  {
    label: "Year to date",
    range: (t) => ({
      start: new Date(t.getFullYear(), 0, 1),
      end: t
    })
  }
], Pn = () => () => {
};
function An() {
  const t = Se(
    Pn,
    () => !0,
    () => !1
  );
  return !!je() && t;
}
const { blur: wt } = f, zt = [...f.ease.enter], Ot = [...f.ease.standard], _t = (t, r) => {
  const l = 2 * Math.PI / (t * 1.2);
  return {
    type: "spring",
    stiffness: l * l,
    damping: 2 * (1 - r) * l,
    mass: 1
  };
}, { smooth: xe, morph: ke, snappy: Sn } = f.spring, te = _t(xe.visualDuration, 0), ye = _t(Sn.visualDuration, 0), be = _t(ke.visualDuration, 0), ot = _t(ke.visualDuration, 0), we = _t(xe.visualDuration, 0), jn = 36, Kn = 712, yt = 8, Wn = {
  enter: (t) => ({
    opacity: 0,
    y: `${t * 0.45}em`,
    filter: `blur(${wt.subtle}px)`
  }),
  center: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: f.duration.standard, ease: zt }
  },
  exit: (t) => ({
    opacity: 0,
    y: `${t * -0.45}em`,
    filter: `blur(${wt.subtle}px)`,
    transition: { duration: f.duration.fast, ease: Ot }
  })
}, qe = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: f.duration.instant }
  },
  exit: { opacity: 0, transition: { duration: 0.08 } }
}, ee = {
  hidden: { opacity: 0, y: -4, filter: `blur(${wt.soft}px)` },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: f.duration.standard,
      ease: zt,
      delay: f.stagger.line
    }
  },
  gone: {
    opacity: 0,
    y: -2,
    filter: `blur(${wt.soft}px)`,
    transition: { duration: f.duration.instant, ease: Ot }
  }
}, Wt = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    transition: { duration: f.duration.instant }
  },
  gone: { opacity: 0, transition: { duration: 0.08 } }
}, Yn = {
  enter: (t) => ({ opacity: 0, x: t * 48 }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      x: we,
      opacity: { duration: f.duration.standard, ease: zt }
    }
  },
  exit: (t) => ({
    opacity: 0,
    x: t * -36,
    transition: {
      x: we,
      opacity: { duration: f.duration.fast, ease: Ot }
    }
  })
};
function Yt({
  text: t,
  direction: r,
  reduced: l
}) {
  const h = t.split(/\s+/).filter(Boolean);
  return /* @__PURE__ */ o("span", { className: i.rolling, "aria-hidden": "true", children: h.map((p, g) => /* @__PURE__ */ o("span", { className: i.word, children: /* @__PURE__ */ o(ne, { initial: !1, mode: "popLayout", custom: r, children: /* @__PURE__ */ o(
    v.span,
    {
      className: i.wordInner,
      custom: r,
      variants: l ? qe : Wn,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: p
    },
    p
  ) }) }, g)) });
}
function _e(t) {
  const r = t ? t.start.getTime() * 2 + t.end.getTime() : null, [l, h] = I(r), [p, g] = I(1);
  return r !== l && (h(r), g(
    r === null || l === null || r >= l ? 1 : -1
  )), p;
}
const ve = (t, r) => {
  const l = k(t, r);
  return { row: Math.floor(l / 7), col: l % 7 };
};
function Hn({
  row: t,
  segment: r,
  reduced: l
}) {
  const h = w(r?.left ?? 0), p = w(r?.width ?? 0), g = w(r ? 1 : 0), A = re(h, (D) => `${D}%`), q = re(p, (D) => `${D}%`), Y = W(!r);
  return Q(() => {
    if (!r) {
      Y.current = !0, m(g, 0, {
        duration: l ? 0 : f.duration.exit
      });
      return;
    }
    Y.current || l ? (h.jump(r.left), p.jump(r.width)) : (m(h, r.left, be), m(p, r.width, be)), Y.current = !1, m(g, 1, { duration: l ? 0 : f.duration.fast });
  }, [h, g, l, r, p]), /* @__PURE__ */ o(
    v.span,
    {
      className: i.bar,
      style: {
        left: A,
        width: q,
        opacity: g,
        top: `calc(${t} * var(--cell) + 3px)`
      }
    }
  );
}
function De({
  cell: t,
  reduced: r
}) {
  const l = w(t?.col ?? 0), h = w(t?.row ?? 0), p = w(t ? 1 : 0), g = w(t ? 1 : 0.8), A = re(
    () => `translate(${l.get() * 100}%, ${h.get() * 100}%) scale(${g.get()})`
  ), q = W(!t);
  return Q(() => {
    if (!t) {
      q.current = !0, m(p, 0, {
        duration: r ? 0 : f.duration.instant
      }), m(g, 0.8, {
        duration: r ? 0 : f.duration.instant
      });
      return;
    }
    q.current || r ? (l.jump(t.col), h.jump(t.row)) : (m(l, t.col, ot), m(h, t.row, ot)), q.current = !1, m(p, 1, { duration: r ? 0 : f.duration.fast }), m(g, 1, r ? { duration: 0 } : ot);
  }, [t, p, r, g, l, h]), /* @__PURE__ */ o(v.span, { className: i.thumb, style: { transform: A, opacity: p } });
}
function zn({
  month: t,
  range: r,
  tabbable: l,
  today: h,
  minDate: p,
  maxDate: g,
  weekStartsOn: A,
  reduced: q,
  instant: Y = !1,
  formatters: D,
  onPick: ut,
  onHover: ft,
  onKey: Vt,
  onFocusDay: d,
  idBase: F
}) {
  const $ = X(
    () => P(t, -((t.getDay() - A + 7) % 7)),
    [t, A]
  ), Z = X(
    () => Array.from(
      { length: 6 },
      (b, L) => Array.from({ length: 7 }, (c, N) => P($, L * 7 + N))
    ),
    [$]
  ), vt = `${F}-${T(t)}`, S = (b) => B(b, t) === 0, s = r?.start, V = r?.end, y = s ? T(s) : "", j = V ? T(V) : "", it = X(() => {
    if (!y || !j) return Z.map(() => null);
    const b = rt(y), L = rt(j), c = 100 / 7, N = (H) => k(H, $) % 7;
    return Z.map((H) => {
      const u = H.filter((tt) => B(tt, t) === 0);
      if (!u.length) return null;
      const K = u[0], z = u[u.length - 1], R = k(b, K) > 0 ? b : K, xt = k(L, z) < 0 ? L : z;
      if (k(R, xt) <= 0) {
        const tt = N(R), U = N(xt);
        return { left: tt * c, width: (U - tt + 1) * c };
      }
      return k(z, b) < 0 ? { left: (N(z) + 1) * c, width: 0 } : { left: N(K) * c, width: 0 };
    });
  }, [$, j, y, t, Z]), Dt = X(
    () => y && B(rt(y), t) === 0 ? ve(rt(y), $) : null,
    [y, t, $]
  ), x = X(
    () => j && j !== y && B(rt(j), t) === 0 ? ve(rt(j), $) : null,
    [j, y, t, $]
  );
  return /* @__PURE__ */ C("div", { className: i.month, children: [
    /* @__PURE__ */ o("p", { id: vt, className: i.monthTitle, children: D.title.format(t) }),
    /* @__PURE__ */ C("div", { role: "grid", "aria-labelledby": vt, className: i.grid, children: [
      /* @__PURE__ */ o("div", { role: "row", className: i.weekdays, children: Z[0].map((b) => /* @__PURE__ */ o(
        "span",
        {
          role: "columnheader",
          "aria-label": D.weekdayLong.format(b),
          children: D.weekday.format(b).slice(0, 2)
        },
        b.getDay()
      )) }),
      /* @__PURE__ */ C("div", { className: i.weeks, children: [
        /* @__PURE__ */ C("span", { className: i.layer, "aria-hidden": "true", children: [
          it.map((b, L) => /* @__PURE__ */ o(
            Hn,
            {
              row: L,
              segment: b,
              reduced: q || Y
            },
            L
          )),
          /* @__PURE__ */ o(De, { cell: Dt, reduced: q || Y }),
          /* @__PURE__ */ o(De, { cell: x, reduced: q || Y })
        ] }),
        Z.map((b, L) => /* @__PURE__ */ o("div", { role: "row", className: i.week, children: b.map((c) => {
          if (!S(c))
            return /* @__PURE__ */ o(
              "span",
              {
                role: "gridcell",
                className: i.blank
              },
              T(c)
            );
          const N = T(c), H = !!(p && k(c, p) < 0 || g && k(c, g) > 0), u = !!(s && V && k(c, s) >= 0 && k(c, V) <= 0), K = at(c, s) || at(c, V), z = at(c, h);
          return /* @__PURE__ */ o(
            "span",
            {
              role: "gridcell",
              "aria-selected": u,
              className: i.cell,
              children: /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: i.day,
                  "data-date": N,
                  "data-edge": K || void 0,
                  "data-range": u || void 0,
                  "data-today": z || void 0,
                  tabIndex: N === l ? 0 : -1,
                  disabled: H,
                  "aria-current": z ? "date" : void 0,
                  "aria-label": D.day.format(c),
                  onClick: () => ut(c),
                  onPointerEnter: () => {
                    H || ft(c);
                  },
                  onFocus: () => d(c),
                  onKeyDown: (R) => Vt(R, c),
                  children: /* @__PURE__ */ o("span", { children: c.getDate() })
                }
              )
            },
            N
          );
        }) }, L))
      ] })
    ] })
  ] });
}
function On({
  children: t,
  direction: r,
  reduced: l
}) {
  const h = Ke();
  return /* @__PURE__ */ o(
    v.div,
    {
      className: i.months,
      "data-current": h || void 0,
      inert: !h || void 0,
      custom: r,
      variants: l ? qe : Yn,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: t
    }
  );
}
function tr({
  value: t,
  defaultValue: r = null,
  onChange: l,
  label: h = "Date range",
  placeholder: p = "Select dates",
  presets: g = Bn,
  minDate: A,
  maxDate: q,
  weekStartsOn: Y = 0,
  locale: D = "en-US",
  months: ut = "auto",
  boundary: ft,
  className: Vt
}) {
  const d = An(), F = Oe(), $ = Ae(), [Z, vt] = I(r), S = t !== void 0 ? t : Z, [s, V] = I(!1), [y, j] = I(!1), [it, Dt] = I(0), [x, b] = I(
    () => bt(S?.end ?? new Date(2e3, 0, 1))
  ), [L, c] = I(1), [N, H] = I(S), [u, K] = I(null), [z, R] = I(null), [xt, tt] = I(!1), [U, ht] = I(""), mt = X(
    () => ({
      label: new Intl.DateTimeFormat(D, {
        month: "short",
        day: "numeric",
        year: "numeric"
      }),
      title: new Intl.DateTimeFormat(D, {
        month: "long",
        year: "numeric"
      }),
      day: new Intl.DateTimeFormat(D, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      }),
      weekday: new Intl.DateTimeFormat(D, { weekday: "short" }),
      weekdayLong: new Intl.DateTimeFormat(D, { weekday: "long" })
    }),
    [D]
  ), oe = dt(
    (e) => e ? at(e.start, e.end) ? mt.label.format(e.start) : mt.label.formatRange(e.start, e.end) : p,
    [mt, p]
  ), et = y ? 1 : 2, kt = X(
    () => Array.from({ length: et }, (e, n) => O(x, n)),
    [et, x]
  ), M = u ? ge(u, z ?? u) : N, qt = F && !u ? g.findIndex((e) => Ln(e.range(F), N)) : -1, ae = M ? k(M.end, M.start) + 1 : 0, ie = _e(S), se = _e(M), Nt = W(null), Mt = W(null), Tt = W(null), le = W(null), st = W(null), $t = w("100%"), Rt = w("100%"), It = w(0), Ct = w(0), Ft = w("auto"), Lt = W({
    trigger: { w: 0, h: 0 },
    panel: null
  }), Ut = W({ open: !1, reduced: !1, ready: !1 }), Gt = W(!1), ce = W(ft);
  Q(() => {
    ce.current = ft;
  }, [ft]);
  const Et = dt(() => {
    const e = ce.current?.(), n = { left: 0, right: document.documentElement.clientWidth };
    if (!e) return n;
    const a = e.getBoundingClientRect();
    return {
      left: Math.max(n.left, a.left),
      right: Math.min(n.right, a.right)
    };
  }, []), de = dt(() => {
    Gt.current = !1;
    const { trigger: e, panel: n } = Lt.current, a = Ut.current;
    if (!e.w) return;
    const _ = a.open && n ? n : null, nt = _ ?? e;
    let E = 0;
    if (_ && Nt.current) {
      const jt = Nt.current.getBoundingClientRect(), me = Et();
      E = Math.min(0, me.right - yt - (jt.left + _.w)), E = Math.max(E, me.left + yt - jt.left);
    }
    if (!a.ready || a.reduced) {
      $t.jump(nt.w), Rt.jump(nt.h), It.jump(_ ? 1 : 0), Ct.jump(E), Ft.jump(e.w), a.ready = !0;
      return;
    }
    const ct = _ || a.open ? te : ye;
    m($t, nt.w, ct), m(Rt, nt.h, ct), m(It, _ ? 1 : 0, ct), m(Ct, E, ct), m(Ft, e.w, f.spring.morph);
  }, [Et, Rt, It, Ft, $t, Ct]), G = dt(() => {
    Gt.current || (Gt.current = !0, queueMicrotask(de));
  }, [de]);
  Q(() => {
    Ut.current.open = s, Ut.current.reduced = d, s || (Lt.current.panel = null), G();
  }, [s, d, G]), Q(() => {
    const e = Mt.current;
    if (!e) return;
    const n = () => {
      Lt.current.trigger = { w: e.offsetWidth, h: e.offsetHeight }, G();
    };
    if (n(), typeof ResizeObserver > "u") return;
    const a = new ResizeObserver(n);
    return a.observe(e), () => a.disconnect();
  }, [G]), Q(() => {
    const e = Tt.current;
    if (!s || !e) return;
    const n = () => {
      Lt.current.panel = { w: e.offsetWidth, h: e.offsetHeight }, G();
    };
    if (n(), typeof ResizeObserver > "u") return;
    const a = new ResizeObserver(n);
    return a.observe(e), () => a.disconnect();
  }, [s, G]), Kt(() => {
    if (!s) return;
    const e = requestAnimationFrame(() => {
      const n = Tt.current;
      if (!n) return;
      const a = n.getBoundingClientRect(), _ = a.bottom - (window.innerHeight - yt);
      _ <= 0 || window.scrollBy({
        top: Math.min(_, Math.max(0, a.top - yt)),
        behavior: d ? "instant" : "smooth"
      });
    });
    return () => cancelAnimationFrame(e);
  }, [s, d]), Kt(() => {
    if (s) return;
    const e = Mt.current;
    if (!e) return;
    const n = e.getBoundingClientRect();
    (n.bottom < 0 || n.top > window.innerHeight) && e.scrollIntoView({
      block: "center",
      behavior: d ? "instant" : "smooth"
    });
  }, [s, d]);
  const Jt = dt(() => {
    const e = Et(), n = Math.max(0, e.right - e.left - yt * 2);
    return { single: ut === 1 || ut === "auto" && n < Kn, width: Math.min(352, n) };
  }, [Et, ut]);
  Kt(() => {
    if (!s) return;
    const e = () => {
      const n = Jt();
      j(n.single), Dt(n.width), G();
    };
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, [Jt, s, G]);
  const ue = (e, n, a) => {
    const _ = bt(e?.end ?? a);
    return n ? _ : O(_, -1);
  }, Ne = () => {
    if (!F) return;
    const e = Jt();
    j(e.single), Dt(e.width), H(S), K(null), R(null), b(ue(S, e.single, F)), c(0), ht(T(S?.start ?? F)), st.current = "day", V(!0);
  }, lt = dt((e) => {
    e && (st.current = "trigger"), c(0), V(!1), K(null), R(null);
  }, []), Me = () => {
    const e = u ? { start: u, end: u } : N;
    e && (t === void 0 && vt(e), l?.(e), lt(!0));
  };
  Q(() => {
    const e = st.current;
    if (e) {
      if (e === "trigger" && !s) {
        st.current = null, Mt.current?.focus({ preventScroll: !0 });
        return;
      }
      if (e === "day" && s) {
        const n = Tt.current?.querySelector(
          `[data-current] [data-date="${U}"]`
        );
        n && (st.current = null, n.focus({ preventScroll: !0 }));
      }
    }
  }, [U, s, x, y]), Kt(() => {
    if (!s) return;
    const e = (n) => {
      Nt.current?.contains(n.target) || lt(!1);
    };
    return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
  }, [lt, s]);
  const Te = (e) => {
    e.key === "Escape" && s && (e.preventDefault(), e.stopPropagation(), lt(!0));
  }, $e = (e) => {
    const n = e.relatedTarget;
    s && n && !e.currentTarget.contains(n) && lt(!1);
  }, pt = (e) => {
    const n = B(e, x);
    n && (c(Math.sign(n)), b(e));
  }, Re = (e) => {
    const n = x, a = O(x, et - 1);
    B(e.start, n) >= 0 && B(e.end, a) <= 0 || pt(ue(e, y, e.end));
  }, Ie = (e) => {
    if (ht(T(e)), !u) {
      K(e), R(e);
      return;
    }
    H(ge(u, e)), K(null), R(null);
  }, Ce = (e) => {
    if (!F) return;
    const n = e.range(F);
    H(n), K(null), R(null), ht(T(n.start)), Re(n);
  }, Fe = (e, n) => {
    const a = (n.getDay() - Y + 7) % 7, nt = {
      ArrowLeft: () => P(n, -1),
      ArrowRight: () => P(n, 1),
      ArrowUp: () => P(n, -7),
      ArrowDown: () => P(n, 7),
      Home: () => P(n, -a),
      End: () => P(n, 6 - a),
      PageUp: () => pe(n, e.shiftKey ? -12 : -1),
      PageDown: () => pe(n, e.shiftKey ? 12 : 1)
    }[e.key];
    if (!nt) return;
    e.preventDefault();
    const E = En(nt(), A, q);
    ht(T(E)), tt(!0), u && R(E), st.current = "day";
    const ct = x, jt = O(x, et - 1);
    B(E, ct) < 0 ? pt(bt(E)) : B(E, jt) > 0 && pt(O(bt(E), -(et - 1)));
  }, Le = (e) => {
    const n = y ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
    if (!n.includes(e.key)) return;
    const a = Array.from(
      e.currentTarget.querySelectorAll("[data-preset]")
    ), _ = a.indexOf(document.activeElement);
    _ < 0 || (e.preventDefault(), a[(_ + (e.key === n[1] ? 1 : -1) + a.length) % a.length]?.focus());
  }, Ee = X(() => {
    const e = (n) => kt.some((a) => B(n, a) === 0);
    return U && e(rt(U)) ? U : M && e(M.start) ? T(M.start) : T(kt[0]);
  }, [U, M, kt]), Bt = w(0), Pt = w(0), At = w(0), St = w(0), gt = w(0);
  Q(() => {
    const e = le.current, n = qt < 0 ? null : e?.querySelector(`[data-preset="${qt}"]`);
    if (!e || !n) {
      m(gt, 0, { duration: d ? 0 : f.duration.exit });
      return;
    }
    const a = [
      n.offsetLeft,
      n.offsetTop,
      n.offsetWidth,
      n.offsetHeight
    ];
    gt.get() < 0.05 || d ? (Bt.jump(a[0]), Pt.jump(a[1]), At.jump(a[2]), St.jump(a[3])) : (m(Bt, a[0], ot), m(Pt, a[1], ot), m(At, a[2], ot), m(St, a[3], ot)), m(gt, 1, { duration: d ? 0 : f.duration.fast }), y && (n.offsetLeft < e.scrollLeft || n.offsetLeft + n.offsetWidth > e.scrollLeft + e.clientWidth) && e.scrollTo({
      left: n.offsetLeft - 12,
      behavior: d ? "auto" : "smooth"
    });
  }, [qt, y, gt, St, At, Bt, Pt, s, d]);
  const Qt = oe(S), fe = M ? oe(M) : "No dates", Xt = M ? `${ae} ${ae === 1 ? "day" : "days"}` : "", Be = s ? u ? `Start ${mt.label.format(u)}. Choose an end date.` : M ? `${fe}, ${Xt}` : "" : "", J = d ? void 0 : `${$}-value`, Pe = y && it ? Math.max(32, Math.min(42, Math.floor((it - 24) / 7))) : jn, he = s ? d ? { opacity: 0 } : { opacity: 0, filter: `blur(${wt.subtle}px)` } : { opacity: 1, filter: "blur(0px)" }, Zt = s ? { duration: f.duration.instant, ease: Ot } : {
    duration: f.duration.standard,
    ease: zt,
    delay: d ? 0 : 0.1
  };
  return /* @__PURE__ */ C(
    v.div,
    {
      ref: Nt,
      className: [i.root, Vt].filter(Boolean).join(" "),
      style: { width: Ft },
      "data-open": s || void 0,
      onKeyDown: Te,
      onBlur: $e,
      children: [
        /* @__PURE__ */ C(
          "button",
          {
            ref: Mt,
            type: "button",
            className: i.trigger,
            "aria-haspopup": "dialog",
            "aria-expanded": s,
            "aria-controls": s ? `${$}-panel` : void 0,
            "aria-label": `${h}: ${Qt}`,
            disabled: !F,
            inert: s || void 0,
            onClick: Ne,
            children: [
              /* @__PURE__ */ o(
                v.span,
                {
                  className: i.triggerIcon,
                  initial: !1,
                  animate: he,
                  transition: Zt,
                  children: /* @__PURE__ */ o(We, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                }
              ),
              s || !J ? /* @__PURE__ */ o(
                v.span,
                {
                  className: i.value,
                  "data-empty": !S || void 0,
                  initial: !1,
                  animate: s ? { opacity: 0 } : { opacity: 1 },
                  transition: Zt,
                  children: /* @__PURE__ */ o(
                    Yt,
                    {
                      text: Qt,
                      direction: ie,
                      reduced: d
                    }
                  )
                },
                "resting"
              ) : /* @__PURE__ */ o(
                v.span,
                {
                  layoutId: J,
                  layout: "position",
                  className: i.value,
                  "data-empty": !S || void 0,
                  transition: ye,
                  children: /* @__PURE__ */ o(
                    Yt,
                    {
                      text: Qt,
                      direction: ie,
                      reduced: d
                    }
                  )
                },
                "shared"
              ),
              /* @__PURE__ */ o(
                v.span,
                {
                  className: i.chevron,
                  initial: !1,
                  animate: he,
                  transition: Zt,
                  children: /* @__PURE__ */ o(Ye, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ o(
          v.div,
          {
            className: i.surface,
            style: { width: $t, height: Rt, x: Ct, "--drp-open": It },
            children: /* @__PURE__ */ o(ne, { children: s && F && /* @__PURE__ */ C(
              v.div,
              {
                ref: Tt,
                id: `${$}-panel`,
                className: i.panel,
                role: "dialog",
                "aria-label": h,
                "data-compact": y || void 0,
                style: {
                  "--cell": `${Pe}px`,
                  width: y && it ? it : void 0
                },
                exit: {
                  opacity: 1,
                  transition: { duration: f.duration.fast }
                },
                children: [
                  /* @__PURE__ */ C(
                    v.div,
                    {
                      className: i.body,
                      variants: d ? Wt : ee,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: [
                        /* @__PURE__ */ C(
                          "div",
                          {
                            ref: le,
                            className: i.rail,
                            role: "group",
                            "aria-label": "Presets",
                            onKeyDown: Le,
                            children: [
                              /* @__PURE__ */ o(
                                v.span,
                                {
                                  className: i.railHighlight,
                                  style: { x: Bt, y: Pt, width: At, height: St, opacity: gt },
                                  "aria-hidden": "true"
                                }
                              ),
                              g.map((e, n) => /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: i.preset,
                                  "data-preset": n,
                                  "aria-pressed": n === qt,
                                  onClick: () => Ce(e),
                                  children: e.label
                                },
                                e.label
                              ))
                            ]
                          }
                        ),
                        /* @__PURE__ */ C(
                          "div",
                          {
                            className: i.calendars,
                            onPointerLeave: () => {
                              u && R(null);
                            },
                            children: [
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: i.navButton,
                                  "data-side": "prev",
                                  "aria-label": "Previous month",
                                  onClick: () => pt(O(x, -1)),
                                  disabled: !!(A && B(x, A) <= 0),
                                  children: /* @__PURE__ */ o(
                                    He,
                                    {
                                      size: 16,
                                      strokeWidth: 1.75,
                                      "aria-hidden": "true"
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: i.navButton,
                                  "data-side": "next",
                                  "aria-label": "Next month",
                                  onClick: () => pt(O(x, 1)),
                                  disabled: !!(q && B(O(x, et - 1), q) >= 0),
                                  children: /* @__PURE__ */ o(
                                    ze,
                                    {
                                      size: 16,
                                      strokeWidth: 1.75,
                                      "aria-hidden": "true"
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ o("div", { className: i.viewport, children: /* @__PURE__ */ o(ne, { initial: !1, custom: L, children: /* @__PURE__ */ o(
                                On,
                                {
                                  direction: L,
                                  reduced: d,
                                  children: kt.map((e) => /* @__PURE__ */ o(
                                    zn,
                                    {
                                      month: e,
                                      range: M,
                                      tabbable: Ee,
                                      today: F,
                                      minDate: A,
                                      maxDate: q,
                                      weekStartsOn: Y,
                                      reduced: d,
                                      formatters: mt,
                                      idBase: $,
                                      onPick: Ie,
                                      instant: xt,
                                      onHover: (n) => {
                                        tt(!1), u && R(n);
                                      },
                                      onKey: Fe,
                                      onFocusDay: (n) => ht(T(n))
                                    },
                                    T(e)
                                  ))
                                },
                                `${T(x)}-${et}`
                              ) }) })
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ C("div", { className: i.footer, children: [
                    /* @__PURE__ */ C("div", { className: i.summary, children: [
                      /* @__PURE__ */ o(
                        v.span,
                        {
                          layoutId: J,
                          layout: J ? "position" : void 0,
                          className: i.summaryValue,
                          transition: te,
                          variants: J ? void 0 : Wt,
                          initial: J ? void 0 : "hidden",
                          animate: J ? void 0 : "shown",
                          exit: J ? void 0 : "gone",
                          children: /* @__PURE__ */ o(
                            Yt,
                            {
                              text: fe,
                              direction: se,
                              reduced: d
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ o(
                        v.span,
                        {
                          className: i.summaryCount,
                          variants: d ? Wt : ee,
                          initial: "hidden",
                          animate: "shown",
                          exit: "gone",
                          children: Xt && /* @__PURE__ */ o(
                            Yt,
                            {
                              text: u && at(u, z) ? "Pick an end date" : Xt,
                              direction: se,
                              reduced: d
                            }
                          )
                        }
                      )
                    ] }),
                    /* @__PURE__ */ C(
                      v.div,
                      {
                        className: i.actions,
                        variants: d ? Wt : ee,
                        initial: "hidden",
                        animate: "shown",
                        exit: "gone",
                        children: [
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              className: i.ghost,
                              onClick: () => lt(!0),
                              children: "Cancel"
                            }
                          ),
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              className: i.primary,
                              onClick: Me,
                              disabled: !M,
                              children: "Apply"
                            }
                          )
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("p", { className: i.srOnly, "aria-live": "polite", children: Be })
                ]
              },
              "panel"
            ) })
          }
        )
      ]
    }
  );
}
export {
  tr as DateRangePicker,
  tr as default,
  Bn as defaultDateRangePresets,
  Oe as useToday
};
