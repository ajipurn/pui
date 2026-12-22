import "./ruler-slider.css";
import "./pui-foundation.css";
import { jsxs as F, jsx as a, Fragment as Nt } from "react/jsx-runtime";
import { r as St } from "./chunks/keyboard-CWo-RCLL.js";
import { useId as Tt, useState as et, useRef as T, useLayoutEffect as vt, useEffect as V } from "react";
import { u as Mt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as Dt, useTransform as xt, animate as z, motion as st, AnimatePresence as It } from "motion/react";
import { m as Pt } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Lt = "_root_jig8o_4", kt = "_label_jig8o_5", Ft = "_srOnly_jig8o_7", Ot = "_readout_jig8o_8", Rt = "_unit_jig8o_9", $t = "_viewport_jig8o_11", Ct = "_fade_jig8o_27", zt = "_tape_jig8o_29", Xt = "_ticks_jig8o_30", At = "_tickLabel_jig8o_31", Ut = "_needle_jig8o_32", Et = "_rolling_jig8o_46", Bt = "_column_jig8o_47", Wt = "_sizer_jig8o_48", Gt = "_strip_jig8o_49", Ht = "_symbol_jig8o_51", o = {
  root: Lt,
  label: kt,
  srOnly: Ft,
  readout: Ot,
  unit: Rt,
  viewport: $t,
  fade: Ct,
  tape: zt,
  ticks: Xt,
  tickLabel: At,
  needle: Ut,
  rolling: Et,
  column: Bt,
  sizer: Wt,
  strip: Gt,
  symbol: Ht
}, { spring: it } = Pt, at = ({
  visualDuration: s,
  bounce: d
}) => {
  const f = 2 * Math.PI / (s * 1.2);
  return {
    type: "spring",
    stiffness: f * f,
    damping: 2 * (1 - d) * f
  };
}, nt = at(it.snappy), Kt = 44, Vt = 4, rt = 0.42, Yt = 260, qt = (s, d = Kt) => Math.sign(s) * (1 - 1 / (Math.abs(s) * 0.55 / d + 1)) * d, X = (s, d, f) => Math.min(f, Math.max(d, s)), Y = (s) => (String(s).split(".")[1] ?? "").length, ot = (s) => s >= "0" && s <= "9", Jt = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Qt({ text: s, reduced: d }) {
  const f = [...s];
  let j = f.filter(ot).length, O = 0;
  const A = d ? { duration: 0 } : it.morph;
  return /* @__PURE__ */ a("span", { className: o.rolling, children: /* @__PURE__ */ a(It, { initial: !1, children: f.map((h) => {
    const n = ot(h), c = n ? `d${--j}` : `s${j}-${O++}`;
    return n && (O = 0), /* @__PURE__ */ a(
      st.span,
      {
        className: n ? o.column : o.symbol,
        initial: { width: 0, opacity: 0 },
        animate: { width: "auto", opacity: 1 },
        exit: { width: 0, opacity: 0 },
        transition: A,
        children: n ? /* @__PURE__ */ F(Nt, { children: [
          /* @__PURE__ */ a("span", { className: o.sizer, children: "0" }),
          /* @__PURE__ */ a(
            "span",
            {
              className: o.strip,
              style: { "--digit": Number(h) },
              children: Jt.map((v) => /* @__PURE__ */ a("span", { children: v }, v))
            }
          )
        ] }) : h
      },
      c
    );
  }) }) });
}
function ie({
  label: s,
  hideLabel: d,
  showValue: f = !0,
  value: j,
  defaultValue: O,
  onValueChange: A,
  onValueCommit: h,
  min: n = 0,
  max: c = 100,
  step: v = 1,
  largeStep: ct,
  majorEvery: N = 10,
  spacing: M = 10,
  format: q,
  unit: R,
  name: J,
  disabled: y,
  className: lt
}) {
  const D = Mt(), Q = Tt(), g = v > 0 ? v : 1, x = Math.max(Y(g), Y(n)), b = M / g, l = (t) => X(
    Number((n + Math.round((t - n) / g) * g).toFixed(x)),
    n,
    c
  ), [ut, pt] = et(() => l(O ?? n)), m = j === void 0 ? ut : l(j), dt = q ?? ((t) => t.toLocaleString("en-US", {
    minimumFractionDigits: x,
    maximumFractionDigits: x
  })), ft = ct ?? g * N, U = T(null), I = T(m), P = T(null), w = T(null), $ = T(!1), E = T(void 0), [gt, Z] = et(!1), r = Dt(m), mt = xt(r, (t) => -(t - n) * b), S = (t) => {
    I.current !== t && (I.current = t, j === void 0 && pt(t), A?.(t));
  }, L = () => {
    w.current?.stop(), w.current = null, $.current = !1;
  };
  function B(t, e = !0) {
    L(), S(t), D ? r.jump(t) : w.current = z(r, t, {
      ...nt,
      velocity: r.getVelocity(),
      restDelta: g / 200,
      restSpeed: g / 20
    }), e && h?.(t);
  }
  vt(() => {
    m !== I.current && (I.current = m, L(), D ? r.jump(m) : w.current = z(r, m, nt));
  }), V(
    () => r.on("change", (t) => {
      $.current && !P.current && S(l(t));
    })
  ), V(
    () => () => {
      L(), window.clearTimeout(E.current);
    },
    []
  ), V(() => {
    const t = U.current;
    if (!t || y) return;
    const e = (i) => {
      if (Math.abs(i.deltaX) <= Math.abs(i.deltaY)) return;
      i.preventDefault(), L();
      const p = X(r.get() + i.deltaX / b, n, c);
      r.set(p), S(l(p)), window.clearTimeout(E.current), E.current = window.setTimeout(
        () => B(l(r.get())),
        120
      );
    };
    return t.addEventListener("wheel", e, { passive: !1 }), () => t.removeEventListener("wheel", e);
  });
  function _t(t) {
    y || t.button !== 0 || !t.isPrimary || (t.currentTarget.setPointerCapture(t.pointerId), t.currentTarget.focus({ preventScroll: !0 }), L(), P.current = {
      pointer: t.pointerId,
      x: t.clientX,
      from: r.get(),
      moved: !1,
      samples: [{ t: t.timeStamp, v: r.get() }]
    });
  }
  function ht(t) {
    const e = P.current;
    if (!e || e.pointer !== t.pointerId) return;
    const i = t.clientX - e.x;
    if (!e.moved) {
      if (Math.abs(i) < Vt) return;
      e.moved = !0, Z(!0);
    }
    const p = e.from - i / b, _ = X(p, n, c), k = D ? _ : _ + qt((p - _) * b) / b;
    r.set(k), e.samples.push({ t: t.timeStamp, v: k }), e.samples.length > 6 && e.samples.shift(), S(l(_));
  }
  function W(t) {
    const e = P.current;
    if (!e || e.pointer !== t.pointerId) return;
    if (P.current = null, Z(!1), !e.moved) {
      if (t.type !== "pointerup") return;
      const u = U.current?.getBoundingClientRect();
      u && B(
        l(
          r.get() + (t.clientX - (u.left + u.width / 2)) / b
        )
      );
      return;
    }
    const i = e.samples, p = i[0], _ = i[i.length - 1], k = (_.t - p.t) / 1e3, K = t.type === "pointerup" && k > 8e-3 && t.timeStamp - _.t < 60 ? (_.v - p.v) / k : 0;
    if (D) {
      const u = l(r.get());
      r.jump(u), S(u), h?.(u);
      return;
    }
    const C = r.get(), tt = () => {
      w.current = null, $.current = !1;
      const u = l(r.get());
      S(u), h?.(u);
    };
    if ($.current = !0, C < n || C > c) {
      w.current = z(r, X(C, n, c), {
        ...at({ visualDuration: 0.5, bounce: 0.1 }),
        velocity: K,
        onComplete: tt
      });
      return;
    }
    w.current = z(r, l(C + rt * K), {
      type: "inertia",
      velocity: K,
      power: rt,
      timeConstant: Yt,
      modifyTarget: (u) => l(u),
      min: n,
      max: c,
      bounceStiffness: 420,
      bounceDamping: 36,
      restDelta: g / 200,
      onComplete: tt
    });
  }
  function yt(t) {
    if (y) return;
    const e = I.current, i = St(t, e, n, c, g, ft);
    if (i === void 0) return;
    t.preventDefault();
    const p = l(i);
    p !== e && B(p);
  }
  const G = dt(m), H = g * N, bt = q ?? ((t) => t.toLocaleString("en-US", {
    maximumFractionDigits: Y(Number(H.toFixed(x)))
  })), wt = Array.from(
    { length: Math.floor((c - n) / H + 1e-9) + 1 },
    (t, e) => Number((n + e * H).toFixed(x))
  ), jt = {
    "--spacing": `${M}px`,
    "--major": `${M * N}px`,
    "--half": N % 2 === 0 ? `${M * N / 2}px` : "0px",
    width: (c - n) * b + 1
  };
  return /* @__PURE__ */ F(
    "div",
    {
      className: [o.root, lt].filter(Boolean).join(" "),
      "data-disabled": y || void 0,
      "data-dragging": gt || void 0,
      children: [
        /* @__PURE__ */ a("span", { id: Q, className: d ? o.srOnly : o.label, children: s }),
        f && /* @__PURE__ */ F("div", { className: o.readout, "aria-hidden": "true", children: [
          /* @__PURE__ */ a(Qt, { text: G, reduced: D }),
          R && /* @__PURE__ */ a("span", { className: o.unit, children: R })
        ] }),
        /* @__PURE__ */ F(
          "div",
          {
            ref: U,
            className: o.viewport,
            role: "slider",
            tabIndex: y ? -1 : 0,
            "aria-labelledby": Q,
            "aria-valuemin": n,
            "aria-valuemax": c,
            "aria-valuenow": m,
            "aria-valuetext": R ? `${G} ${R}` : G,
            "aria-orientation": "horizontal",
            "aria-disabled": y || void 0,
            onPointerDown: _t,
            onPointerMove: ht,
            onPointerUp: W,
            onPointerCancel: W,
            onLostPointerCapture: W,
            onKeyDown: yt,
            children: [
              /* @__PURE__ */ a("div", { className: o.fade, children: /* @__PURE__ */ F(st.div, { className: o.tape, style: { ...jt, x: mt }, children: [
                /* @__PURE__ */ a("span", { className: o.ticks }),
                wt.map((t, e) => /* @__PURE__ */ a(
                  "span",
                  {
                    className: o.tickLabel,
                    style: { left: e * M * N },
                    children: bt(t)
                  },
                  t
                ))
              ] }) }),
              /* @__PURE__ */ a("span", { className: o.needle, "aria-hidden": "true" })
            ]
          }
        ),
        J && /* @__PURE__ */ a("input", { type: "hidden", name: J, value: m, disabled: y })
      ]
    }
  );
}
export {
  ie as RulerSlider,
  ie as default
};
