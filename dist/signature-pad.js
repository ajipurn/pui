import "./signature-pad.css";
import "./pui-foundation.css";
import { jsxs as S, jsx as a, Fragment as Nt } from "react/jsx-runtime";
import { c as ht, g as Gt } from "./chunks/keyboard-CWo-RCLL.js";
import { createUndoStack as Qt, isComposing as Jt } from "@ui-sdk/core";
import { useId as te, useState as R, useRef as E, useEffect as mt, useCallback as ft, useSyncExternalStore as ee } from "react";
import { u as ne } from "./chunks/use-reduced-motion-D6botKIT.js";
import { AnimatePresence as st, motion as G, animate as oe } from "motion/react";
import { X as re, Undo2 as se, Redo2 as ae, Square as ie, Play as ce, Eraser as le, Check as ue, Download as de } from "lucide-react";
import { m as pe } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const he = "_root_gl8mb_3", me = "_pad_gl8mb_12", fe = "_guide_gl8mb_29", ge = "_baseline_gl8mb_30", be = "_mark_gl8mb_31", ye = "_signer_gl8mb_32", _e = "_hint_gl8mb_34", xe = "_ink_gl8mb_47", we = "_stroke_gl8mb_49", ke = "_nib_gl8mb_49", ve = "_swatch_gl8mb_49", Me = "_sweep_gl8mb_56", $e = "_toolbar_gl8mb_66", Ce = "_group_gl8mb_67", Se = "_choice_gl8mb_67", Ne = "_divider_gl8mb_68", Ie = "_option_gl8mb_70", Pe = "_iconButton_gl8mb_70", Re = "_selected_gl8mb_75", Ee = "_weight_gl8mb_77", ze = "_swap_gl8mb_84", De = "_exports_gl8mb_86", Te = "_exportLabel_gl8mb_87", Oe = "_exportContent_gl8mb_93", Ae = "_srOnly_gl8mb_98", c = {
  root: he,
  pad: me,
  guide: fe,
  baseline: ge,
  mark: be,
  signer: ye,
  hint: _e,
  ink: xe,
  stroke: we,
  nib: ke,
  swatch: ve,
  sweep: Me,
  toolbar: $e,
  group: Ce,
  choice: Se,
  divider: Ne,
  option: Ie,
  iconButton: Pe,
  selected: Re,
  weight: Ee,
  swap: ze,
  exports: De,
  exportLabel: Te,
  export: "_export_gl8mb_86",
  exportContent: Oe,
  srOnly: Ae
}, It = 600, Pt = 260, ot = {
  black: { label: "Black ink", export: "#17171a" },
  blue: { label: "Blue ink", export: "#1d3fae" },
  violet: { label: "Violet ink", export: "#5b35c8" }
}, K = {
  fine: { label: "Fine", size: 3.4 },
  medium: { label: "Medium", size: 5.6 },
  bold: { label: "Bold", size: 8.4 }
}, Be = Object.keys(ot), Ue = Object.keys(K), gt = (e, n) => [e[0] + n[0], e[1] + n[1]], bt = (e, n) => [e[0] - n[0], e[1] - n[1]], at = (e, n) => [e[0] * n, e[1] * n], Rt = (e, n, r) => [
  e[0] + (n[0] - e[0]) * r,
  e[1] + (n[1] - e[1]) * r
], yt = (e, n) => Math.hypot(e[0] - n[0], e[1] - n[1]), We = (e) => {
  const n = Math.hypot(e[0], e[1]);
  return n ? [e[0] / n, e[1] / n] : [0, 0];
}, Et = (e) => [e[1], -e[0]], zt = (e, n) => e[0] * n[0] + e[1] * n[1], Dt = (e, n, r) => {
  const s = Math.sin(r), l = Math.cos(r), p = e[0] - n[0], m = e[1] - n[1];
  return [p * l - m * s + n[0], p * s + m * l + n[1]];
}, Tt = (e) => e * (2 - e);
function Bt(e, n) {
  const {
    size: r,
    thinning: s = 0.62,
    streamline: l = 0.42,
    simulatePressure: p = !0,
    taperStart: m = 0,
    taperEnd: g = 0,
    last: v = !0
  } = n, [b] = e;
  if (!b) return [];
  const h = !p && e.some((u) => u.p > 0), i = [];
  let N = [b.x, b.y], Q = 0;
  const M = {
    at: N,
    pressure: h ? b.p : 0.5,
    length: 0,
    vector: [1, 0]
  };
  i.push(M);
  for (let u = 1; u < e.length; u++) {
    const d = e[u], x = [d.x, d.y], f = u === e.length - 1 && v ? x : Rt(N, x, 1 - l), k = yt(f, N);
    k < 0.4 || (Q += k, i.push({
      at: f,
      pressure: h ? d.p : 0.5,
      length: Q,
      vector: We(bt(N, f))
    }), N = f);
  }
  const T = i[1];
  T && (M.vector = T.vector);
  const lt = Q;
  if (i.length === 1) {
    const u = Math.max(
      0.6,
      r * (0.5 - s * (0.5 - M.pressure)) * 0.9
    );
    return Array.from(
      { length: 18 },
      (d, x) => gt(
        M.at,
        at(
          [Math.cos(x / 18 * Math.PI * 2), Math.sin(x / 18 * Math.PI * 2)],
          u
        )
      )
    );
  }
  const I = [], O = [];
  let A = M.pressure, J = M.vector;
  for (let u = 0; u < i.length; u++) {
    const d = i[u];
    if (h)
      A = d.pressure;
    else {
      const y = u === 0 ? 0 : yt(d.at, i[u - 1].at), w = Math.min(1, y / r), z = Math.min(1, 1 - w);
      A = Math.min(1, A + (z - A) * w * 0.3);
    }
    let x = Math.max(0.25, r * (0.5 - s * (0.5 - A)));
    const f = m ? Tt(Math.min(1, d.length / m)) : 1, k = g && v ? Tt(Math.min(1, (lt - d.length) / g)) : 1;
    x = Math.max(0.12 * r, x * Math.min(f, k));
    const B = i[u + 1]?.vector ?? d.vector, P = at(Et(Rt(B, d.vector, 0.5)), x);
    if (u > 0 && u < i.length - 1 && zt(d.vector, B) < -0.2) {
      const y = at(Et(J), x);
      for (let w = 0; w <= 1; w += 1 / 12)
        I.push(Dt(bt(d.at, y), d.at, Math.PI * w)), O.push(Dt(gt(d.at, y), d.at, -Math.PI * w));
    } else
      I.push(bt(d.at, P)), O.push(gt(d.at, P));
    J = d.vector;
  }
  const $ = (u, d, x, f) => {
    const k = [], B = yt(u, d), P = Math.atan2(d[1] - u[1], d[0] - u[0]), y = P + Math.PI / 2, w = zt([Math.cos(y), Math.sin(y)], f) >= 0 ? 1 : -1;
    for (let z = 1; z < 12; z++) {
      const Y = P + w * Math.PI * z / 12;
      k.push([u[0] + Math.cos(Y) * B, u[1] + Math.sin(Y) * B]);
    }
    return k.push(x), k;
  }, tt = i[i.length - 1], X = $(
    tt.at,
    I[I.length - 1],
    O[O.length - 1],
    at(tt.vector, -1)
  ), Z = $(M.at, O[0], I[0], M.vector);
  return [...I, ...X, ...O.reverse(), ...Z];
}
const V = (e) => Math.round(e * 100) / 100;
function Ut(e) {
  if (e.length < 3) return "";
  let n = `M${V(e[0][0])} ${V(e[0][1])} Q`;
  for (let r = 0; r < e.length; r++) {
    const [s, l] = e[r], [p, m] = e[(r + 1) % e.length];
    n += `${V(s)} ${V(l)} ${V((s + p) / 2)} ${V((l + m) / 2)} `;
  }
  return `${n}Z`;
}
function Wt(e, n) {
  const r = K[e.width].size, s = e.points.some((l) => l.p > 0);
  return {
    size: r,
    simulatePressure: !s,
    taperStart: r * 1.5,
    taperEnd: s ? 0 : r * 5,
    last: n
  };
}
function ct(e, n = 1 / 0) {
  const r = e.points, s = n >= r[r.length - 1].t, l = s ? r : r.filter((p) => p.t <= n);
  return Ut(Bt(l, Wt(e, s)));
}
function Lt(e) {
  let n = 1 / 0, r = 1 / 0, s = -1 / 0, l = -1 / 0;
  for (const m of e)
    for (const g of m.points)
      n = Math.min(n, g.x), r = Math.min(r, g.y), s = Math.max(s, g.x), l = Math.max(l, g.y);
  const p = 16;
  return {
    x: Math.floor(n - p),
    y: Math.floor(r - p),
    width: Math.ceil(s - n + p * 2),
    height: Math.ceil(l - r + p * 2)
  };
}
function Le(e) {
  if (!e.length) return "";
  const n = Lt(e), r = e.map(
    (s) => `<path d="${ct(s)}" fill="${ot[s.color].export}"/>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n.x} ${n.y} ${n.width} ${n.height}" width="${n.width}" height="${n.height}">${r}</svg>`;
}
function Fe(e, n = 3) {
  return new Promise((r, s) => {
    if (!e.length) return s(new Error("Nothing to export"));
    const l = Lt(e), p = document.createElement("canvas");
    p.width = l.width * n, p.height = l.height * n;
    const m = p.getContext("2d");
    if (!m) return s(new Error("Canvas is unavailable"));
    m.scale(n, n), m.translate(-l.x, -l.y);
    for (const g of e)
      m.fillStyle = ot[g.color].export, m.fill(new Path2D(ct(g)));
    p.toBlob(
      (g) => g ? r(g) : s(new Error("Export failed")),
      "image/png"
    );
  });
}
function je(e, n) {
  const r = URL.createObjectURL(e), s = document.createElement("a");
  s.href = r, s.download = n, document.body.appendChild(s), s.click(), s.remove(), window.setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
const { spring: Ft, duration: D, ease: q, blur: Ot } = pe, He = () => () => {
};
function qe() {
  const e = ee(
    He,
    () => !0,
    () => !1
  );
  return ne() && e;
}
function en({
  signer: e,
  hint: n = "Sign here",
  defaultColor: r = "black",
  defaultWidth: s = "medium",
  onChange: l,
  fileName: p = "signature",
  label: m = "Signature pad",
  className: g
}) {
  const v = te().replace(/[^a-zA-Z0-9-]/g, ""), b = qe(), [h] = R(() => Qt([], { limit: 60 })), [i, N] = R([]), [Q, M] = R(null), [T, lt] = R(r), [I, O] = R(s), [A, J] = R(!1), [$, tt] = R(!1), [X, Z] = R(null), [u, d] = R(null), [x, f] = R(""), k = E(null), B = E(null), P = E(null), y = E(
    null
  ), w = E(0), z = E(0), Y = E(null), _t = E(0), xt = E(l);
  mt(() => {
    xt.current = l;
  });
  const U = i.length === 0, W = X !== null;
  mt(() => {
    xt.current?.(i);
  }, [i]), mt(
    () => () => {
      cancelAnimationFrame(w.current), window.clearTimeout(z.current);
    },
    []
  );
  const wt = ft(
    (t, o = null) => {
      h.record(t), N(t), M(o);
    },
    [h]
  ), et = ft(() => {
    cancelAnimationFrame(w.current), Z(null);
  }, []), ut = ft(() => {
    Y.current?.complete();
  }, []);
  function kt(t) {
    const o = k.current.getBoundingClientRect();
    return {
      x: (t.clientX - o.left) / o.width * It,
      y: (t.clientY - o.top) / o.height * Pt
    };
  }
  function jt(t) {
    if (y.current || t.pointerType === "mouse" && t.button !== 0)
      return;
    t.preventDefault(), ut(), W && et(), k.current?.focus({ preventScroll: !0 }), t.currentTarget.setPointerCapture(t.pointerId);
    const { x: o, y: _ } = kt(t), L = t.nativeEvent.timeStamp;
    _t.current += 1;
    const C = t.pointerType === "pen" && t.pressure > 0;
    y.current = {
      id: t.pointerId,
      stamp: t.nativeEvent.timeStamp,
      stroke: {
        id: `${v}-${_t.current}`,
        color: T,
        width: I,
        at: L,
        points: [{ x: o, y: _, p: C ? t.pressure : -1, t: 0 }]
      }
    }, J(!0), Mt();
  }
  function Ht(t) {
    const o = y.current;
    if (!o || o.id !== t.pointerId) return;
    const _ = typeof t.nativeEvent.getCoalescedEvents == "function" ? t.nativeEvent.getCoalescedEvents() : [], L = _.length ? _ : [t.nativeEvent];
    for (const C of L) {
      const { x: F, y: j } = kt(C), H = C.pointerType === "pen" && C.pressure > 0;
      o.stroke.points.push({
        x: F,
        y: j,
        p: H ? C.pressure : -1,
        t: Math.max(
          o.stroke.points[o.stroke.points.length - 1].t,
          C.timeStamp - o.stamp
        )
      });
    }
    Mt();
  }
  function vt(t) {
    const o = y.current;
    !o || o.id !== t.pointerId || (y.current = null, wt([...i, o.stroke], o.stroke.id), P.current?.setAttribute("d", ""), J(!1), f(`Stroke added. ${i.length + 1} in the signature.`));
  }
  function Mt() {
    const t = y.current;
    !t || !P.current || P.current.setAttribute(
      "d",
      Ut(
        Bt(
          t.stroke.points,
          Wt(t.stroke, !1)
        )
      )
    );
  }
  function dt(t) {
    if (y.current) return;
    ut();
    const o = t ? h.redo() : h.undo();
    o && (et(), N(o), M(null), f(t ? "Redone" : "Undone"));
  }
  function $t() {
    if (U || $ || y.current) return;
    et();
    const t = B.current, o = () => {
      Y.current = null, wt([]), tt(!1), f("Signature cleared. Undo brings it back."), t && requestAnimationFrame(
        () => requestAnimationFrame(() => {
          t.style.clipPath = "";
        })
      );
    };
    if (!t || b) {
      o();
      return;
    }
    tt(!0);
    const _ = oe(
      t,
      { clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 100%)"] },
      { duration: 0.56, ease: [...q.inOut] }
    );
    Y.current = {
      stop: () => _.stop(),
      complete: () => {
        _.complete();
      }
    }, _.then(o);
  }
  function qt() {
    if (W) {
      et(), f("Replay stopped");
      return;
    }
    if (U || y.current) return;
    ut();
    const t = [];
    let o = 0;
    i.forEach((j, H) => {
      if (H > 0) {
        const pt = i[H - 1], Vt = j.at - (pt.at + pt.points[pt.points.length - 1].t);
        o += Math.min(260, Math.max(90, Vt));
      }
      t.push(o), o += j.points[j.points.length - 1].t;
    });
    const _ = Math.max(1, o / 3200), L = o + 120, C = performance.now(), F = (j) => {
      const H = (j - C) * _;
      if (H >= L) {
        Z(null), f("Replay finished");
        return;
      }
      Z({ at: H, offsets: t }), w.current = requestAnimationFrame(F);
    };
    Z({ at: 0, offsets: t }), f("Replaying signature"), w.current = requestAnimationFrame(F);
  }
  async function Kt(t) {
    if (!U) {
      window.clearTimeout(z.current);
      try {
        const o = t === "svg" ? new Blob([Le(i)], { type: "image/svg+xml" }) : await Fe(i);
        je(o, `${p}.${t}`), d(t), f(`Saved ${p}.${t}`);
      } catch {
        d("failed"), f("Export failed. Try again.");
      }
      z.current = window.setTimeout(() => d(null), 1800);
    }
  }
  function Xt(t) {
    if (Jt(t)) return;
    const o = ht(t, "shift+z") || ht(t, "y");
    o || ht(t, "z") ? (t.preventDefault(), dt(o)) : !t.ctrlKey && !t.metaKey && (t.key === "Delete" || t.key === "Backspace") && t.currentTarget === t.target ? (t.preventDefault(), $t()) : t.key === "Escape" && W && et();
  }
  let rt = null, Ct = T;
  const nt = [];
  for (let t = 0; t < i.length; t++) {
    const o = i[t];
    if (X === null) {
      nt.push({ stroke: o, d: null });
      continue;
    }
    const _ = X.at - (X.offsets[t] ?? 0), L = o.points[o.points.length - 1].t;
    if (_ < 0) {
      nt.push({ stroke: o, d: "" });
      continue;
    }
    if (_ >= L) {
      nt.push({ stroke: o, d: null });
      continue;
    }
    rt = o.points.reduce(
      (C, F) => F.t <= _ ? F : C,
      null
    ) ?? o.points[0], Ct = o.color, nt.push({ stroke: o, d: ct(o, _) });
  }
  const Zt = U && !A && !$, St = b ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97, filter: `blur(${Ot.soft}px)` }, Yt = b ? { duration: D.instant } : Ft.snappy;
  return /* @__PURE__ */ S(
    "div",
    {
      className: [c.root, g].filter(Boolean).join(" "),
      "data-ink": T,
      children: [
        /* @__PURE__ */ S(
          "div",
          {
            ref: k,
            className: c.pad,
            tabIndex: 0,
            role: "img",
            "aria-roledescription": "signature pad",
            "aria-label": `${m}. ${U ? "Empty." : `${i.length} ${i.length === 1 ? "stroke" : "strokes"}.`} Draw with a pointer, pen, or finger.`,
            "aria-describedby": `${v}-keys`,
            "data-drawing": A ? "" : void 0,
            onPointerDown: jt,
            onPointerMove: Ht,
            onPointerUp: vt,
            onPointerCancel: vt,
            onKeyDown: Xt,
            children: [
              /* @__PURE__ */ S("div", { className: c.guide, "aria-hidden": "true", children: [
                /* @__PURE__ */ a(re, { className: c.mark, size: 14, strokeWidth: 1.75 }),
                /* @__PURE__ */ a("span", { className: c.baseline }),
                e && /* @__PURE__ */ a("span", { className: c.signer, children: e }),
                /* @__PURE__ */ a(st, { initial: !1, children: Zt && /* @__PURE__ */ a(
                  G.span,
                  {
                    className: c.hint,
                    initial: St,
                    animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
                    exit: {
                      ...St,
                      transition: {
                        duration: D.fast,
                        ease: [...q.standard]
                      }
                    },
                    transition: b ? { duration: D.instant } : { duration: D.standard, ease: [...q.enter] },
                    children: n
                  },
                  "hint"
                ) })
              ] }),
              /* @__PURE__ */ a("div", { ref: B, className: c.ink, children: /* @__PURE__ */ S(
                "svg",
                {
                  viewBox: `0 0 ${It} ${Pt}`,
                  preserveAspectRatio: "none",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ a(st, { initial: !1, children: nt.map(({ stroke: t, d: o }) => /* @__PURE__ */ a(
                      G.path,
                      {
                        className: c.stroke,
                        "data-color": t.color,
                        d: o ?? ct(t),
                        initial: Q === t.id ? !1 : { opacity: 0 },
                        animate: { opacity: 1 },
                        exit: {
                          opacity: 0,
                          transition: {
                            duration: $ ? 0 : D.standard,
                            ease: [...q.standard]
                          }
                        },
                        transition: {
                          duration: D.standard,
                          ease: [...q.standard]
                        }
                      },
                      t.id
                    )) }),
                    /* @__PURE__ */ a("path", { ref: P, className: c.stroke, "data-color": T }),
                    rt && /* @__PURE__ */ a(
                      "circle",
                      {
                        className: c.nib,
                        "data-color": Ct,
                        cx: rt.x,
                        cy: rt.y,
                        r: K[I].size * 0.9
                      }
                    )
                  ]
                }
              ) }),
              $ && /* @__PURE__ */ a(
                G.span,
                {
                  className: c.sweep,
                  "aria-hidden": "true",
                  initial: { x: "0%", opacity: 0 },
                  animate: { x: "100%", opacity: [0, 1, 1, 0] },
                  transition: {
                    duration: 0.56,
                    ease: [...q.inOut],
                    opacity: { duration: 0.56, times: [0, 0.12, 0.85, 1] }
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ S("div", { className: c.toolbar, children: [
          /* @__PURE__ */ S("div", { className: c.group, children: [
            /* @__PURE__ */ a(
              At,
              {
                label: "Ink color",
                options: Be,
                value: T,
                onChange: (t) => {
                  lt(t), f(`${ot[t].label} selected`);
                },
                layoutId: `${v}-color`,
                reduced: b,
                render: (t) => /* @__PURE__ */ a("span", { className: c.swatch, "data-color": t }),
                name: (t) => ot[t].label
              }
            ),
            /* @__PURE__ */ a("span", { className: c.divider, "aria-hidden": "true" }),
            /* @__PURE__ */ a(
              At,
              {
                label: "Stroke width",
                options: Ue,
                value: I,
                onChange: (t) => {
                  O(t), f(`${K[t].label} nib selected`);
                },
                layoutId: `${v}-width`,
                reduced: b,
                render: (t) => /* @__PURE__ */ a(
                  "span",
                  {
                    className: c.weight,
                    style: {
                      width: K[t].size + 2,
                      height: K[t].size + 2
                    }
                  }
                ),
                name: (t) => K[t].label
              }
            )
          ] }),
          /* @__PURE__ */ S("div", { className: c.group, children: [
            /* @__PURE__ */ a(
              it,
              {
                label: "Undo",
                onClick: () => dt(!1),
                disabled: !h.canUndo() || $,
                children: /* @__PURE__ */ a(se, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ a(
              it,
              {
                label: "Redo",
                onClick: () => dt(!0),
                disabled: !h.canRedo() || $,
                children: /* @__PURE__ */ a(ae, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ a(
              it,
              {
                label: W ? "Stop replay" : "Replay signature",
                onClick: qt,
                disabled: U || $,
                pressed: W,
                children: /* @__PURE__ */ a(st, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
                  G.span,
                  {
                    className: c.swap,
                    initial: { opacity: 0, scale: 0.6 },
                    animate: { opacity: 1, scale: 1 },
                    exit: { opacity: 0, scale: 0.6 },
                    transition: Yt,
                    children: W ? /* @__PURE__ */ a(ie, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }) : /* @__PURE__ */ a(ce, { size: 17, strokeWidth: 1.75, "aria-hidden": "true" })
                  },
                  W ? "stop" : "play"
                ) })
              }
            ),
            /* @__PURE__ */ a(
              it,
              {
                label: "Clear signature",
                onClick: $t,
                disabled: U || $,
                children: /* @__PURE__ */ a(le, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ S("div", { className: c.exports, children: [
          /* @__PURE__ */ a("span", { className: c.exportLabel, children: "Save as" }),
          ["png", "svg"].map((t) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: c.export,
              onClick: () => Kt(t),
              disabled: U,
              "aria-label": `Download ${t.toUpperCase()}`,
              children: /* @__PURE__ */ a(st, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
                G.span,
                {
                  className: c.exportContent,
                  initial: {
                    opacity: 0,
                    y: b ? 0 : 4,
                    filter: b ? "blur(0px)" : `blur(${Ot.subtle}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  exit: {
                    opacity: 0,
                    y: b ? 0 : -4,
                    transition: { duration: D.instant }
                  },
                  transition: b ? { duration: D.instant } : { duration: D.fast, ease: [...q.enter] },
                  children: u === t ? /* @__PURE__ */ S(Nt, { children: [
                    /* @__PURE__ */ a(ue, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }),
                    "Saved"
                  ] }) : /* @__PURE__ */ S(Nt, { children: [
                    /* @__PURE__ */ a(de, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }),
                    t.toUpperCase()
                  ] })
                },
                u === t ? "done" : u === "failed" ? "failed" : "idle"
              ) })
            },
            t
          ))
        ] }),
        /* @__PURE__ */ a("p", { id: `${v}-keys`, className: c.srOnly, children: "Press Control or Command Z to undo, add Shift to redo, and Delete to clear." }),
        /* @__PURE__ */ a("p", { className: c.srOnly, role: "status", "aria-live": "polite", children: x })
      ]
    }
  );
}
function it({
  label: e,
  onClick: n,
  disabled: r,
  pressed: s,
  children: l
}) {
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: c.iconButton,
      "aria-label": e,
      title: e,
      onClick: n,
      disabled: r,
      "aria-pressed": s,
      children: l
    }
  );
}
function At({
  label: e,
  options: n,
  value: r,
  onChange: s,
  render: l,
  name: p,
  layoutId: m,
  reduced: g
}) {
  const v = E([]);
  function b(h) {
    const i = Gt(h, n.indexOf(r), n.length, !0);
    i < 0 || (h.preventDefault(), s(n[i]), v.current[i]?.focus());
  }
  return /* @__PURE__ */ a(
    "div",
    {
      className: c.choice,
      role: "radiogroup",
      "aria-label": e,
      onKeyDown: b,
      children: n.map((h, i) => /* @__PURE__ */ S(
        "button",
        {
          ref: (N) => {
            v.current[i] = N;
          },
          type: "button",
          role: "radio",
          "aria-checked": h === r,
          "aria-label": p(h),
          title: p(h),
          tabIndex: h === r ? 0 : -1,
          className: c.option,
          onClick: () => s(h),
          children: [
            h === r && /* @__PURE__ */ a(
              G.span,
              {
                layoutId: m,
                className: c.selected,
                transition: g ? { duration: 0 } : Ft.morph
              }
            ),
            l(h)
          ]
        },
        h
      ))
    }
  );
}
export {
  Pt as PAD_HEIGHT,
  It as PAD_WIDTH,
  en as SignaturePad,
  en as default,
  Bt as getStrokeOutline,
  Ut as outlineToPath,
  Fe as signatureToPng,
  Le as signatureToSvg,
  ct as strokePath
};
