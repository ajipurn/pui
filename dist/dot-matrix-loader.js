import "./dot-matrix-loader.css";
import { jsxs as me, jsx as X } from "react/jsx-runtime";
import { useRef as Q, useLayoutEffect as ae, useState as pe, useEffect as ve } from "react";
const L = 7, d = L * L, y = 3, Me = (e) => 1.35 + 1.95 * e, ye = (e) => Math.min(1, 0.11 + 0.89 * e), N = (e) => Math.floor(e / L), R = (e) => e % L, K = Array.from({ length: d }, (e, n) => Math.hypot(N(n) - y, R(n) - y)), ke = Array.from({ length: d }, (e, n) => Math.atan2(N(n) - y, R(n) - y)), se = Array.from({ length: d }, (e, n) => {
  const r = Math.atan2(R(n) - y, y - N(n));
  return r < 0 ? r + 2 * Math.PI : r;
}), Ae = Math.hypot(y, y), h = (e, n) => e * L + n;
function z(e) {
  const n = e, r = L - 1 - e, t = [];
  for (let a = n; a < r; a++) t.push(h(n, a));
  for (let a = n; a < r; a++) t.push(h(a, r));
  for (let a = r; a > n; a--) t.push(h(r, a));
  for (let a = r; a > n; a--) t.push(h(a, n));
  return t;
}
const Z = [z(0), z(1), z(2)], be = (e, n) => ((1 + Math.cos(e)) / 2) ** n, J = (e) => e < 0 ? 0 : e > 1 ? 1 : e, Se = [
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
const Oe = [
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
], Ee = (e) => y + 3.6 * Math.sin(2.3 * e);
function Ie(e, n) {
  const r = Ee(e), t = oe[Math.floor(e * 12) % oe.length];
  for (let a = 0; a < d; a++) {
    const l = Math.abs(r - N(a));
    n[a] = l >= 1 ? 0 : (1 - l) ** 1.21 * t[R(a)];
  }
}
function he(e, n, r) {
  switch (e) {
    case "wave":
      for (let t = 0; t < d; t++) r[t] = ((1 + Math.sin(3.1 * n - 0.66 * R(t) - 0.4 * N(t))) / 2) ** 3;
      return;
    case "spiral":
      for (let t = 0; t < d; t++) r[t] = be(3.6 * n - 2 * ke[t] + 1.25 * K[t], 3.2);
      r[h(y, y)] = 0.45 + 0.35 * Math.sin(3.6 * n);
      return;
    case "rain":
      for (let t = 0; t < d; t++) {
        const [a, l, g] = Se[R(t)];
        let m = ((n * a + g) % l + l) % l - N(t);
        m > l - 1 && (m -= l), r[t] = xe(m);
      }
      return;
    case "ripple": {
      const t = n * 3.1 % 2.6;
      for (let a = 0; a < d; a++) {
        let l = 0;
        for (const g of [t - 0.35, t + 2.25]) l += Math.max(0, 1 - Math.max(0, g) / 5.2) * Math.exp(-(((g - K[a]) / 0.6) ** 2));
        r[a] = Math.min(1, l);
      }
      return;
    }
    case "snake":
      r.fill(0), Oe.forEach(({ speed: t, dir: a, tail: l }, g) => {
        const m = Z[g], M = Math.floor(n * t);
        for (let O = 0; O < l; O++) {
          const T = (a * (M - O) % m.length + m.length) % m.length;
          r[m[T]] = (1 - O / l) ** 0.9;
        }
      }), r[h(y, y)] = 0.45 + 0.15 * Math.sin(4 * n);
      return;
    case "scan":
      Ie(n, r);
      return;
  }
}
function Ne(e) {
  const n = Array.from({ length: d }, (t, a) => a), r = (t) => n.sort((a, l) => {
    const g = t(a), m = t(l);
    for (let M = 0; M < g.length; M++) if (Math.abs(g[M] - m[M]) > 1e-9) return g[M] - m[M];
    return 0;
  });
  switch (e) {
    case "wave":
      return r((t) => [R(t) + 0.45 * N(t)]);
    case "spiral":
      return r((t) => [K[t] === 0 ? -1 : se[t], K[t]]);
    case "rain":
      return Re.flatMap((t, a) => t.map((l) => h(L - 1 - a, l)));
    case "ripple":
      return r((t) => [K[t], se[t]]);
    case "snake":
      return [...Z[0], ...Z[1], ...Z[2], h(y, y)];
    case "scan":
      return r((t) => [N(t), N(t) % 2 ? -R(t) : R(t)]);
  }
}
const Re = [
  [4, 6, 0, 1, 5, 3, 2],
  [4, 5, 1, 0, 6, 2, 3],
  [0, 3, 5, 2, 4, 1, 6],
  [4, 1, 5, 2, 3, 6, 0],
  [3, 5, 6, 2, 0, 4, 1],
  [1, 2, 0, 4, 6, 3, 5],
  [6, 3, 2, 1, 4, 5, 0]
], De = ["wave", "spiral", "rain", "ripple", "snake", "scan"], _e = new Map(
  De.map((e) => {
    const n = new Int16Array(d);
    return Ne(e).forEach((r, t) => n[r] = t), [e, n];
  })
), Ce = [h(3, 0), h(4, 1), h(5, 2), h(4, 3), h(3, 4), h(2, 5), h(1, 6)], Fe = [h(1, 1), h(2, 2), h(3, 3), h(4, 4), h(5, 5), h(1, 5), h(2, 4), h(4, 2), h(5, 1)], de = (e) => {
  const n = new Int16Array(d).fill(-1);
  return e.forEach((r, t) => n[r] = t), n;
}, Le = de(Ce), Te = de(Fe), qe = 1.35, we = {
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
function Pe(e, n) {
  const r = we[e];
  r ? n.set(r) : he(e, qe, n);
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
  const t = J(r / e.dur);
  return e.from + (e.to - e.from) * (1 - Math.cos(Math.PI * t)) / 2;
}
const ce = (e) => e.start + e.dur;
function $(e, n, r, t, a) {
  e.from = ne(e, a), e.to = n, e.start = r, e.quick = t, e.dur = t ? 8 / f.reducedRate : f.fadeTime;
}
function ie(e, n, r, t) {
  const a = e.x - n, l = Math.exp(-r * t), g = e.v + r * a;
  e.x = n + (a + g * t) * l, e.v = (e.v - r * g * t) * l;
}
function ee(e, n, r, t, a) {
  const l = Math.max(1, Math.round(a * 2e3)), g = a / l;
  for (let m = 0; m < l; m++)
    e.v += (-r * (e.x - n) - t * e.v) * g, e.x += e.v * g;
}
function le(e, n, r, t) {
  e.x = n + (e.x - n) * Math.exp(-20 * t), e.v = 0;
}
const j = (e, n) => Math.abs(e.x - n) < 5e-4 && Math.abs(e.v) < 5e-3;
function te(e, n) {
  return e.landing || e.leaving ? e.spring.x : ne(e.land, n);
}
function Ke(e, n) {
  let r = e, t = n / 1e3, a = t;
  const l = (s) => a + Math.min(0.064, Math.max(0, s / 1e3 - t));
  let g = a, m = 1 / 0;
  const M = new Float64Array(d), O = new Float64Array(d), T = new Float64Array(d), q = { x: 0, v: 0 }, D = { x: 0, v: 0 }, w = Array.from({ length: d }, () => ({
    hide: { from: 0, to: 0, start: 0, dur: 1 },
    landing: !1,
    leaving: !1,
    land: { from: 0, to: 0, start: 0, dur: 1 },
    goal: 0,
    spring: { x: 0, v: 0 },
    landStart: 0,
    leaveAt: 1 / 0
  }));
  function V(s, c, o) {
    const p = s === "error" ? Te : Le;
    w.forEach((i, A) => {
      const v = p[A] >= 0, S = o ? c : c + (v ? f.resolveDelay + f.strokeStep * p[A] : f.fadeSpread * K[A] / Ae);
      $(i.hide, 1, S, o, c);
      const E = te(i, c);
      i.leaveAt = 1 / 0, v && !o ? (i.landing || (i.spring = { x: E, v: i.leaving ? i.spring.v : 0 }, i.goal = E, i.landing = !0, i.leaving = !1), i.landStart = S) : i.landing && !o ? i.leaveAt = S : (!i.leaving || o) && (i.landing = !1, i.leaving = !1, i.land = { from: E, to: E, start: c, dur: 1 }, $(i.land, v ? 1 : 0, S, o, c));
    });
  }
  function G(s, c) {
    w.forEach((o) => {
      _(o, s, c), $(o.hide, 0, s, c, s);
    });
  }
  function _(s, c, o) {
    const p = te(s, c);
    s.leaveAt = 1 / 0, o ? (s.landing = !1, s.leaving = !1, s.land = { from: p, to: p, start: c, dur: 1 }, $(s.land, 0, c, !0, c)) : (s.spring = { x: p, v: s.landing || s.leaving ? s.spring.v : 0 }, s.landing = !1, s.leaving = !0);
  }
  const H = {
    values: T,
    shake: null,
    set(s, c) {
      const o = r;
      r = s;
      const p = l(c);
      s.state === o.state && s.variant === o.variant && s.reduced === o.reduced || (g = p, !(s.state === o.state && s.reduced === o.reduced) && (s.state === "loading" ? G(p, s.reduced) : V(s.state, p, s.reduced), m = s.state === "error" && !s.reduced ? p + f.shakeDelay : 1 / 0));
    },
    frame(s) {
      const c = l(s), o = c - a;
      a = c, t = s / 1e3;
      const p = c - g, { variant: i, state: A, progress: v, reduced: S } = r;
      let E = 1;
      if (S)
        Pe(i, M), E = 1 - f.breathDepth * (1 - Math.cos(2 * Math.PI * p / f.breathPeriod));
      else if (he(i, p, M), i === "scan") {
        const b = Math.exp(-4.19 * o);
        for (let k = 0; k < d; k++) M[k] = O[k] = Math.max(M[k], O[k] * b);
      }
      const P = v !== void 0;
      S ? (le(q, P ? 1 : 0, f.reducedRate, o), le(D, (v ?? 0) * d, f.reducedRate, o)) : (ie(q, P ? 1 : 0, f.blendOmega, o), ie(D, (v ?? 0) * d, f.progressOmega, o));
      const W = _e.get(i), C = J(q.x);
      let x = A === "loading" || !j(q, P ? 1 : 0) || !j(D, (v ?? 0) * d);
      for (let b = 0; b < d; b++) {
        const k = M[b];
        let I = k;
        if (C > 0) {
          const B = D.x - W[b], re = J(B), ge = f.leadGain * Math.exp(-(((B - f.leadCenter) / f.leadWidth) ** 2)) * J(B * 4);
          I = k + (f.fillLevel * re + ge + (1 - re) * f.trace * k - k) * C;
        }
        I *= E;
        const u = w[b];
        if (u.landing && c >= u.leaveAt && _(u, c, !1), u.leaving && (ee(u.spring, 0, f.releaseStiffness, f.releaseDamping, o), j(u.spring, 0) || (x = !0)), u.landing) {
          if (c >= u.landStart) {
            const B = A === "error" ? f.crossOnset : f.checkOnset;
            u.goal += (1 - u.goal) * (1 - Math.exp(-B * Math.max(0, Math.min(o, c - u.landStart)))), A === "error" ? ee(u.spring, u.goal, f.crossStiffness, f.crossDamping, o) : ee(u.spring, u.goal, f.checkStiffness, f.checkDamping, o);
          }
          (c < u.landStart || !j(u.spring, 1) || u.goal < 0.9995) && (x = !0);
        } else !u.leaving && c < ce(u.land) && (x = !0);
        c < ce(u.hide) && (x = !0);
        const U = te(u, c);
        T[b] = Math.max(0, I * (1 - ne(u.hide, c)) * (1 - U) + U);
      }
      const F = c - m;
      return A === "error" && F > 0 ? (H.shake = F < 1 ? f.shakeAmp * Math.exp(-7.49 * F) * Math.sin(f.shakeFreq * F) : 0, F < 1 && (x = !0)) : (H.shake = A === "error" && Number.isFinite(m) ? 0 : null, A === "error" && F <= 0 && (x = !0)), x;
    }
  };
  return H;
}
const Ge = "_root_1vob2_1", He = "_svg_1vob2_33", Ue = "_srOnly_1vob2_39", Y = {
  root: Ge,
  svg: He,
  srOnly: Ue
}, fe = "(prefers-reduced-motion: reduce)";
function Be() {
  const [e, n] = pe(() => typeof matchMedia == "function" && matchMedia(fe).matches);
  return ve(() => {
    const r = matchMedia(fe), t = () => n(r.matches);
    return t(), r.addEventListener("change", t), () => r.removeEventListener("change", t);
  }, []), e;
}
const Ve = Array.from({ length: d }, (e, n) => [5 + n % 7 * 10, 5 + Math.floor(n / 7) * 10]), ue = (e, n) => Math.round(e * 10 ** n) / 10 ** n;
function $e({
  variant: e = "wave",
  state: n = "loading",
  progress: r,
  size: t = 48,
  accent: a,
  label: l = "Loading",
  successLabel: g = "Done",
  errorLabel: m = "Failed",
  decorative: M = !1,
  className: O,
  style: T
}) {
  const q = Be(), D = r === void 0 || Number.isNaN(r) ? void 0 : Math.min(1, Math.max(0, r)), w = { variant: e, state: n, progress: D, reduced: q }, V = Q(null), G = Q(null), _ = Q(() => {
  });
  ae(() => {
    const o = V.current, p = [...o.querySelectorAll("circle")], i = new Float64Array(d * 2).fill(NaN);
    let A = null, v = 0, S = !0;
    const E = (C) => {
      const x = G.current, F = x.frame(C);
      x.values.forEach((k, I) => {
        const u = ue(Me(k), 2), U = ue(ye(k), 3);
        u !== i[I * 2] && p[I].setAttribute("r", String(i[I * 2] = u)), U !== i[I * 2 + 1] && p[I].setAttribute("fill-opacity", String(i[I * 2 + 1] = U));
      });
      const b = x.shake === null ? null : `translate(${x.shake.toFixed(2)} 0)`;
      return b !== A && (b === null ? o.removeAttribute("transform") : o.setAttribute("transform", b), A = b), F;
    }, P = (C) => {
      v = 0, E(C) && S && (v = requestAnimationFrame(P));
    };
    _.current = () => {
      !v && S && (v = requestAnimationFrame(P));
    }, G.current ??= Ke(w, performance.now()), E(performance.now()), _.current();
    const W = new IntersectionObserver(([C]) => {
      S = C.isIntersecting, S ? _.current() : v && (v = (cancelAnimationFrame(v), 0));
    });
    return W.observe(o.ownerSVGElement), () => {
      W.disconnect(), v && cancelAnimationFrame(v), _.current = () => {
      };
    };
  }, []), ae(() => {
    G.current.set(w, performance.now()), _.current();
  });
  const H = n !== "loading", s = n === "success" ? g : n === "error" ? m : "", c = M ? { "aria-hidden": !0 } : H ? { role: "img", "aria-label": s, "aria-busy": !1 } : {
    role: "progressbar",
    "aria-label": l,
    "aria-busy": !0,
    ...D === void 0 ? {} : { "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(D * 100) }
  };
  return /* @__PURE__ */ me(
    "span",
    {
      className: O ? `${Y.root} ${O}` : Y.root,
      "data-state": n,
      "data-variant": e,
      style: { width: t, height: t, ...a ? { "--dot-matrix-accent": a } : null, ...T },
      children: [
        /* @__PURE__ */ X("svg", { className: Y.svg, viewBox: "0 0 70 70", width: t, height: t, focusable: "false", ...c, children: /* @__PURE__ */ X("g", { ref: V, children: Ve.map(([o, p], i) => /* @__PURE__ */ X("circle", { cx: o, cy: p, r: "1.35", fillOpacity: "0.11" }, i)) }) }),
        M ? null : /* @__PURE__ */ X("span", { className: Y.srOnly, role: "status", "aria-live": "polite", children: s })
      ]
    }
  );
}
export {
  $e as DotMatrixLoader
};
