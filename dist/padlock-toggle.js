import "./padlock-toggle.css";
import { jsxs as d, jsx as n } from "react/jsx-runtime";
import { useId as lt, useState as W, useRef as S, useLayoutEffect as H, useEffect as ht } from "react";
const R = 1 / 240, _ = (p, s = 0, t = 1) => Math.min(t, Math.max(s, p)), o = (p) => Math.round(p * 1e3) / 1e3, dt = Math.PI / 180, F = (p) => 1 - (1 - _(p)) ** 3, pt = (p) => {
  const s = _(p);
  let t = 0, a = 1;
  for (let w = 0; w < 24; w++) {
    const h = (t + a) / 2;
    3 * (1 - h) * h * h * 0.58 + h ** 3 < s ? t = h : a = h;
  }
  const l = (t + a) / 2;
  return 3 * (1 - l) * l * l + l ** 3;
}, A = -19.643, G = -24.83, O = -36, I = -7, ut = 5;
class g {
  constructor(s, t, a, l) {
    this.x = s, this.target = t, this.k = a, this.c = l;
  }
  x;
  target;
  k;
  c;
  v = 0;
  tune(s, t) {
    this.k = s, this.c = t;
  }
  step(s) {
    this.v += (-this.k * (this.x - this.target) - this.c * this.v) * s, this.x += this.v * s;
  }
  get resting() {
    return Math.abs(this.x - this.target) < 1e-3 && Math.abs(this.v) < 0.01;
  }
}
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
  y = new g(A, A, 430, 15.8);
  swivel = new g(O, O, 620, 34);
  lean = new g(I, I, 217, 8.5);
  dip = new g(0, 0, 560, 17);
  squash = new g(0, 0, 900, 22);
  nod = new g(0, 0, 129, 11);
  tiltX = new g(0, 0, 143, 18.1);
  tiltY = new g(0, 0, 143, 18.1);
  press = new g(1, 1, 900, 60);
  glow = new g(0, 0, 121, 22);
  spill = new g(0, 0, 121, 22);
  bloom = new g(0, 0, 121, 22);
  sheenX = new g(63.636, 63.636, 77, 14.6);
  sheenO = new g(0.42, 0.42, 36.4, 11.9);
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
  attach(s) {
    const t = (a) => s.querySelector(`[data-n="${a}"]`);
    this.parts = Object.fromEntries(["rig", "floor", "lock", "top", "ao", "shackle", "shade", "spec", "front", "spill", "glow", "bloom", "ring", "sheen", "sweep"].map((a) => [a, t(a)])), this.cache.clear();
  }
  detach() {
    cancelAnimationFrame(this.raf), this.raf = 0, this.parts = null;
  }
  setVisible(s) {
    this.visible = s, s && this.kick();
  }
  /** Snaps every part to the resting pose of a state, for first paint and reduced motion. */
  pose(s) {
    this.locked = s, this.y.x = this.y.target = s ? 0 : A, this.swivel.x = this.swivel.target = s ? 0 : O, this.lean.x = this.lean.target = s ? 0 : I;
    for (const t of [this.y, this.swivel, this.lean, this.dip, this.squash, this.nod, this.tiltX, this.tiltY]) t.v = 0;
    for (const [t, a] of [[this.glow, 0.9], [this.spill, 0.6], [this.bloom, 0.48]])
      t.x = t.target = s ? a : 0, t.v = 0;
    this.landed = this.collared = !0, this.igniteAt = -9, this.write(!0);
  }
  setLocked(s) {
    if (s === this.locked) return;
    if (this.locked = s, this.reduced) return this.pose(s);
    const t = this.time;
    if (s)
      this.landed = !1, this.swivel.tune(620, 34), this.lean.tune(217, 8.5), this.swivelAt = t, this.leanAt = t + 0.05;
    else {
      this.collared = !1, this.y.v = -295, this.dip.v += 12.5, this.squash.v += 0.6, this.swivel.tune(206, 13.8), this.lean.tune(127, 7.5), this.swivelAt = t + 0.035, this.leanAt = t + 0.06;
      for (const a of [this.glow, this.spill, this.bloom]) a.tune(121, 22);
      this.igniteAt = -9;
    }
    this.sheenX.x = 247, this.sheenX.v = 0, this.catchUp(), this.kick();
  }
  /** Steps from the last frame to now, so a change shows in the very next paint. */
  catchUp() {
    if (!this.raf || !this.last) return;
    const s = performance.now();
    for (let t = _((s - this.last) / 1e3, 0, 1 / 30); t > 1e-9; t -= R) this.step(Math.min(R, t));
    this.last = s, this.write(!1);
  }
  /** Presses the padlock down (a held Space or pointer); the leg starts to turn a beat later. */
  setPressed(s) {
    s !== this.pressed && (this.pressed = s, s && (this.swivelAt = Math.max(this.swivelAt, this.time + 0.06), this.leanAt = Math.max(this.leanAt, this.time + 0.1)), this.kick());
  }
  kick() {
    if (this.reduced || !this.parts) return this.write(!0);
    !this.raf && this.visible && (this.last = 0, this.raf = requestAnimationFrame(this.frame));
  }
  frame = (s) => {
    if (this.raf = 0, !this.parts || !this.visible) return;
    const t = this.last ? _((s - this.last) / 1e3, 0, 0.05) : 1 / 60;
    this.last = Math.max(s, this.last);
    for (let a = t; a > 1e-9; a -= R) this.step(Math.min(R, a));
    this.write(!1), this.raf = requestAnimationFrame(this.frame);
  };
  /** Where the short leg rests on the top plate while it is out of line with its hole. */
  rest() {
    return -12.87 - 7.1 * Math.sin(Math.abs(this.swivel.x) * dt) + 0.22 * this.lean.x;
  }
  step(s) {
    const t = this.time += s, a = !this.locked, l = this.drag !== null ? _(this.drag / A) : this.pressed && a ? 0.78 : 1;
    t >= this.swivelAt && (this.swivel.target = a ? O * l : 0), t >= this.leanAt && (this.lean.target = a ? this.pressed || this.drag !== null ? -4 : I : 0), this.y.target = a && !this.pressed && this.drag === null ? A : 0;
    for (const v of [this.swivel, this.lean, this.dip, this.squash, this.nod, this.press, this.sheenX, this.sheenO, this.tiltX, this.tiltY, this.glow, this.spill, this.bloom]) v.step(s);
    const w = Math.abs(this.swivel.x) < ut;
    this.y.tune(this.locked && w ? 900 : 430, 15.8), this.drag !== null ? (this.y.x = a ? _(this.drag, G, 0) : _(this.drag * 0.25, -2.5, 0), this.y.v = 0) : this.y.step(s);
    const h = this.rest();
    !w && this.y.x > h && (this.y.x = h, this.y.v = Math.min(this.y.v, (h - this.lastRest) / s)), this.lastRest = h, this.y.x < G && (this.y.x = G, this.y.v = -this.y.v * 0.14, this.collared || (this.collared = !0, this.onSnap(!1))), this.y.x > 0 && (this.y.x = 0, this.y.v = 0, !this.landed && this.locked && this.land()), this.drag !== null && !this.requested && (a && w && this.drag > -2 && this.request(!0), !a && this.drag < -8 && this.request(!1));
    const f = this.hover;
    this.tiltX.target = f ? (0.5 - f.y) * 10.6 : 0.8 * Math.sin(0.31 * t), this.tiltY.target = f ? (f.x - 0.5) * 16 : 1.4 * Math.sin(0.45 * t), this.sheenX.target = f ? 63.636 + 282 * (f.x - 0.5) : 63.636 + 79 * Math.sin(0.387 * t);
    const x = f !== null || this.focused;
    if (this.lit && !x && (this.sheenO.v -= 3.5), this.lit = x, this.sheenO.target = x ? 1 : 0.42, this.sheenO.tune(x ? 390 : 36.4, x ? 70 : 11.9), this.press.target = this.pressed || this.drag !== null ? 0.97 : 1, this.press.tune(this.pressed ? 3025 : 900, this.pressed ? 110 : 60), this.locked && this.landed) {
      const v = Math.sin(1.4 * t), k = t - this.igniteAt < 0.6;
      this.glow.target = k ? 1.3 : 0.9 + 0.1 * v, this.spill.target = 0.6 + 0.08 * v, this.bloom.target = 0.48 + 0.1 * v;
    } else for (const v of [this.glow, this.spill, this.bloom]) v.target = 0;
  }
  request(s) {
    this.requested = !0, this.drag = null, this.onRequest(s);
  }
  /** The shackle hits the floor of the body. */
  land() {
    this.landed = !0, this.dip.v += 22.9, this.squash.v -= 0.6, this.nod.v -= 9, this.igniteAt = this.time, Object.assign(this.glow, { x: 0.29, v: 0 }), Object.assign(this.spill, { x: 0.313, v: 4.8 }), Object.assign(this.bloom, { x: 0.5, v: 4.2 }), this.glow.tune(392, 51), this.spill.tune(105, 11.7), this.bloom.tune(64.7, 11.7), this.onSnap(!0);
  }
  set(s, t, a) {
    const l = `${s.dataset.n}.${t}`;
    this.cache.get(l) !== a && (this.cache.set(l, a), s.style[t] = a);
  }
  write(s) {
    const t = this.parts;
    if (!t) return;
    const a = this.time, l = this.y.x, w = this.swivel.x, h = _(-w / -O), f = s || this.reduced ? 0 : (0.45 * Math.sin(0.77 * a) + 0.8 * Math.sin(1.9 * a)) * _(l / A), x = this.lean.x + f, v = s ? 0 : this.tiltX.x + this.nod.x, k = s ? 0 : this.tiltY.x, $ = this.dip.x, E = this.squash.x;
    this.set(t.rig, "transform", `perspective(720px) rotateX(${o(v)}deg) rotateY(${o(k)}deg) scale(${o(this.press.x)})`), this.set(t.floor, "transform", `translate3d(${o(-0.6 * k)}%, 0px, 0px) scale(${o(1 - 0.0437 * $)}, ${o(1 - 0.065 * $)})`), this.set(t.floor, "opacity", String(o(0.8 + 0.105 * $))), this.set(t.lock, "transform", `translate3d(0px, ${o($)}%, 0px)`);
    const B = `scale(${o(1 - 0.45 * E)}, ${o(1 + E)})`;
    this.set(t.top, "transform", B), this.set(t.front, "transform", B), this.set(t.ao, "opacity", String(o(_(1 + l / 8)))), this.set(t.shackle, "transform", `translate3d(0px, ${o(l)}%, 0px) perspective(320px) rotateY(${o(w)}deg) rotate(${o(x)}deg)`), this.set(t.shade, "opacity", String(o(0.3 * h))), this.set(t.spec, "transform", `translate3d(${o(0.0544 * w - 0.132 * k)}%, ${o(0.107 * v)}%, 0px)`), this.set(t.spec, "opacity", String(o(1 - 0.35 * h))), this.set(t.glow, "opacity", String(o(_(this.glow.x)))), this.set(t.spill, "opacity", String(o(_(this.spill.x))));
    const m = s ? 9 : a - this.igniteAt;
    this.set(t.bloom, "opacity", String(o(_(this.bloom.x)))), this.set(t.bloom, "transform", `scale(${o(m < 1.25 ? 1.65 - 0.65 * F(m / 1.25) : 1)})`), this.set(t.ring, "opacity", String(o(m < 0.86 ? 0.8 * (1 - pt(m / 0.86)) : 0))), this.set(t.ring, "transform", `scale(${o(m < 0.83 ? 0.6 + 1.9 * F(m / 0.83) : 2.5)})`), this.set(t.sweep, "opacity", String(o(m < 0.75 ? Math.sin(Math.PI * m / 0.75) : 0))), this.set(t.sweep, "transform", `translate3d(${o(m < 0.785 ? -110 + 540 * F(m / 0.785) : 430)}%, 0px, 0px) skewX(-18deg)`), this.set(t.sheen, "transform", `translate3d(${o(s ? 63.636 : this.sheenX.x)}%, 0px, 0px)`), this.set(t.sheen, "opacity", String(o(s ? 0.42 : this.sheenO.x)));
  }
}
const ft = "_root_1ygn1_5", mt = "_pad_1ygn1_46", yt = "_rig_1ygn1_83", _t = "_lock_1ygn1_84", wt = "_topLayer_1ygn1_85", vt = "_frontLayer_1ygn1_86", bt = "_floor_1ygn1_106", xt = "_top_1ygn1_85", kt = "_hole_1ygn1_136", Nt = "_ao_1ygn1_152", Mt = "_shackle_1ygn1_163", $t = "_art_1ygn1_174", qt = "_barHi_1ygn1_183", At = "_barMid_1ygn1_187", Et = "_barLo_1ygn1_191", Lt = "_barEdge_1ygn1_195", St = "_barBody_1ygn1_196", Bt = "_barCore_1ygn1_197", Pt = "_shadeBar_1ygn1_198", Yt = "_specBar_1ygn1_199", Ot = "_groove_1ygn1_220", Ct = "_shade_1ygn1_198", Tt = "_spec_1ygn1_199", Xt = "_body_1ygn1_252", Rt = "_chamfer_1ygn1_284", It = "_escutcheon_1ygn1_296", Ut = "_spill_1ygn1_312", jt = "_keyhole_1ygn1_313", Ht = "_glow_1ygn1_314", Ft = "_wellTop_1ygn1_329", Gt = "_wellBottom_1ygn1_333", Kt = "_litCore_1ygn1_342", Vt = "_litMid_1ygn1_346", zt = "_litEdge_1ygn1_350", Dt = "_bloom_1ygn1_354", Wt = "_ring_1ygn1_364", Zt = "_sheen_1ygn1_374", Jt = "_sweep_1ygn1_375", Qt = "_caption_1ygn1_397", ts = "_words_1ygn1_405", ss = "_descs_1ygn1_406", es = "_word_1ygn1_405", is = "_desc_1ygn1_406", ns = "_sr_1ygn1_455", i = {
  root: ft,
  pad: mt,
  rig: yt,
  lock: _t,
  topLayer: wt,
  frontLayer: vt,
  floor: bt,
  top: xt,
  hole: kt,
  ao: Nt,
  shackle: Mt,
  art: $t,
  barHi: qt,
  barMid: At,
  barLo: Et,
  barEdge: Lt,
  barBody: St,
  barCore: Bt,
  shadeBar: Pt,
  specBar: Yt,
  groove: Ot,
  shade: Ct,
  spec: Tt,
  body: Xt,
  chamfer: Rt,
  escutcheon: It,
  spill: Ut,
  keyhole: jt,
  glow: Ht,
  wellTop: Ft,
  wellBottom: Gt,
  litCore: Kt,
  litMid: Vt,
  litEdge: zt,
  bloom: Dt,
  ring: Wt,
  sheen: Zt,
  sweep: Jt,
  caption: Qt,
  words: ts,
  descs: ss,
  word: es,
  desc: is,
  sr: ns
}, C = "M16 108V40a30 30 0 0 1 60 0v32", z = "M15 7.9a4.6 4.6 0 0 1 2.3 8.58l1.3 6.72a1 1 0 0 1-1 1.2h-5.2a1 1 0 0 1-1-1.2l1.3-6.72A4.6 4.6 0 0 1 15 7.9Z", D = "(prefers-reduced-motion: reduce)";
function as() {
  const [p, s] = W(() => typeof matchMedia == "function" && matchMedia(D).matches);
  return ht(() => {
    const t = matchMedia(D), a = () => s(t.matches);
    return a(), t.addEventListener("change", a), () => t.removeEventListener("change", a);
  }, []), p;
}
function cs({
  checked: p,
  defaultChecked: s = !1,
  onCheckedChange: t,
  onSnap: a,
  onLabel: l = "Private",
  offLabel: w = "Public",
  onDescription: h = "Only you and invited members can open it",
  offDescription: f = "Anyone with the link can view",
  label: x,
  size: v = 132,
  name: k,
  haptics: $ = !0,
  disabled: E = !1,
  accent: B,
  className: m,
  style: Z
}) {
  const N = lt(), P = as(), [J, Q] = W(s), y = p ?? J, T = S(null), u = S(null);
  u.current ??= new gt();
  const L = S(null), X = S(!1), Y = S({ onCheckedChange: t, onSnap: a, haptics: $, controlled: p });
  Y.current = { onCheckedChange: t, onSnap: a, haptics: $, controlled: p };
  const U = (e) => {
    Y.current.onCheckedChange?.(e), Y.current.controlled === void 0 && Q(e);
  };
  H(() => {
    const e = u.current;
    e.attach(T.current), e.pose(y), e.onSnap = (M) => {
      Y.current.haptics && navigator.vibrate?.(M ? 12 : 8), Y.current.onSnap?.(M);
    }, e.onRequest = (M) => {
      X.current = !0, U(M);
    };
    let c = !0;
    const r = () => e.setVisible(c && !document.hidden), b = new IntersectionObserver(([M]) => {
      c = M.isIntersecting, r();
    });
    return b.observe(T.current), document.addEventListener("visibilitychange", r), e.kick(), () => {
      b.disconnect(), document.removeEventListener("visibilitychange", r), e.detach();
    };
  }, []), H(() => {
    const e = u.current;
    e.reduced = P, P && e.pose(e.locked), e.kick();
  }, [P]), H(() => {
    const e = u.current;
    e.locked !== y && (e.setLocked(y), P && T.current.querySelector('[data-n="shackle"]')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }));
  }, [y, P]);
  const j = (e, c) => ({ x: (e.clientX - c.left) / c.width, y: (e.clientY - c.top) / c.height }), q = S(null), tt = (e) => {
    if (e.pointerType !== "mouse") return;
    const c = u.current;
    q.current = e.currentTarget.getBoundingClientRect();
    const r = j(e, q.current);
    c.sheenX.x = r.x < 0.5 ? -140 : 267, c.sheenX.v = 0, c.hover = r, c.kick();
  }, st = (e) => {
    e.pointerType !== "mouse" || L.current || (u.current.hover = null);
  }, et = (e) => {
    if (E || e.button !== 0) return;
    const c = u.current, r = e.currentTarget.getBoundingClientRect();
    q.current = r, e.currentTarget.setPointerCapture(e.pointerId), L.current = { id: e.pointerId, startY: e.clientY, from: c.y.x, scale: r.height * (56 / 88) / 100, dragging: !1, lastY: e.clientY, lastT: e.timeStamp, velocity: 0 }, c.requested = !1, c.setPressed(!0);
  }, it = (e) => {
    const c = u.current;
    e.pointerType === "mouse" && q.current && !L.current && (c.hover = j(e, q.current));
    const r = L.current;
    if (!r || r.id !== e.pointerId) return;
    const b = e.clientY - r.startY;
    !r.dragging && Math.abs(b) > 4 && (r.dragging = !0);
    const M = Math.max(1, e.timeStamp - r.lastT);
    r.velocity = (e.clientY - r.lastY) / r.scale / (M / 1e3), r.lastY = e.clientY, r.lastT = e.timeStamp, r.dragging && !c.requested && (c.setPressed(!1), c.drag = r.from + b / r.scale);
  }, K = (e) => {
    const c = L.current;
    if (!c || c.id !== e.pointerId) return;
    const r = u.current;
    if (L.current = null, r.setPressed(!1), c.dragging && (X.current = !0, !r.requested && !r.locked && c.velocity > 120 && r.y.x > A * 0.9 && (r.requested = !0, U(!0)), r.drag = null), e.pointerType === "mouse" && q.current) {
      const b = j(e, q.current);
      r.hover = b.x >= 0 && b.x <= 1 && b.y >= 0 && b.y <= 1 ? b : null;
    }
    r.kick();
  }, nt = () => {
    if (X.current) {
      X.current = !1;
      return;
    }
    E || U(!y);
  }, at = (e) => {
    e.key === " " && !e.repeat && u.current.setPressed(!0);
  }, rt = (e) => {
    e.key === " " && u.current.setPressed(!1);
  }, ot = (e) => {
    u.current.focused = e.currentTarget.matches(":focus-visible"), u.current.kick();
  }, V = y ? h : f, ct = { "--pl-size": `${v}px`, ...B ? { "--pl-accent": B } : null, ...Z };
  return /* @__PURE__ */ d("div", { ref: T, className: m ? `${i.root} ${m}` : i.root, style: ct, "data-locked": y ? "" : void 0, children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": y,
        "aria-label": x ?? l,
        "aria-describedby": V ? `${N}-desc` : void 0,
        className: i.pad,
        "data-n": "pad",
        disabled: E,
        onClick: nt,
        onPointerEnter: tt,
        onPointerLeave: st,
        onPointerDown: et,
        onPointerMove: it,
        onPointerUp: K,
        onPointerCancel: K,
        onKeyDown: at,
        onKeyUp: rt,
        onFocus: ot,
        onBlur: () => {
          u.current.focused = !1, u.current.setPressed(!1);
        },
        children: /* @__PURE__ */ d("span", { className: i.rig, "data-n": "rig", "aria-hidden": "true", children: [
          /* @__PURE__ */ n("span", { className: i.floor, "data-n": "floor" }),
          /* @__PURE__ */ d("span", { className: i.lock, "data-n": "lock", children: [
            /* @__PURE__ */ n("span", { className: i.topLayer, "data-n": "top", children: /* @__PURE__ */ d("span", { className: i.top, children: [
              /* @__PURE__ */ n("span", { className: i.hole, "data-leg": "long" }),
              /* @__PURE__ */ n("span", { className: i.hole, "data-leg": "short" }),
              /* @__PURE__ */ n("span", { className: i.ao, "data-n": "ao" })
            ] }) }),
            /* @__PURE__ */ d("span", { className: i.shackle, "data-n": "shackle", children: [
              /* @__PURE__ */ d("svg", { className: i.art, viewBox: "0 0 92 112", focusable: "false", children: [
                /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${N}-bar`, x1: "0", y1: "0", x2: "0", y2: "112", gradientUnits: "userSpaceOnUse", children: [
                  /* @__PURE__ */ n("stop", { offset: "0", className: i.barHi }),
                  /* @__PURE__ */ n("stop", { offset: ".45", className: i.barMid }),
                  /* @__PURE__ */ n("stop", { offset: "1", className: i.barLo })
                ] }) }),
                /* @__PURE__ */ n("path", { d: C, className: i.barEdge }),
                /* @__PURE__ */ n("path", { d: C, className: i.barBody, stroke: `url(#${N}-bar)` }),
                /* @__PURE__ */ n("path", { d: C, className: i.barCore, transform: "translate(-1.3 -.9)" }),
                /* @__PURE__ */ n("path", { d: "M76 66v3", className: i.groove })
              ] }),
              /* @__PURE__ */ n("span", { className: i.shade, "data-n": "shade", children: /* @__PURE__ */ n("svg", { className: i.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: C, className: i.shadeBar }) }) }),
              /* @__PURE__ */ n("span", { className: i.spec, "data-n": "spec", children: /* @__PURE__ */ n("svg", { className: i.art, viewBox: "0 0 92 112", focusable: "false", children: /* @__PURE__ */ n("path", { d: C, className: i.specBar, transform: "translate(-2.7 -1.8)" }) }) })
            ] }),
            /* @__PURE__ */ n("span", { className: i.frontLayer, "data-n": "front", children: /* @__PURE__ */ d("span", { className: i.body, children: [
              /* @__PURE__ */ n("span", { className: i.chamfer }),
              /* @__PURE__ */ d("span", { className: i.escutcheon, children: [
                /* @__PURE__ */ n("span", { className: i.spill, "data-n": "spill" }),
                /* @__PURE__ */ d("svg", { className: i.keyhole, viewBox: "0 0 30 30", focusable: "false", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `${N}-well`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: i.wellTop }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: i.wellBottom })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: z, fill: `url(#${N}-well)` })
                ] }),
                /* @__PURE__ */ d("svg", { className: i.glow, viewBox: "0 0 30 30", focusable: "false", "data-n": "glow", children: [
                  /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ d("radialGradient", { id: `${N}-lit`, cx: "15", cy: "13", r: "11", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ n("stop", { offset: "0", className: i.litCore }),
                    /* @__PURE__ */ n("stop", { offset: ".55", className: i.litMid }),
                    /* @__PURE__ */ n("stop", { offset: "1", className: i.litEdge })
                  ] }) }),
                  /* @__PURE__ */ n("path", { d: z, fill: `url(#${N}-lit)` })
                ] }),
                /* @__PURE__ */ n("span", { className: i.bloom, "data-n": "bloom" }),
                /* @__PURE__ */ n("span", { className: i.ring, "data-n": "ring" })
              ] }),
              /* @__PURE__ */ n("span", { className: i.sheen, "data-n": "sheen" }),
              /* @__PURE__ */ n("span", { className: i.sweep, "data-n": "sweep" })
            ] }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ d("div", { className: i.caption, "aria-hidden": "true", children: [
      /* @__PURE__ */ d("span", { className: i.words, children: [
        /* @__PURE__ */ n("span", { className: i.word, "data-w": "on", "data-active": y ? "" : void 0, children: l }),
        /* @__PURE__ */ n("span", { className: i.word, "data-w": "off", "data-active": y ? void 0 : "", children: w })
      ] }),
      /* @__PURE__ */ d("span", { className: i.descs, children: [
        /* @__PURE__ */ n("span", { className: i.desc, "data-w": "on", "data-active": y ? "" : void 0, children: h }),
        /* @__PURE__ */ n("span", { className: i.desc, "data-w": "off", "data-active": y ? void 0 : "", children: f })
      ] })
    ] }),
    /* @__PURE__ */ n("span", { id: `${N}-desc`, className: i.sr, children: V }),
    k && y && /* @__PURE__ */ n("input", { type: "hidden", name: k, value: "on" })
  ] });
}
export {
  cs as PadlockToggle
};
