import "./morph-loader.css";
import "./pui-foundation.css";
import { jsxs as N, jsx as w } from "react/jsx-runtime";
import { useRef as O, useState as V, useLayoutEffect as R } from "react";
import { u as j } from "./chunks/use-reduced-motion-D6botKIT.js";
import { s as q } from "./chunks/spring-COn8k6aB.js";
/* empty css                               */
const b = ["cx", "cy", "len", "dir", "bend", "width", "opacity"], L = { stiffness: 128, damping: 22.5 }, G = { stiffness: 132, damping: 23.3 }, B = { stiffness: 98, damping: 19.5 }, C = 0.035, H = { stiffness: 84, damping: 18 }, K = { stiffness: 2800, damping: 110 }, v = 0.01, P = 8.5, E = 32 * Math.PI / 180, W = 330, u = { peak: 1.14, duration: 0.42, at: 0.35 };
class _ {
  v = 0;
  target;
  config = L;
  /** A target that takes over at `pending.at` (seconds on the engine clock), for staggered strokes. */
  pending = null;
  /** How close counts as there: the spring then lands exactly on its goal. */
  x;
  restDelta;
  constructor(t, s = 1e-3) {
    this.x = t, this.restDelta = s, this.target = t;
  }
  snap(t) {
    this.x = this.target = t, this.v = 0, this.pending = null;
  }
  advance(t, s) {
    if (this.pending && this.pending.at <= s) {
      const e = Math.max(t, this.pending.at);
      this.integrate(e - t), this.target = this.pending.target, this.config = this.pending.config, this.pending = null, t = e;
    }
    this.integrate(s - t);
  }
  integrate(t) {
    if (t <= 0 || this.x === this.target && this.v === 0) return;
    const [s, e] = q(this.x - this.target, this.v, this.config, t), i = Math.abs(s) < this.restDelta && Math.abs(e) < this.restDelta * 10;
    this.x = i ? this.target : this.target + s, this.v = i ? 0 : e;
  }
  get resting() {
    return this.pending === null && this.x === this.target && this.v === 0;
  }
}
const g = (n, t, s, e, i) => ({
  cx: (n + s) / 2,
  cy: (t + e) / 2,
  len: Math.hypot(s - n, e - t),
  dir: Math.atan2(e - t, s - n) * 180 / Math.PI,
  bend: 0,
  width: i,
  opacity: 1
}), d = (n, t, s, e, i, o, h = 1) => ({
  cx: n,
  cy: t,
  len: s,
  dir: e,
  bend: i,
  width: o,
  opacity: h
});
function A(n, t, s) {
  if (t === "success") {
    const e = [5, 12.5], i = [10.2, 17.7], o = [19, 7.5], h = [(e[0] + i[0]) / 2, (e[1] + i[1]) / 2], a = [(i[0] + o[0]) / 2, (i[1] + o[1]) / 2];
    return [
      g(e[0], e[1], h[0], h[1], s),
      g(h[0], h[1], i[0], i[1], s),
      g(i[0], i[1], a[0], a[1], s),
      g(a[0], a[1], o[0], o[1], s)
    ];
  }
  if (t === "error")
    return [g(6.5, 6.5, 12, 12, s), g(12, 12, 17.5, 17.5, s), g(17.5, 6.5, 12, 12, s), g(12, 12, 6.5, 17.5, s)];
  switch (n) {
    case "dots":
      return [d(5, 12, v, 0, 0, 4), d(12, 12, v, 0, 0, 4), d(19, 12, v, 0, 0, 4), d(12, 12, v, 0, 0, 0, 0)];
    case "bars":
      return [d(4.5, 12, 12, 90, 0, 3), d(9.5, 12, 12, 90, 0, 3), d(14.5, 12, 12, 90, 0, 3), d(19.5, 12, 12, 90, 0, 3)];
    case "ring": {
      const e = P * Math.cos(E), i = 2 * P * Math.sin(E), o = 1 / P;
      return [d(12, 12 - e, i, 0, o, s), d(12 + e, 12, i, 90, o, s), d(12, 12 + e, i, 180, o, s), d(12 - e, 12, i, 270, o, s)];
    }
    case "square":
      return [d(12, 5, 14, 0, 0, s), d(19, 12, 14, 90, 0, s), d(12, 19, 14, 180, 0, s), d(5, 12, 14, 270, 0, s)];
  }
}
const Y = (n) => n * n * (3 - 2 * n), $ = 0.9, I = (n) => {
  const t = Math.floor(n / $), s = Math.min(1, (n - t * $) / ($ * 0.8));
  return t + Y(s);
};
function J(n, t, s, e, i) {
  if (i.dy = i.dlen = i.dw = 0, e === 0) return;
  const o = Math.PI * 2;
  switch (n) {
    case "dots": {
      if (t > 2) return;
      const h = Math.max(0, Math.sin(o * s / 0.9 - 0.8 * t)) * e;
      i.dy = -3.2 * h, i.dw = 0.6 * h;
      return;
    }
    case "bars":
      i.dlen = 3.75 * (Math.sin(o * s / 0.95 - 0.7 * t) - 1) * e;
      return;
    case "ring":
      i.dlen = 1.6 * (Math.sin(o * s / 1.4) - 1) * e;
      return;
    case "square":
      i.dlen = -8 * Math.sin(Math.PI * (I(s) % 1)) * e;
      return;
  }
}
const k = (n) => (Math.abs(n) < 5e-4 ? 0 : n).toFixed(3);
function U(n, t, s, e, i) {
  const o = e * Math.PI / 180, h = Math.cos(o) * s / 2, a = Math.sin(o) * s / 2, c = `M${k(n - h)} ${k(t - a)}`, r = `${k(n + h)} ${k(t + a)}`;
  if (Math.abs(i) < 4e-3) return `${c}L${r}`;
  const l = k(1 / Math.abs(i));
  return `${c}A${l} ${l} 0 0 ${i > 0 ? 1 : 0} ${r}`;
}
function T(n, t) {
  const s = Math.abs(n.bend.x) < 1e-3 && t.bend === 0 ? 180 : 360;
  return t.dir + s * Math.round((n.dir.x - t.dir) / s);
}
class Q {
  strokes;
  rot = new _(0, 0.01);
  amp = new _(1);
  rotMode = "spring";
  rotVel = 0;
  loopTime = 0;
  popStart = -1;
  scale = 1;
  clock = 0;
  last = 0;
  raf = 0;
  target;
  nodes = null;
  offset = { dy: 0, dlen: 0, dw: 0 };
  written = { rot: 0, scale: 1 };
  constructor(t) {
    this.target = t;
    const s = A(t.variant, t.status, t.strokeWidth);
    this.strokes = s.map((e) => Object.fromEntries(b.map((i) => [i, new _(e[i], i === "dir" ? 0.01 : 1e-3)])));
  }
  attach(t) {
    this.nodes = t, t ? (this.write(), this.kick()) : this.stop();
  }
  now() {
    return performance.now() / 1e3;
  }
  /** Brings every spring up to the present so a new target starts from where the drawing is now. */
  sync() {
    if (!this.raf) {
      this.last = this.now();
      return;
    }
    const t = this.now();
    this.step(Math.max(0, t - this.last)), this.last = t;
  }
  set(t) {
    const s = this.target;
    if (s.reduced || this.sync(), this.target = t, t.reduced) {
      this.settleInstantly();
      return;
    }
    const e = A(t.variant, t.status, t.strokeWidth), i = t.status !== "loading", o = s.status !== t.status || s.reduced, h = this.clock;
    e.forEach((a, c) => {
      const r = this.strokes[c], l = { ...a, dir: T(r, a) }, f = i && o ? c * C : 0, M = i ? B : o ? G : L;
      for (const y of b) {
        const p = r[y];
        f > 0 ? p.pending = { at: h + f, target: l[y], config: M } : (p.pending = null, p.target = l[y], p.config = M);
      }
    }), i ? (this.amp.snap(0), o && (this.popStart = h, this.turnUpright())) : (o && this.amp.snap(0), this.amp.config = K, this.amp.target = 1, this.amp.pending = null, t.variant === "ring" ? this.rotMode = "spin" : t.variant === "square" ? this.rotMode = "tumble" : this.turnUpright()), this.kick();
  }
  turnUpright() {
    const t = this.rot.x;
    this.rotMode !== "spring" && (this.rot.v = this.rotVel), this.rotMode = "spring", this.rot.config = H, this.rot.target = Math.ceil(t / 360 - 1e-9) * 360;
  }
  settleInstantly() {
    this.stop();
    const { variant: t, status: s, strokeWidth: e } = this.target;
    A(t, s, e).forEach((o, h) => {
      const a = this.strokes[h], c = T(a, o);
      for (const r of b) a[r].snap(r === "dir" ? c : o[r]);
    }), this.rot.snap(0), this.rotMode = "spring", this.rotVel = 0, this.amp.snap(s === "loading" ? 1 : 0), this.popStart = -1, this.scale = 1, this.write();
  }
  kick() {
    this.raf || !this.nodes || this.target.reduced || (this.last = this.now(), this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = () => {
    this.raf = 0;
    const t = this.now(), s = Math.min(Math.max(0, t - this.last), 1 / 15);
    this.last = t, this.step(s), this.write(), this.settled || (this.raf = requestAnimationFrame(this.frame));
  };
  get settled() {
    return this.target.status === "loading" ? !1 : this.popStart < 0 && this.rot.resting && this.strokes.every((t) => b.every((s) => t[s].resting));
  }
  step(t) {
    const s = this.clock, e = s + t;
    this.clock = e;
    for (const a of this.strokes) for (const c of b) a[c].advance(s, e);
    this.amp.advance(s, e);
    const i = this.target.status === "loading", o = this.loopTime;
    i && (this.loopTime += t);
    const h = i ? this.amp.x : 0;
    if (this.rotMode === "spin")
      this.rotVel = W * h, this.rot.x += this.rotVel * t, this.rot.target = this.rot.x;
    else if (this.rotMode === "tumble") {
      const a = 90 * (I(this.loopTime) - I(o)) * h;
      this.rotVel = t > 0 ? a / t : 0, this.rot.x += a, this.rot.target = this.rot.x;
    } else
      this.rot.advance(s, e), this.rotVel = this.rot.v;
    if (this.popStart >= 0) {
      const a = (e - this.popStart) / u.duration;
      a >= 1 ? (this.popStart = -1, this.scale = 1) : this.scale = X(a);
    }
  }
  write() {
    const t = this.nodes;
    if (!t) return;
    const { variant: s, status: e, reduced: i } = this.target, o = e === "loading" && !i ? this.amp.x : 0;
    this.strokes.forEach((c, r) => {
      const l = t.paths[r];
      if (!l) return;
      J(s, r, this.loopTime, o, this.offset);
      const f = Math.max(v, c.len.x + this.offset.dlen);
      l.setAttribute("d", U(c.cx.x, c.cy.x + this.offset.dy, f, c.dir.x, c.bend.x)), l.setAttribute("stroke-width", String(Math.max(0, c.width.x + this.offset.dw))), l.style.opacity = String(Math.min(1, Math.max(0, c.opacity.x)));
    });
    const h = Math.round(this.rot.x * 1e3) / 1e3, a = Math.round(this.scale * 1e4) / 1e4;
    (h !== this.written.rot || a !== this.written.scale) && (this.written = { rot: h, scale: a }, t.group.style.transform = `rotate(${h}deg) scale(${a})`);
  }
}
function X(n) {
  return n < u.at ? 1 + (u.peak - 1) * D(0, 0, 0.58, 1, n / u.at) : u.peak - (u.peak - 1) * D(0.42, 0, 0.58, 1, (n - u.at) / (1 - u.at));
}
function D(n, t, s, e, i) {
  const o = (r) => 3 * (1 - r) * (1 - r) * r * n + 3 * (1 - r) * r * r * s + r * r * r, h = (r) => 3 * (1 - r) * (1 - r) * r * t + 3 * (1 - r) * r * r * e + r * r * r;
  let a = 0, c = 1;
  for (let r = 0; r < 24; r++) {
    const l = (a + c) / 2;
    o(l) < i ? a = l : c = l;
  }
  return h((a + c) / 2);
}
function Z(n, t, s) {
  return A(n, t, s).map((e) => ({ d: U(e.cx, e.cy, e.len, e.dir, e.bend), width: e.width, opacity: e.opacity }));
}
const z = "_root_18jfm_1", tt = "_svg_18jfm_24", st = "_srOnly_18jfm_29", S = {
  root: z,
  svg: tt,
  srOnly: st
};
function ht({
  variant: n = "dots",
  status: t = "loading",
  size: s = 24,
  strokeWidth: e = 2.5,
  tone: i = !0,
  label: o = "Loading",
  successLabel: h = "Done",
  errorLabel: a = "Failed",
  decorative: c = !1,
  className: r,
  style: l
}) {
  const f = j(), M = O(null), [y] = V(() => Z(n, t, e)), p = O(null);
  p.current ??= new Q({ variant: n, status: t, strokeWidth: e, reduced: f }), R(() => {
    p.current?.set({ variant: n, status: t, strokeWidth: e, reduced: f });
  }, [n, t, e, f]), R(() => {
    const m = M.current, x = p.current;
    if (!(!m || !x))
      return x.attach({ group: m, paths: [...m.querySelectorAll("path")] }), () => x.attach(null);
  }, []);
  const F = t === "success" ? h : t === "error" ? a : o;
  return /* @__PURE__ */ N(
    "span",
    {
      className: r ? `${S.root} ${r}` : S.root,
      "data-status": t,
      "data-tone": i ? "" : void 0,
      style: { width: s, height: s, ...l },
      role: c ? void 0 : "status",
      children: [
        /* @__PURE__ */ w(
          "svg",
          {
            className: S.svg,
            viewBox: "0 0 24 24",
            width: s,
            height: s,
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "round",
            "aria-hidden": "true",
            focusable: "false",
            children: /* @__PURE__ */ w("g", { ref: M, style: et, children: y.map((m, x) => /* @__PURE__ */ w("path", { d: m.d, strokeWidth: m.width, style: { opacity: m.opacity } }, x)) })
          }
        ),
        c ? null : /* @__PURE__ */ w("span", { className: S.srOnly, children: F })
      ]
    }
  );
}
const et = {
  transformOrigin: "50% 50%",
  transformBox: "view-box",
  transform: "rotate(0.000deg) scale(1.0000)"
};
export {
  ht as MorphLoader
};
