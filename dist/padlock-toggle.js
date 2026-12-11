import "./padlock-toggle.css";
import { jsxs as d, jsx as n } from "react/jsx-runtime";
import { useId as ls, useState as cs, useRef as L, useLayoutEffect as H } from "react";
import { u as hs } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { S as f } from "./chunks/spring-D7E6BJgv.js";
const R = 1 / 240, _ = (w, i = 0, s = 1) => Math.min(s, Math.max(i, w)), o = (w) => Math.round(w * 1e3) / 1e3, ds = Math.PI / 180, F = (w) => 1 - (1 - _(w)) ** 3, ps = (w) => {
  const i = _(w);
  let s = 0, a = 1;
  for (let b = 0; b < 24; b++) {
    const c = (s + a) / 2;
    3 * (1 - c) * c * c * 0.58 + c ** 3 < i ? s = c : a = c;
  }
  const h = (s + a) / 2;
  return 3 * (1 - h) * h * h + h ** 3;
}, P = -19.643, G = -24.83, I = -36, K = -7, fs = 5, g = { eps: 1e-3, restSpeed: 0.01 };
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
  y = new f(P, { stiffness: 430, damping: 15.8, ...g });
  swivel = new f(I, { stiffness: 620, damping: 34, ...g });
  lean = new f(K, { stiffness: 217, damping: 8.5, ...g });
  dip = new f(0, { stiffness: 560, damping: 17, ...g });
  squash = new f(0, { stiffness: 900, damping: 22, ...g });
  nod = new f(0, { stiffness: 129, damping: 11, ...g });
  tiltX = new f(0, { stiffness: 143, damping: 18.1, ...g });
  tiltY = new f(0, { stiffness: 143, damping: 18.1, ...g });
  press = new f(1, { stiffness: 900, damping: 60, ...g });
  glow = new f(0, { stiffness: 121, damping: 22, ...g });
  spill = new f(0, { stiffness: 121, damping: 22, ...g });
  bloom = new f(0, { stiffness: 121, damping: 22, ...g });
  sheenX = new f(63.636, { stiffness: 77, damping: 14.6, ...g });
  sheenO = new f(0.42, { stiffness: 36.4, damping: 11.9, ...g });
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
    this.locked = i, this.y.x = this.y.target = i ? 0 : P, this.swivel.x = this.swivel.target = i ? 0 : I, this.lean.x = this.lean.target = i ? 0 : K;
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
    for (let s = _((i - this.last) / 1e3, 0, 1 / 30); s > 1e-9; s -= R) this.step(Math.min(R, s));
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
    const s = this.last ? _((i - this.last) / 1e3, 0, 0.05) : 1 / 60;
    this.last = Math.max(i, this.last);
    for (let a = s; a > 1e-9; a -= R) this.step(Math.min(R, a));
    this.write(!1), this.raf = requestAnimationFrame(this.frame);
  };
  /** Where the short leg rests on the top plate while it is out of line with its hole. */
  rest() {
    return -12.87 - 7.1 * Math.sin(Math.abs(this.swivel.x) * ds) + 0.22 * this.lean.x;
  }
  step(i) {
    const s = this.time += i, a = !this.locked, h = this.drag !== null ? _(this.drag / P) : this.pressed && a ? 0.78 : 1;
    s >= this.swivelAt && (this.swivel.target = a ? I * h : 0), s >= this.leanAt && (this.lean.target = a ? this.pressed || this.drag !== null ? -4 : K : 0), this.y.target = a && !this.pressed && this.drag === null ? P : 0;
    for (const v of [this.swivel, this.lean, this.dip, this.squash, this.nod, this.press, this.sheenX, this.sheenO, this.tiltX, this.tiltY, this.glow, this.spill, this.bloom]) v.step(i);
    const b = Math.abs(this.swivel.x) < fs;
    this.y.tune({ stiffness: this.locked && b ? 900 : 430, damping: 15.8 }), this.drag !== null ? (this.y.x = a ? _(this.drag, G, 0) : _(this.drag * 0.25, -2.5, 0), this.y.v = 0) : this.y.step(i);
    const c = this.rest();
    !b && this.y.x > c && (this.y.x = c, this.y.v = Math.min(this.y.v, (c - this.lastRest) / i)), this.lastRest = c, this.y.x < G && (this.y.x = G, this.y.v = -this.y.v * 0.14, this.collared || (this.collared = !0, this.onSnap(!1))), this.y.x > 0 && (this.y.x = 0, this.y.v = 0, !this.landed && this.locked && this.land()), this.drag !== null && !this.requested && (a && b && this.drag > -2 && this.request(!0), !a && this.drag < -8 && this.request(!1));
    const u = this.hover;
    this.tiltX.target = u ? (0.5 - u.y) * 10.6 : 0.8 * Math.sin(0.31 * s), this.tiltY.target = u ? (u.x - 0.5) * 16 : 1.4 * Math.sin(0.45 * s), this.sheenX.target = u ? 63.636 + 282 * (u.x - 0.5) : 63.636 + 79 * Math.sin(0.387 * s);
    const k = u !== null || this.focused;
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
    const a = this.time, h = this.y.x, b = this.swivel.x, c = _(-b / -I), u = i || this.reduced ? 0 : (0.45 * Math.sin(0.77 * a) + 0.8 * Math.sin(1.9 * a)) * _(h / P), k = this.lean.x + u, v = i ? 0 : this.tiltX.x + this.nod.x, N = i ? 0 : this.tiltY.x, S = this.dip.x, q = this.squash.x;
    this.set(s.rig, "transform", `perspective(720px) rotateX(${o(v)}deg) rotateY(${o(N)}deg) scale(${o(this.press.x)})`), this.set(s.floor, "transform", `translate3d(${o(-0.6 * N)}%, 0px, 0px) scale(${o(1 - 0.0437 * S)}, ${o(1 - 0.065 * S)})`), this.set(s.floor, "opacity", String(o(0.8 + 0.105 * S))), this.set(s.lock, "transform", `translate3d(0px, ${o(S)}%, 0px)`);
    const E = `scale(${o(1 - 0.45 * q)}, ${o(1 + q)})`;
    this.set(s.top, "transform", E), this.set(s.front, "transform", E), this.set(s.ao, "opacity", String(o(_(1 + h / 8)))), this.set(s.shackle, "transform", `translate3d(0px, ${o(h)}%, 0px) perspective(320px) rotateY(${o(b)}deg) rotate(${o(k)}deg)`), this.set(s.shade, "opacity", String(o(0.3 * c))), this.set(s.spec, "transform", `translate3d(${o(0.0544 * b - 0.132 * N)}%, ${o(0.107 * v)}%, 0px)`), this.set(s.spec, "opacity", String(o(1 - 0.35 * c))), this.set(s.glow, "opacity", String(o(_(this.glow.x)))), this.set(s.spill, "opacity", String(o(_(this.spill.x))));
    const m = i ? 9 : a - this.igniteAt;
    this.set(s.bloom, "opacity", String(o(_(this.bloom.x)))), this.set(s.bloom, "transform", `scale(${o(m < 1.25 ? 1.65 - 0.65 * F(m / 1.25) : 1)})`), this.set(s.ring, "opacity", String(o(m < 0.86 ? 0.8 * (1 - ps(m / 0.86)) : 0))), this.set(s.ring, "transform", `scale(${o(m < 0.83 ? 0.6 + 1.9 * F(m / 0.83) : 2.5)})`), this.set(s.sweep, "opacity", String(o(m < 0.75 ? Math.sin(Math.PI * m / 0.75) : 0))), this.set(s.sweep, "transform", `translate3d(${o(m < 0.785 ? -110 + 540 * F(m / 0.785) : 430)}%, 0px, 0px) skewX(-18deg)`), this.set(s.sheen, "transform", `translate3d(${o(i ? 63.636 : this.sheenX.x)}%, 0px, 0px)`), this.set(s.sheen, "opacity", String(o(i ? 0.42 : this.sheenO.x)));
  }
}
const us = "_root_1ygn1_5", ms = "_pad_1ygn1_46", ys = "_rig_1ygn1_83", _s = "_lock_1ygn1_84", ws = "_topLayer_1ygn1_85", bs = "_frontLayer_1ygn1_86", vs = "_floor_1ygn1_106", xs = "_top_1ygn1_85", ks = "_hole_1ygn1_136", Ns = "_ao_1ygn1_152", Ms = "_shackle_1ygn1_163", $s = "_art_1ygn1_174", Ss = "_barHi_1ygn1_183", As = "_barMid_1ygn1_187", qs = "_barLo_1ygn1_191", Bs = "_barEdge_1ygn1_195", Ls = "_barBody_1ygn1_196", Ps = "_barCore_1ygn1_197", Es = "_shadeBar_1ygn1_198", Ys = "_specBar_1ygn1_199", Os = "_groove_1ygn1_220", Ts = "_shade_1ygn1_198", Cs = "_spec_1ygn1_199", Xs = "_body_1ygn1_252", Rs = "_chamfer_1ygn1_284", Is = "_escutcheon_1ygn1_296", Us = "_spill_1ygn1_312", js = "_keyhole_1ygn1_313", Hs = "_glow_1ygn1_314", Fs = "_wellTop_1ygn1_329", Gs = "_wellBottom_1ygn1_333", Ks = "_litCore_1ygn1_342", Vs = "_litMid_1ygn1_346", zs = "_litEdge_1ygn1_350", Ds = "_bloom_1ygn1_354", Ws = "_ring_1ygn1_364", Zs = "_sheen_1ygn1_374", Js = "_sweep_1ygn1_375", Qs = "_caption_1ygn1_397", st = "_words_1ygn1_405", tt = "_descs_1ygn1_406", et = "_word_1ygn1_405", it = "_desc_1ygn1_406", nt = "_sr_1ygn1_455", e = {
  root: us,
  pad: ms,
  rig: ys,
  lock: _s,
  topLayer: ws,
  frontLayer: bs,
  floor: vs,
  top: xs,
  hole: ks,
  ao: Ns,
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
  shade: Ts,
  spec: Cs,
  body: Xs,
  chamfer: Rs,
  escutcheon: Is,
  spill: Us,
  keyhole: js,
  glow: Hs,
  wellTop: Fs,
  wellBottom: Gs,
  litCore: Ks,
  litMid: Vs,
  litEdge: zs,
  bloom: Ds,
  ring: Ws,
  sheen: Zs,
  sweep: Js,
  caption: Qs,
  words: st,
  descs: tt,
  word: et,
  desc: it,
  sr: nt
}, T = "M16 108V40a30 30 0 0 1 60 0v32", D = "M15 7.9a4.6 4.6 0 0 1 2.3 8.58l1.3 6.72a1 1 0 0 1-1 1.2h-5.2a1 1 0 0 1-1-1.2l1.3-6.72A4.6 4.6 0 0 1 15 7.9Z";
function ct({
  checked: w,
  defaultChecked: i = !1,
  onCheckedChange: s,
  onSnap: a,
  onLabel: h = "Private",
  offLabel: b = "Public",
  onDescription: c = "Only you and invited members can open it",
  offDescription: u = "Anyone with the link can view",
  label: k,
  size: v = 132,
  name: N,
  haptics: S = !0,
  disabled: q = !1,
  accent: E,
  className: m,
  style: W
}) {
  const M = ls(), Y = hs(), [Z, J] = cs(i), y = w ?? Z, C = L(null), p = L(null);
  p.current ??= new gs();
  const B = L(null), X = L(!1), O = L({ onCheckedChange: s, onSnap: a, haptics: S, controlled: w });
  O.current = { onCheckedChange: s, onSnap: a, haptics: S, controlled: w };
  const U = (t) => {
    O.current.onCheckedChange?.(t), O.current.controlled === void 0 && J(t);
  };
  H(() => {
    const t = p.current;
    t.attach(C.current), t.pose(y), t.onSnap = ($) => {
      O.current.haptics && navigator.vibrate?.($ ? 12 : 8), O.current.onSnap?.($);
    }, t.onRequest = ($) => {
      X.current = !0, U($);
    };
    let l = !0;
    const r = () => t.setVisible(l && !document.hidden), x = new IntersectionObserver(([$]) => {
      l = $.isIntersecting, r();
    });
    return x.observe(C.current), document.addEventListener("visibilitychange", r), t.kick(), () => {
      x.disconnect(), document.removeEventListener("visibilitychange", r), t.detach();
    };
  }, []), H(() => {
    const t = p.current;
    t.reduced = Y, Y && t.pose(t.locked), t.kick();
  }, [Y]), H(() => {
    const t = p.current;
    t.locked !== y && (t.setLocked(y), Y && C.current.querySelector('[data-n="shackle"]')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }));
  }, [y, Y]);
  const j = (t, l) => ({ x: (t.clientX - l.left) / l.width, y: (t.clientY - l.top) / l.height }), A = L(null), Q = (t) => {
    if (t.pointerType !== "mouse") return;
    const l = p.current;
    A.current = t.currentTarget.getBoundingClientRect();
    const r = j(t, A.current);
    l.sheenX.x = r.x < 0.5 ? -140 : 267, l.sheenX.v = 0, l.hover = r, l.kick();
  }, ss = (t) => {
    t.pointerType !== "mouse" || B.current || (p.current.hover = null);
  }, ts = (t) => {
    if (q || t.button !== 0) return;
    const l = p.current, r = t.currentTarget.getBoundingClientRect();
    A.current = r, t.currentTarget.setPointerCapture(t.pointerId), B.current = { id: t.pointerId, startY: t.clientY, from: l.y.x, scale: r.height * (56 / 88) / 100, dragging: !1, lastY: t.clientY, lastT: t.timeStamp, velocity: 0 }, l.requested = !1, l.setPressed(!0);
  }, es = (t) => {
    const l = p.current;
    t.pointerType === "mouse" && A.current && !B.current && (l.hover = j(t, A.current));
    const r = B.current;
    if (!r || r.id !== t.pointerId) return;
    const x = t.clientY - r.startY;
    !r.dragging && Math.abs(x) > 4 && (r.dragging = !0);
    const $ = Math.max(1, t.timeStamp - r.lastT);
    r.velocity = (t.clientY - r.lastY) / r.scale / ($ / 1e3), r.lastY = t.clientY, r.lastT = t.timeStamp, r.dragging && !l.requested && (l.setPressed(!1), l.drag = r.from + x / r.scale);
  }, V = (t) => {
    const l = B.current;
    if (!l || l.id !== t.pointerId) return;
    const r = p.current;
    if (B.current = null, r.setPressed(!1), l.dragging && (X.current = !0, !r.requested && !r.locked && l.velocity > 120 && r.y.x > P * 0.9 && (r.requested = !0, U(!0)), r.drag = null), t.pointerType === "mouse" && A.current) {
      const x = j(t, A.current);
      r.hover = x.x >= 0 && x.x <= 1 && x.y >= 0 && x.y <= 1 ? x : null;
    }
    r.kick();
  }, is = () => {
    if (X.current) {
      X.current = !1;
      return;
    }
    q || U(!y);
  }, ns = (t) => {
    t.key === " " && !t.repeat && p.current.setPressed(!0);
  }, as = (t) => {
    t.key === " " && p.current.setPressed(!1);
  }, rs = (t) => {
    p.current.focused = t.currentTarget.matches(":focus-visible"), p.current.kick();
  }, z = y ? c : u, os = { "--pl-size": `${v}px`, ...E ? { "--pl-accent": E } : null, ...W };
  return /* @__PURE__ */ d("div", { ref: C, className: m ? `${e.root} ${m}` : e.root, style: os, "data-locked": y ? "" : void 0, children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": y,
        "aria-label": k ?? h,
        "aria-describedby": z ? `${M}-desc` : void 0,
        className: e.pad,
        "data-n": "pad",
        disabled: q,
        onClick: is,
        onPointerEnter: Q,
        onPointerLeave: ss,
        onPointerDown: ts,
        onPointerMove: es,
        onPointerUp: V,
        onPointerCancel: V,
        onKeyDown: ns,
        onKeyUp: as,
        onFocus: rs,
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
                /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${M}-bar`, x1: "0", y1: "0", x2: "0", y2: "112", gradientUnits: "userSpaceOnUse", children: [
                  /* @__PURE__ */ n("stop", { offset: "0", className: e.barHi }),
                  /* @__PURE__ */ n("stop", { offset: ".45", className: e.barMid }),
                  /* @__PURE__ */ n("stop", { offset: "1", className: e.barLo })
                ] }) }),
                /* @__PURE__ */ n("path", { d: T, className: e.barEdge }),
                /* @__PURE__ */ n("path", { d: T, className: e.barBody, stroke: `url(#${M}-bar)` }),
                /* @__PURE__ */ n("path", { d: T, className: e.barCore, transform: "translate(-1.3 -.9)" }),
                /* @__PURE__ */ n("path", { d: "M76 66v3", className: e.groove })
              ] }),
              /* @__PURE__ */ n("span", { className: e.shade, "data-n": "shade", children: /* @__PURE__ */ n("svg", { className: e.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: T, className: e.shadeBar }) }) }),
              /* @__PURE__ */ n("span", { className: e.spec, "data-n": "spec", children: /* @__PURE__ */ n("svg", { className: e.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: T, className: e.specBar, transform: "translate(-2.7 -1.8)" }) }) })
            ] }),
            /* @__PURE__ */ n("span", { className: e.frontLayer, "data-n": "front", children: /* @__PURE__ */ d("span", { className: e.body, children: [
              /* @__PURE__ */ n("span", { className: e.chamfer }),
              /* @__PURE__ */ d("span", { className: e.escutcheon, children: [
                /* @__PURE__ */ n("span", { className: e.spill, "data-n": "spill" }),
                /* @__PURE__ */ d("svg", { className: e.keyhole, viewBox: "0 0 30 30", focusable: "false", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${M}-well`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: e.wellTop }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: e.wellBottom })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: D, fill: `url(#${M}-well)` })
                ] }),
                /* @__PURE__ */ d("svg", { className: e.glow, viewBox: "0 0 30 30", focusable: "false", "data-n": "glow", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("radialGradient", { id: `${M}-lit`, cx: "15", cy: "13", r: "11", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: e.litCore }),
                    /* @__PURE__ */ n("stop", { offset: ".55", className: e.litMid }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: e.litEdge })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: D, fill: `url(#${M}-lit)` })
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
        /* @__PURE__ */ n("span", { className: e.word, "data-w": "on", "data-active": y ? "" : void 0, children: h }),
        /* @__PURE__ */ n("span", { className: e.word, "data-w": "off", "data-active": y ? void 0 : "", children: b })
      ] }),
      /* @__PURE__ */ d("span", { className: e.descs, children: [
        /* @__PURE__ */ n("span", { className: e.desc, "data-w": "on", "data-active": y ? "" : void 0, children: c }),
        /* @__PURE__ */ n("span", { className: e.desc, "data-w": "off", "data-active": y ? void 0 : "", children: u })
      ] })
    ] }),
    /* @__PURE__ */ n("span", { id: `${M}-desc`, className: e.sr, children: z }),
    N && y && /* @__PURE__ */ n("input", { type: "hidden", name: N, value: "on" })
  ] });
}
export {
  ct as PadlockToggle
};
