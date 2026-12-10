import "./ghost-mascot.css";
import { jsxs as N, jsx as b, Fragment as dt } from "react/jsx-runtime";
import { useState as K, useEffect as Z, useId as yt, useRef as C, useLayoutEffect as at } from "react";
const O = {
  y: 0,
  bob: 3,
  float: 0.6,
  tilt: 0,
  sway: 1.3,
  scale: 1,
  ripple: 1,
  hem: 2.4,
  width: 30.8,
  opacity: 1,
  ground: 0.86,
  lookX: 0,
  lookY: 0,
  glance: 0,
  spring: 12,
  spread: 1,
  eyeW: 1,
  lidOuter: 1,
  lidInner: 1,
  lower: 1,
  slant: 0,
  lift: 0,
  blink: 1,
  swirl: 0,
  sparkle: 0,
  pen: 0,
  x: 0
}, ft = {
  idle: { ...O, glance: 1 },
  listening: {
    ...O,
    y: 1.5,
    bob: 1.8,
    float: 0.72,
    tilt: -4,
    sway: 0.52,
    scale: 1.05,
    ripple: 1.4,
    hem: 1.68,
    width: 31,
    lookY: 0.32,
    spring: 15,
    spread: 1.06,
    eyeW: 1.2,
    lidOuter: 1.271,
    lidInner: 1.271,
    lower: 1.2725,
    blink: 0.7
  },
  thinking: {
    ...O,
    y: -2,
    bob: 3.4,
    float: 0.44,
    tilt: 3,
    sway: 1.56,
    ripple: 0.72,
    hem: 2.48,
    width: 30.2,
    opacity: 0.56,
    ground: 0.652,
    lookX: 1.705,
    lookY: -2.7,
    spring: 7.5,
    eyeW: 0.96,
    lidOuter: 0.948,
    lidInner: 0.948,
    lower: 0.948,
    blink: 0.35,
    swirl: 1
  },
  writing: {
    ...O,
    y: 1,
    bob: 1.5,
    float: 0.76,
    tilt: 4,
    sway: 0.454,
    ripple: 1.7,
    hem: 1.84,
    spring: 18,
    blink: 0.5,
    pen: 1
  },
  done: {
    ...O,
    y: -2.5,
    bob: 2.6,
    float: 0.72,
    tilt: -2,
    sway: 0.78,
    ripple: 1.4,
    hem: 2.4,
    width: 31,
    spring: 13,
    spread: 1.04,
    eyeW: 1.12,
    lidOuter: 1.215,
    lidInner: 1.215,
    lower: -0.45,
    lift: 0.3,
    blink: 0,
    sparkle: 1
  },
  error: {
    ...O,
    y: 3.5,
    bob: 1.1,
    float: 0.48,
    sway: 0.39,
    ripple: 0.52,
    hem: 1.04,
    width: 29.4,
    lookY: 1.5,
    spring: 10,
    eyeW: 0.96,
    lidOuter: 0.114,
    lidInner: 0.3607,
    lower: 0.948,
    slant: 0.1993,
    lift: 0.112,
    blink: 0.5
  }
}, mt = Object.keys(O), gt = {
  full: { compact: !1, viewBox: "0 0 120 120", eyeW: 3.7, eyeH: 5.3 * 4 / 3, eyeSpread: 10, markScale: 1, swirlWidth: 2.3, lineWidth: 2.3 },
  compact: { compact: !0, viewBox: "8 7 104 104", eyeW: 5, eyeH: 6.9 * 4 / 3, eyeSpread: 11.6, markScale: 1.2, swirlWidth: 3.8 / 1.2, lineWidth: 3.6 }
}, n = (t) => {
  const e = Math.round(t * 100) / 100;
  return Object.is(e, -0) ? "0" : String(e);
}, H = 2 * Math.PI / 37, X = 2 * Math.PI / 21, R = 2.8, V = 8;
function bt({ width: t, base: e, hem: o, theta: s }) {
  const i = 0.8 * Math.sin(0.43 * s + 0.8 * Math.PI), h = 60 + 0.6 * i, r = 60 + i, a = 2.526 + 0.43 * s, l = -0.9425 - s, d = o / 4, f = (L) => e + d * Math.sin(H * (L - r) + a) + o * Math.sin(X * (L - r) + l), u = (L) => d * H * Math.cos(H * (L - r) + a) + o * X * Math.cos(X * (L - r) + l), y = h + t, w = h - t, k = f(y), g = f(w), I = (2 * t - 2 * R) / V;
  let x = `M32 46C32 30.54 44.54 18 60 18C75.46 18 88 30.54 88 46C88 61 ${n(y)} ${n(k - R - 14.2)} ${n(y)} ${n(k - R)}`, $ = y - R, A = f($), m = u($);
  x += `Q${n(y)} ${n(k)} ${n($)} ${n(A)}`;
  for (let L = 0; L < V; L++) {
    const c = $ - I, v = f(c), _ = u(c);
    x += `C${n($ - I / 3)} ${n(A - m * I / 3)} ${n(c + I / 3)} ${n(v + _ * I / 3)} ${n(c)} ${n(v)}`, $ = c, A = v, m = _;
  }
  return x += `Q${n(w)} ${n(g)} ${n(w)} ${n(g - R)}C${n(w)} ${n(g - R - 14.2)} 32 61 32 46Z`, x;
}
function tt({ cx: t, cy: e, w: o, outer: s, inner: i, lower: h, slant: r }, a) {
  const l = t - o, d = t + o, f = a ? e + r : e - r, u = a ? e - r : e + r, y = a ? s : i, w = a ? i : s;
  return `M${n(l)} ${n(f)}C${n(l)} ${n(f - y)} ${n(d)} ${n(u - w)} ${n(d)} ${n(u)}C${n(d)} ${n(u + h)} ${n(l)} ${n(f + h)} ${n(l)} ${n(f)}Z`;
}
function wt(t) {
  if (t <= 0) return 0;
  if (t < 0.059) return Math.sin(Math.PI / 2 * (t / 0.059));
  const e = (t - 0.059) / 0.098;
  return e >= 1 ? 0 : Math.cos(Math.PI / 2 * e);
}
const ct = 2.3, E = 77, T = 29, D = [
  [77, 85.7],
  [88.02, 96.14],
  [98.46, 106]
], Lt = 0.522, F = (t) => 107 - 1.5 * Math.sin(1.1 * (t - E)) + 0.45 * Math.sin(2.2 * (t - E) - 2.0435);
function Mt(t) {
  for (let e = 0; e < D.length - 1; e++) {
    const o = D[e][1], s = D[e + 1][0];
    if (t > o && t < s) return 1.8 * Math.sin(Math.PI * (t - o) / (s - o));
  }
  return 0;
}
const lt = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, j = (t) => t <= 0 ? 0 : t >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * t);
function et(t) {
  const e = (t % 1 + 1) % 1 * ct;
  if (e < 1.42) {
    const h = e / 1.42, r = h + 43e-4 * Math.sin(Math.PI * h) - 0.0389 * Math.sin(2 * Math.PI * h) + 7e-4 * Math.sin(3 * Math.PI * h) - 35e-4 * Math.sin(4 * Math.PI * h), a = E + T * r;
    return { x: a, y: F(a) - Mt(a), from: E, to: a, progress: r };
  }
  if (e < 1.6) return { x: 106, y: F(106), from: E, to: 106, progress: 1 };
  const o = lt((e - 1.6) / 0.7), s = 106 - T * o, i = 105.91 + 0.69 * o - 3.4 * Math.sin(Math.PI * o);
  return { x: s, y: i, from: E + T * j((e - 1.6) / 0.575), to: 106, progress: 1 - o };
}
const nt = { x: 99.15, y: F(99.15), from: E, to: 99.15, progress: (99.15 - E) / T };
function kt(t, e) {
  let o = "";
  for (const [s, i] of D) {
    const h = Math.max(s, t), r = Math.min(i, e);
    if (r <= h || e < s) continue;
    const a = Math.max(1, Math.ceil((r - h) / Lt));
    for (let l = 0; l <= a; l++) {
      const d = h + (r - h) * l / a;
      o += `${l ? "L" : "M"}${n(d)} ${n(F(d))}`;
    }
  }
  return o || "M0 0";
}
const xt = (t) => -8.5 + 3 * t, $t = (t) => 0.08 * (t.x - 69), _t = (t) => 0.132 * (t.y - 89), ht = 1.7;
function It(t) {
  const e = (t % 1 + 1) % 1 * ht, o = j((e + 0.016) / 1.02), s = j((e - 0.53) / 1.02), i = Math.max(0, o - s);
  return { length: i, tail: s, alpha: Math.min(1, Math.max(0, (i - 4e-3) / 0.046)) };
}
const vt = { length: 0.73, tail: 0.21, alpha: 1 }, St = "M0 -6.2L0.92 -6.05L1.8 -5.76L2.61 -5.35L3.34 -4.83L3.98 -4.21L4.5 -3.51L4.91 -2.75L5.19 -1.95L5.34 -1.13L5.37 -0.3L5.27 0.5L5.06 1.27L4.73 1.99L4.31 2.64L3.8 3.21L3.21 3.68L2.58 4.05L1.9 4.32L1.21 4.48L0.51 4.53L-0.18 4.47L-0.83 4.31L-1.45 4.06L-2 3.72L-2.49 3.31L-2.91 2.84L-3.23 2.32L-3.47 1.77L-3.62 1.2L-3.68 0.63L-3.65 0.06L-3.54 -0.48L-3.35 -0.98L-3.09 -1.44L-2.76 -1.85L-2.39 -2.19L-1.98 -2.46L-1.55 -2.66L-1.1 -2.79L-0.65 -2.84L-0.21 -2.82L0.22 -2.74L0.61 -2.6L0.96 -2.4L1.27 -2.16L1.53 -1.88L1.74 -1.57L1.88 -1.24L1.98 -0.91L2.01 -0.58L1.99 -0.26L1.93 0.04L1.82 0.32L1.67 0.56L1.49 0.77L1.29 0.94", At = "M0 -1C.1 -.28 .28 -.1 1 0C.28 .1 .1 .28 0 1C-.1 .28 -.28 .1 -1 0C-.28 -.1 -.1 -.28 0 -1Z", Pt = lt, Et = 0.8755;
function pt(t) {
  const { pose: e, clock: o, drawing: s } = t, i = o.float, h = Math.sin(i), r = Math.cos(i), a = e.bob * h, l = e.x + t.wobble.x, d = e.y + a, f = e.tilt - e.sway * Math.sin(i / 2) + t.wobble.tilt, u = e.scale + 3e-3 * e.bob * r, y = e.scale - 46e-4 * e.bob * r, w = bt({ width: e.width + 11 / 30 * e.bob * r, base: 90 - 0.5 * e.bob * r, hem: e.hem, theta: o.ripple }), k = 1 - Et * e.blink * t.lid, g = (c) => ({
    cx: c,
    cy: 50 + t.gaze.y + e.lift * s.eyeH,
    w: s.eyeW * e.eyeW,
    outer: s.eyeH * e.lidOuter * k,
    inner: s.eyeH * e.lidInner * k,
    lower: s.eyeH * e.lower * k,
    slant: s.eyeH * e.slant
  }), I = s.eyeSpread * e.spread, x = t.still ? 0 : o.time, $ = [0.95 + 0.05 * Math.cos(1.4 * Math.PI * x), 0.95 + 0.05 * Math.cos(1.4 * Math.PI * x + 2.48)], A = -30 * (1 - t.pop[0]), m = (0.55 + 0.45 * e.sparkle) * s.markScale, L = (c, v, _) => ({
    transform: `${_} rotate(${n(12 * Math.sin(0.4 * Math.PI * x + c) + A)}) scale(${n(v * m * $[c] * t.pop[c])})`,
    opacity: n(e.sparkle)
  });
  return {
    group: `translate(${n(l)} ${n(d)}) rotate(${n(f)} 60 58) translate(60 46) scale(${n(u)} ${n(y)}) translate(-60 -46)`,
    opacity: n(e.opacity),
    sheet: w,
    eyes: [tt(g(60 - I + t.gaze.x), !0), tt(g(60 + I + t.gaze.x), !1)],
    ground: { transform: `translate(${n(60 + 0.8 * l)} 112) scale(${n(1 + 0.0147 * a)} 1)`, opacity: n(e.ground * (1 + 0.0477 * a)) },
    swirl: {
      transform: `translate(90 21) rotate(${n(40 * x % 360)}) scale(${n(s.markScale)})`,
      dash: `${n(t.swirl.length)} 3`,
      offset: n(-t.swirl.tail),
      opacity: n(e.swirl * t.swirl.alpha)
    },
    stars: [L(0, 6.6, "translate(91 22)"), L(1, 3.3, "translate(100.5 35.5)")],
    pen: { transform: `translate(${n(t.pen.x)} ${n(t.pen.y)})`, opacity: n(e.pen) },
    line: { d: kt(t.pen.from, t.pen.to), opacity: n(e.pen) }
  };
}
function q(t, e) {
  const o = ft[t];
  return t !== "writing" ? o : { ...o, x: xt(e.progress), lookX: $t(e), lookY: _t(e) };
}
function st(t, e) {
  const o = q(t, nt);
  return pt({
    pose: o,
    clock: { time: 0, float: 0, ripple: 0 },
    drawing: e,
    gaze: { x: o.lookX, y: o.lookY },
    lid: 0,
    pen: nt,
    swirl: vt,
    wobble: { tilt: 0, x: 0 },
    pop: [1, 1],
    still: !0
  });
}
const ot = "(prefers-reduced-motion: reduce)";
function Wt() {
  const [t, e] = K(() => typeof matchMedia == "function" && matchMedia(ot).matches);
  return Z(() => {
    const o = matchMedia(ot), s = () => e(o.matches);
    return s(), o.addEventListener("change", s), () => o.removeEventListener("change", s);
  }, []), t;
}
const Ot = "_root_10w4r_5", Ct = "_svg_10w4r_48", Nt = "_ground_10w4r_53", Rt = "_line_10w4r_57", Yt = "_shade_10w4r_65", zt = "_body_10w4r_69", Bt = "_outline_10w4r_73", Gt = "_eye_10w4r_80", Tt = "_swirl_10w4r_84", Dt = "_mark_10w4r_91", Ft = "_pen_10w4r_95", Ht = "_srOnly_10w4r_101", M = {
  root: Ot,
  svg: Ct,
  ground: Nt,
  line: Rt,
  shade: Yt,
  body: zt,
  outline: Bt,
  eye: Gt,
  swirl: Tt,
  mark: Dt,
  pen: Ft,
  srOnly: Ht
}, Y = [
  ["idle", 3900],
  ["listening", 2200],
  ["thinking", 2600],
  ["writing", 3600],
  ["done", 2300],
  ["idle", 1600],
  ["thinking", 1700],
  ["error", 2100]
], Xt = 0.4, jt = 56, z = (t, e) => t + Math.random() * (e - t), it = (t) => t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3;
function qt(t) {
  return t <= 0 ? 0 : (1 - Math.exp(-t / 0.035)) * Math.exp(-t / 0.24) * Math.sin(2 * Math.PI * t / 0.476);
}
function rt(t, e) {
  t.group?.setAttribute("transform", e.group), t.fade?.setAttribute("opacity", e.opacity);
  for (const o of t.shapes) o?.setAttribute("d", e.sheet);
  t.eyes[0]?.setAttribute("d", e.eyes[0]), t.eyes[1]?.setAttribute("d", e.eyes[1]), t.ground && (t.ground.setAttribute("transform", e.ground.transform), t.ground.setAttribute("opacity", e.ground.opacity)), t.line && (t.line.setAttribute("d", e.line.d), t.line.setAttribute("opacity", e.line.opacity)), t.pen && (t.pen.setAttribute("transform", e.pen.transform), t.pen.setAttribute("opacity", e.pen.opacity)), t.swirl && (t.swirl.setAttribute("transform", e.swirl.transform), t.swirl.setAttribute("stroke-dasharray", e.swirl.dash), t.swirl.setAttribute("stroke-dashoffset", e.swirl.offset), t.swirl.setAttribute("opacity", e.swirl.opacity)), e.stars.forEach((o, s) => {
    t.stars[s]?.setAttribute("transform", o.transform), t.stars[s]?.setAttribute("opacity", o.opacity);
  });
}
class Kt {
  time = 0;
  float = 0;
  ripple = 0;
  status;
  pose;
  from;
  changedAt = -1 / 0;
  gaze;
  velocity = { x: 0, y: 0 };
  glance = { x: 0, y: 0 };
  nextGlance = z(1, 2.5);
  blinkStart = -1 / 0;
  nextBlink = z(1.5, 4);
  wobbleStart = -1 / 0;
  popStart = -1 / 0;
  constructor(e) {
    this.status = e, this.pose = q(e, et(0)), this.from = this.pose, this.gaze = { x: this.pose.lookX, y: this.pose.lookY };
  }
  setStatus(e) {
    e !== this.status && (this.from = { ...this.pose }, this.changedAt = this.time, e === "error" && (this.wobbleStart = this.time), e === "done" && (this.popStart = this.time), this.status = e);
  }
  frame(e, o) {
    const s = Math.min(e, 0.064);
    this.time += s, this.float += Math.PI * this.pose.float * s, this.ripple += Math.PI * this.pose.ripple * s;
    const i = this.time, h = et(i / ct), r = q(this.status, h), a = Pt((i - this.changedAt) / Xt), l = { ...r };
    if (a < 1) for (const u of mt) l[u] = this.from[u] + (r[u] - this.from[u]) * a;
    if (this.pose = l, i >= this.nextGlance) {
      const u = z(0, 2 * Math.PI), y = Math.sqrt(Math.random());
      this.glance = { x: 2.4 * y * Math.cos(u), y: 1.2 * y * Math.sin(u) }, this.nextGlance = i + z(2, 3);
    }
    this.springGaze(s, l.lookX + l.glance * this.glance.x, l.lookY + l.glance * this.glance.y, l.spring), i >= this.nextBlink && (this.blinkStart = i, this.nextBlink = i + (Math.random() < 0.15 ? 1 / 3 : z(2.5, 5.2)));
    const d = i - this.wobbleStart < 2 ? qt(i - this.wobbleStart) : 0, f = i - this.popStart;
    return pt({
      pose: l,
      clock: { time: i, float: this.float, ripple: this.ripple },
      drawing: o,
      gaze: this.gaze,
      lid: wt(i - this.blinkStart),
      pen: h,
      swirl: It(i / ht),
      wobble: { tilt: 8.84 * d, x: 1.59 * d },
      pop: [it(f / 0.32), it((f - 0.07) / 0.32)],
      still: !1
    });
  }
  /** Eyes ride a critically damped spring, stepped at 240 Hz so the motion is frame rate independent. */
  springGaze(e, o, s, i) {
    const h = 0.004166666666666667;
    for (let r = e; r > 1e-9; r -= h) {
      const a = Math.min(h, r);
      this.velocity.x += (i * i * (o - this.gaze.x) - 2 * i * this.velocity.x) * a, this.velocity.y += (i * i * (s - this.gaze.y) - 2 * i * this.velocity.y) * a, this.gaze.x += this.velocity.x * a, this.gaze.y += this.velocity.y * a;
    }
  }
}
function Zt(t, e, o) {
  const [s, i] = K(t ?? Y[0][0]);
  t !== void 0 && t !== s && i(t);
  const h = t ?? s, r = C(0), a = C(0), l = C(t !== void 0), d = C(o);
  return d.current = o, at(() => {
    a.current = performance.now();
  }, [h]), Z(() => {
    if (t !== void 0) {
      l.current = !0;
      return;
    }
    if (l.current && (l.current = !1, r.current = Math.max(0, Y.findIndex(([y]) => y === s))), e) return;
    const f = Math.max(0, Y[r.current][1] - (performance.now() - a.current)), u = setTimeout(() => {
      r.current = (r.current + 1) % Y.length;
      const y = Y[r.current][0];
      i(y), d.current?.(y);
    }, f);
    return () => clearTimeout(u);
  }, [t, s, e]), h;
}
function Jt({
  status: t,
  size: e = 96,
  tone: o = "accent",
  color: s,
  eyeColor: i,
  ground: h = !0,
  paused: r = !1,
  name: a = "Assistant",
  label: l,
  announce: d = !1,
  onStatusChange: f,
  className: u,
  style: y
}) {
  const w = Zt(t, r, f), k = Wt(), g = gt[e < jt ? "compact" : "full"], I = h && !g.compact, x = `ghost-clip-${yt().replace(/[^a-zA-Z0-9_-]/g, "")}`, $ = l ?? `${a}, ${w}`, A = C(null), m = C({ group: null, fade: null, shapes: [], eyes: [], ground: null, line: null, pen: null, swirl: null, stars: [] }), L = C(null);
  L.current ??= new Kt(w);
  const [c] = K(() => st(w, g)), v = (p) => (W) => {
    W ? m.current.shapes[p] = W : delete m.current.shapes[p];
  };
  at(() => {
    L.current.setStatus(w), k && rt(m.current, st(w, g));
  }, [w, k, g]), Z(() => {
    if (k || r) return;
    const p = A.current, W = L.current;
    let S = 0, B = 0, Q = !0;
    const U = (P) => {
      const ut = B ? (P - B) / 1e3 : 0;
      B = P, rt(m.current, W.frame(ut, g)), S = requestAnimationFrame(U);
    }, G = () => {
      const P = Q && document.visibilityState === "visible";
      P && !S ? (B = 0, S = requestAnimationFrame(U)) : !P && S && (cancelAnimationFrame(S), S = 0);
    }, J = new IntersectionObserver((P) => {
      Q = P[P.length - 1].isIntersecting, G();
    });
    return p && J.observe(p), document.addEventListener("visibilitychange", G), G(), () => {
      cancelAnimationFrame(S), J.disconnect(), document.removeEventListener("visibilitychange", G);
    };
  }, [k, r, g]);
  const _ = {};
  return s && (_["--ghost-body"] = s, _["--ghost-mark"] = s, _["--ghost-eye"] = `color-mix(in oklab, ${s} 30%, black)`, _["--ghost-shade"] = `color-mix(in oklab, ${s} 84%, black)`), i && (_["--ghost-eye"] = i), /* @__PURE__ */ N(
    "span",
    {
      ref: A,
      className: u ? `${M.root} ${u}` : M.root,
      "data-tone": o,
      "data-status": w,
      style: { width: e, height: e, ..._, ...y },
      children: [
        /* @__PURE__ */ N("svg", { className: M.svg, viewBox: g.viewBox, width: e, height: e, role: "img", "aria-label": $, focusable: "false", children: [
          /* @__PURE__ */ b("defs", { children: /* @__PURE__ */ b("clipPath", { id: x, children: /* @__PURE__ */ b("path", { ref: v(0), d: c.sheet }) }) }),
          I && /* @__PURE__ */ b(
            "ellipse",
            {
              ref: (p) => {
                m.current.ground = p;
              },
              className: M.ground,
              cx: "0",
              cy: "0",
              rx: "23",
              ry: "3.1",
              transform: c.ground.transform,
              opacity: c.ground.opacity
            }
          ),
          /* @__PURE__ */ b("path", { ref: (p) => {
            m.current.line = p;
          }, className: M.line, d: c.line.d, opacity: c.line.opacity, strokeWidth: g.lineWidth }),
          /* @__PURE__ */ N("g", { ref: (p) => {
            m.current.group = p;
          }, transform: c.group, children: [
            /* @__PURE__ */ N("g", { ref: (p) => {
              m.current.fade = p;
            }, opacity: c.opacity, children: [
              /* @__PURE__ */ N("g", { clipPath: `url(#${x})`, children: [
                /* @__PURE__ */ b("path", { ref: v(1), className: M.shade, d: c.sheet }),
                /* @__PURE__ */ b("path", { ref: v(2), className: M.body, d: c.sheet, transform: "translate(-1.8 -3)" })
              ] }),
              o === "sheet" && !s && /* @__PURE__ */ b("path", { ref: v(3), className: M.outline, d: c.sheet })
            ] }),
            /* @__PURE__ */ b("path", { ref: (p) => {
              p && (m.current.eyes[0] = p);
            }, className: M.eye, d: c.eyes[0] }),
            /* @__PURE__ */ b("path", { ref: (p) => {
              p && (m.current.eyes[1] = p);
            }, className: M.eye, d: c.eyes[1] }),
            /* @__PURE__ */ b(
              "path",
              {
                ref: (p) => {
                  m.current.swirl = p;
                },
                className: M.swirl,
                d: St,
                pathLength: 1,
                strokeWidth: g.swirlWidth,
                transform: c.swirl.transform,
                strokeDasharray: c.swirl.dash,
                strokeDashoffset: c.swirl.offset,
                opacity: c.swirl.opacity
              }
            ),
            c.stars.map((p, W) => /* @__PURE__ */ b(
              "path",
              {
                ref: (S) => {
                  S && (m.current.stars[W] = S);
                },
                className: M.mark,
                d: At,
                transform: p.transform,
                opacity: p.opacity
              },
              W
            ))
          ] }),
          /* @__PURE__ */ b("g", { ref: (p) => {
            m.current.pen = p;
          }, className: M.pen, transform: c.pen.transform, opacity: c.pen.opacity, children: g.compact ? /* @__PURE__ */ b("line", { x1: "0.6", y1: "-1.1", x2: "4.9", y2: "-9", strokeWidth: "4.6" }) : /* @__PURE__ */ N(dt, { children: [
            /* @__PURE__ */ b("line", { x1: "0", y1: "0", x2: "1.3", y2: "-2.4", strokeWidth: "1.65" }),
            /* @__PURE__ */ b("line", { x1: "2.3", y1: "-4.1", x2: "6.6", y2: "-11.9", strokeWidth: "3.3" })
          ] }) })
        ] }),
        d && /* @__PURE__ */ b("span", { className: M.srOnly, "aria-live": "polite", children: $ })
      ]
    }
  );
}
export {
  Jt as GhostMascot
};
