import "./ghost-mascot.css";
import "./pui-foundation.css";
import { jsxs as O, jsx as g, Fragment as ut } from "react/jsx-runtime";
/* empty css                               */
import { M as dt } from "./chunks/mascot-light-Cy8APZE_.js";
import { useId as yt, useRef as N, useState as ot, useLayoutEffect as it, useEffect as rt } from "react";
import { u as ft } from "./chunks/use-reduced-motion-D6botKIT.js";
const C = {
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
}, mt = {
  idle: { ...C, glance: 1 },
  listening: {
    ...C,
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
    ...C,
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
    ...C,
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
    ...C,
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
    ...C,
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
}, bt = Object.keys(C), gt = {
  full: { compact: !1, viewBox: "0 0 120 120", eyeW: 3.7, eyeH: 5.3 * 4 / 3, eyeSpread: 10, markScale: 1, swirlWidth: 2.3, lineWidth: 2.3 },
  compact: { compact: !0, viewBox: "8 7 104 104", eyeW: 5, eyeH: 6.9 * 4 / 3, eyeSpread: 11.6, markScale: 1.2, swirlWidth: 3.8 / 1.2, lineWidth: 3.6 }
}, n = (t) => {
  const e = Math.round(t * 100) / 100;
  return Object.is(e, -0) ? "0" : String(e);
}, H = 2 * Math.PI / 37, X = 2 * Math.PI / 21, R = 2.8, U = 8;
function wt({ width: t, base: e, hem: o, theta: s }) {
  const i = 0.8 * Math.sin(0.43 * s + 0.8 * Math.PI), h = 60 + 0.6 * i, r = 60 + i, a = 2.526 + 0.43 * s, l = -0.9425 - s, d = o / 4, f = (L) => e + d * Math.sin(H * (L - r) + a) + o * Math.sin(X * (L - r) + l), u = (L) => d * H * Math.cos(H * (L - r) + a) + o * X * Math.cos(X * (L - r) + l), y = h + t, w = h - t, x = f(y), b = f(w), _ = (2 * t - 2 * R) / U;
  let M = `M32 46C32 30.54 44.54 18 60 18C75.46 18 88 30.54 88 46C88 61 ${n(y)} ${n(x - R - 14.2)} ${n(y)} ${n(x - R)}`, $ = y - R, A = f($), m = u($);
  M += `Q${n(y)} ${n(x)} ${n($)} ${n(A)}`;
  for (let L = 0; L < U; L++) {
    const c = $ - _, S = f(c), I = u(c);
    M += `C${n($ - _ / 3)} ${n(A - m * _ / 3)} ${n(c + _ / 3)} ${n(S + I * _ / 3)} ${n(c)} ${n(S)}`, $ = c, A = S, m = I;
  }
  return M += `Q${n(w)} ${n(b)} ${n(w)} ${n(b - R)}C${n(w)} ${n(b - R - 14.2)} 32 61 32 46Z`, M;
}
function J({ cx: t, cy: e, w: o, outer: s, inner: i, lower: h, slant: r }, a) {
  const l = t - o, d = t + o, f = a ? e + r : e - r, u = a ? e - r : e + r, y = a ? s : i, w = a ? i : s;
  return `M${n(l)} ${n(f)}C${n(l)} ${n(f - y)} ${n(d)} ${n(u - w)} ${n(d)} ${n(u)}C${n(d)} ${n(u + h)} ${n(l)} ${n(f + h)} ${n(l)} ${n(f)}Z`;
}
function Lt(t) {
  if (t <= 0) return 0;
  if (t < 0.059) return Math.sin(Math.PI / 2 * (t / 0.059));
  const e = (t - 0.059) / 0.098;
  return e >= 1 ? 0 : Math.cos(Math.PI / 2 * e);
}
const at = 2.3, W = 77, T = 29, D = [
  [77, 85.7],
  [88.02, 96.14],
  [98.46, 106]
], Mt = 0.522, F = (t) => 107 - 1.5 * Math.sin(1.1 * (t - W)) + 0.45 * Math.sin(2.2 * (t - W) - 2.0435);
function kt(t) {
  for (let e = 0; e < D.length - 1; e++) {
    const o = D[e][1], s = D[e + 1][0];
    if (t > o && t < s) return 1.8 * Math.sin(Math.PI * (t - o) / (s - o));
  }
  return 0;
}
const ct = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, j = (t) => t <= 0 ? 0 : t >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * t);
function V(t) {
  const e = (t % 1 + 1) % 1 * at;
  if (e < 1.42) {
    const h = e / 1.42, r = h + 43e-4 * Math.sin(Math.PI * h) - 0.0389 * Math.sin(2 * Math.PI * h) + 7e-4 * Math.sin(3 * Math.PI * h) - 35e-4 * Math.sin(4 * Math.PI * h), a = W + T * r;
    return { x: a, y: F(a) - kt(a), from: W, to: a, progress: r };
  }
  if (e < 1.6) return { x: 106, y: F(106), from: W, to: 106, progress: 1 };
  const o = ct((e - 1.6) / 0.7), s = 106 - T * o, i = 105.91 + 0.69 * o - 3.4 * Math.sin(Math.PI * o);
  return { x: s, y: i, from: W + T * j((e - 1.6) / 0.575), to: 106, progress: 1 - o };
}
const tt = { x: 99.15, y: F(99.15), from: W, to: 99.15, progress: (99.15 - W) / T };
function xt(t, e) {
  let o = "";
  for (const [s, i] of D) {
    const h = Math.max(s, t), r = Math.min(i, e);
    if (r <= h || e < s) continue;
    const a = Math.max(1, Math.ceil((r - h) / Mt));
    for (let l = 0; l <= a; l++) {
      const d = h + (r - h) * l / a;
      o += `${l ? "L" : "M"}${n(d)} ${n(F(d))}`;
    }
  }
  return o || "M0 0";
}
const $t = (t) => -8.5 + 3 * t, It = (t) => 0.08 * (t.x - 69), _t = (t) => 0.132 * (t.y - 89), lt = 1.7;
function St(t) {
  const e = (t % 1 + 1) % 1 * lt, o = j((e + 0.016) / 1.02), s = j((e - 0.53) / 1.02), i = Math.max(0, o - s);
  return { length: i, tail: s, alpha: Math.min(1, Math.max(0, (i - 4e-3) / 0.046)) };
}
const vt = { length: 0.73, tail: 0.21, alpha: 1 }, At = "M0 -6.2L0.92 -6.05L1.8 -5.76L2.61 -5.35L3.34 -4.83L3.98 -4.21L4.5 -3.51L4.91 -2.75L5.19 -1.95L5.34 -1.13L5.37 -0.3L5.27 0.5L5.06 1.27L4.73 1.99L4.31 2.64L3.8 3.21L3.21 3.68L2.58 4.05L1.9 4.32L1.21 4.48L0.51 4.53L-0.18 4.47L-0.83 4.31L-1.45 4.06L-2 3.72L-2.49 3.31L-2.91 2.84L-3.23 2.32L-3.47 1.77L-3.62 1.2L-3.68 0.63L-3.65 0.06L-3.54 -0.48L-3.35 -0.98L-3.09 -1.44L-2.76 -1.85L-2.39 -2.19L-1.98 -2.46L-1.55 -2.66L-1.1 -2.79L-0.65 -2.84L-0.21 -2.82L0.22 -2.74L0.61 -2.6L0.96 -2.4L1.27 -2.16L1.53 -1.88L1.74 -1.57L1.88 -1.24L1.98 -0.91L2.01 -0.58L1.99 -0.26L1.93 0.04L1.82 0.32L1.67 0.56L1.49 0.77L1.29 0.94", Pt = "M0 -1C.1 -.28 .28 -.1 1 0C.28 .1 .1 .28 0 1C-.1 .28 -.28 .1 -1 0C-.28 -.1 -.1 -.28 0 -1Z", Wt = ct, Et = 0.8755;
function ht(t) {
  const { pose: e, clock: o, drawing: s } = t, i = o.float, h = Math.sin(i), r = Math.cos(i), a = e.bob * h, l = e.x + t.wobble.x, d = e.y + a, f = e.tilt - e.sway * Math.sin(i / 2) + t.wobble.tilt, u = e.scale + 3e-3 * e.bob * r, y = e.scale - 46e-4 * e.bob * r, w = wt({ width: e.width + 11 / 30 * e.bob * r, base: 90 - 0.5 * e.bob * r, hem: e.hem, theta: o.ripple }), x = 1 - Et * e.blink * t.lid, b = (c) => ({
    cx: c,
    cy: 50 + t.gaze.y + e.lift * s.eyeH,
    w: s.eyeW * e.eyeW,
    outer: s.eyeH * e.lidOuter * x,
    inner: s.eyeH * e.lidInner * x,
    lower: s.eyeH * e.lower * x,
    slant: s.eyeH * e.slant
  }), _ = s.eyeSpread * e.spread, M = t.still ? 0 : o.time, $ = [0.95 + 0.05 * Math.cos(1.4 * Math.PI * M), 0.95 + 0.05 * Math.cos(1.4 * Math.PI * M + 2.48)], A = -30 * (1 - t.pop[0]), m = (0.55 + 0.45 * e.sparkle) * s.markScale, L = (c, S, I) => ({
    transform: `${I} rotate(${n(12 * Math.sin(0.4 * Math.PI * M + c) + A)}) scale(${n(S * m * $[c] * t.pop[c])})`,
    opacity: n(e.sparkle)
  });
  return {
    group: `translate(${n(l)} ${n(d)}) rotate(${n(f)} 60 58) translate(60 46) scale(${n(u)} ${n(y)}) translate(-60 -46)`,
    opacity: n(e.opacity),
    sheet: w,
    eyes: [J(b(60 - _ + t.gaze.x), !0), J(b(60 + _ + t.gaze.x), !1)],
    ground: { transform: `translate(${n(60 + 0.8 * l)} 112) scale(${n(1 + 0.0147 * a)} 1)`, opacity: n(e.ground * (1 + 0.0477 * a)) },
    swirl: {
      transform: `translate(90 21) rotate(${n(40 * M % 360)}) scale(${n(s.markScale)})`,
      dash: `${n(t.swirl.length)} 3`,
      offset: n(-t.swirl.tail),
      opacity: n(e.swirl * t.swirl.alpha)
    },
    stars: [L(0, 6.6, "translate(91 22)"), L(1, 3.3, "translate(100.5 35.5)")],
    pen: { transform: `translate(${n(t.pen.x)} ${n(t.pen.y)})`, opacity: n(e.pen) },
    line: { d: xt(t.pen.from, t.pen.to), opacity: n(e.pen) }
  };
}
function K(t, e) {
  const o = mt[t];
  return t !== "writing" ? o : { ...o, x: $t(e.progress), lookX: It(e), lookY: _t(e) };
}
function et(t, e) {
  const o = K(t, tt);
  return ht({
    pose: o,
    clock: { time: 0, float: 0, ripple: 0 },
    drawing: e,
    gaze: { x: o.lookX, y: o.lookY },
    lid: 0,
    pen: tt,
    swirl: vt,
    wobble: { tilt: 0, x: 0 },
    pop: [1, 1],
    still: !0
  });
}
const Ot = "_root_1pb0l_5", Ct = "_svg_1pb0l_37", Nt = "_ground_1pb0l_43", Rt = "_line_1pb0l_47", Yt = "_shade_1pb0l_55", zt = "_outline_1pb0l_59", Bt = "_eye_1pb0l_66", Gt = "_swirl_1pb0l_70", Tt = "_mark_1pb0l_77", Dt = "_pen_1pb0l_81", Ft = "_srOnly_1pb0l_87", k = {
  root: Ot,
  svg: Ct,
  ground: Nt,
  line: Rt,
  shade: Yt,
  outline: zt,
  eye: Bt,
  swirl: Gt,
  mark: Tt,
  pen: Dt,
  srOnly: Ft
}, Y = [
  ["idle", 3900],
  ["listening", 2200],
  ["thinking", 2600],
  ["writing", 3600],
  ["done", 2300],
  ["idle", 1600],
  ["thinking", 1700],
  ["error", 2100]
], Ht = 0.4, Xt = 56, z = (t, e) => t + Math.random() * (e - t), nt = (t) => t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3;
function jt(t) {
  return t <= 0 ? 0 : (1 - Math.exp(-t / 0.035)) * Math.exp(-t / 0.24) * Math.sin(2 * Math.PI * t / 0.476);
}
function st(t, e) {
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
    this.status = e, this.pose = K(e, V(0)), this.from = this.pose, this.gaze = { x: this.pose.lookX, y: this.pose.lookY };
  }
  setStatus(e) {
    e !== this.status && (this.from = { ...this.pose }, this.changedAt = this.time, e === "error" && (this.wobbleStart = this.time), e === "done" && (this.popStart = this.time), this.status = e);
  }
  frame(e, o) {
    const s = Math.min(e, 0.064);
    this.time += s, this.float += Math.PI * this.pose.float * s, this.ripple += Math.PI * this.pose.ripple * s;
    const i = this.time, h = V(i / at), r = K(this.status, h), a = Wt((i - this.changedAt) / Ht), l = { ...r };
    if (a < 1) for (const u of bt) l[u] = this.from[u] + (r[u] - this.from[u]) * a;
    if (this.pose = l, i >= this.nextGlance) {
      const u = z(0, 2 * Math.PI), y = Math.sqrt(Math.random());
      this.glance = { x: 2.4 * y * Math.cos(u), y: 1.2 * y * Math.sin(u) }, this.nextGlance = i + z(2, 3);
    }
    this.springGaze(s, l.lookX + l.glance * this.glance.x, l.lookY + l.glance * this.glance.y, l.spring), i >= this.nextBlink && (this.blinkStart = i, this.nextBlink = i + (Math.random() < 0.15 ? 1 / 3 : z(2.5, 5.2)));
    const d = i - this.wobbleStart < 2 ? jt(i - this.wobbleStart) : 0, f = i - this.popStart;
    return ht({
      pose: l,
      clock: { time: i, float: this.float, ripple: this.ripple },
      drawing: o,
      gaze: this.gaze,
      lid: Lt(i - this.blinkStart),
      pen: h,
      swirl: St(i / lt),
      wobble: { tilt: 8.84 * d, x: 1.59 * d },
      pop: [nt(f / 0.32), nt((f - 0.07) / 0.32)],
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
  const [s, i] = ot(t ?? Y[0][0]);
  t !== void 0 && t !== s && i(t);
  const h = t ?? s, r = N(0), a = N(0), l = N(t !== void 0), d = N(o);
  return d.current = o, it(() => {
    a.current = performance.now();
  }, [h]), rt(() => {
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
function te({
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
  const w = Zt(t, r, f), x = ft(), b = gt[e < Xt ? "compact" : "full"], _ = h && !b.compact, M = `ghost-clip-${yt().replace(/[^a-zA-Z0-9_-]/g, "")}`, $ = l ?? `${a}, ${w}`, A = N(null), m = N({ group: null, fade: null, shapes: [], eyes: [], ground: null, line: null, pen: null, swirl: null, stars: [] }), L = N(null);
  L.current ??= new Kt(w);
  const [c] = ot(() => et(w, b)), S = (p) => (E) => {
    E ? m.current.shapes[p] = E : delete m.current.shapes[p];
  };
  it(() => {
    L.current.setStatus(w), x && st(m.current, et(w, b));
  }, [w, x, b]), rt(() => {
    if (x || r) return;
    const p = A.current, E = L.current;
    let v = 0, B = 0, Z = !0;
    const q = (P) => {
      const pt = B ? (P - B) / 1e3 : 0;
      B = P, st(m.current, E.frame(pt, b)), v = requestAnimationFrame(q);
    }, G = () => {
      const P = Z && document.visibilityState === "visible";
      P && !v ? (B = 0, v = requestAnimationFrame(q)) : !P && v && (cancelAnimationFrame(v), v = 0);
    }, Q = new IntersectionObserver((P) => {
      Z = P[P.length - 1].isIntersecting, G();
    });
    return p && Q.observe(p), document.addEventListener("visibilitychange", G), G(), () => {
      cancelAnimationFrame(v), Q.disconnect(), document.removeEventListener("visibilitychange", G);
    };
  }, [x, r, b]);
  const I = {};
  return s && (I["--ghost-body"] = s, I["--ghost-mark"] = s, I["--ghost-eye"] = `color-mix(in oklab, ${s} 30%, black)`, I["--ghost-shade"] = `color-mix(in oklab, ${s} 84%, black)`), i && (I["--ghost-eye"] = i), /* @__PURE__ */ O(
    "span",
    {
      ref: A,
      className: u ? `${k.root} ${u}` : k.root,
      "data-tone": o,
      "data-status": w,
      style: { width: e, height: e, ...I, ...y },
      children: [
        /* @__PURE__ */ O("svg", { className: k.svg, viewBox: b.viewBox, width: e, height: e, role: "img", "aria-label": $, focusable: "false", children: [
          /* @__PURE__ */ O("defs", { children: [
            /* @__PURE__ */ g(dt, { id: M + "-light" }),
            /* @__PURE__ */ g("clipPath", { id: M, children: /* @__PURE__ */ g("path", { ref: S(0), d: c.sheet }) })
          ] }),
          _ && /* @__PURE__ */ g(
            "ellipse",
            {
              ref: (p) => {
                m.current.ground = p;
              },
              className: k.ground,
              cx: "0",
              cy: "0",
              rx: "23",
              ry: "3.1",
              transform: c.ground.transform,
              opacity: c.ground.opacity
            }
          ),
          /* @__PURE__ */ g("path", { ref: (p) => {
            m.current.line = p;
          }, className: k.line, d: c.line.d, opacity: c.line.opacity, strokeWidth: b.lineWidth }),
          /* @__PURE__ */ O("g", { ref: (p) => {
            m.current.group = p;
          }, transform: c.group, children: [
            /* @__PURE__ */ O("g", { ref: (p) => {
              m.current.fade = p;
            }, opacity: c.opacity, children: [
              /* @__PURE__ */ O("g", { clipPath: `url(#${M})`, children: [
                /* @__PURE__ */ g("path", { ref: S(1), className: k.shade, d: c.sheet }),
                /* @__PURE__ */ g("path", { ref: S(2), fill: `url(#${M}-light)`, d: c.sheet, transform: "translate(-1.8 -3)" })
              ] }),
              o === "sheet" && !s && /* @__PURE__ */ g("path", { ref: S(3), className: k.outline, d: c.sheet })
            ] }),
            /* @__PURE__ */ g("path", { ref: (p) => {
              p && (m.current.eyes[0] = p);
            }, className: k.eye, d: c.eyes[0] }),
            /* @__PURE__ */ g("path", { ref: (p) => {
              p && (m.current.eyes[1] = p);
            }, className: k.eye, d: c.eyes[1] }),
            /* @__PURE__ */ g(
              "path",
              {
                ref: (p) => {
                  m.current.swirl = p;
                },
                className: k.swirl,
                d: At,
                pathLength: 1,
                strokeWidth: b.swirlWidth,
                transform: c.swirl.transform,
                strokeDasharray: c.swirl.dash,
                strokeDashoffset: c.swirl.offset,
                opacity: c.swirl.opacity
              }
            ),
            c.stars.map((p, E) => /* @__PURE__ */ g(
              "path",
              {
                ref: (v) => {
                  v && (m.current.stars[E] = v);
                },
                className: k.mark,
                d: Pt,
                transform: p.transform,
                opacity: p.opacity
              },
              E
            ))
          ] }),
          /* @__PURE__ */ g("g", { ref: (p) => {
            m.current.pen = p;
          }, className: k.pen, transform: c.pen.transform, opacity: c.pen.opacity, children: b.compact ? /* @__PURE__ */ g("line", { x1: "0.6", y1: "-1.1", x2: "4.9", y2: "-9", strokeWidth: "4.6" }) : /* @__PURE__ */ O(ut, { children: [
            /* @__PURE__ */ g("line", { x1: "0", y1: "0", x2: "1.3", y2: "-2.4", strokeWidth: "1.65" }),
            /* @__PURE__ */ g("line", { x1: "2.3", y1: "-4.1", x2: "6.6", y2: "-11.9", strokeWidth: "3.3" })
          ] }) })
        ] }),
        d && /* @__PURE__ */ g("span", { className: k.srOnly, "aria-live": "polite", children: $ })
      ]
    }
  );
}
export {
  te as GhostMascot
};
