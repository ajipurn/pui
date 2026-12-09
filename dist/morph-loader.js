import "./morph-loader.css";
import { jsxs as N, jsx as w } from "react/jsx-runtime";
import { useRef as $, useState as q, useLayoutEffect as I, useEffect as V } from "react";
const k = ["cx", "cy", "len", "dir", "bend", "width", "opacity"], U = { k: 128, c: 22.5 }, G = { k: 132, c: 23.3 }, C = { k: 98, c: 19.5 }, j = 0.035, H = { k: 84, c: 18 }, z = { k: 2800, c: 110 }, b = 0.01, E = 8.5, O = 32 * Math.PI / 180, K = 330, m = { peak: 1.14, duration: 0.42, at: 0.35 };
function W(i, t, { k: s, c: e }, n) {
  const o = Math.sqrt(s), a = e / (2 * o);
  let h, c;
  if (a < 1) {
    const r = o * Math.sqrt(1 - a * a), l = Math.exp(-a * o * n), d = (t + a * o * i) / r, u = Math.cos(r * n), p = Math.sin(r * n);
    h = l * (i * u + d * p), c = l * ((d * r - a * o * i) * u - (i * r + a * o * d) * p);
  } else {
    const r = Math.sqrt(Math.max(0, a * a - 1)), l = -o * (a - r), d = -o * (a + r);
    if (l - d < 1e-6) {
      const u = Math.exp(-o * n), p = t + o * i;
      h = u * (i + p * n), c = u * (p - o * (i + p * n));
    } else {
      const u = (t - l * i) / (d - l), p = i - u;
      h = p * Math.exp(l * n) + u * Math.exp(d * n), c = p * l * Math.exp(l * n) + u * d * Math.exp(d * n);
    }
  }
  return [h, c];
}
class P {
  /** How close counts as there: the spring then lands exactly on its goal. */
  constructor(t, s = 1e-3) {
    this.x = t, this.restDelta = s, this.target = t;
  }
  x;
  restDelta;
  v = 0;
  target;
  config = U;
  /** A target that takes over at `pending.at` (seconds on the engine clock), for staggered strokes. */
  pending = null;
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
    const [s, e] = W(this.x - this.target, this.v, this.config, t), n = Math.abs(s) < this.restDelta && Math.abs(e) < this.restDelta * 10;
    this.x = n ? this.target : this.target + s, this.v = n ? 0 : e;
  }
  get resting() {
    return this.pending === null && this.x === this.target && this.v === 0;
  }
}
const M = (i, t, s, e, n) => ({
  cx: (i + s) / 2,
  cy: (t + e) / 2,
  len: Math.hypot(s - i, e - t),
  dir: Math.atan2(e - t, s - i) * 180 / Math.PI,
  bend: 0,
  width: n,
  opacity: 1
}), f = (i, t, s, e, n, o, a = 1) => ({
  cx: i,
  cy: t,
  len: s,
  dir: e,
  bend: n,
  width: o,
  opacity: a
});
function A(i, t, s) {
  if (t === "success") {
    const e = [5, 12.5], n = [10.2, 17.7], o = [19, 7.5], a = [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2], h = [(n[0] + o[0]) / 2, (n[1] + o[1]) / 2];
    return [
      M(e[0], e[1], a[0], a[1], s),
      M(a[0], a[1], n[0], n[1], s),
      M(n[0], n[1], h[0], h[1], s),
      M(h[0], h[1], o[0], o[1], s)
    ];
  }
  if (t === "error")
    return [M(6.5, 6.5, 12, 12, s), M(12, 12, 17.5, 17.5, s), M(17.5, 6.5, 12, 12, s), M(12, 12, 6.5, 17.5, s)];
  switch (i) {
    case "dots":
      return [f(5, 12, b, 0, 0, 4), f(12, 12, b, 0, 0, 4), f(19, 12, b, 0, 0, 4), f(12, 12, b, 0, 0, 0, 0)];
    case "bars":
      return [f(4.5, 12, 12, 90, 0, 3), f(9.5, 12, 12, 90, 0, 3), f(14.5, 12, 12, 90, 0, 3), f(19.5, 12, 12, 90, 0, 3)];
    case "ring": {
      const e = E * Math.cos(O), n = 2 * E * Math.sin(O), o = 1 / E;
      return [f(12, 12 - e, n, 0, o, s), f(12 + e, 12, n, 90, o, s), f(12, 12 + e, n, 180, o, s), f(12 - e, 12, n, 270, o, s)];
    }
    case "square":
      return [f(12, 5, 14, 0, 0, s), f(19, 12, 14, 90, 0, s), f(12, 19, 14, 180, 0, s), f(5, 12, 14, 270, 0, s)];
  }
}
const Y = (i) => i * i * (3 - 2 * i), R = 0.9, _ = (i) => {
  const t = Math.floor(i / R), s = Math.min(1, (i - t * R) / (R * 0.8));
  return t + Y(s);
};
function J(i, t, s, e, n) {
  if (n.dy = n.dlen = n.dw = 0, e === 0) return;
  const o = Math.PI * 2;
  switch (i) {
    case "dots": {
      if (t > 2) return;
      const a = Math.max(0, Math.sin(o * s / 0.9 - 0.8 * t)) * e;
      n.dy = -3.2 * a, n.dw = 0.6 * a;
      return;
    }
    case "bars":
      n.dlen = 3.75 * (Math.sin(o * s / 0.95 - 0.7 * t) - 1) * e;
      return;
    case "ring":
      n.dlen = 1.6 * (Math.sin(o * s / 1.4) - 1) * e;
      return;
    case "square":
      n.dlen = -8 * Math.sin(Math.PI * (_(s) % 1)) * e;
      return;
  }
}
const v = (i) => (Math.abs(i) < 5e-4 ? 0 : i).toFixed(3);
function B(i, t, s, e, n) {
  const o = e * Math.PI / 180, a = Math.cos(o) * s / 2, h = Math.sin(o) * s / 2, c = `M${v(i - a)} ${v(t - h)}`, r = `${v(i + a)} ${v(t + h)}`;
  if (Math.abs(n) < 4e-3) return `${c}L${r}`;
  const l = v(1 / Math.abs(n));
  return `${c}A${l} ${l} 0 0 ${n > 0 ? 1 : 0} ${r}`;
}
function T(i, t) {
  const s = Math.abs(i.bend.x) < 1e-3 && t.bend === 0 ? 180 : 360;
  return t.dir + s * Math.round((i.dir.x - t.dir) / s);
}
class Q {
  strokes;
  rot = new P(0, 0.01);
  amp = new P(1);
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
    this.strokes = s.map((e) => Object.fromEntries(k.map((n) => [n, new P(e[n], n === "dir" ? 0.01 : 1e-3)])));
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
    const e = A(t.variant, t.status, t.strokeWidth), n = t.status !== "loading", o = s.status !== t.status || s.reduced, a = this.clock;
    e.forEach((h, c) => {
      const r = this.strokes[c], l = { ...h, dir: T(r, h) }, d = n && o ? c * j : 0, u = n ? C : o ? G : U;
      for (const p of k) {
        const g = r[p];
        d > 0 ? g.pending = { at: a + d, target: l[p], config: u } : (g.pending = null, g.target = l[p], g.config = u);
      }
    }), n ? (this.amp.snap(0), o && (this.popStart = a, this.turnUpright())) : (o && this.amp.snap(0), this.amp.config = z, this.amp.target = 1, this.amp.pending = null, t.variant === "ring" ? this.rotMode = "spin" : t.variant === "square" ? this.rotMode = "tumble" : this.turnUpright()), this.kick();
  }
  turnUpright() {
    const t = this.rot.x;
    this.rotMode !== "spring" && (this.rot.v = this.rotVel), this.rotMode = "spring", this.rot.config = H, this.rot.target = Math.ceil(t / 360 - 1e-9) * 360;
  }
  settleInstantly() {
    this.stop();
    const { variant: t, status: s, strokeWidth: e } = this.target;
    A(t, s, e).forEach((o, a) => {
      const h = this.strokes[a], c = T(h, o);
      for (const r of k) h[r].snap(r === "dir" ? c : o[r]);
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
    return this.target.status === "loading" ? !1 : this.popStart < 0 && this.rot.resting && this.strokes.every((t) => k.every((s) => t[s].resting));
  }
  step(t) {
    const s = this.clock, e = s + t;
    this.clock = e;
    for (const h of this.strokes) for (const c of k) h[c].advance(s, e);
    this.amp.advance(s, e);
    const n = this.target.status === "loading", o = this.loopTime;
    n && (this.loopTime += t);
    const a = n ? this.amp.x : 0;
    if (this.rotMode === "spin")
      this.rotVel = K * a, this.rot.x += this.rotVel * t, this.rot.target = this.rot.x;
    else if (this.rotMode === "tumble") {
      const h = 90 * (_(this.loopTime) - _(o)) * a;
      this.rotVel = t > 0 ? h / t : 0, this.rot.x += h, this.rot.target = this.rot.x;
    } else
      this.rot.advance(s, e), this.rotVel = this.rot.v;
    if (this.popStart >= 0) {
      const h = (e - this.popStart) / m.duration;
      h >= 1 ? (this.popStart = -1, this.scale = 1) : this.scale = X(h);
    }
  }
  write() {
    const t = this.nodes;
    if (!t) return;
    const { variant: s, status: e, reduced: n } = this.target, o = e === "loading" && !n ? this.amp.x : 0;
    this.strokes.forEach((c, r) => {
      const l = t.paths[r];
      if (!l) return;
      J(s, r, this.loopTime, o, this.offset);
      const d = Math.max(b, c.len.x + this.offset.dlen);
      l.setAttribute("d", B(c.cx.x, c.cy.x + this.offset.dy, d, c.dir.x, c.bend.x)), l.setAttribute("stroke-width", String(Math.max(0, c.width.x + this.offset.dw))), l.style.opacity = String(Math.min(1, Math.max(0, c.opacity.x)));
    });
    const a = Math.round(this.rot.x * 1e3) / 1e3, h = Math.round(this.scale * 1e4) / 1e4;
    (a !== this.written.rot || h !== this.written.scale) && (this.written = { rot: a, scale: h }, t.group.style.transform = `rotate(${a}deg) scale(${h})`);
  }
}
function X(i) {
  return i < m.at ? 1 + (m.peak - 1) * D(0, 0, 0.58, 1, i / m.at) : m.peak - (m.peak - 1) * D(0.42, 0, 0.58, 1, (i - m.at) / (1 - m.at));
}
function D(i, t, s, e, n) {
  const o = (r) => 3 * (1 - r) * (1 - r) * r * i + 3 * (1 - r) * r * r * s + r * r * r, a = (r) => 3 * (1 - r) * (1 - r) * r * t + 3 * (1 - r) * r * r * e + r * r * r;
  let h = 0, c = 1;
  for (let r = 0; r < 24; r++) {
    const l = (h + c) / 2;
    o(l) < n ? h = l : c = l;
  }
  return a((h + c) / 2);
}
function Z(i, t, s) {
  return A(i, t, s).map((e) => ({ d: B(e.cx, e.cy, e.len, e.dir, e.bend), width: e.width, opacity: e.opacity }));
}
const tt = "_root_e3yz8_1", st = "_svg_e3yz8_31", et = "_srOnly_e3yz8_36", S = {
  root: tt,
  svg: st,
  srOnly: et
}, L = "(prefers-reduced-motion: reduce)";
function nt() {
  const [i, t] = q(() => typeof matchMedia == "function" && matchMedia(L).matches);
  return V(() => {
    const s = matchMedia(L), e = () => t(s.matches);
    return e(), s.addEventListener("change", e), () => s.removeEventListener("change", e);
  }, []), i;
}
function at({
  variant: i = "dots",
  status: t = "loading",
  size: s = 24,
  strokeWidth: e = 2.5,
  tone: n = !0,
  label: o = "Loading",
  successLabel: a = "Done",
  errorLabel: h = "Failed",
  decorative: c = !1,
  className: r,
  style: l
}) {
  const d = nt(), u = $(null), [p] = q(() => Z(i, t, e)), g = $(null);
  g.current ??= new Q({ variant: i, status: t, strokeWidth: e, reduced: d }), I(() => {
    g.current?.set({ variant: i, status: t, strokeWidth: e, reduced: d });
  }, [i, t, e, d]), I(() => {
    const y = u.current, x = g.current;
    if (!(!y || !x))
      return x.attach({ group: y, paths: [...y.querySelectorAll("path")] }), () => x.attach(null);
  }, []);
  const F = t === "success" ? a : t === "error" ? h : o;
  return /* @__PURE__ */ N(
    "span",
    {
      className: r ? `${S.root} ${r}` : S.root,
      "data-status": t,
      "data-tone": n ? "" : void 0,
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
            children: /* @__PURE__ */ w("g", { ref: u, style: it, children: p.map((y, x) => /* @__PURE__ */ w("path", { d: y.d, strokeWidth: y.width, style: { opacity: y.opacity } }, x)) })
          }
        ),
        c ? null : /* @__PURE__ */ w("span", { className: S.srOnly, children: F })
      ]
    }
  );
}
const it = {
  transformOrigin: "50% 50%",
  transformBox: "view-box",
  transform: "rotate(0.000deg) scale(1.0000)"
};
export {
  at as MorphLoader
};
