import "./elastic-slider.css";
import "./pui-foundation.css";
import { jsxs as P, jsx as i } from "react/jsx-runtime";
import { r as Wt } from "./chunks/keyboard-CWo-RCLL.js";
import { useId as Zt, useState as F, useRef as w, useLayoutEffect as te, useEffect as _t } from "react";
import { u as ee } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as z, useTransform as g, useSpring as ne, useVelocity as se, animate as M, motion as h, AnimatePresence as re } from "motion/react";
import { m as U } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const ae = "_root_1sddg_4", oe = "_header_1sddg_5", ie = "_label_1sddg_6", ce = "_srOnly_1sddg_8", le = "_readout_1sddg_9", ue = "_body_1sddg_22", de = "_start_1sddg_23", fe = "_end_1sddg_23", pe = "_control_1sddg_27", be = "_rail_1sddg_28", ge = "_track_1sddg_30", he = "_fill_1sddg_31", me = "_tick_1sddg_37", _e = "_thumbs_1sddg_39", ye = "_layer_1sddg_41", ve = "_shift_1sddg_42", Ne = "_thumb_1sddg_39", we = "_bubbleAnchor_1sddg_63", Me = "_bubble_1sddg_63", xe = "_marks_1sddg_66", je = "_markLabel_1sddg_67", r = {
  root: ae,
  header: oe,
  label: ie,
  srOnly: ce,
  readout: le,
  body: ue,
  start: de,
  end: fe,
  control: pe,
  rail: be,
  track: ge,
  fill: he,
  tick: me,
  thumbs: _e,
  layer: ye,
  shift: ve,
  thumb: Ne,
  bubbleAnchor: we,
  bubble: Me,
  marks: xe,
  markLabel: je
}, { spring: A, duration: I, blur: wt } = U, rt = [...U.ease.enter], Se = [...U.ease.standard], Mt = ({ visualDuration: p, bounce: y }, v = 2e-3) => {
  const R = 2 * Math.PI / (p * 1.2);
  return {
    type: "spring",
    stiffness: R * R,
    damping: 2 * (1 - y) * R,
    restDelta: v,
    restSpeed: v * 10
  };
}, st = Mt(A.snappy), yt = Mt({ visualDuration: 0.5, bounce: 0.42 }, 0.05), xt = 26, vt = 7, Pe = 260, Te = (p, y = xt) => Math.sign(p) * (1 - 1 / (Math.abs(p) * 0.55 / y + 1)) * y, T = (p, y, v) => Math.min(v, Math.max(y, p)), Nt = (p) => (String(p).split(".")[1] ?? "").length, Re = {
  opacity: 0,
  scale: 0.7,
  y: 6,
  filter: `blur(${wt.subtle}px)`
}, Ee = {
  opacity: 1,
  scale: 1,
  y: 0,
  filter: "blur(0px)",
  transitionEnd: { filter: "none" }
}, De = {
  opacity: 0,
  scale: 0.85,
  y: 4,
  filter: `blur(${wt.subtle}px)`,
  transition: { duration: I.instant, ease: Se }
}, Le = {
  ...A.snappy,
  opacity: { duration: I.fast, ease: rt },
  filter: { duration: I.fast, ease: rt }
};
function Ce({
  label: p,
  hideLabel: y,
  value: v,
  defaultValue: R,
  onValueChange: jt,
  onValueCommit: V,
  min: a = 0,
  max: m = 100,
  step: at = 1,
  largeStep: St,
  marks: Pt,
  format: Tt,
  showValue: Rt = !0,
  startIcon: ot,
  endIcon: it,
  name: ct,
  disabled: x,
  className: Et
}) {
  const u = ee(), lt = Zt(), E = at > 0 ? at : 1, K = m - a || 1, H = Math.max(Nt(E), Nt(a)), [Dt, Lt] = F(
    () => T(R ?? a, a, m)
  ), b = v === void 0 ? Dt : T(v, a, m), kt = Tt ?? ((t) => t.toLocaleString("en-US", {
    minimumFractionDigits: H,
    maximumFractionDigits: H
  })), N = (t) => (t - a) / K * 100, ut = (t) => a + t / 100 * K, O = (t) => T(
    Number((a + Math.round((t - a) / E) * E).toFixed(H)),
    a,
    m
  ), X = (Pt ?? []).map(
    (t) => typeof t == "number" ? { value: t } : t
  ).filter((t) => t.value >= a && t.value <= m), $ = w(null), dt = w(null), Y = w(/* @__PURE__ */ new Map()), D = w(b), q = w(N(b)), L = w(null), j = w(1), G = w(void 0), [J, ft] = F(!1), [At, pt] = F(!1), [It, Q] = F(!1), l = z(N(b)), d = z(0), f = z(0), k = z(0), B = g(() => l.get() + d.get()), Ot = g(B, (t) => `${t - 100}%`), Xt = g(
    B,
    (t) => `inset(0 ${(100 - T(t, 0, 100)).toFixed(3)}% 0 0 round 999px)`
  ), $t = g(f, (t) => 1 + Math.abs(t) / j.current), Bt = g(f, (t) => t < 0 ? 1 : 0), Ct = g(
    () => (1 + k.get() * 0.45) * (1 - Math.abs(f.get()) / xt * 0.32)
  ), Ft = g(f, (t) => Math.min(0, t)), zt = g(f, (t) => Math.max(0, t)), bt = ne(B, { stiffness: 420, damping: 30, mass: 0.7 }), gt = u ? B : bt, Ut = g(gt, (t) => `${t - 100}%`), Vt = se(bt), Kt = g(
    Vt,
    (t) => u ? 0 : T(-t / 100 * j.current * 9e-3, -11, 11)
  ), C = (t) => {
    D.current !== t && (D.current = t, v === void 0 && Lt(t), jt?.(t));
  };
  te(() => {
    D.current = b;
    const t = N(b);
    if (L.current || q.current === t) return;
    q.current = t;
    const e = l.get() + d.get();
    d.jump(0), l.jump(e), u ? l.jump(t) : M(l, t, st);
  }), _t(() => {
    const t = $.current;
    if (!t || typeof ResizeObserver > "u") return;
    const e = new ResizeObserver(([n]) => {
      n && (j.current = n.contentRect.width || 1);
    });
    return e.observe(t), () => e.disconnect();
  }, []), _t(() => () => window.clearTimeout(G.current), []);
  function W(t, e) {
    const n = Y.current.get(t);
    n && !u && M(
      n,
      { scale: [1, 2.1, 1] },
      { duration: I.considered, ease: rt }
    ), e && typeof navigator < "u" && "vibrate" in navigator && navigator.vibrate?.(6);
  }
  function Ht(t) {
    const e = l.get() + d.get();
    if (l.set(t), u) {
      d.jump(0);
      return;
    }
    d.jump(e - t), M(d, 0, st);
  }
  const Yt = (t) => {
    let e = null, n = vt + 1;
    for (const c of X) {
      const s = Math.abs(
        (t - N(c.value)) / 100 * j.current
      );
      s <= vt && s < n && (e = c.value, n = s);
    }
    return e;
  };
  function ht(t, e, n, c = !1) {
    const s = e - t.grab, o = T(s, 0, 100);
    f.set(u ? 0 : Te((s - o) / 100 * j.current));
    const _ = Yt(o), S = _ === null ? o : N(_);
    c || _ !== t.detent ? (_ !== null && !c && W(_, t.type === "touch"), Ht(S)) : l.set(S), t.detent = _, t.edge = o, t.samples.push({ t: n, p: S }), t.samples.length > 6 && t.samples.shift(), C(_ ?? O(ut(o)));
  }
  function qt(t) {
    if (x || t.button !== 0 || !t.isPrimary) return;
    const e = $.current?.getBoundingClientRect();
    if (!e) return;
    j.current = e.width || 1;
    const n = (t.clientX - e.left) / j.current * 100, c = !!t.target.closest("[data-thumb]");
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
    L.current = o, ft(!0), window.clearTimeout(G.current), Q(!1), dt.current?.focus({ preventScroll: !0 }), u ? k.jump(1) : M(k, 1, A.snappy), ht(o, c ? s + o.grab : n, t.timeStamp, !0);
  }
  function Gt(t) {
    const e = L.current;
    if (!e || e.pointer !== t.pointerId) return;
    const n = $.current?.getBoundingClientRect();
    n && ht(
      e,
      (t.clientX - n.left) / (n.width || 1) * 100,
      t.timeStamp
    );
  }
  function Z(t) {
    const e = L.current;
    if (!e || e.pointer !== t.pointerId) return;
    L.current = null;
    const n = e.samples, c = n[0], s = n[n.length - 1], o = s && c ? (s.t - c.t) / 1e3 : 0, _ = (o > 8e-3 && t.timeStamp - s.t < 60 ? (s.p - c.p) / o : 0) + d.getVelocity(), S = e.detent ?? O(ut(e.edge)), Qt = l.get() + d.get(), nt = N(S);
    d.jump(0), l.jump(Qt), q.current = nt, u ? (l.jump(nt), f.jump(0), k.jump(0)) : (M(l, nt, { ...st, velocity: _ }), M(f, 0, { ...yt, velocity: f.getVelocity() }), M(k, 0, A.snappy)), C(S), ft(!1), Q(!0), G.current = window.setTimeout(() => Q(!1), 700), V?.(S);
  }
  function Jt(t) {
    if (x) return;
    const e = D.current, n = St ?? Math.max(E, O(a + K / 10) - a), c = Wt(t, e, a, m, E, n);
    if (c === void 0) return;
    t.preventDefault(), pt(!0);
    const s = O(c);
    if (s === e) {
      const o = Math.sign(c - e);
      o && !u && M(f, 0, { ...yt, velocity: o * Pe });
      return;
    }
    C(s), X.some((o) => o.value === s) && W(s, !1), V?.(s);
  }
  const tt = kt(b), et = X.filter((t) => t.label), mt = J || At || It;
  return /* @__PURE__ */ P(
    "div",
    {
      className: [r.root, Et].filter(Boolean).join(" "),
      "data-disabled": x || void 0,
      "data-dragging": J || void 0,
      "data-tag": mt || void 0,
      "data-marks": et.length > 0 || void 0,
      children: [
        /* @__PURE__ */ P("div", { className: y ? r.srOnly : r.header, children: [
          /* @__PURE__ */ i("span", { id: lt, className: r.label, children: p }),
          Rt && /* @__PURE__ */ i("span", { className: r.readout, "aria-hidden": "true", children: tt })
        ] }),
        /* @__PURE__ */ P("div", { className: r.body, children: [
          ot && /* @__PURE__ */ i(
            h.span,
            {
              className: r.start,
              style: { x: Ft },
              "aria-hidden": "true",
              children: ot
            }
          ),
          /* @__PURE__ */ P(
            "div",
            {
              className: r.control,
              onPointerDown: qt,
              onPointerMove: Gt,
              onPointerUp: Z,
              onPointerCancel: Z,
              onLostPointerCapture: Z,
              onMouseDown: (t) => t.preventDefault(),
              children: [
                /* @__PURE__ */ P("div", { ref: $, className: r.rail, children: [
                  /* @__PURE__ */ i(
                    h.div,
                    {
                      className: r.track,
                      style: { scaleX: $t, scaleY: Ct, originX: Bt },
                      children: /* @__PURE__ */ i(h.div, { className: r.fill, style: { clipPath: Xt } })
                    }
                  ),
                  X.filter((t) => t.value > a && t.value < m).map((t) => /* @__PURE__ */ i(
                    "span",
                    {
                      ref: (e) => {
                        e ? Y.current.set(t.value, e) : Y.current.delete(t.value);
                      },
                      className: r.tick,
                      "data-on": t.value <= b || void 0,
                      style: { left: `${N(t.value)}%` }
                    },
                    t.value
                  ))
                ] }),
                /* @__PURE__ */ P("div", { className: r.thumbs, children: [
                  /* @__PURE__ */ i(h.div, { className: r.layer, style: { x: Ut }, children: /* @__PURE__ */ i(
                    h.span,
                    {
                      className: r.bubbleAnchor,
                      style: { x: f, "--at": gt },
                      children: /* @__PURE__ */ i(re, { children: mt && /* @__PURE__ */ i(
                        h.span,
                        {
                          className: r.bubble,
                          "aria-hidden": "true",
                          style: { rotate: Kt },
                          initial: u ? { opacity: 0 } : Re,
                          animate: Ee,
                          exit: u ? {
                            opacity: 0,
                            transition: { duration: I.instant }
                          } : De,
                          transition: u ? { duration: U.duration.fast } : Le,
                          children: tt
                        },
                        "bubble"
                      ) })
                    }
                  ) }),
                  /* @__PURE__ */ i(h.div, { className: r.layer, style: { x: Ot }, children: /* @__PURE__ */ i(h.div, { className: r.shift, style: { x: f }, children: /* @__PURE__ */ i(
                    h.div,
                    {
                      ref: dt,
                      role: "slider",
                      "data-thumb": "",
                      className: r.thumb,
                      tabIndex: x ? -1 : 0,
                      "aria-labelledby": lt,
                      "aria-valuemin": a,
                      "aria-valuemax": m,
                      "aria-valuenow": b,
                      "aria-valuetext": tt,
                      "aria-orientation": "horizontal",
                      "aria-disabled": x || void 0,
                      initial: !1,
                      animate: { scale: J ? 1.28 : 1 },
                      transition: u ? { duration: 0 } : A.snappy,
                      onKeyDown: Jt,
                      onBlur: () => pt(!1)
                    }
                  ) }) })
                ] })
              ]
            }
          ),
          it && /* @__PURE__ */ i(
            h.span,
            {
              className: r.end,
              style: { x: zt },
              "aria-hidden": "true",
              children: it
            }
          ),
          et.length > 0 && /* @__PURE__ */ i("div", { className: r.marks, "aria-hidden": "true", children: et.map((t) => /* @__PURE__ */ i(
            "span",
            {
              className: r.markLabel,
              "data-on": t.value === b || void 0,
              "data-edge": t.value === a ? "start" : t.value === m ? "end" : void 0,
              style: { left: `${N(t.value)}%` },
              onClick: () => {
                x || t.value === D.current || (C(t.value), W(t.value, !1), V?.(t.value));
              },
              children: t.label
            },
            t.value
          )) })
        ] }),
        ct && /* @__PURE__ */ i("input", { type: "hidden", name: ct, value: b, disabled: x })
      ]
    }
  );
}
export {
  Ce as ElasticSlider,
  Ce as default
};
