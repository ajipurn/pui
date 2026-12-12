import "./padlock-toggle.css";
import "./pui-foundation.css";
import { jsxs as d, jsx as n } from "react/jsx-runtime";
import { isComposing as lt } from "@ui-sdk/core";
import { useId as ct, useState as ht, useRef as L, useLayoutEffect as H } from "react";
import { u as dt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as f } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const R = 1 / 240, b = (w, i = 0, t = 1) => Math.min(t, Math.max(i, w)), o = (w) => Math.round(w * 1e3) / 1e3, pt = Math.PI / 180, F = (w) => 1 - (1 - b(w)) ** 3, ft = (w) => {
  const i = b(w);
  let t = 0, a = 1;
  for (let y = 0; y < 24; y++) {
    const c = (t + a) / 2;
    3 * (1 - c) * c * c * 0.58 + c ** 3 < i ? t = c : a = c;
  }
  const h = (t + a) / 2;
  return 3 * (1 - h) * h * h + h ** 3;
}, P = -19.643, G = -24.83, I = -36, K = -7, ut = 5, u = { eps: 1e-3, restSpeed: 0.01 };
class gt {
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
  y = new f(P, { stiffness: 430, damping: 15.8, ...u });
  swivel = new f(I, { stiffness: 620, damping: 34, ...u });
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
    const t = (a) => i.querySelector(`[data-n="${a}"]`);
    this.parts = Object.fromEntries(["rig", "floor", "lock", "top", "ao", "shackle", "shade", "spec", "front", "spill", "glow", "bloom", "ring", "sheen", "sweep"].map((a) => [a, t(a)])), this.cache.clear();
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
    for (const t of [this.y, this.swivel, this.lean, this.dip, this.squash, this.nod, this.tiltX, this.tiltY]) t.v = 0;
    for (const [t, a] of [[this.glow, 0.9], [this.spill, 0.6], [this.bloom, 0.48]])
      t.x = t.target = i ? a : 0, t.v = 0;
    this.landed = this.collared = !0, this.igniteAt = -9, this.write(!0);
  }
  setLocked(i) {
    if (i === this.locked) return;
    if (this.locked = i, this.reduced) return this.pose(i);
    const t = this.time;
    if (i)
      this.landed = !1, this.swivel.tune({ stiffness: 620, damping: 34 }), this.lean.tune({ stiffness: 217, damping: 8.5 }), this.swivelAt = t, this.leanAt = t + 0.05;
    else {
      this.collared = !1, this.y.v = -295, this.dip.v += 12.5, this.squash.v += 0.6, this.swivel.tune({ stiffness: 206, damping: 13.8 }), this.lean.tune({ stiffness: 127, damping: 7.5 }), this.swivelAt = t + 0.035, this.leanAt = t + 0.06;
      for (const a of [this.glow, this.spill, this.bloom]) a.tune({ stiffness: 121, damping: 22 });
      this.igniteAt = -9;
    }
    this.sheenX.x = 247, this.sheenX.v = 0, this.catchUp(), this.kick();
  }
  /** Steps from the last frame to now, so a change shows in the very next paint. */
  catchUp() {
    if (!this.raf || !this.last) return;
    const i = performance.now();
    for (let t = b((i - this.last) / 1e3, 0, 1 / 30); t > 1e-9; t -= R) this.step(Math.min(R, t));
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
    const t = this.last ? b((i - this.last) / 1e3, 0, 0.05) : 1 / 60;
    this.last = Math.max(i, this.last);
    for (let a = t; a > 1e-9; a -= R) this.step(Math.min(R, a));
    this.write(!1), this.raf = requestAnimationFrame(this.frame);
  };
  /** Where the short leg rests on the top plate while it is out of line with its hole. */
  rest() {
    return -12.87 - 7.1 * Math.sin(Math.abs(this.swivel.x) * pt) + 0.22 * this.lean.x;
  }
  step(i) {
    const t = this.time += i, a = !this.locked, h = this.drag !== null ? b(this.drag / P) : this.pressed && a ? 0.78 : 1;
    t >= this.swivelAt && (this.swivel.target = a ? I * h : 0), t >= this.leanAt && (this.lean.target = a ? this.pressed || this.drag !== null ? -4 : K : 0), this.y.target = a && !this.pressed && this.drag === null ? P : 0;
    for (const v of [this.swivel, this.lean, this.dip, this.squash, this.nod, this.press, this.sheenX, this.sheenO, this.tiltX, this.tiltY, this.glow, this.spill, this.bloom]) v.step(i);
    const y = Math.abs(this.swivel.x) < ut;
    this.y.tune({ stiffness: this.locked && y ? 900 : 430, damping: 15.8 }), this.drag !== null ? (this.y.x = a ? b(this.drag, G, 0) : b(this.drag * 0.25, -2.5, 0), this.y.v = 0) : this.y.step(i);
    const c = this.rest();
    !y && this.y.x > c && (this.y.x = c, this.y.v = Math.min(this.y.v, (c - this.lastRest) / i)), this.lastRest = c, this.y.x < G && (this.y.x = G, this.y.v = -this.y.v * 0.14, this.collared || (this.collared = !0, this.onSnap(!1))), this.y.x > 0 && (this.y.x = 0, this.y.v = 0, !this.landed && this.locked && this.land()), this.drag !== null && !this.requested && (a && y && this.drag > -2 && this.request(!0), !a && this.drag < -8 && this.request(!1));
    const g = this.hover;
    this.tiltX.target = g ? (0.5 - g.y) * 10.6 : 0.8 * Math.sin(0.31 * t), this.tiltY.target = g ? (g.x - 0.5) * 16 : 1.4 * Math.sin(0.45 * t), this.sheenX.target = g ? 63.636 + 282 * (g.x - 0.5) : 63.636 + 79 * Math.sin(0.387 * t);
    const q = g !== null || this.focused;
    if (this.lit && !q && (this.sheenO.v -= 3.5), this.lit = q, this.sheenO.target = q ? 1 : 0.42, this.sheenO.tune({ stiffness: q ? 390 : 36.4, damping: q ? 70 : 11.9 }), this.press.target = this.pressed || this.drag !== null ? 0.97 : 1, this.press.tune({ stiffness: this.pressed ? 3025 : 900, damping: this.pressed ? 110 : 60 }), this.locked && this.landed) {
      const v = Math.sin(1.4 * t), k = t - this.igniteAt < 0.6;
      this.glow.target = k ? 1.3 : 0.9 + 0.1 * v, this.spill.target = 0.6 + 0.08 * v, this.bloom.target = 0.48 + 0.1 * v;
    } else for (const v of [this.glow, this.spill, this.bloom]) v.target = 0;
  }
  request(i) {
    this.requested = !0, this.drag = null, this.onRequest(i);
  }
  /** The shackle hits the floor of the body. */
  land() {
    this.landed = !0, this.dip.v += 22.9, this.squash.v -= 0.6, this.nod.v -= 9, this.igniteAt = this.time, Object.assign(this.glow, { x: 0.29, v: 0 }), Object.assign(this.spill, { x: 0.313, v: 4.8 }), Object.assign(this.bloom, { x: 0.5, v: 4.2 }), this.glow.tune({ stiffness: 392, damping: 51 }), this.spill.tune({ stiffness: 105, damping: 11.7 }), this.bloom.tune({ stiffness: 64.7, damping: 11.7 }), this.onSnap(!0);
  }
  set(i, t, a) {
    const h = `${i.dataset.n}.${t}`;
    this.cache.get(h) !== a && (this.cache.set(h, a), i.style[t] = a);
  }
  write(i) {
    const t = this.parts;
    if (!t) return;
    const a = this.time, h = this.y.x, y = this.swivel.x, c = b(-y / -I), g = i || this.reduced ? 0 : (0.45 * Math.sin(0.77 * a) + 0.8 * Math.sin(1.9 * a)) * b(h / P), q = this.lean.x + g, v = i ? 0 : this.tiltX.x + this.nod.x, k = i ? 0 : this.tiltY.x, $ = this.dip.x, A = this.squash.x;
    this.set(t.rig, "transform", `perspective(720px) rotateX(${o(v)}deg) rotateY(${o(k)}deg) scale(${o(this.press.x)})`), this.set(t.floor, "transform", `translate3d(${o(-0.6 * k)}%, 0px, 0px) scale(${o(1 - 0.0437 * $)}, ${o(1 - 0.065 * $)})`), this.set(t.floor, "opacity", String(o(0.8 + 0.105 * $))), this.set(t.lock, "transform", `translate3d(0px, ${o($)}%, 0px)`);
    const E = `scale(${o(1 - 0.45 * A)}, ${o(1 + A)})`;
    this.set(t.top, "transform", E), this.set(t.front, "transform", E), this.set(t.ao, "opacity", String(o(b(1 + h / 8)))), this.set(t.shackle, "transform", `translate3d(0px, ${o(h)}%, 0px) perspective(320px) rotateY(${o(y)}deg) rotate(${o(q)}deg)`), this.set(t.shade, "opacity", String(o(0.3 * c))), this.set(t.spec, "transform", `translate3d(${o(0.0544 * y - 0.132 * k)}%, ${o(0.107 * v)}%, 0px)`), this.set(t.spec, "opacity", String(o(1 - 0.35 * c))), this.set(t.glow, "opacity", String(o(b(this.glow.x)))), this.set(t.spill, "opacity", String(o(b(this.spill.x))));
    const m = i ? 9 : a - this.igniteAt;
    this.set(t.bloom, "opacity", String(o(b(this.bloom.x)))), this.set(t.bloom, "transform", `scale(${o(m < 1.25 ? 1.65 - 0.65 * F(m / 1.25) : 1)})`), this.set(t.ring, "opacity", String(o(m < 0.86 ? 0.8 * (1 - ft(m / 0.86)) : 0))), this.set(t.ring, "transform", `scale(${o(m < 0.83 ? 0.6 + 1.9 * F(m / 0.83) : 2.5)})`), this.set(t.sweep, "opacity", String(o(m < 0.75 ? Math.sin(Math.PI * m / 0.75) : 0))), this.set(t.sweep, "transform", `translate3d(${o(m < 0.785 ? -110 + 540 * F(m / 0.785) : 430)}%, 0px, 0px) skewX(-18deg)`), this.set(t.sheen, "transform", `translate3d(${o(i ? 63.636 : this.sheenX.x)}%, 0px, 0px)`), this.set(t.sheen, "opacity", String(o(i ? 0.42 : this.sheenO.x)));
  }
}
const mt = "_root_6bqt1_5", _t = "_pad_6bqt1_42", bt = "_rig_6bqt1_79", wt = "_lock_6bqt1_80", yt = "_topLayer_6bqt1_81", vt = "_frontLayer_6bqt1_82", xt = "_floor_6bqt1_101", qt = "_top_6bqt1_81", kt = "_hole_6bqt1_130", Nt = "_ao_6bqt1_146", Mt = "_shackle_6bqt1_156", $t = "_art_6bqt1_166", St = "_barHi_6bqt1_175", At = "_barMid_6bqt1_179", Bt = "_barLo_6bqt1_183", Lt = "_barEdge_6bqt1_187", Pt = "_barBody_6bqt1_188", Et = "_barCore_6bqt1_189", Yt = "_shadeBar_6bqt1_190", Ot = "_specBar_6bqt1_191", Ct = "_groove_6bqt1_212", Tt = "_shade_6bqt1_190", Xt = "_spec_6bqt1_191", Rt = "_body_6bqt1_243", It = "_chamfer_6bqt1_275", Ut = "_escutcheon_6bqt1_287", jt = "_spill_6bqt1_303", Ht = "_keyhole_6bqt1_304", Ft = "_glow_6bqt1_305", Gt = "_wellTop_6bqt1_319", Kt = "_wellBottom_6bqt1_323", Vt = "_litCore_6bqt1_331", zt = "_litMid_6bqt1_335", Dt = "_litEdge_6bqt1_339", Wt = "_bloom_6bqt1_343", Zt = "_ring_6bqt1_352", Jt = "_sheen_6bqt1_361", Qt = "_sweep_6bqt1_362", ts = "_caption_6bqt1_388", ss = "_words_6bqt1_396", es = "_descs_6bqt1_397", is = "_word_6bqt1_396", ns = "_desc_6bqt1_397", as = "_sr_6bqt1_447", e = {
  root: mt,
  pad: _t,
  rig: bt,
  lock: wt,
  topLayer: yt,
  frontLayer: vt,
  floor: xt,
  top: qt,
  hole: kt,
  ao: Nt,
  shackle: Mt,
  art: $t,
  barHi: St,
  barMid: At,
  barLo: Bt,
  barEdge: Lt,
  barBody: Pt,
  barCore: Et,
  shadeBar: Yt,
  specBar: Ot,
  groove: Ct,
  shade: Tt,
  spec: Xt,
  body: Rt,
  chamfer: It,
  escutcheon: Ut,
  spill: jt,
  keyhole: Ht,
  glow: Ft,
  wellTop: Gt,
  wellBottom: Kt,
  litCore: Vt,
  litMid: zt,
  litEdge: Dt,
  bloom: Wt,
  ring: Zt,
  sheen: Jt,
  sweep: Qt,
  caption: ts,
  words: ss,
  descs: es,
  word: is,
  desc: ns,
  sr: as
}, C = "M16 108V40a30 30 0 0 1 60 0v32", D = "M15 7.9a4.6 4.6 0 0 1 2.3 8.58l1.3 6.72a1 1 0 0 1-1 1.2h-5.2a1 1 0 0 1-1-1.2l1.3-6.72A4.6 4.6 0 0 1 15 7.9Z";
function ps({
  checked: w,
  defaultChecked: i = !1,
  onCheckedChange: t,
  onSnap: a,
  onLabel: h = "Private",
  offLabel: y = "Public",
  onDescription: c = "Only you and invited members can open it",
  offDescription: g = "Anyone with the link can view",
  label: q,
  size: v = 132,
  name: k,
  haptics: $ = !0,
  disabled: A = !1,
  accent: E,
  className: m,
  style: W
}) {
  const N = ct(), Y = dt(), [Z, J] = ht(i), _ = w ?? Z, T = L(null), p = L(null);
  p.current ??= new gt();
  const B = L(null), X = L(!1), O = L({ onCheckedChange: t, onSnap: a, haptics: $, controlled: w });
  O.current = { onCheckedChange: t, onSnap: a, haptics: $, controlled: w };
  const U = (s) => {
    O.current.onCheckedChange?.(s), O.current.controlled === void 0 && J(s);
  };
  H(() => {
    const s = p.current;
    s.attach(T.current), s.pose(_), s.onSnap = (M) => {
      O.current.haptics && navigator.vibrate?.(M ? 12 : 8), O.current.onSnap?.(M);
    }, s.onRequest = (M) => {
      X.current = !0, U(M);
    };
    let l = !0;
    const r = () => s.setVisible(l && !document.hidden), x = new IntersectionObserver(([M]) => {
      l = M.isIntersecting, r();
    });
    return x.observe(T.current), document.addEventListener("visibilitychange", r), s.kick(), () => {
      x.disconnect(), document.removeEventListener("visibilitychange", r), s.detach();
    };
  }, []), H(() => {
    const s = p.current;
    s.reduced = Y, Y && s.pose(s.locked), s.kick();
  }, [Y]), H(() => {
    const s = p.current;
    s.locked !== _ && (s.setLocked(_), Y && T.current.querySelector('[data-n="shackle"]')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }));
  }, [_, Y]);
  const j = (s, l) => ({ x: (s.clientX - l.left) / l.width, y: (s.clientY - l.top) / l.height }), S = L(null), Q = (s) => {
    if (s.pointerType !== "mouse") return;
    const l = p.current;
    S.current = s.currentTarget.getBoundingClientRect();
    const r = j(s, S.current);
    l.sheenX.x = r.x < 0.5 ? -140 : 267, l.sheenX.v = 0, l.hover = r, l.kick();
  }, tt = (s) => {
    s.pointerType !== "mouse" || B.current || (p.current.hover = null);
  }, st = (s) => {
    if (A || s.button !== 0) return;
    const l = p.current, r = s.currentTarget.getBoundingClientRect();
    S.current = r, s.currentTarget.setPointerCapture(s.pointerId), B.current = { id: s.pointerId, startY: s.clientY, from: l.y.x, scale: r.height * (56 / 88) / 100, dragging: !1, lastY: s.clientY, lastT: s.timeStamp, velocity: 0 }, l.requested = !1, l.setPressed(!0);
  }, et = (s) => {
    const l = p.current;
    s.pointerType === "mouse" && S.current && !B.current && (l.hover = j(s, S.current));
    const r = B.current;
    if (!r || r.id !== s.pointerId) return;
    const x = s.clientY - r.startY;
    !r.dragging && Math.abs(x) > 4 && (r.dragging = !0);
    const M = Math.max(1, s.timeStamp - r.lastT);
    r.velocity = (s.clientY - r.lastY) / r.scale / (M / 1e3), r.lastY = s.clientY, r.lastT = s.timeStamp, r.dragging && !l.requested && (l.setPressed(!1), l.drag = r.from + x / r.scale);
  }, V = (s) => {
    const l = B.current;
    if (!l || l.id !== s.pointerId) return;
    const r = p.current;
    if (B.current = null, r.setPressed(!1), l.dragging && (X.current = !0, !r.requested && !r.locked && l.velocity > 120 && r.y.x > P * 0.9 && (r.requested = !0, U(!0)), r.drag = null), s.pointerType === "mouse" && S.current) {
      const x = j(s, S.current);
      r.hover = x.x >= 0 && x.x <= 1 && x.y >= 0 && x.y <= 1 ? x : null;
    }
    r.kick();
  }, it = () => {
    if (X.current) {
      X.current = !1;
      return;
    }
    A || U(!_);
  }, nt = (s) => {
    lt(s) || s.key === " " && !s.repeat && p.current.setPressed(!0);
  }, at = (s) => {
    s.key === " " && p.current.setPressed(!1);
  }, rt = (s) => {
    p.current.focused = s.currentTarget.matches(":focus-visible"), p.current.kick();
  }, z = _ ? c : g, ot = { "--pl-size": `${v}px`, ...E ? { "--pl-accent": E } : null, ...W };
  return /* @__PURE__ */ d("div", { ref: T, className: m ? `${e.root} ${m}` : e.root, style: ot, "data-locked": _ ? "" : void 0, children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": _,
        "aria-label": q ?? h,
        "aria-describedby": z ? `${N}-desc` : void 0,
        className: e.pad,
        "data-n": "pad",
        disabled: A,
        onClick: it,
        onPointerEnter: Q,
        onPointerLeave: tt,
        onPointerDown: st,
        onPointerMove: et,
        onPointerUp: V,
        onPointerCancel: V,
        onKeyDown: nt,
        onKeyUp: at,
        onFocus: rt,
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
                /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${N}-bar`, x1: "0", y1: "0", x2: "0", y2: "112", gradientUnits: "userSpaceOnUse", children: [
                  /* @__PURE__ */ n("stop", { offset: "0", className: e.barHi }),
                  /* @__PURE__ */ n("stop", { offset: ".45", className: e.barMid }),
                  /* @__PURE__ */ n("stop", { offset: "1", className: e.barLo })
                ] }) }),
                /* @__PURE__ */ n("path", { d: C, className: e.barEdge }),
                /* @__PURE__ */ n("path", { d: C, className: e.barBody, stroke: `url(#${N}-bar)` }),
                /* @__PURE__ */ n("path", { d: C, className: e.barCore, transform: "translate(-1.3 -.9)" }),
                /* @__PURE__ */ n("path", { d: "M76 66v3", className: e.groove })
              ] }),
              /* @__PURE__ */ n("span", { className: e.shade, "data-n": "shade", children: /* @__PURE__ */ n("svg", { className: e.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: C, className: e.shadeBar }) }) }),
              /* @__PURE__ */ n("span", { className: e.spec, "data-n": "spec", children: /* @__PURE__ */ n("svg", { className: e.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: C, className: e.specBar, transform: "translate(-2.7 -1.8)" }) }) })
            ] }),
            /* @__PURE__ */ n("span", { className: e.frontLayer, "data-n": "front", children: /* @__PURE__ */ d("span", { className: e.body, children: [
              /* @__PURE__ */ n("span", { className: e.chamfer }),
              /* @__PURE__ */ d("span", { className: e.escutcheon, children: [
                /* @__PURE__ */ n("span", { className: e.spill, "data-n": "spill" }),
                /* @__PURE__ */ d("svg", { className: e.keyhole, viewBox: "0 0 30 30", focusable: "false", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${N}-well`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: e.wellTop }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: e.wellBottom })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: D, fill: `url(#${N}-well)` })
                ] }),
                /* @__PURE__ */ d("svg", { className: e.glow, viewBox: "0 0 30 30", focusable: "false", "data-n": "glow", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("radialGradient", { id: `${N}-lit`, cx: "15", cy: "13", r: "11", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: e.litCore }),
                    /* @__PURE__ */ n("stop", { offset: ".55", className: e.litMid }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: e.litEdge })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: D, fill: `url(#${N}-lit)` })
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
        /* @__PURE__ */ n("span", { className: e.word, "data-w": "off", "data-active": _ ? void 0 : "", children: y })
      ] }),
      /* @__PURE__ */ d("span", { className: e.descs, children: [
        /* @__PURE__ */ n("span", { className: e.desc, "data-w": "on", "data-active": _ ? "" : void 0, children: c }),
        /* @__PURE__ */ n("span", { className: e.desc, "data-w": "off", "data-active": _ ? void 0 : "", children: g })
      ] })
    ] }),
    /* @__PURE__ */ n("span", { id: `${N}-desc`, className: e.sr, children: z }),
    k && _ && /* @__PURE__ */ n("input", { type: "hidden", name: k, value: "on" })
  ] });
}
export {
  ps as PadlockToggle
};
