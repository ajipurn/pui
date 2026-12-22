import "./dot-matrix-loader.css";
import "./pui-foundation.css";
import { jsxs as de, jsx as X } from "react/jsx-runtime";
/* empty css                               */
import { useRef as J, useLayoutEffect as ae } from "react";
import { u as ge } from "./chunks/use-reduced-motion-D6botKIT.js";
const T = 7, p = T * T, y = 3, me = (e) => 1.35 + 1.95 * e, ve = (e) => Math.min(1, 0.11 + 0.89 * e), E = (e) => Math.floor(e / T), _ = (e) => e % T, K = Array.from({ length: p }, (e, n) => Math.hypot(E(n) - y, _(n) - y)), Me = Array.from({ length: p }, (e, n) => Math.atan2(E(n) - y, _(n) - y)), se = Array.from({ length: p }, (e, n) => {
  const r = Math.atan2(_(n) - y, y - E(n));
  return r < 0 ? r + 2 * Math.PI : r;
}), ye = Math.hypot(y, y), h = (e, n) => e * T + n;
function Q(e) {
  const n = e, r = T - 1 - e, t = [];
  for (let a = n; a < r; a++) t.push(h(n, a));
  for (let a = n; a < r; a++) t.push(h(a, r));
  for (let a = r; a > n; a--) t.push(h(r, a));
  for (let a = r; a > n; a--) t.push(h(a, n));
  return t;
}
const Z = [Q(0), Q(1), Q(2)], ke = (e, n) => ((1 + Math.cos(e)) / 2) ** n, z = (e) => e < 0 ? 0 : e > 1 ? 1 : e, Ae = [
  [7.5277, 17.1526, 1.0957],
  [10.9918, 16.1329, -9.3111],
  [10.1502, 15.6506, 0.3341],
  [10.8889, 13.4231, 3.5139],
  [9.814, 17.0804, -7.4665],
  [11.918, 13.0119, -2.3728],
  [11.5931, 16.5571, -7.7947]
];
function xe(e) {
  if (e < 0) {
    const n = (e + 0.5695) / 0.5167;
    return n <= 0 ? 0 : Math.min(1, n) ** 1.1387;
  }
  return e >= 3.3221 ? 0 : (1 - (e / 3.3221) ** 0.942) ** 1.5146;
}
const Se = [
  { speed: 11, dir: 1, tail: 7 },
  { speed: 8, dir: -1, tail: 5 },
  { speed: 6, dir: 1, tail: 3 }
], oe = [
  [0.824, 0.824, 0.89, 0.852, 0.812, 0.868, 0.956],
  [0.984, 0.946, 0.903, 0.949, 0.917, 0.855, 0.851],
  [0.82, 0.817, 0.808, 0.805, 0.849, 0.904, 0.811],
  [0.933, 0.857, 0.799, 0.959, 0.885, 0.799, 0.866],
  [0.837, 0.957, 0.858, 0.816, 0.89, 0.889, 0.882],
  [0.817, 0.845, 0.917, 0.859, 0.934, 0.808, 0.96],
  [0.949, 0.878, 0.793, 0.939, 0.897, 0.842, 0.878],
  [0.845, 0.914, 0.874, 0.833, 0.89, 0.981, 0.938],
  [0.917, 0.875, 0.92, 0.888, 0.828, 0.824, 0.817],
  [0.939, 0.807, 0.922, 0.826, 0.785, 0.858, 0.856],
  [0.93, 0.811, 0.839, 0.91, 0.853, 0.927, 0.802],
  [0.935, 0.989, 0.915, 0.826, 0.978, 0.934, 0.876]
], be = (e) => y + 3.6 * Math.sin(2.3 * e);
function Oe(e, n) {
  const r = be(e), t = oe[Math.floor(e * 12) % oe.length];
  for (let a = 0; a < p; a++) {
    const i = Math.abs(r - E(a));
    n[a] = i >= 1 ? 0 : (1 - i) ** 1.21 * t[_(a)];
  }
}
function ue(e, n, r) {
  switch (e) {
    case "wave":
      for (let t = 0; t < p; t++) r[t] = ((1 + Math.sin(3.1 * n - 0.66 * _(t) - 0.4 * E(t))) / 2) ** 3;
      return;
    case "spiral":
      for (let t = 0; t < p; t++) r[t] = ke(3.6 * n - 2 * Me[t] + 1.25 * K[t], 3.2);
      r[h(y, y)] = 0.45 + 0.35 * Math.sin(3.6 * n);
      return;
    case "rain":
      for (let t = 0; t < p; t++) {
        const [a, i, d] = Ae[_(t)];
        let g = ((n * a + d) % i + i) % i - E(t);
        g > i - 1 && (g -= i), r[t] = xe(g);
      }
      return;
    case "ripple": {
      const t = n * 3.1 % 2.6;
      for (let a = 0; a < p; a++) {
        let i = 0;
        for (const d of [t - 0.35, t + 2.25]) i += Math.max(0, 1 - Math.max(0, d) / 5.2) * Math.exp(-(((d - K[a]) / 0.6) ** 2));
        r[a] = Math.min(1, i);
      }
      return;
    }
    case "snake":
      r.fill(0), Se.forEach(({ speed: t, dir: a, tail: i }, d) => {
        const g = Z[d], M = Math.floor(n * t);
        for (let O = 0; O < i; O++) {
          const L = (a * (M - O) % g.length + g.length) % g.length;
          r[g[L]] = (1 - O / i) ** 0.9;
        }
      }), r[h(y, y)] = 0.45 + 0.15 * Math.sin(4 * n);
      return;
    case "scan":
      Oe(n, r);
      return;
  }
}
function Ie(e) {
  const n = Array.from({ length: p }, (t, a) => a), r = (t) => n.sort((a, i) => {
    const d = t(a), g = t(i);
    for (let M = 0; M < d.length; M++) if (Math.abs(d[M] - g[M]) > 1e-9) return d[M] - g[M];
    return 0;
  });
  switch (e) {
    case "wave":
      return r((t) => [_(t) + 0.45 * E(t)]);
    case "spiral":
      return r((t) => [K[t] === 0 ? -1 : se[t], K[t]]);
    case "rain":
      return Ne.flatMap((t, a) => t.map((i) => h(T - 1 - a, i)));
    case "ripple":
      return r((t) => [K[t], se[t]]);
    case "snake":
      return [...Z[0], ...Z[1], ...Z[2], h(y, y)];
    case "scan":
      return r((t) => [E(t), E(t) % 2 ? -_(t) : _(t)]);
  }
}
const Ne = [
  [4, 6, 0, 1, 5, 3, 2],
  [4, 5, 1, 0, 6, 2, 3],
  [0, 3, 5, 2, 4, 1, 6],
  [4, 1, 5, 2, 3, 6, 0],
  [3, 5, 6, 2, 0, 4, 1],
  [1, 2, 0, 4, 6, 3, 5],
  [6, 3, 2, 1, 4, 5, 0]
], Ee = ["wave", "spiral", "rain", "ripple", "snake", "scan"], _e = new Map(
  Ee.map((e) => {
    const n = new Int16Array(p);
    return Ie(e).forEach((r, t) => n[r] = t), [e, n];
  })
), De = [h(3, 0), h(4, 1), h(5, 2), h(4, 3), h(3, 4), h(2, 5), h(1, 6)], Re = [h(1, 1), h(2, 2), h(3, 3), h(4, 4), h(5, 5), h(1, 5), h(2, 4), h(4, 2), h(5, 1)], he = (e) => {
  const n = new Int16Array(p).fill(-1);
  return e.forEach((r, t) => n[r] = t), n;
}, Fe = he(De), Ce = he(Re), Te = 1.35, Le = {
  rain: [
    0,
    0,
    0,
    0,
    0,
    0.674,
    0,
    0,
    0,
    0,
    0,
    0,
    0.4854,
    0,
    0,
    0,
    0,
    0.0573,
    0,
    0,
    0,
    0,
    0.1045,
    0,
    0.2901,
    0.0584,
    0,
    0,
    0,
    0.3708,
    0,
    0.6393,
    0.2921,
    0,
    0,
    0,
    0.7449,
    0,
    0.6607,
    0.6416,
    0,
    0.0482,
    0,
    0.1438,
    0,
    0,
    0.6449,
    0,
    0.273
  ],
  ripple: [
    0.1652,
    0.227,
    0.0745,
    0.0381,
    0.0745,
    0.227,
    0.1652,
    0.227,
    0.0157,
    0.0472,
    0.1506,
    0.0472,
    0.0157,
    0.227,
    0.0745,
    0.0472,
    0.6978,
    0.6542,
    0.6978,
    0.0472,
    0.0745,
    0.0381,
    0.1506,
    0.6542,
    0.0112,
    0.6542,
    0.1506,
    0.0381,
    0.0745,
    0.0472,
    0.6978,
    0.6542,
    0.6978,
    0.0472,
    0.0745,
    0.227,
    0.0157,
    0.0472,
    0.1506,
    0.0472,
    0.0157,
    0.227,
    0.1652,
    0.227,
    0.0745,
    0.0381,
    0.0745,
    0.227,
    0.1652
  ],
  scan: [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0.7057,
    0.8067,
    0.7236,
    0.6876,
    0.7506,
    0.7494,
    0.7438,
    0.073,
    0.0831,
    0.0753,
    0.0708,
    0.0775,
    0.0775,
    0.0764,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ]
};
function we(e, n) {
  const r = Le[e];
  r ? n.set(r) : ue(e, Te, n);
}
const f = {
  breathPeriod: 2.4,
  breathDepth: 0.19,
  // progress
  fillLevel: 0.739,
  trace: 0.306,
  blendOmega: 9.13,
  progressOmega: 12.53,
  leadGain: 0.428,
  leadCenter: 0.235,
  leadWidth: 0.99,
  // result
  resolveDelay: 0.089,
  strokeStep: 0.045,
  fadeSpread: 0.11,
  fadeTime: 0.125,
  releaseStiffness: 314,
  releaseDamping: 22.7,
  checkOnset: 38,
  checkStiffness: 576,
  checkDamping: 24.9,
  crossOnset: 84,
  crossStiffness: 423,
  crossDamping: 23,
  reducedRate: 20,
  // shake
  shakeDelay: 0.12,
  shakeAmp: 2.4,
  shakeFreq: 44
};
function ne(e, n) {
  const r = Math.max(0, n - e.start);
  if (e.quick) return e.to + (e.from - e.to) * Math.exp(-20 * r);
  const t = z(r / e.dur);
  return e.from + (e.to - e.from) * (1 - Math.cos(Math.PI * t)) / 2;
}
const le = (e) => e.start + e.dur;
function $(e, n, r, t, a) {
  e.from = ne(e, a), e.to = n, e.start = r, e.quick = t, e.dur = t ? 8 / f.reducedRate : f.fadeTime;
}
function ce(e, n, r, t) {
  const a = e.x - n, i = Math.exp(-r * t), d = e.v + r * a;
  e.x = n + (a + d * t) * i, e.v = (e.v - r * d * t) * i;
}
function ee(e, n, r, t, a) {
  const i = Math.max(1, Math.round(a * 2e3)), d = a / i;
  for (let g = 0; g < i; g++)
    e.v += (-r * (e.x - n) - t * e.v) * d, e.x += e.v * d;
}
function ie(e, n, r, t) {
  e.x = n + (e.x - n) * Math.exp(-20 * t), e.v = 0;
}
const j = (e, n) => Math.abs(e.x - n) < 5e-4 && Math.abs(e.v) < 5e-3;
function te(e, n) {
  return e.landing || e.leaving ? e.spring.x : ne(e.land, n);
}
function Pe(e, n) {
  let r = e, t = n / 1e3, a = t;
  const i = (s) => a + Math.min(0.064, Math.max(0, s / 1e3 - t));
  let d = a, g = 1 / 0;
  const M = new Float64Array(p), O = new Float64Array(p), L = new Float64Array(p), w = { x: 0, v: 0 }, D = { x: 0, v: 0 }, P = Array.from({ length: p }, () => ({
    hide: { from: 0, to: 0, start: 0, dur: 1 },
    landing: !1,
    leaving: !1,
    land: { from: 0, to: 0, start: 0, dur: 1 },
    goal: 0,
    spring: { x: 0, v: 0 },
    landStart: 0,
    leaveAt: 1 / 0
  }));
  function V(s, l, o) {
    const m = s === "error" ? Ce : Fe;
    P.forEach((c, A) => {
      const v = m[A] >= 0, S = o ? l : l + (v ? f.resolveDelay + f.strokeStep * m[A] : f.fadeSpread * K[A] / ye);
      $(c.hide, 1, S, o, l);
      const I = te(c, l);
      c.leaveAt = 1 / 0, v && !o ? (c.landing || (c.spring = { x: I, v: c.leaving ? c.spring.v : 0 }, c.goal = I, c.landing = !0, c.leaving = !1), c.landStart = S) : c.landing && !o ? c.leaveAt = S : (!c.leaving || o) && (c.landing = !1, c.leaving = !1, c.land = { from: I, to: I, start: l, dur: 1 }, $(c.land, v ? 1 : 0, S, o, l));
    });
  }
  function G(s, l) {
    P.forEach((o) => {
      R(o, s, l), $(o.hide, 0, s, l, s);
    });
  }
  function R(s, l, o) {
    const m = te(s, l);
    s.leaveAt = 1 / 0, o ? (s.landing = !1, s.leaving = !1, s.land = { from: m, to: m, start: l, dur: 1 }, $(s.land, 0, l, !0, l)) : (s.spring = { x: m, v: s.landing || s.leaving ? s.spring.v : 0 }, s.landing = !1, s.leaving = !0);
  }
  const H = {
    values: L,
    shake: null,
    set(s, l) {
      const o = r;
      r = s;
      const m = i(l);
      s.state === o.state && s.variant === o.variant && s.reduced === o.reduced || (d = m, !(s.state === o.state && s.reduced === o.reduced) && (s.state === "loading" ? G(m, s.reduced) : V(s.state, m, s.reduced), g = s.state === "error" && !s.reduced ? m + f.shakeDelay : 1 / 0));
    },
    frame(s) {
      const l = i(s), o = l - a;
      a = l, t = s / 1e3;
      const m = l - d, { variant: c, state: A, progress: v, reduced: S } = r;
      let I = 1;
      if (S)
        we(c, M), I = 1 - f.breathDepth * (1 - Math.cos(2 * Math.PI * m / f.breathPeriod));
      else if (ue(c, m, M), c === "scan") {
        const x = Math.exp(-4.19 * o);
        for (let k = 0; k < p; k++) M[k] = O[k] = Math.max(M[k], O[k] * x);
      }
      const q = v !== void 0;
      S ? (ie(w, q ? 1 : 0, f.reducedRate, o), ie(D, (v ?? 0) * p, f.reducedRate, o)) : (ce(w, q ? 1 : 0, f.blendOmega, o), ce(D, (v ?? 0) * p, f.progressOmega, o));
      const W = _e.get(c), F = z(w.x);
      let b = A === "loading" || !j(w, q ? 1 : 0) || !j(D, (v ?? 0) * p);
      for (let x = 0; x < p; x++) {
        const k = M[x];
        let N = k;
        if (F > 0) {
          const U = D.x - W[x], re = z(U), pe = f.leadGain * Math.exp(-(((U - f.leadCenter) / f.leadWidth) ** 2)) * z(U * 4);
          N = k + (f.fillLevel * re + pe + (1 - re) * f.trace * k - k) * F;
        }
        N *= I;
        const u = P[x];
        if (u.landing && l >= u.leaveAt && R(u, l, !1), u.leaving && (ee(u.spring, 0, f.releaseStiffness, f.releaseDamping, o), j(u.spring, 0) || (b = !0)), u.landing) {
          if (l >= u.landStart) {
            const U = A === "error" ? f.crossOnset : f.checkOnset;
            u.goal += (1 - u.goal) * (1 - Math.exp(-U * Math.max(0, Math.min(o, l - u.landStart)))), A === "error" ? ee(u.spring, u.goal, f.crossStiffness, f.crossDamping, o) : ee(u.spring, u.goal, f.checkStiffness, f.checkDamping, o);
          }
          (l < u.landStart || !j(u.spring, 1) || u.goal < 0.9995) && (b = !0);
        } else !u.leaving && l < le(u.land) && (b = !0);
        l < le(u.hide) && (b = !0);
        const B = te(u, l);
        L[x] = Math.max(0, N * (1 - ne(u.hide, l)) * (1 - B) + B);
      }
      const C = l - g;
      return A === "error" && C > 0 ? (H.shake = C < 1 ? f.shakeAmp * Math.exp(-7.49 * C) * Math.sin(f.shakeFreq * C) : 0, C < 1 && (b = !0)) : (H.shake = A === "error" && Number.isFinite(g) ? 0 : null, A === "error" && C <= 0 && (b = !0)), b;
    }
  };
  return H;
}
const qe = "_root_13xzp_1", Ke = "_svg_13xzp_26", Ge = "_srOnly_13xzp_32", Y = {
  root: qe,
  svg: Ke,
  srOnly: Ge
}, He = Array.from({ length: p }, (e, n) => [5 + n % 7 * 10, 5 + Math.floor(n / 7) * 10]), fe = (e, n) => Math.round(e * 10 ** n) / 10 ** n;
function Xe({
  variant: e = "wave",
  state: n = "loading",
  progress: r,
  size: t = 48,
  accent: a,
  label: i = "Loading",
  successLabel: d = "Done",
  errorLabel: g = "Failed",
  decorative: M = !1,
  className: O,
  style: L
}) {
  const w = ge(), D = r === void 0 || Number.isNaN(r) ? void 0 : Math.min(1, Math.max(0, r)), P = { variant: e, state: n, progress: D, reduced: w }, V = J(null), G = J(null), R = J(() => {
  });
  ae(() => {
    const o = V.current, m = [...o.querySelectorAll("circle")], c = new Float64Array(p * 2).fill(NaN);
    let A = null, v = 0, S = !0;
    const I = (F) => {
      const b = G.current, C = b.frame(F);
      b.values.forEach((k, N) => {
        const u = fe(me(k), 2), B = fe(ve(k), 3);
        u !== c[N * 2] && m[N].setAttribute("r", String(c[N * 2] = u)), B !== c[N * 2 + 1] && m[N].setAttribute("fill-opacity", String(c[N * 2 + 1] = B));
      });
      const x = b.shake === null ? null : `translate(${b.shake.toFixed(2)} 0)`;
      return x !== A && (x === null ? o.removeAttribute("transform") : o.setAttribute("transform", x), A = x), C;
    }, q = (F) => {
      v = 0, I(F) && S && (v = requestAnimationFrame(q));
    };
    R.current = () => {
      !v && S && (v = requestAnimationFrame(q));
    }, G.current ??= Pe(P, performance.now()), I(performance.now()), R.current();
    const W = new IntersectionObserver(([F]) => {
      S = F.isIntersecting, S ? R.current() : v && (v = (cancelAnimationFrame(v), 0));
    });
    return W.observe(o.ownerSVGElement), () => {
      W.disconnect(), v && cancelAnimationFrame(v), R.current = () => {
      };
    };
  }, []), ae(() => {
    G.current.set(P, performance.now()), R.current();
  });
  const H = n !== "loading", s = n === "success" ? d : n === "error" ? g : "", l = M ? { "aria-hidden": !0 } : H ? { role: "img", "aria-label": s, "aria-busy": !1 } : {
    role: "progressbar",
    "aria-label": i,
    "aria-busy": !0,
    ...D === void 0 ? {} : { "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(D * 100) }
  };
  return /* @__PURE__ */ de(
    "span",
    {
      className: O ? `${Y.root} ${O}` : Y.root,
      "data-state": n,
      "data-variant": e,
      style: { width: t, height: t, ...a ? { "--dot-matrix-accent": a } : null, ...L },
      children: [
        /* @__PURE__ */ X("svg", { className: Y.svg, viewBox: "0 0 70 70", width: t, height: t, focusable: "false", ...l, children: /* @__PURE__ */ X("g", { ref: V, children: He.map(([o, m], c) => /* @__PURE__ */ X("circle", { cx: o, cy: m, r: "1.35", fillOpacity: "0.11" }, c)) }) }),
        M ? null : /* @__PURE__ */ X("span", { className: Y.srOnly, role: "status", "aria-live": "polite", children: s })
      ]
    }
  );
}
export {
  Xe as DotMatrixLoader
};
