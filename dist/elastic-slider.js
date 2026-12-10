import "./elastic-slider.css";
import { jsxs as k, jsx as i } from "react/jsx-runtime";
import { useId as Jt, useState as F, useRef as N, useLayoutEffect as Qt, useEffect as yt } from "react";
import { useReducedMotion as Zt, useMotionValue as O, useTransform as g, useSpring as te, useVelocity as ee, animate as M, motion as y, AnimatePresence as ne } from "motion/react";
import { m as z } from "./chunks/pui-foundation-BrmobllZ.js";
const se = "_root_1h3i0_4", re = "_header_1h3i0_5", ae = "_label_1h3i0_6", oe = "_readout_1h3i0_7", ie = "_body_1h3i0_10", ce = "_start_1h3i0_11", le = "_end_1h3i0_11", ue = "_control_1h3i0_15", de = "_rail_1h3i0_16", fe = "_track_1h3i0_18", pe = "_fill_1h3i0_19", he = "_tick_1h3i0_20", be = "_thumbs_1h3i0_22", me = "_layer_1h3i0_24", ge = "_shift_1h3i0_25", ye = "_thumb_1h3i0_22", _e = "_bubbleAnchor_1h3i0_31", ve = "_bubble_1h3i0_31", we = "_marks_1h3i0_34", Ne = "_markLabel_1h3i0_35", r = {
  root: se,
  header: re,
  label: ae,
  readout: oe,
  body: ie,
  start: ce,
  end: le,
  control: ue,
  rail: de,
  track: fe,
  fill: pe,
  tick: he,
  thumbs: be,
  layer: me,
  shift: ge,
  thumb: ye,
  bubbleAnchor: _e,
  bubble: ve,
  marks: we,
  markLabel: Ne
}, { spring: L, duration: I, blur: Nt } = z, rt = [...z.ease.enter], Me = [...z.ease.standard], Mt = ({ visualDuration: h, bounce: b }, S = 2e-3) => {
  const R = 2 * Math.PI / (h * 1.2);
  return {
    type: "spring",
    stiffness: R * R,
    damping: 2 * (1 - b) * R,
    restDelta: S,
    restSpeed: S * 10
  };
}, st = Mt(L.snappy), _t = Mt({ visualDuration: 0.5, bounce: 0.42 }, 0.05), xt = 26, vt = 7, xe = 260, je = (h, b = xt) => Math.sign(h) * (1 - 1 / (Math.abs(h) * 0.55 / b + 1)) * b, A = (h, b, S) => Math.min(S, Math.max(b, h)), wt = (h) => (String(h).split(".")[1] ?? "").length, Pe = {
  opacity: 0,
  scale: 0.7,
  y: 6,
  filter: `blur(${Nt.subtle}px)`
}, Se = {
  opacity: 1,
  scale: 1,
  y: 0,
  filter: "blur(0px)",
  transitionEnd: { filter: "none" }
}, ke = {
  opacity: 0,
  scale: 0.85,
  y: 4,
  filter: `blur(${Nt.subtle}px)`,
  transition: { duration: I.instant, ease: Me }
}, Ae = {
  ...L.snappy,
  opacity: { duration: I.fast, ease: rt },
  filter: { duration: I.fast, ease: rt }
};
function Le({
  label: h,
  value: b,
  defaultValue: S,
  onValueChange: R,
  onValueCommit: K,
  min: o = 0,
  max: _ = 100,
  step: at = 1,
  largeStep: jt,
  marks: Pt,
  format: St,
  showValue: kt = !0,
  startIcon: ot,
  endIcon: it,
  name: ct,
  disabled: x,
  className: At
}) {
  const d = Zt() ?? !1, lt = Jt(), v = at > 0 ? at : 1, V = _ - o || 1, H = Math.max(wt(v), wt(o)), [Rt, Et] = F(
    () => A(S ?? o, o, _)
  ), m = b === void 0 ? Rt : A(b, o, _), Tt = St ?? ((t) => t.toLocaleString("en-US", {
    minimumFractionDigits: H,
    maximumFractionDigits: H
  })), w = (t) => (t - o) / V * 100, ut = (t) => o + t / 100 * V, X = (t) => A(
    Number((o + Math.round((t - o) / v) * v).toFixed(H)),
    o,
    _
  ), $ = (Pt ?? []).map(
    (t) => typeof t == "number" ? { value: t } : t
  ).filter((t) => t.value >= o && t.value <= _), B = N(null), dt = N(null), W = N(/* @__PURE__ */ new Map()), E = N(m), Y = N(w(m)), T = N(null), j = N(1), q = N(void 0), [G, ft] = F(!1), [Dt, pt] = F(!1), [Lt, J] = F(!1), l = O(w(m)), f = O(0), p = O(0), D = O(0), C = g(() => l.get() + f.get()), It = g(C, (t) => `${t - 100}%`), Xt = g(
    C,
    (t) => `inset(0 ${(100 - A(t, 0, 100)).toFixed(3)}% 0 0 round 999px)`
  ), $t = g(p, (t) => 1 + Math.abs(t) / j.current), Bt = g(p, (t) => t < 0 ? 1 : 0), Ct = g(
    () => (1 + D.get() * 0.45) * (1 - Math.abs(p.get()) / xt * 0.32)
  ), Ut = g(p, (t) => Math.min(0, t)), Ft = g(p, (t) => Math.max(0, t)), ht = te(C, { stiffness: 420, damping: 30, mass: 0.7 }), bt = d ? C : ht, Ot = g(bt, (t) => `${t - 100}%`), zt = ee(ht), Kt = g(
    zt,
    (t) => d ? 0 : A(-t / 100 * j.current * 9e-3, -11, 11)
  ), U = (t) => {
    E.current !== t && (E.current = t, b === void 0 && Et(t), R?.(t));
  };
  Qt(() => {
    E.current = m;
    const t = w(m);
    if (T.current || Y.current === t) return;
    Y.current = t;
    const e = l.get() + f.get();
    f.jump(0), l.jump(e), d ? l.jump(t) : M(l, t, st);
  }), yt(() => {
    const t = B.current;
    if (!t || typeof ResizeObserver > "u") return;
    const e = new ResizeObserver(([n]) => {
      n && (j.current = n.contentRect.width || 1);
    });
    return e.observe(t), () => e.disconnect();
  }, []), yt(() => () => window.clearTimeout(q.current), []);
  function Q(t, e) {
    const n = W.current.get(t);
    n && !d && M(
      n,
      { scale: [1, 2.1, 1] },
      { duration: I.considered, ease: rt }
    ), e && typeof navigator < "u" && "vibrate" in navigator && navigator.vibrate?.(6);
  }
  function Vt(t) {
    const e = l.get() + f.get();
    if (l.set(t), d) {
      f.jump(0);
      return;
    }
    f.jump(e - t), M(f, 0, st);
  }
  const Ht = (t) => {
    let e = null, n = vt + 1;
    for (const c of $) {
      const s = Math.abs(
        (t - w(c.value)) / 100 * j.current
      );
      s <= vt && s < n && (e = c.value, n = s);
    }
    return e;
  };
  function mt(t, e, n, c = !1) {
    const s = e - t.grab, a = A(s, 0, 100);
    p.set(d ? 0 : je((s - a) / 100 * j.current));
    const u = Ht(a), P = u === null ? a : w(u);
    c || u !== t.detent ? (u !== null && !c && Q(u, t.type === "touch"), Vt(P)) : l.set(P), t.detent = u, t.edge = a, t.samples.push({ t: n, p: P }), t.samples.length > 6 && t.samples.shift(), U(u ?? X(ut(a)));
  }
  function Wt(t) {
    if (x || t.button !== 0 || !t.isPrimary) return;
    const e = B.current?.getBoundingClientRect();
    if (!e) return;
    j.current = e.width || 1;
    const n = (t.clientX - e.left) / j.current * 100, c = !!t.target.closest("[data-thumb]");
    t.currentTarget.setPointerCapture(t.pointerId);
    const s = l.get() + f.get();
    f.jump(0), l.jump(s);
    const a = {
      pointer: t.pointerId,
      grab: c ? n - s : 0,
      samples: [],
      detent: null,
      edge: s,
      type: t.pointerType
    };
    T.current = a, ft(!0), window.clearTimeout(q.current), J(!1), dt.current?.focus({ preventScroll: !0 }), d ? D.jump(1) : M(D, 1, L.snappy), mt(a, c ? s + a.grab : n, t.timeStamp, !0);
  }
  function Yt(t) {
    const e = T.current;
    if (!e || e.pointer !== t.pointerId) return;
    const n = B.current?.getBoundingClientRect();
    n && mt(
      e,
      (t.clientX - n.left) / (n.width || 1) * 100,
      t.timeStamp
    );
  }
  function Z(t) {
    const e = T.current;
    if (!e || e.pointer !== t.pointerId) return;
    T.current = null;
    const n = e.samples, c = n[0], s = n[n.length - 1], a = s && c ? (s.t - c.t) / 1e3 : 0, u = (a > 8e-3 && t.timeStamp - s.t < 60 ? (s.p - c.p) / a : 0) + f.getVelocity(), P = e.detent ?? X(ut(e.edge)), Gt = l.get() + f.get(), nt = w(P);
    f.jump(0), l.jump(Gt), Y.current = nt, d ? (l.jump(nt), p.jump(0), D.jump(0)) : (M(l, nt, { ...st, velocity: u }), M(p, 0, { ..._t, velocity: p.getVelocity() }), M(D, 0, L.snappy)), U(P), ft(!1), J(!0), q.current = window.setTimeout(() => J(!1), 700), K?.(P);
  }
  function qt(t) {
    if (x) return;
    const e = E.current, n = jt ?? Math.max(v, X(o + V / 10) - o), c = {
      ArrowRight: v,
      ArrowUp: v,
      ArrowLeft: -v,
      ArrowDown: -v,
      PageUp: n,
      PageDown: -n
    };
    let s;
    if (t.key === "Home") s = o;
    else if (t.key === "End") s = _;
    else if (t.key in c)
      s = e + (t.shiftKey && t.key.startsWith("Arrow") ? Math.sign(c[t.key]) * n : c[t.key]);
    else return;
    t.preventDefault(), pt(!0);
    const a = X(s);
    if (a === e) {
      const u = Math.sign(s - e);
      u && !d && M(p, 0, { ..._t, velocity: u * xe });
      return;
    }
    U(a), $.some((u) => u.value === a) && Q(a, !1), K?.(a);
  }
  const tt = Tt(m), et = $.filter((t) => t.label), gt = G || Dt || Lt;
  return /* @__PURE__ */ k(
    "div",
    {
      className: [r.root, At].filter(Boolean).join(" "),
      "data-disabled": x || void 0,
      "data-dragging": G || void 0,
      "data-tag": gt || void 0,
      "data-marks": et.length > 0 || void 0,
      children: [
        /* @__PURE__ */ k("div", { className: r.header, children: [
          /* @__PURE__ */ i("span", { id: lt, className: r.label, children: h }),
          kt && /* @__PURE__ */ i("span", { className: r.readout, "aria-hidden": "true", children: tt })
        ] }),
        /* @__PURE__ */ k("div", { className: r.body, children: [
          ot && /* @__PURE__ */ i(
            y.span,
            {
              className: r.start,
              style: { x: Ut },
              "aria-hidden": "true",
              children: ot
            }
          ),
          /* @__PURE__ */ k(
            "div",
            {
              className: r.control,
              onPointerDown: Wt,
              onPointerMove: Yt,
              onPointerUp: Z,
              onPointerCancel: Z,
              onLostPointerCapture: Z,
              onMouseDown: (t) => t.preventDefault(),
              children: [
                /* @__PURE__ */ k("div", { ref: B, className: r.rail, children: [
                  /* @__PURE__ */ i(
                    y.div,
                    {
                      className: r.track,
                      style: { scaleX: $t, scaleY: Ct, originX: Bt },
                      children: /* @__PURE__ */ i(y.div, { className: r.fill, style: { clipPath: Xt } })
                    }
                  ),
                  $.filter((t) => t.value > o && t.value < _).map((t) => /* @__PURE__ */ i(
                    "span",
                    {
                      ref: (e) => {
                        e ? W.current.set(t.value, e) : W.current.delete(t.value);
                      },
                      className: r.tick,
                      "data-on": t.value <= m || void 0,
                      style: { left: `${w(t.value)}%` }
                    },
                    t.value
                  ))
                ] }),
                /* @__PURE__ */ k("div", { className: r.thumbs, children: [
                  /* @__PURE__ */ i(y.div, { className: r.layer, style: { x: Ot }, children: /* @__PURE__ */ i(
                    y.span,
                    {
                      className: r.bubbleAnchor,
                      style: { x: p, "--at": bt },
                      children: /* @__PURE__ */ i(ne, { children: gt && /* @__PURE__ */ i(
                        y.span,
                        {
                          className: r.bubble,
                          "aria-hidden": "true",
                          style: { rotate: Kt },
                          initial: d ? { opacity: 0 } : Pe,
                          animate: Se,
                          exit: d ? {
                            opacity: 0,
                            transition: { duration: I.instant }
                          } : ke,
                          transition: d ? { duration: z.duration.fast } : Ae,
                          children: tt
                        },
                        "bubble"
                      ) })
                    }
                  ) }),
                  /* @__PURE__ */ i(y.div, { className: r.layer, style: { x: It }, children: /* @__PURE__ */ i(y.div, { className: r.shift, style: { x: p }, children: /* @__PURE__ */ i(
                    y.div,
                    {
                      ref: dt,
                      role: "slider",
                      "data-thumb": "",
                      className: r.thumb,
                      tabIndex: x ? -1 : 0,
                      "aria-labelledby": lt,
                      "aria-valuemin": o,
                      "aria-valuemax": _,
                      "aria-valuenow": m,
                      "aria-valuetext": tt,
                      "aria-orientation": "horizontal",
                      "aria-disabled": x || void 0,
                      initial: !1,
                      animate: { scale: G ? 1.28 : 1 },
                      transition: d ? { duration: 0 } : L.snappy,
                      onKeyDown: qt,
                      onBlur: () => pt(!1)
                    }
                  ) }) })
                ] })
              ]
            }
          ),
          it && /* @__PURE__ */ i(
            y.span,
            {
              className: r.end,
              style: { x: Ft },
              "aria-hidden": "true",
              children: it
            }
          ),
          et.length > 0 && /* @__PURE__ */ i("div", { className: r.marks, "aria-hidden": "true", children: et.map((t) => /* @__PURE__ */ i(
            "span",
            {
              className: r.markLabel,
              "data-on": t.value === m || void 0,
              "data-edge": t.value === o ? "start" : t.value === _ ? "end" : void 0,
              style: { left: `${w(t.value)}%` },
              onClick: () => {
                x || t.value === E.current || (U(t.value), Q(t.value, !1), K?.(t.value));
              },
              children: t.label
            },
            t.value
          )) })
        ] }),
        ct && /* @__PURE__ */ i("input", { type: "hidden", name: ct, value: m, disabled: x })
      ]
    }
  );
}
export {
  Le as ElasticSlider,
  Le as default
};
