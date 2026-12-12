import "./ai-mascot.css";
import "./pui-foundation.css";
import { jsxs as _, jsx as f, Fragment as tt } from "react/jsx-runtime";
/* empty css                               */
import { M as yt } from "./chunks/mascot-light-Cy8APZE_.js";
import { useId as dt, useRef as I, useState as st, useLayoutEffect as it, useEffect as z } from "react";
import { u as ut } from "./chunks/use-reduced-motion-D6botKIT.js";
const pt = [
  "ty",
  "rot",
  "sx",
  "sy",
  "eyeScale",
  "open",
  "brow",
  "browY",
  "lookX",
  "lookY",
  "spring",
  "glance",
  "follow",
  "dotX",
  "dotY",
  "dotR",
  "dotOpacity",
  "depth",
  "sparkle",
  "star0",
  "star1",
  "spin0",
  "spin1",
  "lineX",
  "lineOpacity"
], ft = {
  full: {
    compact: !1,
    viewBox: [4, 8, 112, 112],
    eyeHalf: 4,
    eyeWidth: 8,
    squintWidth: 4,
    browWidth: 3.2,
    look: [1, 1],
    dotR: 4.5,
    rest: { idle: { x: 94, y: 24, r: 4.5 }, listening: { x: 91, y: 20, r: 4.5 }, done: { x: 95, y: 23, r: 0 }, error: { x: 93, y: 32, r: 3.83 }, listeningStill: 4.68 },
    orbit: { cy: 25, rx: 46, ry: 9 },
    pen: { x0: 36, x1: 84, y: 115, r: 4.5, opacity: 1 },
    stars: [
      { dx: 0, dy: 0, scale: 1, twinkle: 0.07, spin: 10 },
      { dx: 11, dy: 15, scale: 0.5, twinkle: -0.066, spin: -14 }
    ]
  },
  compact: {
    compact: !0,
    viewBox: [18, 16, 84, 84],
    eyeHalf: 3.25,
    eyeWidth: 10.5,
    squintWidth: 5.4,
    browWidth: 4.4,
    look: [0.8125, 0.75],
    dotR: 7,
    rest: { idle: { x: 92, y: 26, r: 7 }, listening: { x: 90, y: 24, r: 7 }, done: { x: 90, y: 27, r: 0 }, error: { x: 91, y: 31, r: 5.95 }, listeningStill: 7.28 },
    orbit: { cy: 26, rx: 35, ry: 6.5 },
    pen: { x0: 38, x1: 82, y: 111, r: 4.2, opacity: 0 },
    stars: [{ dx: 0, dy: 0, scale: 1.4, twinkle: 0.07, spin: 10 }]
  }
}, B = "M60 28C84 28 96 44 96 64C96 84 82 96 60 96C38 96 24 84 24 64C24 44 36 28 60 28Z", mt = "M0 -7C.9 -1.6 1.6 -.9 7 0C1.6 .9 .9 1.6 0 7C-.9 1.6 -1.6 .9 -7 0C-1.6 -.9 -.9 -1.6 0 -7Z", xt = "M-6.5 2.5Q0 -5.5 6.5 2.5", gt = "9 5.5 4.5 5.5 12 5.5 6 5.5 10 5.5", a = (t) => {
  const o = Math.round(t * 100) / 100;
  return Object.is(o, -0) ? "0" : String(o);
}, T = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t, rt = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, C = 1.75, D = 4 / 3, kt = 0.41;
function Mt(t, o) {
  const { x0: e, x1: s, y: i } = o.pen, h = (t % C + C) % C;
  if (h < D) {
    const r = h / D, d = r + 6e-3 * Math.sin(Math.PI * r) - 0.1047 * Math.sin(2 * Math.PI * r) - 0.0105 * Math.sin(4 * Math.PI * r) - 32e-4 * Math.sin(6 * Math.PI * r) + 0.0107 * Math.sin(8 * Math.PI * r), u = e + (s - e) * d;
    return { x: u, y: i + 0.5 * Math.sin(2 * Math.PI * 6.9646 * r + 0.2783), line: u, lineOpacity: Math.min(1, ((u - e) / 4) ** 2) };
  }
  const c = T((h - D) / kt);
  return { x: s - (s - e) * rt(c), y: i - 7 * Math.sin(Math.PI * c), line: s, lineOpacity: (1 - c) ** 2 };
}
function vt(t) {
  const o = t.pen.x0 + (t.pen.x1 - t.pen.x0) * 0.66155;
  return { x: o, y: t.pen.y + 0.48, line: o, lineOpacity: 1 };
}
const $ = 2 * Math.PI, U = $ / 3.6, bt = $ / 2.4, wt = -0.46, _t = 0.7 * Math.PI, Ot = {
  ty: 0,
  rot: 0,
  sx: 1,
  sy: 1,
  eyeScale: 1,
  open: 1,
  brow: 0,
  browY: 3,
  lookX: 0,
  lookY: 0,
  spring: 30,
  glance: 0,
  follow: 1,
  dotX: 0,
  dotY: 0,
  dotR: 0,
  dotOpacity: 1,
  depth: 1,
  sparkle: 0,
  star0: 0,
  star1: 0,
  spin0: 0,
  spin1: 0,
  lineX: 0,
  lineOpacity: 0
};
function j(t, o, e, s = !1) {
  const { t: i, since: h } = o, c = s ? 0 : 1, r = c * Math.sin(U * i), d = c * 0.8 * Math.sin(U / 2 * i - Math.PI / 2), [u, m] = e.look, n = { ...Ot, lineX: e.pen.x0, dotR: e.dotR }, x = (l) => {
    n.dotX = l.x, n.dotY = l.y, n.dotR = l.r;
  };
  switch (t) {
    case "idle": {
      n.ty = 1.3 * r, n.rot = d, n.sx = 1 + 0.012 * r, n.sy = 1 - 0.0195 * r, n.glance = 1, x(e.rest.idle), n.dotX += c * 1.2 * Math.sin($ / 4.8 * i - 2.3517), n.dotY += c * 1.8 * Math.sin(U * i - 2.035);
      break;
    }
    case "listening": {
      n.ty = -1 + c * 0.55 * Math.sin($ / 1.7 * i + 2.797), n.sx = 1.03 + 0.01 * r, n.sy = 1.04 - 0.012 * r, n.eyeScale = 1.16, n.lookY = 0.48 * m, n.spring = 15, x(e.rest.listening);
      const l = 0.55 * Math.sin(7.1 * i - 0.207) + 0.3 * Math.sin(11.3 * i - 0.153) + 0.15 * Math.sin(3.7 * i - 0.4);
      n.dotR = s ? e.rest.listeningStill : e.dotR * (1.07 + 0.15 * l);
      break;
    }
    case "thinking": {
      const l = s ? _t : wt + bt * h, M = Math.sin(l);
      n.ty = -1 + 0.8 * r, n.rot = 3 + c * 0.6 * Math.sin(Math.PI / 2 * i + 3.4587), n.sx = 1 + 0.012 * r, n.sy = 1 - 0.0195 * r, n.lookX = 4.4 * u * Math.cos(l), n.lookY = -6 * m + 0.8 * M, n.spring = 9, n.follow = 0, n.dotX = 60 + e.orbit.rx * Math.cos(l), n.dotY = e.orbit.cy + e.orbit.ry * M, n.dotR = e.dotR * (0.84 + 0.16 * M), n.dotOpacity = 0.9 + 0.1 * M, n.depth = M;
      break;
    }
    case "writing": {
      const l = s ? vt(e) : Mt(h, e), M = (e.pen.x0 + e.pen.x1) / 2, g = (e.pen.x1 - e.pen.x0) / 2;
      n.ty = c * 0.7 * Math.sin(2 * $ / C * h) + 0.6 * r, n.rot = 0.045 * (l.x - 60), n.sx = 1 + 0.012 * r, n.sy = 1 - 0.0195 * r, n.lookX = 4 * u * ((l.x - M) / g), n.lookY = 4.5 * m, n.spring = 28, n.follow = 0, n.dotX = l.x, n.dotY = l.y, n.dotR = e.pen.r, n.dotOpacity = e.pen.opacity, n.lineX = l.line, n.lineOpacity = l.lineOpacity;
      break;
    }
    case "done": {
      n.ty = -1.5 + 1.1 * r, n.rot = d, n.sx = 1 + 0.012 * r, n.sy = 1.0145 - 0.016 * r, n.eyeScale = 1.04, n.open = -1, n.lookY = -1.5 * m, n.spring = 12.8, x(e.rest.done), n.sparkle = 1;
      const l = c * Math.sin($ / 2.2 * i + 1.13), M = c * Math.sin($ / 3.2 * i + 2.7546), [g, k] = e.stars;
      n.star0 = g.scale * (1 + g.twinkle * l), n.spin0 = g.spin * M, k && (n.star1 = k.scale * (1 + k.twinkle * l), n.spin1 = k.spin * M);
      break;
    }
    case "error": {
      n.ty = 1 + 0.5 * r, n.sx = 1.01 + 7e-3 * r, n.sy = 0.9875 - 65e-4 * r, n.eyeScale = 0.86, n.brow = 1, n.browY = 0, n.lookY = 2.52 * m, n.spring = 15, x(e.rest.error), n.dotOpacity = 0.55;
      break;
    }
  }
  return n;
}
const ct = (t, o) => j(t, { t: 0, since: 0 }, o, !0);
function St(t, o, e) {
  const s = { ...o };
  for (const i of pt) s[i] = t[i] + (o[i] - t[i]) * e;
  return s;
}
function Et(t, o, e) {
  return [8.6 * Math.tanh(t / 64.8) * e.look[0], 6.57 * Math.tanh(o / 66.2) * e.look[1]];
}
function $t(t) {
  return t <= 0 || t >= 0.16 ? 0 : t < 0.055 ? Math.sin(Math.PI / 2 * (t / 0.055)) : t < 0.07 ? 1 : Math.cos(Math.PI / 2 * ((t - 0.07) / 0.09));
}
function It(t) {
  const o = t - 0.077;
  return o <= 0 || o > 1.5 ? 0 : 3.3 * Math.exp(-o / 0.166) * Math.sin($ * o / 0.182);
}
function at({ pose: t, drawing: o, gaze: e, lid: s, shake: i }) {
  const h = i, c = t.rot + 0.5 * i, r = t.eyeScale, d = 10 + 3 * r, u = r * Math.max(0.06, t.open * (1 - 0.94 * s)), m = (k) => `translate(${a(k + e.x)} ${a(60 + e.y)}) scale(${a(r)} ${a(u)})`, n = (k) => ({
    transform: `translate(${a(k + 0.4 * e.x)} ${a(59 + 0.4 * e.y)}) scale(${a(r)} ${a(Math.max(0.06, -t.open))})`,
    opacity: a(T(-t.open / 0.14))
  }), x = T(0.5 + 4 * t.depth), l = Math.hypot((t.dotX - 60) / 36, (t.dotY - t.ty - 62) / 34), M = T((1.05 - l) / 0.15), g = o.stars.map((k, y) => ({
    transform: `translate(${a(t.dotX + k.dx)} ${a(t.dotY + k.dy)}) rotate(${a(y ? t.spin1 : t.spin0)}) scale(${a(y ? t.star1 : t.star0)})`,
    opacity: a(Math.min(1, 4 * t.sparkle))
  }));
  return {
    group: `translate(${a(h)} ${a(t.ty)}) translate(60 96) rotate(${a(c)}) scale(${a(t.sx)} ${a(t.sy)}) translate(-60 -96)`,
    ground: `translate(60 104) scale(${a(t.sx + 0.018 * t.ty)} 1)`,
    lineX: a(t.lineX),
    lineOpacity: a(t.lineOpacity),
    dot: { cx: a(t.dotX), cy: a(t.dotY), r: a(Math.max(0, t.dotR)) },
    back: a(t.dotOpacity * (1 - x)),
    front: a(t.dotOpacity * x),
    glint: a(t.dotOpacity * x * M),
    eyes: [m(60 - d), m(60 + d)],
    squints: [n(47), n(73)],
    brows: { transform: `translate(${a(0.5 * e.x)} ${a(t.browY + 0.4 * e.y)})`, opacity: a(t.brow) },
    stars: g
  };
}
function nt(t, o) {
  const e = ct(t, o);
  return at({ pose: e, drawing: o, gaze: { x: e.lookX, y: e.lookY }, lid: 0, shake: 0 });
}
const et = 0.42, X = (t, o) => t + Math.random() * (o - t);
class Rt {
  time = 0;
  status;
  since = 0;
  from;
  changedAt = 0;
  pose;
  gaze;
  velocity = { x: 0, y: 0 };
  glance = { x: 0, y: 0 };
  nextGlance = X(0.5, 1);
  blinkStart = -1 / 0;
  nextBlink = X(1.5, 4);
  shakeStart = -1 / 0;
  /** Pointer offset from the body centre in drawing units, and whether it is over the mascot. */
  pointer = { u: 0, v: 0 };
  hovering = !1;
  /** How much the gaze follows the pointer; eases toward hovering at 10/s so entering and leaving glide. */
  hover = 0;
  constructor(o, e) {
    this.status = o, this.pose = ct(o, e), this.from = { pose: this.pose }, this.gaze = { x: this.pose.lookX, y: this.pose.lookY };
  }
  setStatus(o) {
    if (o === this.status) return;
    const e = this.time - this.changedAt < et;
    this.from = e ? { pose: this.pose } : { status: this.status, since: this.since }, this.changedAt = this.since = this.time, this.status = o, o === "error" && (this.shakeStart = this.time), o === "idle" && (this.nextGlance = this.time + X(0.5, 1));
  }
  frame(o, e) {
    const s = this.time += Math.min(o, 0.064);
    let i = j(this.status, { t: s, since: s - this.since }, e);
    const h = (s - this.changedAt) / et;
    if (h < 1) {
      const u = "pose" in this.from ? this.from.pose : j(this.from.status, { t: s, since: s - this.from.since }, e);
      i = St(u, i, rt(h));
    }
    if (this.pose = i, s >= this.nextGlance) {
      const u = Math.random() < 0.2;
      this.glance = u ? { x: 0, y: 0 } : { x: X(-7, 7) * e.look[0], y: X(-4.5, 4.5) * e.look[1] }, this.nextGlance = s + X(1.4, 3);
    }
    let c = i.lookX + i.glance * this.glance.x, r = i.lookY + i.glance * this.glance.y;
    this.hover += ((this.hovering ? 1 : 0) - this.hover) * (1 - Math.exp(-10 * Math.min(o, 0.064)));
    const d = i.follow * this.hover;
    if (d > 1e-4) {
      const [u, m] = Et(this.pointer.u, this.pointer.v, e);
      c += (u - c) * d, r += (m - r) * d;
    }
    return this.springGaze(o, c, r, i.spring), s >= this.nextBlink && (this.blinkStart = s, this.nextBlink = s + (Math.random() < 0.3 ? 0.3 : X(2.4, 5.2))), at({ pose: i, drawing: e, gaze: this.gaze, lid: $t(s - this.blinkStart), shake: It(s - this.shakeStart) });
  }
  /** Critically damped, stepped at 240 Hz so it moves the same at any frame rate. */
  springGaze(o, e, s, i) {
    const h = 0.004166666666666667;
    for (let c = Math.min(o, 0.064); c > 1e-9; c -= h) {
      const r = Math.min(h, c);
      this.velocity.x += (i * i * (e - this.gaze.x) - 2 * i * this.velocity.x) * r, this.velocity.y += (i * i * (s - this.gaze.y) - 2 * i * this.velocity.y) * r, this.gaze.x += this.velocity.x * r, this.gaze.y += this.velocity.y * r;
    }
  }
}
const Yt = "_root_qtdyh_5", Xt = "_svg_qtdyh_43", At = "_ground_qtdyh_49", Pt = "_line_qtdyh_53", qt = "_dot_qtdyh_60", Lt = "_glint_qtdyh_64", Nt = "_shade_qtdyh_68", Wt = "_outline_qtdyh_72", Bt = "_eyes_qtdyh_79", Tt = "_srOnly_qtdyh_85", w = {
  root: Yt,
  svg: Xt,
  ground: At,
  line: Pt,
  dot: qt,
  glint: Lt,
  shade: Nt,
  outline: Wt,
  eyes: Bt,
  srOnly: Tt
}, A = [
  ["idle", 4e3],
  ["listening", 2300],
  ["thinking", 2600],
  ["writing", 3500],
  ["done", 2300],
  ["idle", 1800],
  ["thinking", 1700],
  ["error", 2e3]
], Ct = {
  idle: "ready",
  listening: "listening",
  thinking: "thinking",
  writing: "writing",
  done: "done",
  error: "something went wrong"
}, Ft = 1200, Gt = 56, O = (t, o) => {
  if (t) for (const e in o) t.setAttribute(e, o[e]);
};
function ot(t, o) {
  O(t.group, { transform: o.group }), O(t.ground, { transform: o.ground }), O(t.line, { x2: o.lineX, opacity: o.lineOpacity }), O(t.back, { ...o.dot, opacity: o.back }), O(t.front, { ...o.dot, opacity: o.front }), O(t.glint, { ...o.dot, opacity: o.glint }), t.eyes.forEach((e, s) => O(e, { transform: o.eyes[s] })), t.squints.forEach((e, s) => O(e, o.squints[s])), O(t.brows, o.brows), t.stars.forEach((e, s) => o.stars[s] && O(e, o.stars[s]));
}
function Ht(t, o, e) {
  const [s, i] = st(t ?? A[0][0]);
  t !== void 0 && t !== s && i(t);
  const h = t ?? s, c = I(0), r = I(0), d = I(t !== void 0), u = I(e);
  return u.current = e, it(() => {
    r.current = performance.now();
  }, [h]), z(() => {
    if (t !== void 0) {
      d.current = !0;
      return;
    }
    if (d.current && (d.current = !1, c.current = Math.max(0, A.findIndex(([x]) => x === s)), r.current = performance.now() - (A[c.current][1] - Ft)), o) return;
    const m = Math.max(0, A[c.current][1] - (performance.now() - r.current)), n = setTimeout(() => {
      c.current = (c.current + 1) % A.length;
      const x = A[c.current][0];
      i(x), u.current?.(x);
    }, m);
    return () => clearTimeout(n);
  }, [t, s, o]), h;
}
function Dt(t, o, e, s, i) {
  z(() => {
    s.hovering = !1;
    const h = o.current;
    if (!t || !h) return;
    const c = (m) => {
      if (m.pointerType === "touch" || !e.current) return;
      const n = e.current.getBoundingClientRect(), [x, l, M, g] = i.viewBox;
      s.pointer = { u: x + (m.clientX - n.left) / n.width * M - 60, v: l + (m.clientY - n.top) / n.height * g - 62 }, s.hovering = !0;
    }, r = () => {
      s.hovering = !1;
    }, d = t === "page" ? window : h, u = t === "page" ? document.documentElement : h;
    return d.addEventListener("pointermove", c), u.addEventListener("pointerleave", r), () => {
      d.removeEventListener("pointermove", c), u.removeEventListener("pointerleave", r), s.hovering = !1;
    };
  }, [t, o, e, s, i]);
}
function Zt({
  status: t,
  size: o = 96,
  tone: e = "accent",
  color: s,
  eyeColor: i,
  followPointer: h = !0,
  companion: c = !0,
  ground: r = !0,
  paused: d = !1,
  name: u = "Assistant",
  label: m,
  announce: n = !1,
  onStatusChange: x,
  className: l,
  style: M
}) {
  const g = Ht(t, d, x), k = ut(), y = ft[o < Gt ? "compact" : "full"], lt = r && !y.compact, L = `mascot-${dt().replace(/[^a-zA-Z0-9_-]/g, "")}`, K = m ?? `${u}, ${Ct[g]}`, F = I(null), Q = I(null), N = I({ group: null, ground: null, line: null, back: null, front: null, glint: null, eyes: [], squints: [], brows: null, stars: [] }), [P] = st(() => new Rt(g, y)), G = I(null);
  G.current?.drawing !== y && (G.current = { drawing: y, frame: nt(g, y) });
  const b = G.current.frame;
  it(() => {
    P.setStatus(g), k && ot(N.current, nt(g, y));
  }, [P, g, k, y]), Dt(k ? !1 : h, F, Q, P, y), z(() => {
    if (k || d) return;
    const v = F.current;
    let p = 0, Y = 0, Z = !0;
    const J = (E) => {
      const ht = Y ? (E - Y) / 1e3 : 0;
      Y = E, ot(N.current, P.frame(ht, y)), p = requestAnimationFrame(J);
    }, W = () => {
      const E = Z && document.visibilityState === "visible";
      E && !p ? (Y = 0, p = requestAnimationFrame(J)) : !E && p && (cancelAnimationFrame(p), p = 0);
    }, V = new IntersectionObserver((E) => {
      Z = E[E.length - 1].isIntersecting, W();
    });
    return v && V.observe(v), document.addEventListener("visibilitychange", W), W(), () => {
      cancelAnimationFrame(p), V.disconnect(), document.removeEventListener("visibilitychange", W);
    };
  }, [P, k, d, y]);
  const q = {};
  s && (q["--mascot-body"] = s, q["--mascot-dot"] = s, q["--mascot-eye"] = `color-mix(in oklab, ${s} 30%, black)`), i && (q["--mascot-eye"] = i);
  const R = (v) => (p) => {
    N.current[v] = p;
  }, H = (v, p) => (Y) => {
    Y && (N.current[v][p] = Y);
  }, S = b.dot;
  return /* @__PURE__ */ _(
    "span",
    {
      ref: F,
      className: l ? `${w.root} ${l}` : w.root,
      "data-tone": e,
      "data-status": g,
      style: { width: o, height: o, ...q, ...M },
      children: [
        /* @__PURE__ */ _("svg", { ref: Q, className: w.svg, viewBox: y.viewBox.join(" "), width: o, height: o, role: "img", "aria-label": K, focusable: "false", children: [
          /* @__PURE__ */ _("defs", { children: [
            /* @__PURE__ */ f(yt, { id: L + "-light" }),
            /* @__PURE__ */ f("clipPath", { id: L, children: /* @__PURE__ */ f("path", { d: B }) })
          ] }),
          lt && /* @__PURE__ */ _(tt, { children: [
            /* @__PURE__ */ f("ellipse", { ref: R("ground"), className: w.ground, cx: "0", cy: "0", rx: "29", ry: "3.2", transform: b.ground }),
            /* @__PURE__ */ f(
              "line",
              {
                ref: R("line"),
                className: w.line,
                x1: y.pen.x0,
                y1: y.pen.y,
                x2: b.lineX,
                y2: y.pen.y,
                strokeWidth: "2.6",
                strokeDasharray: gt,
                opacity: b.lineOpacity
              }
            )
          ] }),
          c && /* @__PURE__ */ f("circle", { ref: R("back"), className: w.dot, cx: S.cx, cy: S.cy, r: S.r, opacity: b.back }),
          /* @__PURE__ */ _("g", { ref: R("group"), transform: b.group, children: [
            /* @__PURE__ */ _("g", { clipPath: `url(#${L})`, children: [
              /* @__PURE__ */ f("path", { className: w.shade, d: B }),
              /* @__PURE__ */ f("path", { fill: `url(#${L}-light)`, d: B, transform: "translate(-2.5 -4)" })
            ] }),
            e === "soft" && !s && /* @__PURE__ */ f("path", { className: w.outline, d: B }),
            /* @__PURE__ */ _("g", { className: w.eyes, children: [
              b.eyes.map((v, p) => /* @__PURE__ */ f("g", { ref: H("eyes", p), transform: v, children: /* @__PURE__ */ f("line", { x1: "0", y1: -y.eyeHalf, x2: "0", y2: y.eyeHalf, strokeWidth: y.eyeWidth }) }, `e${p}`)),
              b.squints.map((v, p) => /* @__PURE__ */ f("g", { ref: H("squints", p), transform: v.transform, opacity: v.opacity, children: /* @__PURE__ */ f("path", { d: xt, strokeWidth: y.squintWidth, fill: "none" }) }, `s${p}`)),
              /* @__PURE__ */ _("g", { ref: R("brows"), transform: b.brows.transform, opacity: b.brows.opacity, children: [
                /* @__PURE__ */ f("line", { x1: "40.5", y1: "46.5", x2: "52", y2: "43", strokeWidth: y.browWidth }),
                /* @__PURE__ */ f("line", { x1: "68", y1: "43", x2: "79.5", y2: "46.5", strokeWidth: y.browWidth })
              ] })
            ] })
          ] }),
          c && /* @__PURE__ */ _(tt, { children: [
            /* @__PURE__ */ _("g", { opacity: "1", children: [
              /* @__PURE__ */ f("circle", { ref: R("front"), className: w.dot, cx: S.cx, cy: S.cy, r: S.r, opacity: b.front }),
              /* @__PURE__ */ f("circle", { ref: R("glint"), className: w.glint, cx: S.cx, cy: S.cy, r: S.r, opacity: b.glint })
            ] }),
            b.stars.map((v, p) => /* @__PURE__ */ f("path", { ref: H("stars", p), className: w.dot, d: mt, transform: v.transform, opacity: v.opacity }, `p${p}`))
          ] })
        ] }),
        n && /* @__PURE__ */ f("span", { className: w.srOnly, "aria-live": "polite", children: K })
      ]
    }
  );
}
export {
  Zt as AiMascot
};
