import "./ruler-slider.css";
import "./pui-foundation.css";
import { jsxs as F, jsx as c, Fragment as kt } from "react/jsx-runtime";
import { r as yt } from "./chunks/keyboard-CWo-RCLL.js";
import { useId as Nt, useState as tt, useRef as T, useLayoutEffect as St, useEffect as K } from "react";
import { u as Tt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as vt, useTransform as Mt, animate as X, motion as ot, AnimatePresence as Dt } from "motion/react";
import { m as xt } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const It = "_root_1n0pk_4", Pt = "_label_1n0pk_5", Lt = "_readout_1n0pk_6", Ft = "_unit_1n0pk_7", Rt = "_viewport_1n0pk_9", $t = "_fade_1n0pk_25", Ct = "_tape_1n0pk_27", zt = "_ticks_1n0pk_28", Xt = "_tickLabel_1n0pk_29", jt = "_needle_1n0pk_30", At = "_rolling_1n0pk_44", Ot = "_column_1n0pk_45", Ut = "_sizer_1n0pk_46", Et = "_strip_1n0pk_47", Bt = "_symbol_1n0pk_49", s = {
  root: It,
  label: Pt,
  readout: Lt,
  unit: Ft,
  viewport: Rt,
  fade: $t,
  tape: Ct,
  ticks: zt,
  tickLabel: Xt,
  needle: jt,
  rolling: At,
  column: Ot,
  sizer: Ut,
  strip: Et,
  symbol: Bt
}, { spring: st } = xt, it = ({
  visualDuration: o,
  bounce: l
}) => {
  const f = 2 * Math.PI / (o * 1.2);
  return {
    type: "spring",
    stiffness: f * f,
    damping: 2 * (1 - l) * f
  };
}, et = it(st.snappy), Wt = 44, Gt = 4, nt = 0.42, Ht = 260, Kt = (o, l = Wt) => Math.sign(o) * (1 - 1 / (Math.abs(o) * 0.55 / l + 1)) * l, j = (o, l, f) => Math.min(f, Math.max(l, o)), V = (o) => (String(o).split(".")[1] ?? "").length, rt = (o) => o >= "0" && o <= "9", Vt = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Yt({ text: o, reduced: l }) {
  const f = [...o];
  let R = f.filter(rt).length, N = 0;
  const r = l ? { duration: 0 } : st.morph;
  return /* @__PURE__ */ c("span", { className: s.rolling, children: /* @__PURE__ */ c(Dt, { initial: !1, children: f.map((i) => {
    const b = rt(i), A = b ? `d${--R}` : `s${R}-${N++}`;
    return b && (N = 0), /* @__PURE__ */ c(
      ot.span,
      {
        className: b ? s.column : s.symbol,
        initial: { width: 0, opacity: 0 },
        animate: { width: "auto", opacity: 1 },
        exit: { width: 0, opacity: 0 },
        transition: r,
        children: b ? /* @__PURE__ */ F(kt, { children: [
          /* @__PURE__ */ c("span", { className: s.sizer, children: "0" }),
          /* @__PURE__ */ c(
            "span",
            {
              className: s.strip,
              style: { "--digit": Number(i) },
              children: Vt.map((g) => /* @__PURE__ */ c("span", { children: g }, g))
            }
          )
        ] }) : i
      },
      A
    );
  }) }) });
}
function re({
  label: o,
  value: l,
  defaultValue: f,
  onValueChange: R,
  onValueCommit: N,
  min: r = 0,
  max: i = 100,
  step: b = 1,
  largeStep: A,
  majorEvery: g = 10,
  spacing: v = 10,
  format: Y,
  unit: $,
  name: q,
  disabled: w,
  className: at
}) {
  const M = Tt(), J = Nt(), m = b > 0 ? b : 1, D = Math.max(V(m), V(r)), k = v / m, u = (t) => j(
    Number((r + Math.round((t - r) / m) * m).toFixed(D)),
    r,
    i
  ), [ct, lt] = tt(() => u(f ?? r)), h = l === void 0 ? ct : u(l), ut = Y ?? ((t) => t.toLocaleString("en-US", {
    minimumFractionDigits: D,
    maximumFractionDigits: D
  })), pt = A ?? m * g, O = T(null), x = T(h), I = T(null), y = T(null), C = T(!1), U = T(void 0), [dt, Q] = tt(!1), n = vt(h), ft = Mt(n, (t) => -(t - r) * k), S = (t) => {
    x.current !== t && (x.current = t, l === void 0 && lt(t), R?.(t));
  }, P = () => {
    y.current?.stop(), y.current = null, C.current = !1;
  };
  function E(t, e = !0) {
    P(), S(t), M ? n.jump(t) : y.current = X(n, t, {
      ...et,
      velocity: n.getVelocity(),
      restDelta: m / 200,
      restSpeed: m / 20
    }), e && N?.(t);
  }
  St(() => {
    h !== x.current && (x.current = h, P(), M ? n.jump(h) : y.current = X(n, h, et));
  }), K(
    () => n.on("change", (t) => {
      C.current && !I.current && S(u(t));
    })
  ), K(
    () => () => {
      P(), window.clearTimeout(U.current);
    },
    []
  ), K(() => {
    const t = O.current;
    if (!t || w) return;
    const e = (a) => {
      if (Math.abs(a.deltaX) <= Math.abs(a.deltaY)) return;
      a.preventDefault(), P();
      const d = j(n.get() + a.deltaX / k, r, i);
      n.set(d), S(u(d)), window.clearTimeout(U.current), U.current = window.setTimeout(
        () => E(u(n.get())),
        120
      );
    };
    return t.addEventListener("wheel", e, { passive: !1 }), () => t.removeEventListener("wheel", e);
  });
  function mt(t) {
    w || t.button !== 0 || !t.isPrimary || (t.currentTarget.setPointerCapture(t.pointerId), t.currentTarget.focus({ preventScroll: !0 }), P(), I.current = {
      pointer: t.pointerId,
      x: t.clientX,
      from: n.get(),
      moved: !1,
      samples: [{ t: t.timeStamp, v: n.get() }]
    });
  }
  function gt(t) {
    const e = I.current;
    if (!e || e.pointer !== t.pointerId) return;
    const a = t.clientX - e.x;
    if (!e.moved) {
      if (Math.abs(a) < Gt) return;
      e.moved = !0, Q(!0);
    }
    const d = e.from - a / k, _ = j(d, r, i), L = M ? _ : _ + Kt((d - _) * k) / k;
    n.set(L), e.samples.push({ t: t.timeStamp, v: L }), e.samples.length > 6 && e.samples.shift(), S(u(_));
  }
  function B(t) {
    const e = I.current;
    if (!e || e.pointer !== t.pointerId) return;
    if (I.current = null, Q(!1), !e.moved) {
      if (t.type !== "pointerup") return;
      const p = O.current?.getBoundingClientRect();
      p && E(
        u(
          n.get() + (t.clientX - (p.left + p.width / 2)) / k
        )
      );
      return;
    }
    const a = e.samples, d = a[0], _ = a[a.length - 1], L = (_.t - d.t) / 1e3, H = t.type === "pointerup" && L > 8e-3 && t.timeStamp - _.t < 60 ? (_.v - d.v) / L : 0;
    if (M) {
      const p = u(n.get());
      n.jump(p), S(p), N?.(p);
      return;
    }
    const z = n.get(), Z = () => {
      y.current = null, C.current = !1;
      const p = u(n.get());
      S(p), N?.(p);
    };
    if (C.current = !0, z < r || z > i) {
      y.current = X(n, j(z, r, i), {
        ...it({ visualDuration: 0.5, bounce: 0.1 }),
        velocity: H,
        onComplete: Z
      });
      return;
    }
    y.current = X(n, u(z + nt * H), {
      type: "inertia",
      velocity: H,
      power: nt,
      timeConstant: Ht,
      modifyTarget: (p) => u(p),
      min: r,
      max: i,
      bounceStiffness: 420,
      bounceDamping: 36,
      restDelta: m / 200,
      onComplete: Z
    });
  }
  function ht(t) {
    if (w) return;
    const e = x.current, a = yt(t, e, r, i, m, pt);
    if (a === void 0) return;
    t.preventDefault();
    const d = u(a);
    d !== e && E(d);
  }
  const W = ut(h), G = m * g, _t = Y ?? ((t) => t.toLocaleString("en-US", {
    maximumFractionDigits: V(Number(G.toFixed(D)))
  })), bt = Array.from(
    { length: Math.floor((i - r) / G + 1e-9) + 1 },
    (t, e) => Number((r + e * G).toFixed(D))
  ), wt = {
    "--spacing": `${v}px`,
    "--major": `${v * g}px`,
    "--half": g % 2 === 0 ? `${v * g / 2}px` : "0px",
    width: (i - r) * k + 1
  };
  return /* @__PURE__ */ F(
    "div",
    {
      className: [s.root, at].filter(Boolean).join(" "),
      "data-disabled": w || void 0,
      "data-dragging": dt || void 0,
      children: [
        /* @__PURE__ */ c("span", { id: J, className: s.label, children: o }),
        /* @__PURE__ */ F("div", { className: s.readout, "aria-hidden": "true", children: [
          /* @__PURE__ */ c(Yt, { text: W, reduced: M }),
          $ && /* @__PURE__ */ c("span", { className: s.unit, children: $ })
        ] }),
        /* @__PURE__ */ F(
          "div",
          {
            ref: O,
            className: s.viewport,
            role: "slider",
            tabIndex: w ? -1 : 0,
            "aria-labelledby": J,
            "aria-valuemin": r,
            "aria-valuemax": i,
            "aria-valuenow": h,
            "aria-valuetext": $ ? `${W} ${$}` : W,
            "aria-orientation": "horizontal",
            "aria-disabled": w || void 0,
            onPointerDown: mt,
            onPointerMove: gt,
            onPointerUp: B,
            onPointerCancel: B,
            onLostPointerCapture: B,
            onKeyDown: ht,
            children: [
              /* @__PURE__ */ c("div", { className: s.fade, children: /* @__PURE__ */ F(ot.div, { className: s.tape, style: { ...wt, x: ft }, children: [
                /* @__PURE__ */ c("span", { className: s.ticks }),
                bt.map((t, e) => /* @__PURE__ */ c(
                  "span",
                  {
                    className: s.tickLabel,
                    style: { left: e * v * g },
                    children: _t(t)
                  },
                  t
                ))
              ] }) }),
              /* @__PURE__ */ c("span", { className: s.needle, "aria-hidden": "true" })
            ]
          }
        ),
        q && /* @__PURE__ */ c("input", { type: "hidden", name: q, value: h, disabled: w })
      ]
    }
  );
}
export {
  re as RulerSlider,
  re as default
};
