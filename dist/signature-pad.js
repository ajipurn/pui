import "./signature-pad.css";
import { jsxs as P, jsx as a, Fragment as Ct } from "react/jsx-runtime";
import { useId as Yt, useState as B, useRef as R, useEffect as ht, useCallback as ft, useSyncExternalStore as Vt } from "react";
import { AnimatePresence as at, motion as G, useReducedMotion as Gt, animate as Qt } from "motion/react";
import { X as Jt, Undo2 as te, Redo2 as ee, Square as ne, Play as se, Eraser as oe, Check as re, Download as ae } from "lucide-react";
import { m as ie } from "./chunks/pui-foundation-BrmobllZ.js";
const ce = "_root_1fvn7_3", le = "_pad_1fvn7_13", ue = "_guide_1fvn7_20", de = "_baseline_1fvn7_21", pe = "_mark_1fvn7_22", he = "_signer_1fvn7_23", fe = "_hint_1fvn7_24", me = "_ink_1fvn7_29", ge = "_stroke_1fvn7_31", ye = "_nib_1fvn7_32", be = "_sweep_1fvn7_37", _e = "_toolbar_1fvn7_47", xe = "_group_1fvn7_48", ve = "_divider_1fvn7_49", we = "_choice_1fvn7_51", ke = "_option_1fvn7_52", Me = "_selected_1fvn7_56", $e = "_swatch_1fvn7_57", Ce = "_weight_1fvn7_60", Ne = "_iconButton_1fvn7_62", Se = "_swap_1fvn7_70", Pe = "_exports_1fvn7_72", Ie = "_exportLabel_1fvn7_73", Re = "_exportContent_1fvn7_81", Ee = "_srOnly_1fvn7_83", c = {
  root: ce,
  pad: le,
  guide: ue,
  baseline: de,
  mark: pe,
  signer: he,
  hint: fe,
  ink: me,
  stroke: ge,
  nib: ye,
  sweep: be,
  toolbar: _e,
  group: xe,
  divider: ve,
  choice: we,
  option: ke,
  selected: Me,
  swatch: $e,
  weight: Ce,
  iconButton: Ne,
  swap: Se,
  exports: Pe,
  exportLabel: Ie,
  export: "_export_1fvn7_72",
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
  const r = Math.sin(o), l = Math.cos(o), p = e[0] - n[0], m = e[1] - n[1];
  return [p * l - m * r + n[0], p * r + m * l + n[1]];
}, At = (e) => e * (2 - e);
function Tt(e, n) {
  const {
    size: o,
    thinning: r = 0.62,
    streamline: l = 0.42,
    simulatePressure: p = !0,
    taperStart: m = 0,
    taperEnd: y = 0,
    last: C = !0
  } = n, [b] = e;
  if (!b) return [];
  const d = !p && e.some((i) => i.p > 0), f = [];
  let _ = [b.x, b.y], Q = 0;
  const M = {
    at: _,
    pressure: d ? b.p : 0.5,
    length: 0,
    vector: [1, 0]
  };
  f.push(M);
  for (let i = 1; i < e.length; i++) {
    const u = e[i], w = [u.x, u.y], k = i === e.length - 1 && C ? w : Pt(_, w, 1 - l), g = yt(k, _);
    g < 0.4 || (Q += g, f.push({
      at: k,
      pressure: d ? u.p : 0.5,
      length: Q,
      vector: ze(gt(_, k))
    }), _ = k);
  }
  const nt = f[1];
  nt && (M.vector = nt.vector);
  const st = Q;
  if (f.length === 1) {
    const i = Math.max(
      0.6,
      o * (0.5 - r * (0.5 - M.pressure)) * 0.9
    );
    return Array.from(
      { length: 18 },
      (u, w) => mt(
        M.at,
        it(
          [Math.cos(w / 18 * Math.PI * 2), Math.sin(w / 18 * Math.PI * 2)],
          i
        )
      )
    );
  }
  const E = [], v = [];
  let z = M.pressure, L = M.vector;
  for (let i = 0; i < f.length; i++) {
    const u = f[i];
    if (d)
      z = u.pressure;
    else {
      const N = i === 0 ? 0 : yt(u.at, f[i - 1].at), $ = Math.min(1, N / o), T = Math.min(1, 1 - $);
      z = Math.min(1, z + (T - z) * $ * 0.3);
    }
    let w = Math.max(0.25, o * (0.5 - r * (0.5 - z)));
    const k = m ? At(Math.min(1, u.length / m)) : 1, g = y && C ? At(Math.min(1, (st - u.length) / y)) : 1;
    w = Math.max(0.12 * o, w * Math.min(k, g));
    const I = f[i + 1]?.vector ?? u.vector, A = it(It(Pt(I, u.vector, 0.5)), w);
    if (i > 0 && i < f.length - 1 && Rt(u.vector, I) < -0.2) {
      const N = it(It(L), w);
      for (let $ = 0; $ <= 1; $ += 1 / 12)
        E.push(Et(gt(u.at, N), u.at, Math.PI * $)), v.push(Et(mt(u.at, N), u.at, -Math.PI * $));
    } else
      E.push(gt(u.at, A)), v.push(mt(u.at, A));
    L = u.vector;
  }
  const W = (i, u, w, k) => {
    const g = [], I = yt(i, u), A = Math.atan2(u[1] - i[1], u[0] - i[0]), N = A + Math.PI / 2, $ = Rt([Math.cos(N), Math.sin(N)], k) >= 0 ? 1 : -1;
    for (let T = 1; T < 12; T++) {
      const x = A + $ * Math.PI * T / 12;
      g.push([i[0] + Math.cos(x) * I, i[1] + Math.sin(x) * I]);
    }
    return g.push(w), g;
  }, Z = f[f.length - 1], J = W(
    Z.at,
    E[E.length - 1],
    v[v.length - 1],
    it(Z.vector, -1)
  ), ut = W(M.at, v[0], E[0], M.vector);
  return [...E, ...J, ...v.reverse(), ...ut];
}
const V = (e) => Math.round(e * 100) / 100;
function Ot(e) {
  if (e.length < 3) return "";
  let n = `M${V(e[0][0])} ${V(e[0][1])} Q`;
  for (let o = 0; o < e.length; o++) {
    const [r, l] = e[o], [p, m] = e[(o + 1) % e.length];
    n += `${V(r)} ${V(l)} ${V((r + p) / 2)} ${V((l + m) / 2)} `;
  }
  return `${n}Z`;
}
function Bt(e, n) {
  const o = X[e.width].size, r = e.points.some((l) => l.p > 0);
  return {
    size: o,
    simulatePressure: !r,
    taperStart: o * 1.5,
    taperEnd: r ? 0 : o * 5,
    last: n
  };
}
function lt(e, n = 1 / 0) {
  const o = e.points, r = n >= o[o.length - 1].t, l = r ? o : o.filter((p) => p.t <= n);
  return Ot(Tt(l, Bt(e, r)));
}
function Lt(e) {
  let n = 1 / 0, o = 1 / 0, r = -1 / 0, l = -1 / 0;
  for (const m of e)
    for (const y of m.points)
      n = Math.min(n, y.x), o = Math.min(o, y.y), r = Math.max(r, y.x), l = Math.max(l, y.y);
  const p = 16;
  return {
    x: Math.floor(n - p),
    y: Math.floor(o - p),
    width: Math.ceil(r - n + p * 2),
    height: Math.ceil(l - o + p * 2)
  };
}
function Te(e) {
  if (!e.length) return "";
  const n = Lt(e), o = e.map(
    (r) => `<path d="${lt(r)}" fill="${et[r.color].export}"/>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n.x} ${n.y} ${n.width} ${n.height}" width="${n.width}" height="${n.height}">${o}</svg>`;
}
function Oe(e, n = 3) {
  return new Promise((o, r) => {
    if (!e.length) return r(new Error("Nothing to export"));
    const l = Lt(e), p = document.createElement("canvas");
    p.width = l.width * n, p.height = l.height * n;
    const m = p.getContext("2d");
    if (!m) return r(new Error("Canvas is unavailable"));
    m.scale(n, n), m.translate(-l.x, -l.y);
    for (const y of e)
      m.fillStyle = et[y.color].export, m.fill(new Path2D(lt(y)));
    p.toBlob(
      (y) => y ? o(y) : r(new Error("Export failed")),
      "image/png"
    );
  });
}
function Be(e, n) {
  const o = URL.createObjectURL(e), r = document.createElement("a");
  r.href = o, r.download = n, document.body.appendChild(r), r.click(), r.remove(), window.setTimeout(() => URL.revokeObjectURL(o), 1e3);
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
function qe({
  signer: e,
  hint: n = "Sign here",
  defaultColor: o = "black",
  defaultWidth: r = "medium",
  onChange: l,
  fileName: p = "signature",
  label: m = "Signature pad",
  className: y
}) {
  const C = Yt().replace(/[^a-zA-Z0-9-]/g, ""), b = We(), [d, f] = B({
    past: [],
    present: [],
    future: [],
    fresh: null
  }), [_, Q] = B(o), [M, nt] = B(r), [st, E] = B(!1), [v, z] = B(!1), [L, W] = B(null), [Z, J] = B(null), [ut, i] = B(""), u = R(null), w = R(null), k = R(null), g = R(
    null
  ), I = R(0), A = R(0), N = R(null), $ = R(0), T = R(l);
  ht(() => {
    T.current = l;
  });
  const x = d.present, O = x.length === 0, U = L !== null;
  ht(() => {
    T.current?.(x);
  }, [x]), ht(
    () => () => {
      cancelAnimationFrame(I.current), window.clearTimeout(A.current);
    },
    []
  );
  const bt = ft(
    (t, s = null) => {
      f((h) => ({
        past: [...h.past, h.present].slice(-60),
        present: t,
        future: [],
        fresh: s
      }));
    },
    []
  ), Y = ft(() => {
    cancelAnimationFrame(I.current), W(null);
  }, []), ot = ft(() => {
    N.current?.complete();
  }, []);
  function _t(t) {
    const s = u.current.getBoundingClientRect();
    return {
      x: (t.clientX - s.left) / s.width * Nt,
      y: (t.clientY - s.top) / s.height * St
    };
  }
  function Ut(t) {
    if (g.current || t.pointerType === "mouse" && t.button !== 0)
      return;
    t.preventDefault(), ot(), U && Y(), u.current?.focus({ preventScroll: !0 }), t.currentTarget.setPointerCapture(t.pointerId);
    const { x: s, y: h } = _t(t), F = t.nativeEvent.timeStamp;
    $.current += 1;
    const S = t.pointerType === "pen" && t.pressure > 0;
    g.current = {
      id: t.pointerId,
      stamp: t.nativeEvent.timeStamp,
      stroke: {
        id: `${C}-${$.current}`,
        color: _,
        width: M,
        at: F,
        points: [{ x: s, y: h, p: S ? t.pressure : -1, t: 0 }]
      }
    }, E(!0), vt();
  }
  function Ft(t) {
    const s = g.current;
    if (!s || s.id !== t.pointerId) return;
    const h = typeof t.nativeEvent.getCoalescedEvents == "function" ? t.nativeEvent.getCoalescedEvents() : [], F = h.length ? h : [t.nativeEvent];
    for (const S of F) {
      const { x: H, y: j } = _t(S), K = S.pointerType === "pen" && S.pressure > 0;
      s.stroke.points.push({
        x: H,
        y: j,
        p: K ? S.pressure : -1,
        t: Math.max(
          s.stroke.points[s.stroke.points.length - 1].t,
          S.timeStamp - s.stamp
        )
      });
    }
    vt();
  }
  function xt(t) {
    const s = g.current;
    !s || s.id !== t.pointerId || (g.current = null, bt([...x, s.stroke], s.stroke.id), k.current?.setAttribute("d", ""), E(!1), i(`Stroke added. ${x.length + 1} in the signature.`));
  }
  function vt() {
    const t = g.current;
    !t || !k.current || k.current.setAttribute(
      "d",
      Ot(
        Tt(
          t.stroke.points,
          Bt(t.stroke, !1)
        )
      )
    );
  }
  function wt() {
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
  function kt() {
    if (O || v || g.current) return;
    Y();
    const t = w.current, s = () => {
      N.current = null, bt([]), z(!1), i("Signature cleared. Undo brings it back."), t && requestAnimationFrame(
        () => requestAnimationFrame(() => {
          t.style.clipPath = "";
        })
      );
    };
    if (!t || b) {
      s();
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
    }, h.then(s);
  }
  function Ht() {
    if (U) {
      Y(), i("Replay stopped");
      return;
    }
    if (O || g.current) return;
    ot();
    const t = [];
    let s = 0;
    x.forEach((j, K) => {
      if (K > 0) {
        const pt = x[K - 1], Zt = j.at - (pt.at + pt.points[pt.points.length - 1].t);
        s += Math.min(260, Math.max(90, Zt));
      }
      t.push(s), s += j.points[j.points.length - 1].t;
    });
    const h = Math.max(1, s / 3200), F = s + 120, S = performance.now(), H = (j) => {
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
        const s = t === "svg" ? new Blob([Te(x)], { type: "image/svg+xml" }) : await Oe(x);
        Be(s, `${p}.${t}`), J(t), i(`Saved ${p}.${t}`);
      } catch {
        J("failed"), i("Export failed. Try again.");
      }
      A.current = window.setTimeout(() => J(null), 1800);
    }
  }
  function Kt(t) {
    const s = t.metaKey || t.ctrlKey, h = t.key.toLowerCase();
    s && h === "z" ? (t.preventDefault(), t.shiftKey ? dt() : wt()) : s && h === "y" ? (t.preventDefault(), dt()) : !s && (t.key === "Delete" || t.key === "Backspace") && t.currentTarget === t.target ? (t.preventDefault(), kt()) : t.key === "Escape" && U && Y();
  }
  let rt = null, Mt = _;
  const tt = [];
  for (let t = 0; t < x.length; t++) {
    const s = x[t];
    if (L === null) {
      tt.push({ stroke: s, d: null });
      continue;
    }
    const h = L.at - (L.offsets[t] ?? 0), F = s.points[s.points.length - 1].t;
    if (h < 0) {
      tt.push({ stroke: s, d: "" });
      continue;
    }
    if (h >= F) {
      tt.push({ stroke: s, d: null });
      continue;
    }
    rt = s.points.reduce(
      (S, H) => H.t <= h ? H : S,
      null
    ) ?? s.points[0], Mt = s.color, tt.push({ stroke: s, d: lt(s, h) });
  }
  const qt = O && !st && !v, $t = b ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97, filter: `blur(${Dt.soft}px)` }, Xt = b ? { duration: D.instant } : Wt.snappy;
  return /* @__PURE__ */ P(
    "div",
    {
      className: [c.root, y].filter(Boolean).join(" "),
      "data-ink": _,
      children: [
        /* @__PURE__ */ P(
          "div",
          {
            ref: u,
            className: c.pad,
            tabIndex: 0,
            role: "img",
            "aria-roledescription": "signature pad",
            "aria-label": `${m}. ${O ? "Empty." : `${x.length} ${x.length === 1 ? "stroke" : "strokes"}.`} Draw with a pointer, pen, or finger.`,
            "aria-describedby": `${C}-keys`,
            "data-drawing": st ? "" : void 0,
            onPointerDown: Ut,
            onPointerMove: Ft,
            onPointerUp: xt,
            onPointerCancel: xt,
            onKeyDown: Kt,
            children: [
              /* @__PURE__ */ P("div", { className: c.guide, "aria-hidden": "true", children: [
                /* @__PURE__ */ a(Jt, { className: c.mark, size: 14, strokeWidth: 1.75 }),
                /* @__PURE__ */ a("span", { className: c.baseline }),
                e && /* @__PURE__ */ a("span", { className: c.signer, children: e }),
                /* @__PURE__ */ a(at, { initial: !1, children: qt && /* @__PURE__ */ a(
                  G.span,
                  {
                    className: c.hint,
                    initial: $t,
                    animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
                    exit: {
                      ...$t,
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
              /* @__PURE__ */ a("div", { ref: w, className: c.ink, children: /* @__PURE__ */ P(
                "svg",
                {
                  viewBox: `0 0 ${Nt} ${St}`,
                  preserveAspectRatio: "none",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ a(at, { initial: !1, children: tt.map(({ stroke: t, d: s }) => /* @__PURE__ */ a(
                      G.path,
                      {
                        className: c.stroke,
                        "data-color": t.color,
                        d: s ?? lt(t),
                        initial: d.fresh === t.id ? !1 : { opacity: 0 },
                        animate: { opacity: 1 },
                        exit: {
                          opacity: 0,
                          transition: {
                            duration: v ? 0 : D.standard,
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
                    /* @__PURE__ */ a("path", { ref: k, className: c.stroke, "data-color": _ }),
                    rt && /* @__PURE__ */ a(
                      "circle",
                      {
                        className: c.nib,
                        "data-color": Mt,
                        cx: rt.x,
                        cy: rt.y,
                        r: X[M].size * 0.9
                      }
                    )
                  ]
                }
              ) }),
              v && /* @__PURE__ */ a(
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
        /* @__PURE__ */ P("div", { className: c.toolbar, children: [
          /* @__PURE__ */ P("div", { className: c.group, children: [
            /* @__PURE__ */ a(
              zt,
              {
                label: "Ink color",
                options: Ae,
                value: _,
                onChange: (t) => {
                  Q(t), i(`${et[t].label} selected`);
                },
                layoutId: `${C}-color`,
                reduced: b,
                render: (t) => /* @__PURE__ */ a("span", { className: c.swatch, "data-color": t }),
                name: (t) => et[t].label
              }
            ),
            /* @__PURE__ */ a("span", { className: c.divider, "aria-hidden": "true" }),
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
                reduced: b,
                render: (t) => /* @__PURE__ */ a(
                  "span",
                  {
                    className: c.weight,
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
          /* @__PURE__ */ P("div", { className: c.group, children: [
            /* @__PURE__ */ a(
              ct,
              {
                label: "Undo",
                onClick: wt,
                disabled: !d.past.length || v,
                children: /* @__PURE__ */ a(te, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ a(
              ct,
              {
                label: "Redo",
                onClick: dt,
                disabled: !d.future.length || v,
                children: /* @__PURE__ */ a(ee, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ a(
              ct,
              {
                label: U ? "Stop replay" : "Replay signature",
                onClick: Ht,
                disabled: O || v,
                pressed: U,
                children: /* @__PURE__ */ a(at, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
                  G.span,
                  {
                    className: c.swap,
                    initial: { opacity: 0, scale: 0.6 },
                    animate: { opacity: 1, scale: 1 },
                    exit: { opacity: 0, scale: 0.6 },
                    transition: Xt,
                    children: U ? /* @__PURE__ */ a(ne, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }) : /* @__PURE__ */ a(se, { size: 17, strokeWidth: 1.75, "aria-hidden": "true" })
                  },
                  U ? "stop" : "play"
                ) })
              }
            ),
            /* @__PURE__ */ a(
              ct,
              {
                label: "Clear signature",
                onClick: kt,
                disabled: O || v,
                children: /* @__PURE__ */ a(oe, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ P("div", { className: c.exports, children: [
          /* @__PURE__ */ a("span", { className: c.exportLabel, children: "Save as" }),
          ["png", "svg"].map((t) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: c.export,
              onClick: () => jt(t),
              disabled: O,
              "aria-label": `Download ${t.toUpperCase()}`,
              children: /* @__PURE__ */ a(at, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
                G.span,
                {
                  className: c.exportContent,
                  initial: {
                    opacity: 0,
                    y: b ? 0 : 4,
                    filter: b ? "blur(0px)" : `blur(${Dt.subtle}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  exit: {
                    opacity: 0,
                    y: b ? 0 : -4,
                    transition: { duration: D.instant }
                  },
                  transition: b ? { duration: D.instant } : { duration: D.fast, ease: [...q.enter] },
                  children: Z === t ? /* @__PURE__ */ P(Ct, { children: [
                    /* @__PURE__ */ a(re, { size: 15, strokeWidth: 1.75, "aria-hidden": "true" }),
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
        /* @__PURE__ */ a("p", { id: `${C}-keys`, className: c.srOnly, children: "Press Control or Command Z to undo, add Shift to redo, and Delete to clear." }),
        /* @__PURE__ */ a("p", { className: c.srOnly, role: "status", "aria-live": "polite", children: ut })
      ]
    }
  );
}
function ct({
  label: e,
  onClick: n,
  disabled: o,
  pressed: r,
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
      disabled: o,
      "aria-pressed": r,
      children: l
    }
  );
}
function zt({
  label: e,
  options: n,
  value: o,
  onChange: r,
  render: l,
  name: p,
  layoutId: m,
  reduced: y
}) {
  const C = R([]);
  function b(d) {
    const f = d.key === "ArrowRight" || d.key === "ArrowDown" ? 1 : d.key === "ArrowLeft" || d.key === "ArrowUp" ? -1 : 0;
    if (!f) return;
    d.preventDefault();
    const _ = (n.indexOf(o) + f + n.length) % n.length;
    r(n[_]), C.current[_]?.focus();
  }
  return /* @__PURE__ */ a(
    "div",
    {
      className: c.choice,
      role: "radiogroup",
      "aria-label": e,
      onKeyDown: b,
      children: n.map((d, f) => /* @__PURE__ */ P(
        "button",
        {
          ref: (_) => {
            C.current[f] = _;
          },
          type: "button",
          role: "radio",
          "aria-checked": d === o,
          "aria-label": p(d),
          title: p(d),
          tabIndex: d === o ? 0 : -1,
          className: c.option,
          onClick: () => r(d),
          children: [
            d === o && /* @__PURE__ */ a(
              G.span,
              {
                layoutId: m,
                className: c.selected,
                transition: y ? { duration: 0 } : Wt.morph
              }
            ),
            l(d)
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
  qe as SignaturePad,
  qe as default,
  Tt as getStrokeOutline,
  Ot as outlineToPath,
  Oe as signatureToPng,
  Te as signatureToSvg,
  lt as strokePath
};
