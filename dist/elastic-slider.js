import "./elastic-slider.css";
import "./pui-foundation.css";
import { jsxs as k, jsx as i } from "react/jsx-runtime";
import { useId as Je, useState as F, useRef as N, useLayoutEffect as Qe, useEffect as ye } from "react";
import { useReducedMotion as Ze, useMotionValue as O, useTransform as g, useSpring as et, useVelocity as tt, animate as M, motion as y, AnimatePresence as nt } from "motion/react";
/* empty css                               */
import { m as z } from "./chunks/motion-tokens-CDoU2NWO.js";
const st = "_root_feeum_4", rt = "_header_feeum_5", at = "_label_feeum_6", ot = "_readout_feeum_7", it = "_body_feeum_10", ct = "_start_feeum_11", lt = "_end_feeum_11", ut = "_control_feeum_15", dt = "_rail_feeum_16", ft = "_track_feeum_18", pt = "_fill_feeum_19", bt = "_tick_feeum_20", mt = "_thumbs_feeum_22", ht = "_layer_feeum_24", gt = "_shift_feeum_25", yt = "_thumb_feeum_22", _t = "_bubbleAnchor_feeum_31", vt = "_bubble_feeum_31", wt = "_marks_feeum_34", Nt = "_markLabel_feeum_35", r = {
  root: st,
  header: rt,
  label: at,
  readout: ot,
  body: it,
  start: ct,
  end: lt,
  control: ut,
  rail: dt,
  track: ft,
  fill: pt,
  tick: bt,
  thumbs: mt,
  layer: ht,
  shift: gt,
  thumb: yt,
  bubbleAnchor: _t,
  bubble: vt,
  marks: wt,
  markLabel: Nt
}, { spring: L, duration: I, blur: Ne } = z, re = [...z.ease.enter], Mt = [...z.ease.standard], Me = ({ visualDuration: b, bounce: m }, S = 2e-3) => {
  const R = 2 * Math.PI / (b * 1.2);
  return {
    type: "spring",
    stiffness: R * R,
    damping: 2 * (1 - m) * R,
    restDelta: S,
    restSpeed: S * 10
  };
}, se = Me(L.snappy), _e = Me({ visualDuration: 0.5, bounce: 0.42 }, 0.05), xe = 26, ve = 7, xt = 260, jt = (b, m = xe) => Math.sign(b) * (1 - 1 / (Math.abs(b) * 0.55 / m + 1)) * m, A = (b, m, S) => Math.min(S, Math.max(m, b)), we = (b) => (String(b).split(".")[1] ?? "").length, Pt = {
  opacity: 0,
  scale: 0.7,
  y: 6,
  filter: `blur(${Ne.subtle}px)`
}, St = {
  opacity: 1,
  scale: 1,
  y: 0,
  filter: "blur(0px)",
  transitionEnd: { filter: "none" }
}, kt = {
  opacity: 0,
  scale: 0.85,
  y: 4,
  filter: `blur(${Ne.subtle}px)`,
  transition: { duration: I.instant, ease: Mt }
}, At = {
  ...L.snappy,
  opacity: { duration: I.fast, ease: re },
  filter: { duration: I.fast, ease: re }
};
function It({
  label: b,
  value: m,
  defaultValue: S,
  onValueChange: R,
  onValueCommit: K,
  min: o = 0,
  max: _ = 100,
  step: ae = 1,
  largeStep: je,
  marks: Pe,
  format: Se,
  showValue: ke = !0,
  startIcon: oe,
  endIcon: ie,
  name: ce,
  disabled: x,
  className: Ae
}) {
  const d = Ze() ?? !1, le = Je(), v = ae > 0 ? ae : 1, V = _ - o || 1, H = Math.max(we(v), we(o)), [Re, Ee] = F(
    () => A(S ?? o, o, _)
  ), h = m === void 0 ? Re : A(m, o, _), Te = Se ?? ((e) => e.toLocaleString("en-US", {
    minimumFractionDigits: H,
    maximumFractionDigits: H
  })), w = (e) => (e - o) / V * 100, ue = (e) => o + e / 100 * V, X = (e) => A(
    Number((o + Math.round((e - o) / v) * v).toFixed(H)),
    o,
    _
  ), $ = (Pe ?? []).map(
    (e) => typeof e == "number" ? { value: e } : e
  ).filter((e) => e.value >= o && e.value <= _), B = N(null), de = N(null), W = N(/* @__PURE__ */ new Map()), E = N(h), Y = N(w(h)), T = N(null), j = N(1), q = N(void 0), [G, fe] = F(!1), [De, pe] = F(!1), [Le, J] = F(!1), l = O(w(h)), f = O(0), p = O(0), D = O(0), C = g(() => l.get() + f.get()), Ie = g(C, (e) => `${e - 100}%`), Xe = g(
    C,
    (e) => `inset(0 ${(100 - A(e, 0, 100)).toFixed(3)}% 0 0 round 999px)`
  ), $e = g(p, (e) => 1 + Math.abs(e) / j.current), Be = g(p, (e) => e < 0 ? 1 : 0), Ce = g(
    () => (1 + D.get() * 0.45) * (1 - Math.abs(p.get()) / xe * 0.32)
  ), Ue = g(p, (e) => Math.min(0, e)), Fe = g(p, (e) => Math.max(0, e)), be = et(C, { stiffness: 420, damping: 30, mass: 0.7 }), me = d ? C : be, Oe = g(me, (e) => `${e - 100}%`), ze = tt(be), Ke = g(
    ze,
    (e) => d ? 0 : A(-e / 100 * j.current * 9e-3, -11, 11)
  ), U = (e) => {
    E.current !== e && (E.current = e, m === void 0 && Ee(e), R?.(e));
  };
  Qe(() => {
    E.current = h;
    const e = w(h);
    if (T.current || Y.current === e) return;
    Y.current = e;
    const t = l.get() + f.get();
    f.jump(0), l.jump(t), d ? l.jump(e) : M(l, e, se);
  }), ye(() => {
    const e = B.current;
    if (!e || typeof ResizeObserver > "u") return;
    const t = new ResizeObserver(([n]) => {
      n && (j.current = n.contentRect.width || 1);
    });
    return t.observe(e), () => t.disconnect();
  }, []), ye(() => () => window.clearTimeout(q.current), []);
  function Q(e, t) {
    const n = W.current.get(e);
    n && !d && M(
      n,
      { scale: [1, 2.1, 1] },
      { duration: I.considered, ease: re }
    ), t && typeof navigator < "u" && "vibrate" in navigator && navigator.vibrate?.(6);
  }
  function Ve(e) {
    const t = l.get() + f.get();
    if (l.set(e), d) {
      f.jump(0);
      return;
    }
    f.jump(t - e), M(f, 0, se);
  }
  const He = (e) => {
    let t = null, n = ve + 1;
    for (const c of $) {
      const s = Math.abs(
        (e - w(c.value)) / 100 * j.current
      );
      s <= ve && s < n && (t = c.value, n = s);
    }
    return t;
  };
  function he(e, t, n, c = !1) {
    const s = t - e.grab, a = A(s, 0, 100);
    p.set(d ? 0 : jt((s - a) / 100 * j.current));
    const u = He(a), P = u === null ? a : w(u);
    c || u !== e.detent ? (u !== null && !c && Q(u, e.type === "touch"), Ve(P)) : l.set(P), e.detent = u, e.edge = a, e.samples.push({ t: n, p: P }), e.samples.length > 6 && e.samples.shift(), U(u ?? X(ue(a)));
  }
  function We(e) {
    if (x || e.button !== 0 || !e.isPrimary) return;
    const t = B.current?.getBoundingClientRect();
    if (!t) return;
    j.current = t.width || 1;
    const n = (e.clientX - t.left) / j.current * 100, c = !!e.target.closest("[data-thumb]");
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = l.get() + f.get();
    f.jump(0), l.jump(s);
    const a = {
      pointer: e.pointerId,
      grab: c ? n - s : 0,
      samples: [],
      detent: null,
      edge: s,
      type: e.pointerType
    };
    T.current = a, fe(!0), window.clearTimeout(q.current), J(!1), de.current?.focus({ preventScroll: !0 }), d ? D.jump(1) : M(D, 1, L.snappy), he(a, c ? s + a.grab : n, e.timeStamp, !0);
  }
  function Ye(e) {
    const t = T.current;
    if (!t || t.pointer !== e.pointerId) return;
    const n = B.current?.getBoundingClientRect();
    n && he(
      t,
      (e.clientX - n.left) / (n.width || 1) * 100,
      e.timeStamp
    );
  }
  function Z(e) {
    const t = T.current;
    if (!t || t.pointer !== e.pointerId) return;
    T.current = null;
    const n = t.samples, c = n[0], s = n[n.length - 1], a = s && c ? (s.t - c.t) / 1e3 : 0, u = (a > 8e-3 && e.timeStamp - s.t < 60 ? (s.p - c.p) / a : 0) + f.getVelocity(), P = t.detent ?? X(ue(t.edge)), Ge = l.get() + f.get(), ne = w(P);
    f.jump(0), l.jump(Ge), Y.current = ne, d ? (l.jump(ne), p.jump(0), D.jump(0)) : (M(l, ne, { ...se, velocity: u }), M(p, 0, { ..._e, velocity: p.getVelocity() }), M(D, 0, L.snappy)), U(P), fe(!1), J(!0), q.current = window.setTimeout(() => J(!1), 700), K?.(P);
  }
  function qe(e) {
    if (x) return;
    const t = E.current, n = je ?? Math.max(v, X(o + V / 10) - o), c = {
      ArrowRight: v,
      ArrowUp: v,
      ArrowLeft: -v,
      ArrowDown: -v,
      PageUp: n,
      PageDown: -n
    };
    let s;
    if (e.key === "Home") s = o;
    else if (e.key === "End") s = _;
    else if (e.key in c)
      s = t + (e.shiftKey && e.key.startsWith("Arrow") ? Math.sign(c[e.key]) * n : c[e.key]);
    else return;
    e.preventDefault(), pe(!0);
    const a = X(s);
    if (a === t) {
      const u = Math.sign(s - t);
      u && !d && M(p, 0, { ..._e, velocity: u * xt });
      return;
    }
    U(a), $.some((u) => u.value === a) && Q(a, !1), K?.(a);
  }
  const ee = Te(h), te = $.filter((e) => e.label), ge = G || De || Le;
  return /* @__PURE__ */ k(
    "div",
    {
      className: [r.root, Ae].filter(Boolean).join(" "),
      "data-disabled": x || void 0,
      "data-dragging": G || void 0,
      "data-tag": ge || void 0,
      "data-marks": te.length > 0 || void 0,
      children: [
        /* @__PURE__ */ k("div", { className: r.header, children: [
          /* @__PURE__ */ i("span", { id: le, className: r.label, children: b }),
          ke && /* @__PURE__ */ i("span", { className: r.readout, "aria-hidden": "true", children: ee })
        ] }),
        /* @__PURE__ */ k("div", { className: r.body, children: [
          oe && /* @__PURE__ */ i(
            y.span,
            {
              className: r.start,
              style: { x: Ue },
              "aria-hidden": "true",
              children: oe
            }
          ),
          /* @__PURE__ */ k(
            "div",
            {
              className: r.control,
              onPointerDown: We,
              onPointerMove: Ye,
              onPointerUp: Z,
              onPointerCancel: Z,
              onLostPointerCapture: Z,
              onMouseDown: (e) => e.preventDefault(),
              children: [
                /* @__PURE__ */ k("div", { ref: B, className: r.rail, children: [
                  /* @__PURE__ */ i(
                    y.div,
                    {
                      className: r.track,
                      style: { scaleX: $e, scaleY: Ce, originX: Be },
                      children: /* @__PURE__ */ i(y.div, { className: r.fill, style: { clipPath: Xe } })
                    }
                  ),
                  $.filter((e) => e.value > o && e.value < _).map((e) => /* @__PURE__ */ i(
                    "span",
                    {
                      ref: (t) => {
                        t ? W.current.set(e.value, t) : W.current.delete(e.value);
                      },
                      className: r.tick,
                      "data-on": e.value <= h || void 0,
                      style: { left: `${w(e.value)}%` }
                    },
                    e.value
                  ))
                ] }),
                /* @__PURE__ */ k("div", { className: r.thumbs, children: [
                  /* @__PURE__ */ i(y.div, { className: r.layer, style: { x: Oe }, children: /* @__PURE__ */ i(
                    y.span,
                    {
                      className: r.bubbleAnchor,
                      style: { x: p, "--at": me },
                      children: /* @__PURE__ */ i(nt, { children: ge && /* @__PURE__ */ i(
                        y.span,
                        {
                          className: r.bubble,
                          "aria-hidden": "true",
                          style: { rotate: Ke },
                          initial: d ? { opacity: 0 } : Pt,
                          animate: St,
                          exit: d ? {
                            opacity: 0,
                            transition: { duration: I.instant }
                          } : kt,
                          transition: d ? { duration: z.duration.fast } : At,
                          children: ee
                        },
                        "bubble"
                      ) })
                    }
                  ) }),
                  /* @__PURE__ */ i(y.div, { className: r.layer, style: { x: Ie }, children: /* @__PURE__ */ i(y.div, { className: r.shift, style: { x: p }, children: /* @__PURE__ */ i(
                    y.div,
                    {
                      ref: de,
                      role: "slider",
                      "data-thumb": "",
                      className: r.thumb,
                      tabIndex: x ? -1 : 0,
                      "aria-labelledby": le,
                      "aria-valuemin": o,
                      "aria-valuemax": _,
                      "aria-valuenow": h,
                      "aria-valuetext": ee,
                      "aria-orientation": "horizontal",
                      "aria-disabled": x || void 0,
                      initial: !1,
                      animate: { scale: G ? 1.28 : 1 },
                      transition: d ? { duration: 0 } : L.snappy,
                      onKeyDown: qe,
                      onBlur: () => pe(!1)
                    }
                  ) }) })
                ] })
              ]
            }
          ),
          ie && /* @__PURE__ */ i(
            y.span,
            {
              className: r.end,
              style: { x: Fe },
              "aria-hidden": "true",
              children: ie
            }
          ),
          te.length > 0 && /* @__PURE__ */ i("div", { className: r.marks, "aria-hidden": "true", children: te.map((e) => /* @__PURE__ */ i(
            "span",
            {
              className: r.markLabel,
              "data-on": e.value === h || void 0,
              "data-edge": e.value === o ? "start" : e.value === _ ? "end" : void 0,
              style: { left: `${w(e.value)}%` },
              onClick: () => {
                x || e.value === E.current || (U(e.value), Q(e.value, !1), K?.(e.value));
              },
              children: e.label
            },
            e.value
          )) })
        ] }),
        ce && /* @__PURE__ */ i("input", { type: "hidden", name: ce, value: h, disabled: x })
      ]
    }
  );
}
export {
  It as ElasticSlider,
  It as default
};
