import "./date-range-picker.css";
import { jsxs as C, jsx as o } from "react/jsx-runtime";
import { useId as Ke, useState as L, useMemo as X, useCallback as ut, useRef as Y, useLayoutEffect as Q, useEffect as Wt, useSyncExternalStore as We } from "react";
import { useMotionValue as w, animate as h, motion as _, AnimatePresence as ne, useReducedMotion as Ye, useIsPresent as He, useTransform as re } from "motion/react";
import { CalendarDays as ze, ChevronDown as Oe, ChevronLeft as qe, ChevronRight as Ve } from "lucide-react";
import { m as f } from "./chunks/pui-foundation-BrmobllZ.js";
import { u as Ue } from "./chunks/use-today-kKR9rHd4.js";
const Ge = "_root_19vp8_4", Je = "_surface_19vp8_18", Qe = "_trigger_19vp8_37", Xe = "_triggerIcon_19vp8_57", Ze = "_chevron_19vp8_57", tn = "_value_19vp8_59", en = "_rolling_19vp8_63", nn = "_word_19vp8_64", rn = "_wordInner_19vp8_65", on = "_panel_19vp8_68", an = "_body_19vp8_69", sn = "_rail_19vp8_71", ln = "_railHighlight_19vp8_72", cn = "_preset_19vp8_73", un = "_calendars_19vp8_93", dn = "_navButton_19vp8_94", fn = "_viewport_19vp8_117", pn = "_months_19vp8_119", hn = "_month_19vp8_119", mn = "_monthTitle_19vp8_121", gn = "_grid_19vp8_122", yn = "_weekdays_19vp8_123", vn = "_weeks_19vp8_124", wn = "_week_19vp8_123", _n = "_cell_19vp8_126", bn = "_blank_19vp8_126", Dn = "_layer_19vp8_129", xn = "_bar_19vp8_130", kn = "_thumb_19vp8_131", Nn = "_day_19vp8_134", Mn = "_footer_19vp8_161", Rn = "_summary_19vp8_162", Tn = "_summaryValue_19vp8_163", In = "_summaryCount_19vp8_164", $n = "_actions_19vp8_165", Ln = "_ghost_19vp8_166", Cn = "_primary_19vp8_166", Fn = "_srOnly_19vp8_188", s = {
  root: Ge,
  surface: Je,
  trigger: Qe,
  triggerIcon: Xe,
  chevron: Ze,
  value: tn,
  rolling: en,
  word: nn,
  wordInner: rn,
  panel: on,
  body: an,
  rail: sn,
  railHighlight: ln,
  preset: cn,
  calendars: un,
  navButton: dn,
  viewport: fn,
  months: pn,
  month: hn,
  monthTitle: mn,
  grid: gn,
  weekdays: yn,
  weeks: vn,
  week: wn,
  cell: _n,
  blank: bn,
  layer: Dn,
  bar: xn,
  thumb: kn,
  day: Nn,
  footer: Mn,
  summary: Rn,
  summaryValue: Tn,
  summaryCount: In,
  actions: $n,
  ghost: Ln,
  primary: Cn,
  srOnly: Fn
}, En = 864e5, zt = (t) => new Date(t.getFullYear(), t.getMonth(), t.getDate()), vt = (t) => new Date(t.getFullYear(), t.getMonth(), 1), Pn = (t) => new Date(t.getFullYear(), t.getMonth() + 1, 0), B = (t, r) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + r), q = (t, r) => new Date(t.getFullYear(), t.getMonth() + r, 1), ge = (t, r) => new Date(
  t.getFullYear(),
  t.getMonth() + r,
  Math.min(
    t.getDate(),
    new Date(t.getFullYear(), t.getMonth() + r + 1, 0).getDate()
  )
), k = (t, r) => Math.round((zt(t).getTime() - zt(r).getTime()) / En), A = (t, r) => (t.getFullYear() - r.getFullYear()) * 12 + t.getMonth() - r.getMonth(), at = (t, r) => !!(t && r && k(t, r) === 0), T = (t) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`, rt = (t) => {
  const [r, l, p] = t.split("-").map(Number);
  return new Date(r, l - 1, p);
}, ye = (t, r) => k(t, r) <= 0 ? { start: t, end: r } : { start: r, end: t }, An = (t, r) => !!(t && r && at(t.start, r.start) && at(t.end, r.end)), Bn = (t, r, l) => r && k(t, r) < 0 ? zt(r) : l && k(t, l) > 0 ? zt(l) : t, Sn = [
  { label: "Today", range: (t) => ({ start: t, end: t }) },
  {
    label: "Yesterday",
    range: (t) => ({ start: B(t, -1), end: B(t, -1) })
  },
  {
    label: "Last 7 days",
    range: (t) => ({ start: B(t, -6), end: t })
  },
  {
    label: "Last 30 days",
    range: (t) => ({ start: B(t, -29), end: t })
  },
  {
    label: "This month",
    range: (t) => ({ start: vt(t), end: t })
  },
  {
    label: "Last month",
    range: (t) => ({
      start: q(t, -1),
      end: Pn(q(t, -1))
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
], jn = () => () => {
};
function Kn() {
  const t = We(
    jn,
    () => !0,
    () => !1
  );
  return !!Ye() && t;
}
const { blur: wt } = f, Ot = [...f.ease.enter], qt = [...f.ease.standard], _t = (t, r) => {
  const l = 2 * Math.PI / (t * 1.2);
  return {
    type: "spring",
    stiffness: l * l,
    damping: 2 * (1 - r) * l,
    mass: 1
  };
}, { smooth: Ne, morph: Me, snappy: Wn } = f.spring, te = _t(Ne.visualDuration, 0), ve = _t(Wn.visualDuration, 0), we = _t(Me.visualDuration, 0), ot = _t(Me.visualDuration, 0), _e = _t(Ne.visualDuration, 0), be = 18, Yn = 26, Hn = 36, zn = 712, yt = 8, On = {
  enter: (t) => ({
    opacity: 0,
    y: `${t * 0.45}em`,
    filter: `blur(${wt.subtle}px)`
  }),
  center: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: f.duration.standard, ease: Ot }
  },
  exit: (t) => ({
    opacity: 0,
    y: `${t * -0.45}em`,
    filter: `blur(${wt.subtle}px)`,
    transition: { duration: f.duration.fast, ease: qt }
  })
}, Re = {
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
      ease: Ot,
      delay: f.stagger.line
    }
  },
  gone: {
    opacity: 0,
    y: -2,
    filter: `blur(${wt.soft}px)`,
    transition: { duration: f.duration.instant, ease: qt }
  }
}, Yt = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    transition: { duration: f.duration.instant }
  },
  gone: { opacity: 0, transition: { duration: 0.08 } }
}, qn = {
  enter: (t) => ({ opacity: 0, x: t * 48 }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      x: _e,
      opacity: { duration: f.duration.standard, ease: Ot }
    }
  },
  exit: (t) => ({
    opacity: 0,
    x: t * -36,
    transition: {
      x: _e,
      opacity: { duration: f.duration.fast, ease: qt }
    }
  })
};
function Ht({
  text: t,
  direction: r,
  reduced: l
}) {
  const p = t.split(/\s+/).filter(Boolean);
  return /* @__PURE__ */ o("span", { className: s.rolling, "aria-hidden": "true", children: p.map((m, g) => /* @__PURE__ */ o("span", { className: s.word, children: /* @__PURE__ */ o(ne, { initial: !1, mode: "popLayout", custom: r, children: /* @__PURE__ */ o(
    _.span,
    {
      className: s.wordInner,
      custom: r,
      variants: l ? Re : On,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: m
    },
    m
  ) }) }, g)) });
}
function De(t) {
  const r = t ? t.start.getTime() * 2 + t.end.getTime() : null, [l, p] = L(r), [m, g] = L(1);
  return r !== l && (p(r), g(
    r === null || l === null || r >= l ? 1 : -1
  )), m;
}
const xe = (t, r) => {
  const l = k(t, r);
  return { row: Math.floor(l / 7), col: l % 7 };
};
function Vn({
  row: t,
  segment: r,
  reduced: l
}) {
  const p = w(r?.left ?? 0), m = w(r?.width ?? 0), g = w(r ? 1 : 0), S = re(p, (b) => `${b}%`), N = re(m, (b) => `${b}%`), H = Y(!r);
  return Q(() => {
    if (!r) {
      H.current = !0, h(g, 0, {
        duration: l ? 0 : f.duration.exit
      });
      return;
    }
    H.current || l ? (p.jump(r.left), m.jump(r.width)) : (h(p, r.left, we), h(m, r.width, we)), H.current = !1, h(g, 1, { duration: l ? 0 : f.duration.fast });
  }, [p, g, l, r, m]), /* @__PURE__ */ o(
    _.span,
    {
      className: s.bar,
      style: {
        left: S,
        width: N,
        opacity: g,
        top: `calc(${t} * var(--cell) + 3px)`
      }
    }
  );
}
function ke({
  cell: t,
  reduced: r
}) {
  const l = w(t?.col ?? 0), p = w(t?.row ?? 0), m = w(t ? 1 : 0), g = w(t ? 1 : 0.8), S = re(
    () => `translate(${l.get() * 100}%, ${p.get() * 100}%) scale(${g.get()})`
  ), N = Y(!t);
  return Q(() => {
    if (!t) {
      N.current = !0, h(m, 0, {
        duration: r ? 0 : f.duration.instant
      }), h(g, 0.8, {
        duration: r ? 0 : f.duration.instant
      });
      return;
    }
    N.current || r ? (l.jump(t.col), p.jump(t.row)) : (h(l, t.col, ot), h(p, t.row, ot)), N.current = !1, h(m, 1, { duration: r ? 0 : f.duration.fast }), h(g, 1, r ? { duration: 0 } : ot);
  }, [t, m, r, g, l, p]), /* @__PURE__ */ o(_.span, { className: s.thumb, style: { transform: S, opacity: m } });
}
function Un({
  month: t,
  range: r,
  tabbable: l,
  today: p,
  minDate: m,
  maxDate: g,
  weekStartsOn: S,
  reduced: N,
  instant: H = !1,
  formatters: b,
  onPick: dt,
  onHover: ft,
  onKey: Vt,
  onFocusDay: u,
  idBase: F
}) {
  const I = X(
    () => B(t, -((t.getDay() - S + 7) % 7)),
    [t, S]
  ), Z = X(
    () => Array.from(
      { length: 6 },
      (v, E) => Array.from({ length: 7 }, (c, M) => B(I, E * 7 + M))
    ),
    [I]
  ), bt = `${F}-${T(t)}`, j = (v) => A(v, t) === 0, i = r?.start, V = r?.end, y = i ? T(i) : "", K = V ? T(V) : "", st = X(() => {
    if (!y || !K) return Z.map(() => null);
    const v = rt(y), E = rt(K), c = 100 / 7, M = (z) => k(z, I) % 7;
    return Z.map((z) => {
      const d = z.filter((tt) => A(tt, t) === 0);
      if (!d.length) return null;
      const W = d[0], O = d[d.length - 1], $ = k(v, W) > 0 ? v : W, xt = k(E, O) < 0 ? E : O;
      if (k($, xt) <= 0) {
        const tt = M($), U = M(xt);
        return { left: tt * c, width: (U - tt + 1) * c };
      }
      return k(O, v) < 0 ? { left: (M(O) + 1) * c, width: 0 } : { left: M(W) * c, width: 0 };
    });
  }, [I, K, y, t, Z]), Dt = X(
    () => y && A(rt(y), t) === 0 ? xe(rt(y), I) : null,
    [y, t, I]
  ), D = X(
    () => K && K !== y && A(rt(K), t) === 0 ? xe(rt(K), I) : null,
    [K, y, t, I]
  );
  return /* @__PURE__ */ C("div", { className: s.month, children: [
    /* @__PURE__ */ o("p", { id: bt, className: s.monthTitle, children: b.title.format(t) }),
    /* @__PURE__ */ C("div", { role: "grid", "aria-labelledby": bt, className: s.grid, children: [
      /* @__PURE__ */ o("div", { role: "row", className: s.weekdays, children: Z[0].map((v) => /* @__PURE__ */ o(
        "span",
        {
          role: "columnheader",
          "aria-label": b.weekdayLong.format(v),
          children: b.weekday.format(v).slice(0, 2)
        },
        v.getDay()
      )) }),
      /* @__PURE__ */ C("div", { className: s.weeks, children: [
        /* @__PURE__ */ C("span", { className: s.layer, "aria-hidden": "true", children: [
          st.map((v, E) => /* @__PURE__ */ o(
            Vn,
            {
              row: E,
              segment: v,
              reduced: N || H
            },
            E
          )),
          /* @__PURE__ */ o(ke, { cell: Dt, reduced: N || H }),
          /* @__PURE__ */ o(ke, { cell: D, reduced: N || H })
        ] }),
        Z.map((v, E) => /* @__PURE__ */ o("div", { role: "row", className: s.week, children: v.map((c) => {
          if (!j(c))
            return /* @__PURE__ */ o(
              "span",
              {
                role: "gridcell",
                className: s.blank
              },
              T(c)
            );
          const M = T(c), z = !!(m && k(c, m) < 0 || g && k(c, g) > 0), d = !!(i && V && k(c, i) >= 0 && k(c, V) <= 0), W = at(c, i) || at(c, V), O = at(c, p);
          return /* @__PURE__ */ o(
            "span",
            {
              role: "gridcell",
              "aria-selected": d,
              className: s.cell,
              children: /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: s.day,
                  "data-date": M,
                  "data-edge": W || void 0,
                  "data-range": d || void 0,
                  "data-today": O || void 0,
                  tabIndex: M === l ? 0 : -1,
                  disabled: z,
                  "aria-current": O ? "date" : void 0,
                  "aria-label": b.day.format(c),
                  onClick: () => dt(c),
                  onPointerEnter: () => {
                    z || ft(c);
                  },
                  onFocus: () => u(c),
                  onKeyDown: ($) => Vt($, c),
                  children: /* @__PURE__ */ o("span", { children: c.getDate() })
                }
              )
            },
            M
          );
        }) }, E))
      ] })
    ] })
  ] });
}
function Gn({
  children: t,
  direction: r,
  reduced: l
}) {
  const p = He();
  return /* @__PURE__ */ o(
    _.div,
    {
      className: s.months,
      "data-current": p || void 0,
      inert: !p || void 0,
      custom: r,
      variants: l ? Re : qn,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: t
    }
  );
}
function nr({
  value: t,
  defaultValue: r = null,
  onChange: l,
  label: p = "Date range",
  placeholder: m = "Select dates",
  presets: g = Sn,
  minDate: S,
  maxDate: N,
  weekStartsOn: H = 0,
  locale: b = "en-US",
  months: dt = "auto",
  boundary: ft,
  className: Vt
}) {
  const u = Kn(), F = Ue(), I = Ke(), [Z, bt] = L(r), j = t !== void 0 ? t : Z, [i, V] = L(!1), [y, K] = L(!1), [st, Dt] = L(0), [D, v] = L(
    () => vt(j?.end ?? new Date(2e3, 0, 1))
  ), [E, c] = L(1), [M, z] = L(j), [d, W] = L(null), [O, $] = L(null), [xt, tt] = L(!1), [U, pt] = L(""), ht = X(
    () => ({
      label: new Intl.DateTimeFormat(b, {
        month: "short",
        day: "numeric",
        year: "numeric"
      }),
      title: new Intl.DateTimeFormat(b, {
        month: "long",
        year: "numeric"
      }),
      day: new Intl.DateTimeFormat(b, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      }),
      weekday: new Intl.DateTimeFormat(b, { weekday: "short" }),
      weekdayLong: new Intl.DateTimeFormat(b, { weekday: "long" })
    }),
    [b]
  ), oe = ut(
    (e) => e ? at(e.start, e.end) ? ht.label.format(e.start) : ht.label.formatRange(e.start, e.end) : m,
    [ht, m]
  ), et = y ? 1 : 2, kt = X(
    () => Array.from({ length: et }, (e, n) => q(D, n)),
    [et, D]
  ), R = d ? ye(d, O ?? d) : M, Nt = F && !d ? g.findIndex((e) => An(e.range(F), M)) : -1, ae = R ? k(R.end, R.start) + 1 : 0, se = De(j), ie = De(R), Mt = Y(null), Rt = Y(null), Tt = Y(null), le = Y(null), it = Y(null), It = w("100%"), $t = w("100%"), Lt = w(be), Ct = w(0), Ft = w("auto"), Et = Y({
    trigger: { w: 0, h: 0 },
    panel: null
  }), Ut = Y({ open: !1, reduced: !1, ready: !1 }), Gt = Y(!1), ce = Y(ft);
  Q(() => {
    ce.current = ft;
  }, [ft]);
  const Pt = ut(() => {
    const e = ce.current?.(), n = { left: 0, right: document.documentElement.clientWidth };
    if (!e) return n;
    const a = e.getBoundingClientRect();
    return {
      left: Math.max(n.left, a.left),
      right: Math.min(n.right, a.right)
    };
  }, []), ue = ut(() => {
    Gt.current = !1;
    const { trigger: e, panel: n } = Et.current, a = Ut.current;
    if (!e.w) return;
    const x = a.open && n ? n : null, nt = x ?? e;
    let P = 0;
    if (x && Mt.current) {
      const he = Mt.current.getBoundingClientRect(), me = Pt();
      P = Math.min(0, me.right - yt - (he.left + x.w)), P = Math.max(P, me.left + yt - he.left);
    }
    const Kt = x ? Yn : be;
    if (!a.ready || a.reduced) {
      It.jump(nt.w), $t.jump(nt.h), Lt.jump(Kt), Ct.jump(P), Ft.jump(e.w), a.ready = !0;
      return;
    }
    const ct = x || a.open ? te : ve;
    h(It, nt.w, ct), h($t, nt.h, ct), h(Lt, Kt, ct), h(Ct, P, ct), h(Ft, e.w, f.spring.morph);
  }, [Pt, $t, Lt, Ft, It, Ct]), G = ut(() => {
    Gt.current || (Gt.current = !0, queueMicrotask(ue));
  }, [ue]);
  Q(() => {
    Ut.current.open = i, Ut.current.reduced = u, i || (Et.current.panel = null), G();
  }, [i, u, G]), Q(() => {
    const e = Rt.current;
    if (!e) return;
    const n = () => {
      Et.current.trigger = { w: e.offsetWidth, h: e.offsetHeight }, G();
    };
    if (n(), typeof ResizeObserver > "u") return;
    const a = new ResizeObserver(n);
    return a.observe(e), () => a.disconnect();
  }, [G]), Q(() => {
    const e = Tt.current;
    if (!i || !e) return;
    const n = () => {
      Et.current.panel = { w: e.offsetWidth, h: e.offsetHeight }, G();
    };
    if (n(), typeof ResizeObserver > "u") return;
    const a = new ResizeObserver(n);
    return a.observe(e), () => a.disconnect();
  }, [i, G]), Wt(() => {
    if (!i) return;
    const e = requestAnimationFrame(() => {
      const n = Tt.current;
      if (!n) return;
      const a = n.getBoundingClientRect(), x = a.bottom - (window.innerHeight - yt);
      x <= 0 || window.scrollBy({
        top: Math.min(x, Math.max(0, a.top - yt)),
        behavior: u ? "instant" : "smooth"
      });
    });
    return () => cancelAnimationFrame(e);
  }, [i, u]), Wt(() => {
    if (i) return;
    const e = Rt.current;
    if (!e) return;
    const n = e.getBoundingClientRect();
    (n.bottom < 0 || n.top > window.innerHeight) && e.scrollIntoView({
      block: "center",
      behavior: u ? "instant" : "smooth"
    });
  }, [i, u]);
  const Jt = ut(() => {
    const e = Pt(), n = Math.max(0, e.right - e.left - yt * 2);
    return { single: dt === 1 || dt === "auto" && n < zn, width: Math.min(352, n) };
  }, [Pt, dt]);
  Wt(() => {
    if (!i) return;
    const e = () => {
      const n = Jt();
      K(n.single), Dt(n.width), G();
    };
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, [Jt, i, G]);
  const de = (e, n, a) => {
    const x = vt(e?.end ?? a);
    return n ? x : q(x, -1);
  }, Te = () => {
    if (!F) return;
    const e = Jt();
    K(e.single), Dt(e.width), z(j), W(null), $(null), v(de(j, e.single, F)), c(0), pt(T(j?.start ?? F)), it.current = "day", V(!0);
  }, lt = ut((e) => {
    e && (it.current = "trigger"), c(0), V(!1), W(null), $(null);
  }, []), Ie = () => {
    const e = d ? { start: d, end: d } : M;
    e && (t === void 0 && bt(e), l?.(e), lt(!0));
  };
  Q(() => {
    const e = it.current;
    if (e) {
      if (e === "trigger" && !i) {
        it.current = null, Rt.current?.focus({ preventScroll: !0 });
        return;
      }
      if (e === "day" && i) {
        const n = Tt.current?.querySelector(
          `[data-current] [data-date="${U}"]`
        );
        n && (it.current = null, n.focus({ preventScroll: !0 }));
      }
    }
  }, [U, i, D, y]), Wt(() => {
    if (!i) return;
    const e = (n) => {
      Mt.current?.contains(n.target) || lt(!1);
    };
    return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
  }, [lt, i]);
  const $e = (e) => {
    e.key === "Escape" && i && (e.preventDefault(), e.stopPropagation(), lt(!0));
  }, Le = (e) => {
    const n = e.relatedTarget;
    i && n && !e.currentTarget.contains(n) && lt(!1);
  }, mt = (e) => {
    const n = A(e, D);
    n && (c(Math.sign(n)), v(e));
  }, Ce = (e) => {
    const n = D, a = q(D, et - 1);
    A(e.start, n) >= 0 && A(e.end, a) <= 0 || mt(de(e, y, e.end));
  }, Fe = (e) => {
    if (pt(T(e)), !d) {
      W(e), $(e);
      return;
    }
    z(ye(d, e)), W(null), $(null);
  }, Ee = (e) => {
    if (!F) return;
    const n = e.range(F);
    z(n), W(null), $(null), pt(T(n.start)), Ce(n);
  }, Pe = (e, n) => {
    const a = (n.getDay() - H + 7) % 7, nt = {
      ArrowLeft: () => B(n, -1),
      ArrowRight: () => B(n, 1),
      ArrowUp: () => B(n, -7),
      ArrowDown: () => B(n, 7),
      Home: () => B(n, -a),
      End: () => B(n, 6 - a),
      PageUp: () => ge(n, e.shiftKey ? -12 : -1),
      PageDown: () => ge(n, e.shiftKey ? 12 : 1)
    }[e.key];
    if (!nt) return;
    e.preventDefault();
    const P = Bn(nt(), S, N);
    pt(T(P)), tt(!0), d && $(P), it.current = "day";
    const Kt = D, ct = q(D, et - 1);
    A(P, Kt) < 0 ? mt(vt(P)) : A(P, ct) > 0 && mt(q(vt(P), -(et - 1)));
  }, Ae = (e) => {
    const n = y ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
    if (!n.includes(e.key)) return;
    const a = Array.from(
      e.currentTarget.querySelectorAll("[data-preset]")
    ), x = a.indexOf(document.activeElement);
    x < 0 || (e.preventDefault(), a[(x + (e.key === n[1] ? 1 : -1) + a.length) % a.length]?.focus());
  }, Be = X(() => {
    const e = (n) => kt.some((a) => A(n, a) === 0);
    return U && e(rt(U)) ? U : R && e(R.start) ? T(R.start) : T(kt[0]);
  }, [U, R, kt]), At = w(0), Bt = w(0), St = w(0), jt = w(0), gt = w(0);
  Q(() => {
    const e = le.current, n = Nt < 0 ? null : e?.querySelector(`[data-preset="${Nt}"]`);
    if (!e || !n) {
      h(gt, 0, { duration: u ? 0 : f.duration.exit });
      return;
    }
    const a = [
      n.offsetLeft,
      n.offsetTop,
      n.offsetWidth,
      n.offsetHeight
    ];
    gt.get() < 0.05 || u ? (At.jump(a[0]), Bt.jump(a[1]), St.jump(a[2]), jt.jump(a[3])) : (h(At, a[0], ot), h(Bt, a[1], ot), h(St, a[2], ot), h(jt, a[3], ot)), h(gt, 1, { duration: u ? 0 : f.duration.fast }), y && (n.offsetLeft < e.scrollLeft || n.offsetLeft + n.offsetWidth > e.scrollLeft + e.clientWidth) && e.scrollTo({
      left: n.offsetLeft - 12,
      behavior: u ? "auto" : "smooth"
    });
  }, [Nt, y, gt, jt, St, At, Bt, i, u]);
  const Qt = oe(j), fe = R ? oe(R) : "No dates", Xt = R ? `${ae} ${ae === 1 ? "day" : "days"}` : "", Se = i ? d ? `Start ${ht.label.format(d)}. Choose an end date.` : R ? `${fe}, ${Xt}` : "" : "", J = u ? void 0 : `${I}-value`, je = y && st ? Math.max(32, Math.min(42, Math.floor((st - 24) / 7))) : Hn, pe = i ? u ? { opacity: 0 } : { opacity: 0, filter: `blur(${wt.subtle}px)` } : { opacity: 1, filter: "blur(0px)" }, Zt = i ? { duration: f.duration.instant, ease: qt } : {
    duration: f.duration.standard,
    ease: Ot,
    delay: u ? 0 : 0.1
  };
  return /* @__PURE__ */ C(
    _.div,
    {
      ref: Mt,
      className: [s.root, Vt].filter(Boolean).join(" "),
      style: { width: Ft },
      "data-open": i || void 0,
      onKeyDown: $e,
      onBlur: Le,
      children: [
        /* @__PURE__ */ C(
          "button",
          {
            ref: Rt,
            type: "button",
            className: s.trigger,
            "aria-haspopup": "dialog",
            "aria-expanded": i,
            "aria-controls": i ? `${I}-panel` : void 0,
            "aria-label": `${p}: ${Qt}`,
            disabled: !F,
            inert: i || void 0,
            onClick: Te,
            children: [
              /* @__PURE__ */ o(
                _.span,
                {
                  className: s.triggerIcon,
                  initial: !1,
                  animate: pe,
                  transition: Zt,
                  children: /* @__PURE__ */ o(ze, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                }
              ),
              i || !J ? /* @__PURE__ */ o(
                _.span,
                {
                  className: s.value,
                  "data-empty": !j || void 0,
                  initial: !1,
                  animate: i ? { opacity: 0 } : { opacity: 1 },
                  transition: Zt,
                  children: /* @__PURE__ */ o(
                    Ht,
                    {
                      text: Qt,
                      direction: se,
                      reduced: u
                    }
                  )
                },
                "resting"
              ) : /* @__PURE__ */ o(
                _.span,
                {
                  layoutId: J,
                  layout: "position",
                  className: s.value,
                  "data-empty": !j || void 0,
                  transition: ve,
                  children: /* @__PURE__ */ o(
                    Ht,
                    {
                      text: Qt,
                      direction: se,
                      reduced: u
                    }
                  )
                },
                "shared"
              ),
              /* @__PURE__ */ o(
                _.span,
                {
                  className: s.chevron,
                  initial: !1,
                  animate: pe,
                  transition: Zt,
                  children: /* @__PURE__ */ o(Oe, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ o(
          _.div,
          {
            className: s.surface,
            style: { width: It, height: $t, borderRadius: Lt, x: Ct },
            children: /* @__PURE__ */ o(ne, { children: i && F && /* @__PURE__ */ C(
              _.div,
              {
                ref: Tt,
                id: `${I}-panel`,
                className: s.panel,
                role: "dialog",
                "aria-label": p,
                "data-compact": y || void 0,
                style: {
                  "--cell": `${je}px`,
                  width: y && st ? st : void 0
                },
                exit: {
                  opacity: 1,
                  transition: { duration: f.duration.fast }
                },
                children: [
                  /* @__PURE__ */ C(
                    _.div,
                    {
                      className: s.body,
                      variants: u ? Yt : ee,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: [
                        /* @__PURE__ */ C(
                          "div",
                          {
                            ref: le,
                            className: s.rail,
                            role: "group",
                            "aria-label": "Presets",
                            onKeyDown: Ae,
                            children: [
                              /* @__PURE__ */ o(
                                _.span,
                                {
                                  className: s.railHighlight,
                                  style: { x: At, y: Bt, width: St, height: jt, opacity: gt },
                                  "aria-hidden": "true"
                                }
                              ),
                              g.map((e, n) => /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: s.preset,
                                  "data-preset": n,
                                  "aria-pressed": n === Nt,
                                  onClick: () => Ee(e),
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
                            className: s.calendars,
                            onPointerLeave: () => {
                              d && $(null);
                            },
                            children: [
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: s.navButton,
                                  "data-side": "prev",
                                  "aria-label": "Previous month",
                                  onClick: () => mt(q(D, -1)),
                                  disabled: !!(S && A(D, S) <= 0),
                                  children: /* @__PURE__ */ o(
                                    qe,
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
                                  className: s.navButton,
                                  "data-side": "next",
                                  "aria-label": "Next month",
                                  onClick: () => mt(q(D, 1)),
                                  disabled: !!(N && A(q(D, et - 1), N) >= 0),
                                  children: /* @__PURE__ */ o(
                                    Ve,
                                    {
                                      size: 16,
                                      strokeWidth: 1.75,
                                      "aria-hidden": "true"
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ o("div", { className: s.viewport, children: /* @__PURE__ */ o(ne, { initial: !1, custom: E, children: /* @__PURE__ */ o(
                                Gn,
                                {
                                  direction: E,
                                  reduced: u,
                                  children: kt.map((e) => /* @__PURE__ */ o(
                                    Un,
                                    {
                                      month: e,
                                      range: R,
                                      tabbable: Be,
                                      today: F,
                                      minDate: S,
                                      maxDate: N,
                                      weekStartsOn: H,
                                      reduced: u,
                                      formatters: ht,
                                      idBase: I,
                                      onPick: Fe,
                                      instant: xt,
                                      onHover: (n) => {
                                        tt(!1), d && $(n);
                                      },
                                      onKey: Pe,
                                      onFocusDay: (n) => pt(T(n))
                                    },
                                    T(e)
                                  ))
                                },
                                `${T(D)}-${et}`
                              ) }) })
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ C("div", { className: s.footer, children: [
                    /* @__PURE__ */ C("div", { className: s.summary, children: [
                      /* @__PURE__ */ o(
                        _.span,
                        {
                          layoutId: J,
                          layout: J ? "position" : void 0,
                          className: s.summaryValue,
                          transition: te,
                          variants: J ? void 0 : Yt,
                          initial: J ? void 0 : "hidden",
                          animate: J ? void 0 : "shown",
                          exit: J ? void 0 : "gone",
                          children: /* @__PURE__ */ o(
                            Ht,
                            {
                              text: fe,
                              direction: ie,
                              reduced: u
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ o(
                        _.span,
                        {
                          className: s.summaryCount,
                          variants: u ? Yt : ee,
                          initial: "hidden",
                          animate: "shown",
                          exit: "gone",
                          children: Xt && /* @__PURE__ */ o(
                            Ht,
                            {
                              text: d && at(d, O) ? "Pick an end date" : Xt,
                              direction: ie,
                              reduced: u
                            }
                          )
                        }
                      )
                    ] }),
                    /* @__PURE__ */ C(
                      _.div,
                      {
                        className: s.actions,
                        variants: u ? Yt : ee,
                        initial: "hidden",
                        animate: "shown",
                        exit: "gone",
                        children: [
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              className: s.ghost,
                              onClick: () => lt(!0),
                              children: "Cancel"
                            }
                          ),
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              className: s.primary,
                              onClick: Ie,
                              disabled: !R,
                              children: "Apply"
                            }
                          )
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("p", { className: s.srOnly, "aria-live": "polite", children: Se })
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
  nr as DateRangePicker,
  nr as default,
  Sn as defaultDateRangePresets,
  Ue as useToday
};
