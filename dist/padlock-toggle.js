import "./padlock-toggle.css";
import "./pui-foundation.css";
import { jsxs as d, jsx as n } from "react/jsx-runtime";
import { isComposing as ls } from "@ui-sdk/core";
import { useId as cs, useState as hs, useRef as B, useLayoutEffect as H } from "react";
import { u as ds } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as f } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const X = 1 / 240, w = (y, i = 0, s = 1) => Math.min(s, Math.max(i, y)), r = (y) => Math.round(y * 1e3) / 1e3, ps = Math.PI / 180, F = (y) => 1 - (1 - w(y)) ** 3, fs = (y) => {
  const i = w(y);
  let s = 0, a = 1;
  for (let b = 0; b < 24; b++) {
    const c = (s + a) / 2;
    3 * (1 - c) * c * c * 0.58 + c ** 3 < i ? s = c : a = c;
  }
  const h = (s + a) / 2;
  return 3 * (1 - h) * h * h + h ** 3;
}, L = -19.643, G = -24.83, R = -36, K = -7, us = 5, u = { eps: 1e-3, restSpeed: 0.01 };
class gs {
  parts = null;
  cache = /* @__PURE__ */ new Map();
  raf = 0;
  last = 0;
  time = Math.random() * 40;
  visible = !0;
  locked = !1;
  reduced = !1;
  hover = null;
  focused = !1;
  pressed = !1;
  /** While dragging: where the finger wants the shackle, in % of its box. */
  drag = null;
  y = new f(L, { stiffness: 430, damping: 15.8, ...u });
  swivel = new f(R, { stiffness: 620, damping: 34, ...u });
  lean = new f(K, { stiffness: 217, damping: 8.5, ...u });
  dip = new f(0, { stiffness: 560, damping: 17, ...u });
  squash = new f(0, { stiffness: 900, damping: 22, ...u });
  nod = new f(0, { stiffness: 129, damping: 11, ...u });
  tiltX = new f(0, { stiffness: 143, damping: 18.1, ...u });
  tiltY = new f(0, { stiffness: 143, damping: 18.1, ...u });
  press = new f(1, { stiffness: 900, damping: 60, ...u });
  glow = new f(0, { stiffness: 121, damping: 22, ...u });
  spill = new f(0, { stiffness: 121, damping: 22, ...u });
  bloom = new f(0, { stiffness: 121, damping: 22, ...u });
  sheenX = new f(63.636, { stiffness: 77, damping: 14.6, ...u });
  sheenO = new f(0.42, { stiffness: 36.4, damping: 11.9, ...u });
  /** One drag asks for one change. */
  requested = !1;
  swivelAt = 0;
  leanAt = 0;
  igniteAt = -9;
  landed = !0;
  lastRest = 0;
  lit = !1;
  collared = !0;
  /** The shackle landed in the body (true) or hit its collar on the way out (false). */
  onSnap = () => {
  };
  /** A drag asked to lock or unlock. */
  onRequest = () => {
  };
  attach(i) {
    const s = (a) => i.querySelector(`[data-n="${a}"]`);
    this.parts = Object.fromEntries(["rig", "floor", "lock", "top", "ao", "shackle", "shade", "spec", "front", "spill", "glow", "bloom", "ring", "sheen", "sweep"].map((a) => [a, s(a)])), this.cache.clear();
  }
  detach() {
    cancelAnimationFrame(this.raf), this.raf = 0, this.parts = null;
  }
  setVisible(i) {
    this.visible = i, i && this.kick();
  }
  /** Snaps every part to the resting pose of a state, for first paint and reduced motion. */
  pose(i) {
    this.locked = i, this.y.x = this.y.target = i ? 0 : L, this.swivel.x = this.swivel.target = i ? 0 : R, this.lean.x = this.lean.target = i ? 0 : K;
    for (const s of [this.y, this.swivel, this.lean, this.dip, this.squash, this.nod, this.tiltX, this.tiltY]) s.v = 0;
    for (const [s, a] of [[this.glow, 0.9], [this.spill, 0.6], [this.bloom, 0.48]])
      s.x = s.target = i ? a : 0, s.v = 0;
    this.landed = this.collared = !0, this.igniteAt = -9, this.write(!0);
  }
  setLocked(i) {
    if (i === this.locked) return;
    if (this.locked = i, this.reduced) return this.pose(i);
    const s = this.time;
    if (i)
      this.landed = !1, this.swivel.tune({ stiffness: 620, damping: 34 }), this.lean.tune({ stiffness: 217, damping: 8.5 }), this.swivelAt = s, this.leanAt = s + 0.05;
    else {
      this.collared = !1, this.y.v = -295, this.dip.v += 12.5, this.squash.v += 0.6, this.swivel.tune({ stiffness: 206, damping: 13.8 }), this.lean.tune({ stiffness: 127, damping: 7.5 }), this.swivelAt = s + 0.035, this.leanAt = s + 0.06;
      for (const a of [this.glow, this.spill, this.bloom]) a.tune({ stiffness: 121, damping: 22 });
      this.igniteAt = -9;
    }
    this.sheenX.x = 247, this.sheenX.v = 0, this.catchUp(), this.kick();
  }
  /** Steps from the last frame to now, so a change shows in the very next paint. */
  catchUp() {
    if (!this.raf || !this.last) return;
    const i = performance.now();
    for (let s = w((i - this.last) / 1e3, 0, 1 / 30); s > 1e-9; s -= X) this.step(Math.min(X, s));
    this.last = i, this.write(!1);
  }
  /** Presses the padlock down (a held Space or pointer); the leg starts to turn a beat later. */
  setPressed(i) {
    i !== this.pressed && (this.pressed = i, i && (this.swivelAt = Math.max(this.swivelAt, this.time + 0.06), this.leanAt = Math.max(this.leanAt, this.time + 0.1)), this.kick());
  }
  kick() {
    if (this.reduced || !this.parts) return this.write(!0);
    !this.raf && this.visible && (this.last = 0, this.raf = requestAnimationFrame(this.frame));
  }
  frame = (i) => {
    if (this.raf = 0, !this.parts || !this.visible) return;
    const s = this.last ? w((i - this.last) / 1e3, 0, 0.05) : 1 / 60;
    this.last = Math.max(i, this.last);
    for (let a = s; a > 1e-9; a -= X) this.step(Math.min(X, a));
    this.write(!1), this.raf = requestAnimationFrame(this.frame);
  };
  /** Where the short leg rests on the top plate while it is out of line with its hole. */
  rest() {
    return -12.87 - 7.1 * Math.sin(Math.abs(this.swivel.x) * ps) + 0.22 * this.lean.x;
  }
  step(i) {
    const s = this.time += i, a = !this.locked, h = this.drag !== null ? w(this.drag / L) : this.pressed && a ? 0.78 : 1;
    s >= this.swivelAt && (this.swivel.target = a ? R * h : 0), s >= this.leanAt && (this.lean.target = a ? this.pressed || this.drag !== null ? -4 : K : 0), this.y.target = a && !this.pressed && this.drag === null ? L : 0;
    for (const v of [this.swivel, this.lean, this.dip, this.squash, this.nod, this.press, this.sheenX, this.sheenO, this.tiltX, this.tiltY, this.glow, this.spill, this.bloom]) v.step(i);
    const b = Math.abs(this.swivel.x) < us;
    this.y.tune({ stiffness: this.locked && b ? 900 : 430, damping: 15.8 }), this.drag !== null ? (this.y.x = a ? w(this.drag, G, 0) : w(this.drag * 0.25, -2.5, 0), this.y.v = 0) : this.y.step(i);
    const c = this.rest();
    !b && this.y.x > c && (this.y.x = c, this.y.v = Math.min(this.y.v, (c - this.lastRest) / i)), this.lastRest = c, this.y.x < G && (this.y.x = G, this.y.v = -this.y.v * 0.14, this.collared || (this.collared = !0, this.onSnap(!1))), this.y.x > 0 && (this.y.x = 0, this.y.v = 0, !this.landed && this.locked && this.land()), this.drag !== null && !this.requested && (a && b && this.drag > -2 && this.request(!0), !a && this.drag < -8 && this.request(!1));
    const g = this.hover;
    this.tiltX.target = g ? (0.5 - g.y) * 10.6 : 0.8 * Math.sin(0.31 * s), this.tiltY.target = g ? (g.x - 0.5) * 16 : 1.4 * Math.sin(0.45 * s), this.sheenX.target = g ? 63.636 + 282 * (g.x - 0.5) : 63.636 + 79 * Math.sin(0.387 * s);
    const k = g !== null || this.focused;
    if (this.lit && !k && (this.sheenO.v -= 3.5), this.lit = k, this.sheenO.target = k ? 1 : 0.42, this.sheenO.tune({ stiffness: k ? 390 : 36.4, damping: k ? 70 : 11.9 }), this.press.target = this.pressed || this.drag !== null ? 0.97 : 1, this.press.tune({ stiffness: this.pressed ? 3025 : 900, damping: this.pressed ? 110 : 60 }), this.locked && this.landed) {
      const v = Math.sin(1.4 * s), N = s - this.igniteAt < 0.6;
      this.glow.target = N ? 1.3 : 0.9 + 0.1 * v, this.spill.target = 0.6 + 0.08 * v, this.bloom.target = 0.48 + 0.1 * v;
    } else for (const v of [this.glow, this.spill, this.bloom]) v.target = 0;
  }
  request(i) {
    this.requested = !0, this.drag = null, this.onRequest(i);
  }
  /** The shackle hits the floor of the body. */
  land() {
    this.landed = !0, this.dip.v += 22.9, this.squash.v -= 0.6, this.nod.v -= 9, this.igniteAt = this.time, Object.assign(this.glow, { x: 0.29, v: 0 }), Object.assign(this.spill, { x: 0.313, v: 4.8 }), Object.assign(this.bloom, { x: 0.5, v: 4.2 }), this.glow.tune({ stiffness: 392, damping: 51 }), this.spill.tune({ stiffness: 105, damping: 11.7 }), this.bloom.tune({ stiffness: 64.7, damping: 11.7 }), this.onSnap(!0);
  }
  set(i, s, a) {
    const h = `${i.dataset.n}.${s}`;
    this.cache.get(h) !== a && (this.cache.set(h, a), i.style[s] = a);
  }
  write(i) {
    const s = this.parts;
    if (!s) return;
    const a = this.time, h = this.y.x, b = this.swivel.x, c = w(-b / -R), g = i || this.reduced ? 0 : (0.45 * Math.sin(0.77 * a) + 0.8 * Math.sin(1.9 * a)) * w(h / L), k = this.lean.x + g, v = i ? 0 : this.tiltX.x + this.nod.x, N = i ? 0 : this.tiltY.x, $ = this.dip.x, A = this.squash.x;
    this.set(s.rig, "transform", `perspective(720px) rotateX(${r(v)}deg) rotateY(${r(N)}deg) scale(${r(this.press.x)})`), this.set(s.floor, "transform", `translate3d(${r(-0.6 * N)}%, 0px, 0px) scale(${r(1 - 0.0437 * $)}, ${r(1 - 0.065 * $)})`), this.set(s.floor, "opacity", String(r(0.8 + 0.105 * $))), this.set(s.lock, "transform", `translate3d(0px, ${r($)}%, 0px)`);
    const P = `scale(${r(1 - 0.45 * A)}, ${r(1 + A)})`;
    this.set(s.top, "transform", P), this.set(s.front, "transform", P), this.set(s.ao, "opacity", String(r(w(1 + h / 8)))), this.set(s.shackle, "transform", `translate3d(0px, ${r(h)}%, 0px) perspective(320px) rotateY(${r(b)}deg) rotate(${r(k)}deg)`), this.set(s.shade, "opacity", String(r(0.3 * c))), this.set(s.spec, "transform", `translate3d(${r(0.0544 * b - 0.132 * N)}%, ${r(0.107 * v)}%, 0px)`), this.set(s.spec, "opacity", String(r(1 - 0.35 * c))), this.set(s.glow, "opacity", String(r(w(this.glow.x)))), this.set(s.spill, "opacity", String(r(w(this.spill.x))));
    const m = i ? 9 : a - this.igniteAt;
    this.set(s.bloom, "opacity", String(r(w(this.bloom.x)))), this.set(s.bloom, "transform", `scale(${r(m < 1.25 ? 1.65 - 0.65 * F(m / 1.25) : 1)})`), this.set(s.ring, "opacity", String(r(m < 0.86 ? 0.8 * (1 - fs(m / 0.86)) : 0))), this.set(s.ring, "transform", `scale(${r(m < 0.83 ? 0.6 + 1.9 * F(m / 0.83) : 2.5)})`), this.set(s.sweep, "opacity", String(r(m < 0.75 ? Math.sin(Math.PI * m / 0.75) : 0))), this.set(s.sweep, "transform", `translate3d(${r(m < 0.785 ? -110 + 540 * F(m / 0.785) : 430)}%, 0px, 0px) skewX(-18deg)`), this.set(s.sheen, "transform", `translate3d(${r(i ? 63.636 : this.sheenX.x)}%, 0px, 0px)`), this.set(s.sheen, "opacity", String(r(i ? 0.42 : this.sheenO.x)));
  }
}
const ms = "_root_j1o4p_5", _s = "_pad_j1o4p_42", ws = "_rig_j1o4p_79", ys = "_lock_j1o4p_80", bs = "_topLayer_j1o4p_81", vs = "_frontLayer_j1o4p_82", xs = "_floor_j1o4p_101", ks = "_top_j1o4p_81", Ns = "_hole_j1o4p_130", js = "_ao_j1o4p_146", Ms = "_shackle_j1o4p_156", $s = "_art_j1o4p_166", Ss = "_barHi_j1o4p_175", As = "_barMid_j1o4p_179", qs = "_barLo_j1o4p_183", Bs = "_barEdge_j1o4p_187", Ls = "_barBody_j1o4p_188", Ps = "_barCore_j1o4p_189", Es = "_shadeBar_j1o4p_190", Ys = "_specBar_j1o4p_191", Os = "_groove_j1o4p_212", Cs = "_shade_j1o4p_190", Ts = "_spec_j1o4p_191", Xs = "_body_j1o4p_243", Rs = "_chamfer_j1o4p_275", Is = "_escutcheon_j1o4p_287", Us = "_spill_j1o4p_303", Hs = "_keyhole_j1o4p_304", Fs = "_glow_j1o4p_305", Gs = "_wellTop_j1o4p_319", Ks = "_wellBottom_j1o4p_323", Vs = "_litCore_j1o4p_331", zs = "_litMid_j1o4p_335", Ds = "_litEdge_j1o4p_339", Ws = "_bloom_j1o4p_343", Zs = "_ring_j1o4p_352", Js = "_sheen_j1o4p_361", Qs = "_sweep_j1o4p_362", st = "_caption_j1o4p_388", tt = "_words_j1o4p_396", et = "_descs_j1o4p_397", it = "_word_j1o4p_396", nt = "_desc_j1o4p_397", at = "_sr_j1o4p_447", e = {
  root: ms,
  pad: _s,
  rig: ws,
  lock: ys,
  topLayer: bs,
  frontLayer: vs,
  floor: xs,
  top: ks,
  hole: Ns,
  ao: js,
  shackle: Ms,
  art: $s,
  barHi: Ss,
  barMid: As,
  barLo: qs,
  barEdge: Bs,
  barBody: Ls,
  barCore: Ps,
  shadeBar: Es,
  specBar: Ys,
  groove: Os,
  shade: Cs,
  spec: Ts,
  body: Xs,
  chamfer: Rs,
  escutcheon: Is,
  spill: Us,
  keyhole: Hs,
  glow: Fs,
  wellTop: Gs,
  wellBottom: Ks,
  litCore: Vs,
  litMid: zs,
  litEdge: Ds,
  bloom: Ws,
  ring: Zs,
  sheen: Js,
  sweep: Qs,
  caption: st,
  words: tt,
  descs: et,
  word: it,
  desc: nt,
  sr: at
}, O = "M16 108V40a30 30 0 0 1 60 0v32", D = "M15 7.9a4.6 4.6 0 0 1 2.3 8.58l1.3 6.72a1 1 0 0 1-1 1.2h-5.2a1 1 0 0 1-1-1.2l1.3-6.72A4.6 4.6 0 0 1 15 7.9Z";
function pt({
  checked: y,
  defaultChecked: i = !1,
  onCheckedChange: s,
  onSnap: a,
  onLabel: h = "Private",
  offLabel: b = "Public",
  onDescription: c = "Only you and invited members can open it",
  offDescription: g = "Anyone with the link can view",
  label: k,
  size: v = 132,
  name: N,
  haptics: $ = !0,
  disabled: A = !1,
  accent: P,
  className: m,
  style: W
}) {
  const j = cs(), E = ds(), [Z, J] = hs(i), _ = y ?? Z, C = B(null), p = B(null);
  p.current ??= new gs();
  const q = B(null), T = B(!1), Y = B({ onCheckedChange: s, onSnap: a, haptics: $, controlled: y });
  Y.current = { onCheckedChange: s, onSnap: a, haptics: $, controlled: y };
  const I = (t) => {
    Y.current.onCheckedChange?.(t), Y.current.controlled === void 0 && J(t);
  };
  H(() => {
    const t = p.current;
    t.attach(C.current), t.pose(_), t.onSnap = (M) => {
      Y.current.haptics && navigator.vibrate?.(M ? 12 : 8), Y.current.onSnap?.(M);
    }, t.onRequest = (M) => {
      T.current = !0, I(M);
    };
    let l = !0;
    const o = () => t.setVisible(l && !document.hidden), x = new IntersectionObserver(([M]) => {
      l = M.isIntersecting, o();
    });
    return x.observe(C.current), document.addEventListener("visibilitychange", o), t.kick(), () => {
      x.disconnect(), document.removeEventListener("visibilitychange", o), t.detach();
    };
  }, []), H(() => {
    const t = p.current;
    t.reduced = E, E && t.pose(t.locked), t.kick();
  }, [E]), H(() => {
    const t = p.current;
    t.locked !== _ && (t.setLocked(_), E && C.current.querySelector('[data-n="shackle"]')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }));
  }, [_, E]);
  const U = (t, l) => ({ x: (t.clientX - l.left) / l.width, y: (t.clientY - l.top) / l.height }), S = B(null), Q = (t) => {
    if (t.pointerType !== "mouse") return;
    const l = p.current;
    S.current = t.currentTarget.getBoundingClientRect();
    const o = U(t, S.current);
    l.sheenX.x = o.x < 0.5 ? -140 : 267, l.sheenX.v = 0, l.hover = o, l.kick();
  }, ss = (t) => {
    t.pointerType !== "mouse" || q.current || (p.current.hover = null);
  }, ts = (t) => {
    if (A || t.button !== 0) return;
    const l = p.current, o = t.currentTarget.getBoundingClientRect();
    S.current = o, t.currentTarget.setPointerCapture(t.pointerId), q.current = { id: t.pointerId, startY: t.clientY, from: l.y.x, scale: o.height * (56 / 88) / 100, dragging: !1, lastY: t.clientY, lastT: t.timeStamp, velocity: 0 }, l.requested = !1, l.setPressed(!0);
  }, es = (t) => {
    const l = p.current;
    t.pointerType === "mouse" && S.current && !q.current && (l.hover = U(t, S.current));
    const o = q.current;
    if (!o || o.id !== t.pointerId) return;
    const x = t.clientY - o.startY;
    !o.dragging && Math.abs(x) > 4 && (o.dragging = !0);
    const M = Math.max(1, t.timeStamp - o.lastT);
    o.velocity = (t.clientY - o.lastY) / o.scale / (M / 1e3), o.lastY = t.clientY, o.lastT = t.timeStamp, o.dragging && !l.requested && (l.setPressed(!1), l.drag = o.from + x / o.scale);
  }, V = (t) => {
    const l = q.current;
    if (!l || l.id !== t.pointerId) return;
    const o = p.current;
    if (q.current = null, o.setPressed(!1), l.dragging && (T.current = !0, !o.requested && !o.locked && l.velocity > 120 && o.y.x > L * 0.9 && (o.requested = !0, I(!0)), o.drag = null), t.pointerType === "mouse" && S.current) {
      const x = U(t, S.current);
      o.hover = x.x >= 0 && x.x <= 1 && x.y >= 0 && x.y <= 1 ? x : null;
    }
    o.kick();
  }, is = () => {
    if (T.current) {
      T.current = !1;
      return;
    }
    A || I(!_);
  }, ns = (t) => {
    ls(t) || t.key === " " && !t.repeat && p.current.setPressed(!0);
  }, as = (t) => {
    t.key === " " && p.current.setPressed(!1);
  }, os = (t) => {
    p.current.focused = t.currentTarget.matches(":focus-visible"), p.current.kick();
  }, z = _ ? c : g, rs = { "--pl-size": `${v}px`, ...P ? { "--pl-accent": P } : null, ...W };
  return /* @__PURE__ */ d("div", { ref: C, className: m ? `${e.root} ${m}` : e.root, style: rs, "data-locked": _ ? "" : void 0, children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": _,
        "aria-label": k ?? h,
        "aria-describedby": z ? `${j}-desc` : void 0,
        className: e.pad,
        "data-n": "pad",
        disabled: A,
        onClick: is,
        onPointerEnter: Q,
        onPointerLeave: ss,
        onPointerDown: ts,
        onPointerMove: es,
        onPointerUp: V,
        onPointerCancel: V,
        onKeyDown: ns,
        onKeyUp: as,
        onFocus: os,
        onBlur: () => {
          p.current.focused = !1, p.current.setPressed(!1);
        },
        children: /* @__PURE__ */ d("span", { className: e.rig, "data-n": "rig", "aria-hidden": "true", children: [
          /* @__PURE__ */ n("span", { className: e.floor, "data-n": "floor" }),
          /* @__PURE__ */ d("span", { className: e.lock, "data-n": "lock", children: [
            /* @__PURE__ */ n("span", { className: e.topLayer, "data-n": "top", children: /* @__PURE__ */ d("span", { className: e.top, children: [
              /* @__PURE__ */ n("span", { className: e.hole, "data-leg": "long" }),
              /* @__PURE__ */ n("span", { className: e.hole, "data-leg": "short" }),
              /* @__PURE__ */ n("span", { className: e.ao, "data-n": "ao" })
            ] }) }),
            /* @__PURE__ */ d("span", { className: e.shackle, "data-n": "shackle", children: [
              /* @__PURE__ */ d("svg", { className: e.art, viewBox: "0 0 92 112", focusable: "false", children: [
                /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${j}-bar`, x1: "0", y1: "0", x2: "0", y2: "112", gradientUnits: "userSpaceOnUse", children: [
                  /* @__PURE__ */ n("stop", { offset: "0", className: e.barHi }),
                  /* @__PURE__ */ n("stop", { offset: ".45", className: e.barMid }),
                  /* @__PURE__ */ n("stop", { offset: "1", className: e.barLo })
                ] }) }),
                /* @__PURE__ */ n("path", { d: O, className: e.barEdge }),
                /* @__PURE__ */ n("path", { d: O, className: e.barBody, stroke: `url(#${j}-bar)` }),
                /* @__PURE__ */ n("path", { d: O, className: e.barCore, transform: "translate(-1.3 -.9)" }),
                /* @__PURE__ */ n("path", { d: "M76 66v3", className: e.groove })
              ] }),
              /* @__PURE__ */ n("span", { className: e.shade, "data-n": "shade", children: /* @__PURE__ */ n("svg", { className: e.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: O, className: e.shadeBar }) }) }),
              /* @__PURE__ */ n("span", { className: e.spec, "data-n": "spec", children: /* @__PURE__ */ n("svg", { className: e.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: O, className: e.specBar, transform: "translate(-2.7 -1.8)" }) }) })
            ] }),
            /* @__PURE__ */ n("span", { className: e.frontLayer, "data-n": "front", children: /* @__PURE__ */ d("span", { className: e.body, children: [
              /* @__PURE__ */ n("span", { className: e.chamfer }),
              /* @__PURE__ */ d("span", { className: e.escutcheon, children: [
                /* @__PURE__ */ n("span", { className: e.spill, "data-n": "spill" }),
                /* @__PURE__ */ d("svg", { className: e.keyhole, viewBox: "0 0 30 30", focusable: "false", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${j}-well`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: e.wellTop }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: e.wellBottom })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: D, fill: `url(#${j}-well)` })
                ] }),
                /* @__PURE__ */ d("svg", { className: e.glow, viewBox: "0 0 30 30", focusable: "false", "data-n": "glow", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("radialGradient", { id: `${j}-lit`, cx: "15", cy: "13", r: "11", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: e.litCore }),
                    /* @__PURE__ */ n("stop", { offset: ".55", className: e.litMid }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: e.litEdge })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: D, fill: `url(#${j}-lit)` })
                ] }),
                /* @__PURE__ */ n("span", { className: e.bloom, "data-n": "bloom" }),
                /* @__PURE__ */ n("span", { className: e.ring, "data-n": "ring" })
              ] }),
              /* @__PURE__ */ n("span", { className: e.sheen, "data-n": "sheen" }),
              /* @__PURE__ */ n("span", { className: e.sweep, "data-n": "sweep" })
            ] }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ d("div", { className: e.caption, "aria-hidden": "true", children: [
      /* @__PURE__ */ d("span", { className: e.words, children: [
        /* @__PURE__ */ n("span", { className: e.word, "data-w": "on", "data-active": _ ? "" : void 0, children: h }),
        /* @__PURE__ */ n("span", { className: e.word, "data-w": "off", "data-active": _ ? void 0 : "", children: b })
      ] }),
      /* @__PURE__ */ d("span", { className: e.descs, children: [
        /* @__PURE__ */ n("span", { className: e.desc, "data-w": "on", "data-active": _ ? "" : void 0, children: c }),
        /* @__PURE__ */ n("span", { className: e.desc, "data-w": "off", "data-active": _ ? void 0 : "", children: g })
      ] })
    ] }),
    /* @__PURE__ */ n("span", { id: `${j}-desc`, className: e.sr, children: z }),
    N && _ && /* @__PURE__ */ n("input", { type: "hidden", name: N, value: "on" })
  ] });
}
export {
  pt as PadlockToggle
};
