import "./ruler-slider.css";
import "./pui-foundation.css";
import { jsxs as A, jsx as c, Fragment as bt } from "react/jsx-runtime";
import { useId as Nt, useState as et, useRef as D, useLayoutEffect as St, useEffect as V } from "react";
import { useReducedMotion as Tt, useMotionValue as Dt, useTransform as Mt, animate as U, motion as ot, AnimatePresence as kt } from "motion/react";
/* empty css                               */
import { m as Pt } from "./chunks/motion-tokens-CDoU2NWO.js";
const xt = "_root_1atis_4", It = "_label_1atis_5", Lt = "_readout_1atis_6", vt = "_unit_1atis_7", At = "_viewport_1atis_9", Rt = "_fade_1atis_12", Ft = "_tape_1atis_14", $t = "_ticks_1atis_15", Ct = "_tickLabel_1atis_16", Ut = "_needle_1atis_17", zt = "_rolling_1atis_21", Xt = "_column_1atis_22", jt = "_sizer_1atis_23", Et = "_strip_1atis_24", Ot = "_symbol_1atis_26", i = {
  root: xt,
  label: It,
  readout: Lt,
  unit: vt,
  viewport: At,
  fade: Rt,
  tape: Ft,
  ticks: $t,
  tickLabel: Ct,
  needle: Ut,
  rolling: zt,
  column: Xt,
  sizer: jt,
  strip: Et,
  symbol: Ot
}, { spring: it } = Pt, at = ({
  visualDuration: s,
  bounce: p
}) => {
  const g = 2 * Math.PI / (s * 1.2);
  return {
    type: "spring",
    stiffness: g * g,
    damping: 2 * (1 - p) * g
  };
}, nt = at(it.snappy), Wt = 44, Bt = 4, rt = 0.42, Ht = 260, Kt = (s, p = Wt) => Math.sign(s) * (1 - 1 / (Math.abs(s) * 0.55 / p + 1)) * p, z = (s, p, g) => Math.min(g, Math.max(p, s)), Y = (s) => (String(s).split(".")[1] ?? "").length, st = (s) => s >= "0" && s <= "9", Gt = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Vt({ text: s, reduced: p }) {
  const g = [...s];
  let R = g.filter(st).length, S = 0;
  const r = p ? { duration: 0 } : it.morph;
  return /* @__PURE__ */ c("span", { className: i.rolling, children: /* @__PURE__ */ c(kt, { initial: !1, children: g.map((a) => {
    const w = st(a), X = w ? `d${--R}` : `s${R}-${S++}`;
    return w && (S = 0), /* @__PURE__ */ c(
      ot.span,
      {
        className: w ? i.column : i.symbol,
        initial: { width: 0, opacity: 0 },
        animate: { width: "auto", opacity: 1 },
        exit: { width: 0, opacity: 0 },
        transition: r,
        children: w ? /* @__PURE__ */ A(bt, { children: [
          /* @__PURE__ */ c("span", { className: i.sizer, children: "0" }),
          /* @__PURE__ */ c(
            "span",
            {
              className: i.strip,
              style: { "--digit": Number(a) },
              children: Gt.map((h) => /* @__PURE__ */ c("span", { children: h }, h))
            }
          )
        ] }) : a
      },
      X
    );
  }) }) });
}
function te({
  label: s,
  value: p,
  defaultValue: g,
  onValueChange: R,
  onValueCommit: S,
  min: r = 0,
  max: a = 100,
  step: w = 1,
  largeStep: X,
  majorEvery: h = 10,
  spacing: M = 10,
  format: q,
  unit: F,
  name: J,
  disabled: y,
  className: ct
}) {
  const k = Tt() ?? !1, Q = Nt(), l = w > 0 ? w : 1, P = Math.max(Y(l), Y(r)), b = M / l, d = (t) => z(
    Number((r + Math.round((t - r) / l) * l).toFixed(P)),
    r,
    a
  ), [lt, ut] = et(() => d(g ?? r)), _ = p === void 0 ? lt : d(p), pt = q ?? ((t) => t.toLocaleString("en-US", {
    minimumFractionDigits: P,
    maximumFractionDigits: P
  })), j = X ?? l * h, E = D(null), x = D(_), I = D(null), N = D(null), $ = D(!1), O = D(void 0), [dt, Z] = et(!1), n = Dt(_), ft = Mt(n, (t) => -(t - r) * b), T = (t) => {
    x.current !== t && (x.current = t, p === void 0 && ut(t), R?.(t));
  }, L = () => {
    N.current?.stop(), N.current = null, $.current = !1;
  };
  function W(t, e = !0) {
    L(), T(t), k ? n.jump(t) : N.current = U(n, t, {
      ...nt,
      velocity: n.getVelocity(),
      restDelta: l / 200,
      restSpeed: l / 20
    }), e && S?.(t);
  }
  St(() => {
    _ !== x.current && (x.current = _, L(), k ? n.jump(_) : N.current = U(n, _, nt));
  }), V(
    () => n.on("change", (t) => {
      $.current && !I.current && T(d(t));
    })
  ), V(
    () => () => {
      L(), window.clearTimeout(O.current);
    },
    []
  ), V(() => {
    const t = E.current;
    if (!t || y) return;
    const e = (o) => {
      if (Math.abs(o.deltaX) <= Math.abs(o.deltaY)) return;
      o.preventDefault(), L();
      const u = z(n.get() + o.deltaX / b, r, a);
      n.set(u), T(d(u)), window.clearTimeout(O.current), O.current = window.setTimeout(
        () => W(d(n.get())),
        120
      );
    };
    return t.addEventListener("wheel", e, { passive: !1 }), () => t.removeEventListener("wheel", e);
  });
  function mt(t) {
    y || t.button !== 0 || !t.isPrimary || (t.currentTarget.setPointerCapture(t.pointerId), t.currentTarget.focus({ preventScroll: !0 }), L(), I.current = {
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
    const o = t.clientX - e.x;
    if (!e.moved) {
      if (Math.abs(o) < Bt) return;
      e.moved = !0, Z(!0);
    }
    const u = e.from - o / b, m = z(u, r, a), v = k ? m : m + Kt((u - m) * b) / b;
    n.set(v), e.samples.push({ t: t.timeStamp, v }), e.samples.length > 6 && e.samples.shift(), T(d(m));
  }
  function B(t) {
    const e = I.current;
    if (!e || e.pointer !== t.pointerId) return;
    if (I.current = null, Z(!1), !e.moved) {
      if (t.type !== "pointerup") return;
      const f = E.current?.getBoundingClientRect();
      f && W(
        d(
          n.get() + (t.clientX - (f.left + f.width / 2)) / b
        )
      );
      return;
    }
    const o = e.samples, u = o[0], m = o[o.length - 1], v = (m.t - u.t) / 1e3, G = t.type === "pointerup" && v > 8e-3 && t.timeStamp - m.t < 60 ? (m.v - u.v) / v : 0;
    if (k) {
      const f = d(n.get());
      n.jump(f), T(f), S?.(f);
      return;
    }
    const C = n.get(), tt = () => {
      N.current = null, $.current = !1;
      const f = d(n.get());
      T(f), S?.(f);
    };
    if ($.current = !0, C < r || C > a) {
      N.current = U(n, z(C, r, a), {
        ...at({ visualDuration: 0.5, bounce: 0.1 }),
        velocity: G,
        onComplete: tt
      });
      return;
    }
    N.current = U(n, d(C + rt * G), {
      type: "inertia",
      velocity: G,
      power: rt,
      timeConstant: Ht,
      modifyTarget: (f) => d(f),
      min: r,
      max: a,
      bounceStiffness: 420,
      bounceDamping: 36,
      restDelta: l / 200,
      onComplete: tt
    });
  }
  function ht(t) {
    if (y) return;
    const e = x.current, o = {
      ArrowRight: l,
      ArrowUp: l,
      ArrowLeft: -l,
      ArrowDown: -l,
      PageUp: j,
      PageDown: -j
    };
    let u;
    if (t.key === "Home") u = r;
    else if (t.key === "End") u = a;
    else if (t.key in o)
      u = e + (t.shiftKey && t.key.startsWith("Arrow") ? Math.sign(o[t.key]) * j : o[t.key]);
    else return;
    t.preventDefault();
    const m = d(u);
    m !== e && W(m);
  }
  const H = pt(_), K = l * h, _t = q ?? ((t) => t.toLocaleString("en-US", {
    maximumFractionDigits: Y(Number(K.toFixed(P)))
  })), wt = Array.from(
    { length: Math.floor((a - r) / K + 1e-9) + 1 },
    (t, e) => Number((r + e * K).toFixed(P))
  ), yt = {
    "--spacing": `${M}px`,
    "--major": `${M * h}px`,
    "--half": h % 2 === 0 ? `${M * h / 2}px` : "0px",
    width: (a - r) * b + 1
  };
  return /* @__PURE__ */ A(
    "div",
    {
      className: [i.root, ct].filter(Boolean).join(" "),
      "data-disabled": y || void 0,
      "data-dragging": dt || void 0,
      children: [
        /* @__PURE__ */ c("span", { id: Q, className: i.label, children: s }),
        /* @__PURE__ */ A("div", { className: i.readout, "aria-hidden": "true", children: [
          /* @__PURE__ */ c(Vt, { text: H, reduced: k }),
          F && /* @__PURE__ */ c("span", { className: i.unit, children: F })
        ] }),
        /* @__PURE__ */ A(
          "div",
          {
            ref: E,
            className: i.viewport,
            role: "slider",
            tabIndex: y ? -1 : 0,
            "aria-labelledby": Q,
            "aria-valuemin": r,
            "aria-valuemax": a,
            "aria-valuenow": _,
            "aria-valuetext": F ? `${H} ${F}` : H,
            "aria-orientation": "horizontal",
            "aria-disabled": y || void 0,
            onPointerDown: mt,
            onPointerMove: gt,
            onPointerUp: B,
            onPointerCancel: B,
            onLostPointerCapture: B,
            onKeyDown: ht,
            children: [
              /* @__PURE__ */ c("div", { className: i.fade, children: /* @__PURE__ */ A(ot.div, { className: i.tape, style: { ...yt, x: ft }, children: [
                /* @__PURE__ */ c("span", { className: i.ticks }),
                wt.map((t, e) => /* @__PURE__ */ c(
                  "span",
                  {
                    className: i.tickLabel,
                    style: { left: e * M * h },
                    children: _t(t)
                  },
                  t
                ))
              ] }) }),
              /* @__PURE__ */ c("span", { className: i.needle, "aria-hidden": "true" })
            ]
          }
        ),
        J && /* @__PURE__ */ c("input", { type: "hidden", name: J, value: _, disabled: y })
      ]
    }
  );
}
export {
  te as RulerSlider,
  te as default
};
