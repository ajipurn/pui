import "./elastic-slider.css";
import "./pui-foundation.css";
import { jsxs as S, jsx as i } from "react/jsx-runtime";
import { r as Qt } from "./chunks/keyboard-CWo-RCLL.js";
import { useId as Wt, useState as F, useRef as N, useLayoutEffect as Zt, useEffect as _t } from "react";
import { u as te } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as O, useTransform as m, useSpring as ee, useVelocity as ne, animate as w, motion as g, AnimatePresence as se } from "motion/react";
import { m as z } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const re = "_root_qes15_4", ae = "_header_qes15_5", oe = "_label_qes15_6", ie = "_readout_qes15_7", ce = "_body_qes15_20", le = "_start_qes15_21", ue = "_end_qes15_21", de = "_control_qes15_25", fe = "_rail_qes15_26", pe = "_track_qes15_28", be = "_fill_qes15_29", he = "_tick_qes15_35", me = "_thumbs_qes15_37", ge = "_layer_qes15_39", _e = "_shift_qes15_40", ve = "_thumb_qes15_37", ye = "_bubbleAnchor_qes15_61", Ne = "_bubble_qes15_61", we = "_marks_qes15_64", qe = "_markLabel_qes15_65", r = {
  root: re,
  header: ae,
  label: oe,
  readout: ie,
  body: ce,
  start: le,
  end: ue,
  control: de,
  rail: fe,
  track: pe,
  fill: be,
  tick: he,
  thumbs: me,
  layer: ge,
  shift: _e,
  thumb: ve,
  bubbleAnchor: ye,
  bubble: Ne,
  marks: we,
  markLabel: qe
}, { spring: k, duration: A, blur: wt } = z, rt = [...z.ease.enter], Me = [...z.ease.standard], qt = ({ visualDuration: p, bounce: b }, j = 2e-3) => {
  const T = 2 * Math.PI / (p * 1.2);
  return {
    type: "spring",
    stiffness: T * T,
    damping: 2 * (1 - b) * T,
    restDelta: j,
    restSpeed: j * 10
  };
}, st = qt(k.snappy), vt = qt({ visualDuration: 0.5, bounce: 0.42 }, 0.05), Mt = 26, yt = 7, xe = 260, je = (p, b = Mt) => Math.sign(p) * (1 - 1 / (Math.abs(p) * 0.55 / b + 1)) * b, P = (p, b, j) => Math.min(j, Math.max(b, p)), Nt = (p) => (String(p).split(".")[1] ?? "").length, Se = {
  opacity: 0,
  scale: 0.7,
  y: 6,
  filter: `blur(${wt.subtle}px)`
}, Pe = {
  opacity: 1,
  scale: 1,
  y: 0,
  filter: "blur(0px)",
  transitionEnd: { filter: "none" }
}, Te = {
  opacity: 0,
  scale: 0.85,
  y: 4,
  filter: `blur(${wt.subtle}px)`,
  transition: { duration: A.instant, ease: Me }
}, Re = {
  ...k.snappy,
  opacity: { duration: A.fast, ease: rt },
  filter: { duration: A.fast, ease: rt }
};
function $e({
  label: p,
  value: b,
  defaultValue: j,
  onValueChange: T,
  onValueCommit: U,
  min: a = 0,
  max: _ = 100,
  step: at = 1,
  largeStep: xt,
  marks: jt,
  format: St,
  showValue: Pt = !0,
  startIcon: ot,
  endIcon: it,
  name: ct,
  disabled: q,
  className: Tt
}) {
  const u = te(), lt = Wt(), R = at > 0 ? at : 1, V = _ - a || 1, K = Math.max(Nt(R), Nt(a)), [Rt, Et] = F(
    () => P(j ?? a, a, _)
  ), h = b === void 0 ? Rt : P(b, a, _), Dt = St ?? ((t) => t.toLocaleString("en-US", {
    minimumFractionDigits: K,
    maximumFractionDigits: K
  })), y = (t) => (t - a) / V * 100, ut = (t) => a + t / 100 * V, I = (t) => P(
    Number((a + Math.round((t - a) / R) * R).toFixed(K)),
    a,
    _
  ), X = (jt ?? []).map(
    (t) => typeof t == "number" ? { value: t } : t
  ).filter((t) => t.value >= a && t.value <= _), $ = N(null), dt = N(null), H = N(/* @__PURE__ */ new Map()), E = N(h), Y = N(y(h)), D = N(null), M = N(1), G = N(void 0), [J, ft] = F(!1), [Lt, pt] = F(!1), [kt, Q] = F(!1), l = O(y(h)), d = O(0), f = O(0), L = O(0), B = m(() => l.get() + d.get()), At = m(B, (t) => `${t - 100}%`), It = m(
    B,
    (t) => `inset(0 ${(100 - P(t, 0, 100)).toFixed(3)}% 0 0 round 999px)`
  ), Xt = m(f, (t) => 1 + Math.abs(t) / M.current), $t = m(f, (t) => t < 0 ? 1 : 0), Bt = m(
    () => (1 + L.get() * 0.45) * (1 - Math.abs(f.get()) / Mt * 0.32)
  ), Ct = m(f, (t) => Math.min(0, t)), Ft = m(f, (t) => Math.max(0, t)), bt = ee(B, { stiffness: 420, damping: 30, mass: 0.7 }), ht = u ? B : bt, Ot = m(ht, (t) => `${t - 100}%`), zt = ne(bt), Ut = m(
    zt,
    (t) => u ? 0 : P(-t / 100 * M.current * 9e-3, -11, 11)
  ), C = (t) => {
    E.current !== t && (E.current = t, b === void 0 && Et(t), T?.(t));
  };
  Zt(() => {
    E.current = h;
    const t = y(h);
    if (D.current || Y.current === t) return;
    Y.current = t;
    const e = l.get() + d.get();
    d.jump(0), l.jump(e), u ? l.jump(t) : w(l, t, st);
  }), _t(() => {
    const t = $.current;
    if (!t || typeof ResizeObserver > "u") return;
    const e = new ResizeObserver(([n]) => {
      n && (M.current = n.contentRect.width || 1);
    });
    return e.observe(t), () => e.disconnect();
  }, []), _t(() => () => window.clearTimeout(G.current), []);
  function W(t, e) {
    const n = H.current.get(t);
    n && !u && w(
      n,
      { scale: [1, 2.1, 1] },
      { duration: A.considered, ease: rt }
    ), e && typeof navigator < "u" && "vibrate" in navigator && navigator.vibrate?.(6);
  }
  function Vt(t) {
    const e = l.get() + d.get();
    if (l.set(t), u) {
      d.jump(0);
      return;
    }
    d.jump(e - t), w(d, 0, st);
  }
  const Kt = (t) => {
    let e = null, n = yt + 1;
    for (const c of X) {
      const s = Math.abs(
        (t - y(c.value)) / 100 * M.current
      );
      s <= yt && s < n && (e = c.value, n = s);
    }
    return e;
  };
  function mt(t, e, n, c = !1) {
    const s = e - t.grab, o = P(s, 0, 100);
    f.set(u ? 0 : je((s - o) / 100 * M.current));
    const v = Kt(o), x = v === null ? o : y(v);
    c || v !== t.detent ? (v !== null && !c && W(v, t.type === "touch"), Vt(x)) : l.set(x), t.detent = v, t.edge = o, t.samples.push({ t: n, p: x }), t.samples.length > 6 && t.samples.shift(), C(v ?? I(ut(o)));
  }
  function Ht(t) {
    if (q || t.button !== 0 || !t.isPrimary) return;
    const e = $.current?.getBoundingClientRect();
    if (!e) return;
    M.current = e.width || 1;
    const n = (t.clientX - e.left) / M.current * 100, c = !!t.target.closest("[data-thumb]");
    t.currentTarget.setPointerCapture(t.pointerId);
    const s = l.get() + d.get();
    d.jump(0), l.jump(s);
    const o = {
      pointer: t.pointerId,
      grab: c ? n - s : 0,
      samples: [],
      detent: null,
      edge: s,
      type: t.pointerType
    };
    D.current = o, ft(!0), window.clearTimeout(G.current), Q(!1), dt.current?.focus({ preventScroll: !0 }), u ? L.jump(1) : w(L, 1, k.snappy), mt(o, c ? s + o.grab : n, t.timeStamp, !0);
  }
  function Yt(t) {
    const e = D.current;
    if (!e || e.pointer !== t.pointerId) return;
    const n = $.current?.getBoundingClientRect();
    n && mt(
      e,
      (t.clientX - n.left) / (n.width || 1) * 100,
      t.timeStamp
    );
  }
  function Z(t) {
    const e = D.current;
    if (!e || e.pointer !== t.pointerId) return;
    D.current = null;
    const n = e.samples, c = n[0], s = n[n.length - 1], o = s && c ? (s.t - c.t) / 1e3 : 0, v = (o > 8e-3 && t.timeStamp - s.t < 60 ? (s.p - c.p) / o : 0) + d.getVelocity(), x = e.detent ?? I(ut(e.edge)), Jt = l.get() + d.get(), nt = y(x);
    d.jump(0), l.jump(Jt), Y.current = nt, u ? (l.jump(nt), f.jump(0), L.jump(0)) : (w(l, nt, { ...st, velocity: v }), w(f, 0, { ...vt, velocity: f.getVelocity() }), w(L, 0, k.snappy)), C(x), ft(!1), Q(!0), G.current = window.setTimeout(() => Q(!1), 700), U?.(x);
  }
  function Gt(t) {
    if (q) return;
    const e = E.current, n = xt ?? Math.max(R, I(a + V / 10) - a), c = Qt(t, e, a, _, R, n);
    if (c === void 0) return;
    t.preventDefault(), pt(!0);
    const s = I(c);
    if (s === e) {
      const o = Math.sign(c - e);
      o && !u && w(f, 0, { ...vt, velocity: o * xe });
      return;
    }
    C(s), X.some((o) => o.value === s) && W(s, !1), U?.(s);
  }
  const tt = Dt(h), et = X.filter((t) => t.label), gt = J || Lt || kt;
  return /* @__PURE__ */ S(
    "div",
    {
      className: [r.root, Tt].filter(Boolean).join(" "),
      "data-disabled": q || void 0,
      "data-dragging": J || void 0,
      "data-tag": gt || void 0,
      "data-marks": et.length > 0 || void 0,
      children: [
        /* @__PURE__ */ S("div", { className: r.header, children: [
          /* @__PURE__ */ i("span", { id: lt, className: r.label, children: p }),
          Pt && /* @__PURE__ */ i("span", { className: r.readout, "aria-hidden": "true", children: tt })
        ] }),
        /* @__PURE__ */ S("div", { className: r.body, children: [
          ot && /* @__PURE__ */ i(
            g.span,
            {
              className: r.start,
              style: { x: Ct },
              "aria-hidden": "true",
              children: ot
            }
          ),
          /* @__PURE__ */ S(
            "div",
            {
              className: r.control,
              onPointerDown: Ht,
              onPointerMove: Yt,
              onPointerUp: Z,
              onPointerCancel: Z,
              onLostPointerCapture: Z,
              onMouseDown: (t) => t.preventDefault(),
              children: [
                /* @__PURE__ */ S("div", { ref: $, className: r.rail, children: [
                  /* @__PURE__ */ i(
                    g.div,
                    {
                      className: r.track,
                      style: { scaleX: Xt, scaleY: Bt, originX: $t },
                      children: /* @__PURE__ */ i(g.div, { className: r.fill, style: { clipPath: It } })
                    }
                  ),
                  X.filter((t) => t.value > a && t.value < _).map((t) => /* @__PURE__ */ i(
                    "span",
                    {
                      ref: (e) => {
                        e ? H.current.set(t.value, e) : H.current.delete(t.value);
                      },
                      className: r.tick,
                      "data-on": t.value <= h || void 0,
                      style: { left: `${y(t.value)}%` }
                    },
                    t.value
                  ))
                ] }),
                /* @__PURE__ */ S("div", { className: r.thumbs, children: [
                  /* @__PURE__ */ i(g.div, { className: r.layer, style: { x: Ot }, children: /* @__PURE__ */ i(
                    g.span,
                    {
                      className: r.bubbleAnchor,
                      style: { x: f, "--at": ht },
                      children: /* @__PURE__ */ i(se, { children: gt && /* @__PURE__ */ i(
                        g.span,
                        {
                          className: r.bubble,
                          "aria-hidden": "true",
                          style: { rotate: Ut },
                          initial: u ? { opacity: 0 } : Se,
                          animate: Pe,
                          exit: u ? {
                            opacity: 0,
                            transition: { duration: A.instant }
                          } : Te,
                          transition: u ? { duration: z.duration.fast } : Re,
                          children: tt
                        },
                        "bubble"
                      ) })
                    }
                  ) }),
                  /* @__PURE__ */ i(g.div, { className: r.layer, style: { x: At }, children: /* @__PURE__ */ i(g.div, { className: r.shift, style: { x: f }, children: /* @__PURE__ */ i(
                    g.div,
                    {
                      ref: dt,
                      role: "slider",
                      "data-thumb": "",
                      className: r.thumb,
                      tabIndex: q ? -1 : 0,
                      "aria-labelledby": lt,
                      "aria-valuemin": a,
                      "aria-valuemax": _,
                      "aria-valuenow": h,
                      "aria-valuetext": tt,
                      "aria-orientation": "horizontal",
                      "aria-disabled": q || void 0,
                      initial: !1,
                      animate: { scale: J ? 1.28 : 1 },
                      transition: u ? { duration: 0 } : k.snappy,
                      onKeyDown: Gt,
                      onBlur: () => pt(!1)
                    }
                  ) }) })
                ] })
              ]
            }
          ),
          it && /* @__PURE__ */ i(
            g.span,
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
              "data-on": t.value === h || void 0,
              "data-edge": t.value === a ? "start" : t.value === _ ? "end" : void 0,
              style: { left: `${y(t.value)}%` },
              onClick: () => {
                q || t.value === E.current || (C(t.value), W(t.value, !1), U?.(t.value));
              },
              children: t.label
            },
            t.value
          )) })
        ] }),
        ct && /* @__PURE__ */ i("input", { type: "hidden", name: ct, value: h, disabled: q })
      ]
    }
  );
}
export {
  $e as ElasticSlider,
  $e as default
};
