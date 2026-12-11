import "./signature-pad.css";
import "./pui-foundation.css";
import { jsxs as P, jsx as a, Fragment as Ct } from "react/jsx-runtime";
import { useId as Yt, useState as B, useRef as R, useEffect as ht, useCallback as ft, useSyncExternalStore as Vt } from "react";
import { AnimatePresence as at, motion as G, useReducedMotion as Gt, animate as Qt } from "motion/react";
import { X as Jt, Undo2 as te, Redo2 as ee, Square as ne, Play as re, Eraser as oe, Check as se, Download as ae } from "lucide-react";
/* empty css                               */
import { m as ie } from "./chunks/motion-tokens-CDoU2NWO.js";
const le = "_root_wrlex_3", ce = "_pad_wrlex_13", ue = "_guide_wrlex_20", de = "_baseline_wrlex_21", pe = "_mark_wrlex_22", he = "_signer_wrlex_23", fe = "_hint_wrlex_24", me = "_ink_wrlex_29", ge = "_stroke_wrlex_31", ye = "_nib_wrlex_32", xe = "_sweep_wrlex_37", we = "_toolbar_wrlex_47", be = "_group_wrlex_48", _e = "_divider_wrlex_49", ke = "_choice_wrlex_51", ve = "_option_wrlex_52", Me = "_selected_wrlex_56", $e = "_swatch_wrlex_57", Ce = "_weight_wrlex_60", Ne = "_iconButton_wrlex_62", Se = "_swap_wrlex_70", Pe = "_exports_wrlex_72", Ie = "_exportLabel_wrlex_73", Re = "_exportContent_wrlex_81", Ee = "_srOnly_wrlex_83", l = {
  root: le,
  pad: ce,
  guide: ue,
  baseline: de,
  mark: pe,
  signer: he,
  hint: fe,
  ink: me,
  stroke: ge,
  nib: ye,
  sweep: xe,
  toolbar: we,
  group: be,
  divider: _e,
  choice: ke,
  option: ve,
  selected: Me,
  swatch: $e,
  weight: Ce,
  iconButton: Ne,
  swap: Se,
  exports: Pe,
  exportLabel: Ie,
  export: "_export_wrlex_72",
  exportContent: Re,
  srOnly: Ee
}, Nt = 600, St = 260, et = {
  black: { label: "Black ink", export: "#17171a" },
  blue: { label: "Blue ink", export: "#1d3fae" },
  violet: { label: "Violet ink", export: "#5b35c8" }
}, X = {
  fine: { label: "Fine", size: 3.4 },
  medium: { label: "Medium", size: 5.6 },
  bold: { label: "Bold", size: 8.4 }
}, Ae = Object.keys(et), De = Object.keys(X), mt = (e, n) => [e[0] + n[0], e[1] + n[1]], gt = (e, n) => [e[0] - n[0], e[1] - n[1]], it = (e, n) => [e[0] * n, e[1] * n], Pt = (e, n, o) => [
  e[0] + (n[0] - e[0]) * o,
  e[1] + (n[1] - e[1]) * o
], yt = (e, n) => Math.hypot(e[0] - n[0], e[1] - n[1]), ze = (e) => {
  const n = Math.hypot(e[0], e[1]);
  return n ? [e[0] / n, e[1] / n] : [0, 0];
}, It = (e) => [e[1], -e[0]], Rt = (e, n) => e[0] * n[0] + e[1] * n[1], Et = (e, n, o) => {
  const s = Math.sin(o), c = Math.cos(o), p = e[0] - n[0], m = e[1] - n[1];
  return [p * c - m * s + n[0], p * s + m * c + n[1]];
}, At = (e) => e * (2 - e);
function Tt(e, n) {
  const {
    size: o,
    thinning: s = 0.62,
    streamline: c = 0.42,
    simulatePressure: p = !0,
    taperStart: m = 0,
    taperEnd: y = 0,
    last: C = !0
  } = n, [x] = e;
  if (!x) return [];
  const d = !p && e.some((i) => i.p > 0), f = [];
  let w = [x.x, x.y], Q = 0;
  const M = {
    at: w,
    pressure: d ? x.p : 0.5,
    length: 0,
    vector: [1, 0]
  };
  f.push(M);
  for (let i = 1; i < e.length; i++) {
    const u = e[i], k = [u.x, u.y], v = i === e.length - 1 && C ? k : Pt(w, k, 1 - c), g = yt(v, w);
    g < 0.4 || (Q += g, f.push({
      at: v,
      pressure: d ? u.p : 0.5,
      length: Q,
      vector: ze(gt(w, v))
    }), w = v);
  }
  const nt = f[1];
  nt && (M.vector = nt.vector);
  const rt = Q;
  if (f.length === 1) {
    const i = Math.max(
      0.6,
      o * (0.5 - s * (0.5 - M.pressure)) * 0.9
    );
    return Array.from(
      { length: 18 },
      (u, k) => mt(
        M.at,
        it(
          [Math.cos(k / 18 * Math.PI * 2), Math.sin(k / 18 * Math.PI * 2)],
          i
        )
      )
    );
  }
  const E = [], _ = [];
  let z = M.pressure, L = M.vector;
  for (let i = 0; i < f.length; i++) {
    const u = f[i];
    if (d)
      z = u.pressure;
    else {
      const N = i === 0 ? 0 : yt(u.at, f[i - 1].at), $ = Math.min(1, N / o), T = Math.min(1, 1 - $);
      z = Math.min(1, z + (T - z) * $ * 0.3);
    }
    let k = Math.max(0.25, o * (0.5 - s * (0.5 - z)));
    const v = m ? At(Math.min(1, u.length / m)) : 1, g = y && C ? At(Math.min(1, (rt - u.length) / y)) : 1;
    k = Math.max(0.12 * o, k * Math.min(v, g));
    const I = f[i + 1]?.vector ?? u.vector, A = it(It(Pt(I, u.vector, 0.5)), k);
    if (i > 0 && i < f.length - 1 && Rt(u.vector, I) < -0.2) {
      const N = it(It(L), k);
      for (let $ = 0; $ <= 1; $ += 1 / 12)
        E.push(Et(gt(u.at, N), u.at, Math.PI * $)), _.push(Et(mt(u.at, N), u.at, -Math.PI * $));
    } else
      E.push(gt(u.at, A)), _.push(mt(u.at, A));
    L = u.vector;
  }
  const W = (i, u, k, v) => {
    const g = [], I = yt(i, u), A = Math.atan2(u[1] - i[1], u[0] - i[0]), N = A + Math.PI / 2, $ = Rt([Math.cos(N), Math.sin(N)], v) >= 0 ? 1 : -1;
    for (let T = 1; T < 12; T++) {
      const b = A + $ * Math.PI * T / 12;
      g.push([i[0] + Math.cos(b) * I, i[1] + Math.sin(b) * I]);
    }
    return g.push(k), g;
  }, Z = f[f.length - 1], J = W(
    Z.at,
    E[E.length - 1],
    _[_.length - 1],
    it(Z.vector, -1)
  ), ut = W(M.at, _[0], E[0], M.vector);
  return [...E, ...J, ..._.reverse(), ...ut];
}
const V = (e) => Math.round(e * 100) / 100;
function Ot(e) {
  if (e.length < 3) return "";
  let n = `M${V(e[0][0])} ${V(e[0][1])} Q`;
  for (let o = 0; o < e.length; o++) {
    const [s, c] = e[o], [p, m] = e[(o + 1) % e.length];
    n += `${V(s)} ${V(c)} ${V((s + p) / 2)} ${V((c + m) / 2)} `;
  }
  return `${n}Z`;
}
function Bt(e, n) {
  const o = X[e.width].size, s = e.points.some((c) => c.p > 0);
  return {
    size: o,
    simulatePressure: !s,
    taperStart: o * 1.5,
    taperEnd: s ? 0 : o * 5,
    last: n
  };
}
function ct(e, n = 1 / 0) {
  const o = e.points, s = n >= o[o.length - 1].t, c = s ? o : o.filter((p) => p.t <= n);
  return Ot(Tt(c, Bt(e, s)));
}
function Lt(e) {
  let n = 1 / 0, o = 1 / 0, s = -1 / 0, c = -1 / 0;
  for (const m of e)
    for (const y of m.points)
      n = Math.min(n, y.x), o = Math.min(o, y.y), s = Math.max(s, y.x), c = Math.max(c, y.y);
  const p = 16;
  return {
    x: Math.floor(n - p),
    y: Math.floor(o - p),
    width: Math.ceil(s - n + p * 2),
    height: Math.ceil(c - o + p * 2)
  };
}
function Te(e) {
  if (!e.length) return "";
  const n = Lt(e), o = e.map(
    (s) => `<path d="${ct(s)}" fill="${et[s.color].export}"/>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n.x} ${n.y} ${n.width} ${n.height}" width="${n.width}" height="${n.height}">${o}</svg>`;
}
function Oe(e, n = 3) {
  return new Promise((o, s) => {
    if (!e.length) return s(new Error("Nothing to export"));
    const c = Lt(e), p = document.createElement("canvas");
    p.width = c.width * n, p.height = c.height * n;
    const m = p.getContext("2d");
    if (!m) return s(new Error("Canvas is unavailable"));
    m.scale(n, n), m.translate(-c.x, -c.y);
    for (const y of e)
      m.fillStyle = et[y.color].export, m.fill(new Path2D(ct(y)));
    p.toBlob(
      (y) => y ? o(y) : s(new Error("Export failed")),
      "image/png"
    );
  });
}
function Be(e, n) {
  const o = URL.createObjectURL(e), s = document.createElement("a");
  s.href = o, s.download = n, document.body.appendChild(s), s.click(), s.remove(), window.setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
const { spring: Wt, duration: D, ease: q, blur: Dt } = ie, Le = () => () => {
};
function We() {
  const e = Vt(
    Le,
    () => !0,
    () => !1
  );
  return !!Gt() && e;
}
function Xe({
  signer: e,
  hint: n = "Sign here",
  defaultColor: o = "black",
  defaultWidth: s = "medium",
  onChange: c,
  fileName: p = "signature",
  label: m = "Signature pad",
  className: y
}) {
  const C = Yt().replace(/[^a-zA-Z0-9-]/g, ""), x = We(), [d, f] = B({
    past: [],
    present: [],
    future: [],
    fresh: null
  }), [w, Q] = B(o), [M, nt] = B(s), [rt, E] = B(!1), [_, z] = B(!1), [L, W] = B(null), [Z, J] = B(null), [ut, i] = B(""), u = R(null), k = R(null), v = R(null), g = R(
    null
  ), I = R(0), A = R(0), N = R(null), $ = R(0), T = R(c);
  ht(() => {
    T.current = c;
  });
  const b = d.present, O = b.length === 0, U = L !== null;
  ht(() => {
    T.current?.(b);
  }, [b]), ht(
    () => () => {
      cancelAnimationFrame(I.current), window.clearTimeout(A.current);
    },
    []
  );
  const xt = ft(
    (t, r = null) => {
      f((h) => ({
        past: [...h.past, h.present].slice(-60),
        present: t,
        future: [],
        fresh: r
      }));
    },
    []
  ), Y = ft(() => {
    cancelAnimationFrame(I.current), W(null);
  }, []), ot = ft(() => {
    N.current?.complete();
  }, []);
  function wt(t) {
    const r = u.current.getBoundingClientRect();
    return {
      x: (t.clientX - r.left) / r.width * Nt,
      y: (t.clientY - r.top) / r.height * St
    };
  }
  function Ut(t) {
    if (g.current || t.pointerType === "mouse" && t.button !== 0)
      return;
    t.preventDefault(), ot(), U && Y(), u.current?.focus({ preventScroll: !0 }), t.currentTarget.setPointerCapture(t.pointerId);
    const { x: r, y: h } = wt(t), F = t.nativeEvent.timeStamp;
    $.current += 1;
    const S = t.pointerType === "pen" && t.pressure > 0;
    g.current = {
      id: t.pointerId,
      stamp: t.nativeEvent.timeStamp,
      stroke: {
        id: `${C}-${$.current}`,
        color: w,
        width: M,
        at: F,
        points: [{ x: r, y: h, p: S ? t.pressure : -1, t: 0 }]
      }
    }, E(!0), _t();
  }
  function Ft(t) {
    const r = g.current;
    if (!r || r.id !== t.pointerId) return;
    const h = typeof t.nativeEvent.getCoalescedEvents == "function" ? t.nativeEvent.getCoalescedEvents() : [], F = h.length ? h : [t.nativeEvent];
    for (const S of F) {
      const { x: H, y: j } = wt(S), K = S.pointerType === "pen" && S.pressure > 0;
      r.stroke.points.push({
        x: H,
        y: j,
        p: K ? S.pressure : -1,
        t: Math.max(
          r.stroke.points[r.stroke.points.length - 1].t,
          S.timeStamp - r.stamp
        )
      });
    }
    _t();
  }
  function bt(t) {
    const r = g.current;
    !r || r.id !== t.pointerId || (g.current = null, xt([...b, r.stroke], r.stroke.id), v.current?.setAttribute("d", ""), E(!1), i(`Stroke added. ${b.length + 1} in the signature.`));
  }
  function _t() {
    const t = g.current;
    !t || !v.current || v.current.setAttribute(
      "d",
      Ot(
        Tt(
          t.stroke.points,
          Bt(t.stroke, !1)
        )
      )
    );
  }
  function kt() {
    !d.past.length || g.current || (ot(), Y(), f(
      (t) => t.past.length ? {
        past: t.past.slice(0, -1),
        present: t.past[t.past.length - 1],
        future: [t.present, ...t.future],
        fresh: null
      } : t
    ), i("Undone"));
  }
  function dt() {
    !d.future.length || g.current || (ot(), Y(), f(
      (t) => t.future.length ? {
        past: [...t.past, t.present],
        present: t.future[0],
        future: t.future.slice(1),
        fresh: null
      } : t
    ), i("Redone"));
  }
  function vt() {
    if (O || _ || g.current) return;
    Y();
    const t = k.current, r = () => {
      N.current = null, xt([]), z(!1), i("Signature cleared. Undo brings it back."), t && requestAnimationFrame(
        () => requestAnimationFrame(() => {
          t.style.clipPath = "";
        })
      );
    };
    if (!t || x) {
      r();
      return;
    }
    z(!0);
    const h = Qt(
      t,
      { clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 100%)"] },
      { duration: 0.56, ease: [...q.inOut] }
    );
    N.current = {
      stop: () => h.stop(),
      complete: () => {
        h.complete();
      }
    }, h.then(r);
  }
  function Ht() {
    if (U) {
      Y(), i("Replay stopped");
      return;
    }
    if (O || g.current) return;
    ot();
    const t = [];
    let r = 0;
    b.forEach((j, K) => {
      if (K > 0) {
        const pt = b[K - 1], Zt = j.at - (pt.at + pt.points[pt.points.length - 1].t);
        r += Math.min(260, Math.max(90, Zt));
      }
      t.push(r), r += j.points[j.points.length - 1].t;
    });
    const h = Math.max(1, r / 3200), F = r + 120, S = performance.now(), H = (j) => {
      const K = (j - S) * h;
      if (K >= F) {
        W(null), i("Replay finished");
        return;
      }
      W({ at: K, offsets: t }), I.current = requestAnimationFrame(H);
    };
    W({ at: 0, offsets: t }), i("Replaying signature"), I.current = requestAnimationFrame(H);
  }
  async function jt(t) {
    if (!O) {
      window.clearTimeout(A.current);
      try {
        const r = t === "svg" ? new Blob([Te(b)], { type: "image/svg+xml" }) : await Oe(b);
        Be(r, `${p}.${t}`), J(t), i(`Saved ${p}.${t}`);
      } catch {
        J("failed"), i("Export failed. Try again.");
      }
      A.current = window.setTimeout(() => J(null), 1800);
    }
  }
  function Kt(t) {
    const r = t.metaKey || t.ctrlKey, h = t.key.toLowerCase();
    r && h === "z" ? (t.preventDefault(), t.shiftKey ? dt() : kt()) : r && h === "y" ? (t.preventDefault(), dt()) : !r && (t.key === "Delete" || t.key === "Backspace") && t.currentTarget === t.target ? (t.preventDefault(), vt()) : t.key === "Escape" && U && Y();
  }
  let st = null, Mt = w;
  const tt = [];
  for (let t = 0; t < b.length; t++) {
    const r = b[t];
    if (L === null) {
      tt.push({ stroke: r, d: null });
      continue;
    }
    const h = L.at - (L.offsets[t] ?? 0), F = r.points[r.points.length - 1].t;
    if (h < 0) {
      tt.push({ stroke: r, d: "" });
      continue;
    }
    if (h >= F) {
      tt.push({ stroke: r, d: null });
      continue;
    }
    st = r.points.reduce(
      (S, H) => H.t <= h ? H : S,
      null
    ) ?? r.points[0], Mt = r.color, tt.push({ stroke: r, d: ct(r, h) });
  }
  const qt = O && !rt && !_, $t = x ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97, filter: `blur(${Dt.soft}px)` }, Xt = x ? { duration: D.instant } : Wt.snappy;
  return /* @__PURE__ */ P(
    "div",
    {
      className: [l.root, y].filter(Boolean).join(" "),
      "data-ink": w,
      children: [
        /* @__PURE__ */ P(
          "div",
          {
            ref: u,
            className: l.pad,
            tabIndex: 0,
            role: "img",
            "aria-roledescription": "signature pad",
            "aria-label": `${m}. ${O ? "Empty." : `${b.length} ${b.length === 1 ? "stroke" : "strokes"}.`} Draw with a pointer, pen, or finger.`,
            "aria-describedby": `${C}-keys`,
            "data-drawing": rt ? "" : void 0,
            onPointerDown: Ut,
            onPointerMove: Ft,
            onPointerUp: bt,
            onPointerCancel: bt,
            onKeyDown: Kt,
            children: [
              /* @__PURE__ */ P("div", { className: l.guide, "aria-hidden": "true", children: [
                /* @__PURE__ */ a(Jt, { className: l.mark, size: 14, strokeWidth: 1.75 }),
                /* @__PURE__ */ a("span", { className: l.baseline }),
                e && /* @__PURE__ */ a("span", { className: l.signer, children: e }),
                /* @__PURE__ */ a(at, { initial: !1, children: qt && /* @__PURE__ */ a(
                  G.span,
                  {
                    className: l.hint,
                    initial: $t,
                    animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
                    exit: {
                      ...$t,
                      transition: {
                        duration: D.fast,
                        ease: [...q.standard]
                      }
                    },
                    transition: x ? { duration: D.instant } : { duration: D.standard, ease: [...q.enter] },
                    children: n
                  },
                  "hint"
                ) })
              ] }),
              /* @__PURE__ */ a("div", { ref: k, className: l.ink, children: /* @__PURE__ */ P(
                "svg",
                {
                  viewBox: `0 0 ${Nt} ${St}`,
                  preserveAspectRatio: "none",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ a(at, { initial: !1, children: tt.map(({ stroke: t, d: r }) => /* @__PURE__ */ a(
                      G.path,
                      {
                        className: l.stroke,
                        "data-color": t.color,
                        d: r ?? ct(t),
                        initial: d.fresh === t.id ? !1 : { opacity: 0 },
                        animate: { opacity: 1 },
                        exit: {
                          opacity: 0,
                          transition: {
                            duration: _ ? 0 : D.standard,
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
                    /* @__PURE__ */ a("path", { ref: v, className: l.stroke, "data-color": w }),
                    st && /* @__PURE__ */ a(
                      "circle",
                      {
                        className: l.nib,
                        "data-color": Mt,
                        cx: st.x,
                        cy: st.y,
                        r: X[M].size * 0.9
                      }
                    )
                  ]
                }
              ) }),
              _ && /* @__PURE__ */ a(
                G.span,
                {
                  className: l.sweep,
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
        /* @__PURE__ */ P("div", { className: l.toolbar, children: [
          /* @__PURE__ */ P("div", { className: l.group, children: [
            /* @__PURE__ */ a(
              zt,
              {
                label: "Ink color",
                options: Ae,
                value: w,
                onChange: (t) => {
                  Q(t), i(`${et[t].label} selected`);
                },
                layoutId: `${C}-color`,
                reduced: x,
                render: (t) => /* @__PURE__ */ a("span", { className: l.swatch, "data-color": t }),
                name: (t) => et[t].label
              }
            ),
            /* @__PURE__ */ a("span", { className: l.divider, "aria-hidden": "true" }),
            /* @__PURE__ */ a(
              zt,
              {
                label: "Stroke width",
                options: De,
                value: M,
                onChange: (t) => {
                  nt(t), i(`${X[t].label} nib selected`);
                },
                layoutId: `${C}-width`,
                reduced: x,
                render: (t) => /* @__PURE__ */ a(
                  "span",
                  {
                    className: l.weight,
                    style: {
                      width: X[t].size + 2,
                      height: X[t].size + 2
                    }
                  }
                ),
                name: (t) => X[t].label
              }
            )
          ] }),
          /* @__PURE__ */ P("div", { className: l.group, children: [
            /* @__PURE__ */ a(
              lt,
              {
                label: "Undo",
                onClick: kt,
                disabled: !d.past.length || _,
                children: /* @__PURE__ */ a(te, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ a(
              lt,
              {
                label: "Redo",
                onClick: dt,
                disabled: !d.future.length || _,
                children: /* @__PURE__ */ a(ee, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ a(
              lt,
              {
                label: U ? "Stop replay" : "Replay signature",
                onClick: Ht,
                disabled: O || _,
                pressed: U,
                children: /* @__PURE__ */ a(at, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
                  G.span,
                  {
                    className: l.swap,
                    initial: { opacity: 0, scale: 0.6 },
                    animate: { opacity: 1, scale: 1 },
                    exit: { opacity: 0, scale: 0.6 },
                    transition: Xt,
                    children: U ? /* @__PURE__ */ a(ne, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }) : /* @__PURE__ */ a(re, { size: 17, strokeWidth: 1.75, "aria-hidden": "true" })
                  },
                  U ? "stop" : "play"
                ) })
              }
            ),
            /* @__PURE__ */ a(
              lt,
              {
                label: "Clear signature",
                onClick: vt,
                disabled: O || _,
                children: /* @__PURE__ */ a(oe, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ P("div", { className: l.exports, children: [
          /* @__PURE__ */ a("span", { className: l.exportLabel, children: "Save as" }),
          ["png", "svg"].map((t) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: l.export,
              onClick: () => jt(t),
              disabled: O,
              "aria-label": `Download ${t.toUpperCase()}`,
              children: /* @__PURE__ */ a(at, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
                G.span,
                {
                  className: l.exportContent,
                  initial: {
                    opacity: 0,
                    y: x ? 0 : 4,
                    filter: x ? "blur(0px)" : `blur(${Dt.subtle}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  exit: {
                    opacity: 0,
                    y: x ? 0 : -4,
                    transition: { duration: D.instant }
                  },
                  transition: x ? { duration: D.instant } : { duration: D.fast, ease: [...q.enter] },
                  children: Z === t ? /* @__PURE__ */ P(Ct, { children: [
                    /* @__PURE__ */ a(se, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }),
                    "Saved"
                  ] }) : /* @__PURE__ */ P(Ct, { children: [
                    /* @__PURE__ */ a(ae, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }),
                    t.toUpperCase()
                  ] })
                },
                Z === t ? "done" : Z === "failed" ? "failed" : "idle"
              ) })
            },
            t
          ))
        ] }),
        /* @__PURE__ */ a("p", { id: `${C}-keys`, className: l.srOnly, children: "Press Control or Command Z to undo, add Shift to redo, and Delete to clear." }),
        /* @__PURE__ */ a("p", { className: l.srOnly, role: "status", "aria-live": "polite", children: ut })
      ]
    }
  );
}
function lt({
  label: e,
  onClick: n,
  disabled: o,
  pressed: s,
  children: c
}) {
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: l.iconButton,
      "aria-label": e,
      title: e,
      onClick: n,
      disabled: o,
      "aria-pressed": s,
      children: c
    }
  );
}
function zt({
  label: e,
  options: n,
  value: o,
  onChange: s,
  render: c,
  name: p,
  layoutId: m,
  reduced: y
}) {
  const C = R([]);
  function x(d) {
    const f = d.key === "ArrowRight" || d.key === "ArrowDown" ? 1 : d.key === "ArrowLeft" || d.key === "ArrowUp" ? -1 : 0;
    if (!f) return;
    d.preventDefault();
    const w = (n.indexOf(o) + f + n.length) % n.length;
    s(n[w]), C.current[w]?.focus();
  }
  return /* @__PURE__ */ a(
    "div",
    {
      className: l.choice,
      role: "radiogroup",
      "aria-label": e,
      onKeyDown: x,
      children: n.map((d, f) => /* @__PURE__ */ P(
        "button",
        {
          ref: (w) => {
            C.current[f] = w;
          },
          type: "button",
          role: "radio",
          "aria-checked": d === o,
          "aria-label": p(d),
          title: p(d),
          tabIndex: d === o ? 0 : -1,
          className: l.option,
          onClick: () => s(d),
          children: [
            d === o && /* @__PURE__ */ a(
              G.span,
              {
                layoutId: m,
                className: l.selected,
                transition: y ? { duration: 0 } : Wt.morph
              }
            ),
            c(d)
          ]
        },
        d
      ))
    }
  );
}
export {
  St as PAD_HEIGHT,
  Nt as PAD_WIDTH,
  Xe as SignaturePad,
  Xe as default,
  Tt as getStrokeOutline,
  Ot as outlineToPath,
  Oe as signatureToPng,
  Te as signatureToSvg,
  ct as strokePath
};
