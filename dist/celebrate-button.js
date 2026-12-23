import "./celebrate-button.css";
import "./pui-foundation.css";
import { jsxs as Y, jsx as m, Fragment as ut } from "react/jsx-runtime";
import { IconCheck as $t } from "@tabler/icons-react";
import { useRef as d, useState as K, useEffect as X, useLayoutEffect as V } from "react";
import { u as Ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { E as Wt, T as gt } from "./chunks/spring-COn8k6aB.js";
/* empty css                               */
function H(o, t, n, s) {
  const e = 3 * o, r = 3 * (n - o) - e, a = 1 - e - r, h = 3 * t, c = 3 * (s - t) - h, b = 1 - h - c, v = (p) => ((a * p + r) * p + e) * p, x = (p) => ((b * p + c) * p + h) * p;
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let y = 0, g = 1;
    for (let M = 0; M < 30; M++) {
      const k = (y + g) / 2;
      v(k) < p ? y = k : g = k;
    }
    return x((y + g) / 2);
  };
}
const B = H(0, 0, 0.58, 1), ht = H(0.22, 1, 0.36, 1), zt = H(0.5, 1, 0.89, 1), Lt = H(0.32, 0.72, 0, 1);
function Nt(o, t, n) {
  if (n <= 0) return o;
  const s = t * n;
  return o * (1 + s) * Math.exp(-s);
}
const lt = 200, ft = 150, pt = 100, Dt = 25.5, F = 130, dt = 330, J = 1.07, Kt = 0.96, _ = (o) => Math.round(o * 1e3) / 1e3;
class Bt {
  width = new Wt(0, { stiffness: 325, damping: 36.5 });
  sized = !1;
  widthClock = 0;
  layers = /* @__PURE__ */ new Set();
  kick = null;
  press = { from: 1, to: 1, start: 0, ms: 0, ease: B, value: 1, active: !1 };
  ticker = new gt((t, n) => this.frame(n));
  buttonRef;
  popRef;
  constructor(t, n) {
    this.buttonRef = t, this.popRef = n;
  }
  get button() {
    return this.buttonRef.current;
  }
  setWidth(t, n) {
    if (!this.sized || n) {
      this.sized = !0, this.width.snap(t), this.writeWidth();
      return;
    }
    t !== this.width.target && (this.width.set(t), this.widthClock = performance.now(), this.wake());
  }
  enter(t, n, s) {
    this.layers.add({ el: t, enter: !0, offset: n, reduced: s, born: performance.now() }), t.style.opacity = "0", t.style.filter = s ? "none" : "blur(2px)", t.style.transform = s ? "none" : `translateY(${n}px)`, this.wake();
  }
  /** Pins the layer where it sat and fades it out; `done` runs when it can leave the DOM. */
  exit(t, n, s, e) {
    for (const a of this.layers) a.el === t && this.layers.delete(a);
    const r = this.button;
    r && (t.style.position = "absolute", t.style.left = `${(r.clientWidth - t.offsetWidth) / 2}px`, t.style.top = `${(r.clientHeight - t.offsetHeight) / 2}px`), this.layers.add({ el: t, enter: !1, offset: n, reduced: s, born: performance.now(), done: e }), this.wake();
  }
  kickOff() {
    this.kick = performance.now(), this.wake();
  }
  pressIn(t) {
    t || this.tweenPress(Kt, 130, Lt);
  }
  pressOut() {
    this.press.to === 1 && !this.press.active || this.tweenPress(1, 110, B);
  }
  dispose() {
    this.ticker.stop();
  }
  tweenPress(t, n, s) {
    Object.assign(this.press, { from: this.press.value, to: t, start: performance.now(), ms: n, ease: s, active: !0 }), this.wake();
  }
  wake() {
    this.ticker.kick();
  }
  writeWidth() {
    this.button && (this.button.style.width = `${_(this.width.x)}px`);
  }
  frame(t) {
    let n = !1;
    this.width.x !== this.width.target && (this.width.step(Math.max(0, t - this.widthClock) / 1e3), this.widthClock = Math.max(t, this.widthClock), this.writeWidth(), n = this.width.x !== this.width.target);
    for (const r of this.layers) {
      const a = Math.max(0, t - r.born), h = r.el.style;
      if (r.reduced) {
        const c = zt(a / pt);
        h.opacity = String(_(r.enter ? c : 1 - c)), h.filter = "blur(0px)", a >= pt && this.finish(r);
        continue;
      }
      if (r.enter) {
        const c = B(a / lt), b = Nt(r.offset, Dt, a / 1e3);
        h.opacity = String(_(c)), h.filter = `blur(${_(2 * (1 - c))}px)`;
        const v = Math.abs(b) < 5e-4 && a >= lt;
        h.transform = v ? "none" : `translateY(${b}px)`, v && this.finish(r);
      } else {
        const c = B(a / ft);
        h.opacity = String(_(1 - c)), h.filter = `blur(${_(2 * c)}px)`, h.transform = `translateY(${r.offset * c}px)`, a >= ft && this.finish(r);
      }
    }
    n ||= this.layers.size > 0;
    const s = this.popRef.current;
    if (this.kick !== null && s) {
      const r = Math.max(0, t - this.kick);
      let a;
      r < F ? a = 1 + (J - 1) * ht(r / F) : a = J - (J - 1) * ht((r - F) / dt), r >= F + dt ? (s.style.transform = "none", this.kick = null) : (s.style.transform = `scale(${Math.round(a * 1e5) / 1e5})`, n = !0);
    }
    const e = this.press;
    if (e.active && this.button) {
      const r = Math.max(0, t - e.start) / e.ms;
      e.value = e.from + (e.to - e.from) * e.ease(r), r >= 1 && (e.value = e.to, e.active = !1), this.button.style.transform = e.value === 1 ? "none" : `scale(${_(e.value)})`, n ||= e.active;
    }
    return n;
  }
  finish(t) {
    this.layers.delete(t), t.done?.();
  }
}
const A = { side: 150, top: 190, bottom: 110 }, mt = 180, Ft = 900, bt = 2.08, Ht = 186.75, jt = 7, qt = 0.08, Gt = 0.35, wt = 0.45, Ut = [
  ["ribbon", 0.4],
  ["circle", 0.25],
  ["triangle", 0.2],
  ["square", 0.15]
], S = (o, t) => o + Math.random() * (t - o);
function Yt() {
  let o = Math.random();
  for (const [t, n] of Ut) {
    if (o < n) return t;
    o -= n;
  }
  return "square";
}
function Xt(o, t, n) {
  const s = Math.min(n, t) / 2, e = Math.max(0, t - 2 * s), r = Math.PI * s;
  if (o < e) return [s + o, 0];
  if (o -= e, o < r) {
    const h = -Math.PI / 2 + o / s;
    return [t - s + Math.cos(h) * s, n / 2 + Math.sin(h) * s];
  }
  if (o -= r, o < e) return [t - s - o, n];
  o -= e;
  const a = Math.PI / 2 + o / s;
  return [s + Math.cos(a) * s, n / 2 + Math.sin(a) * s];
}
class Vt {
  pieces = [];
  /** Frame time of the last step; null right after a burst into an empty sky. */
  last = null;
  spawnedAt = 0;
  get alive() {
    return this.pieces.length > 0;
  }
  burst(t, n, s, e, r) {
    const a = Math.min(s, n) / 2, h = 2 * Math.max(0, n - 2 * a) + 2 * Math.PI * a;
    for (let c = 0; c < t; c++) {
      const [b, v] = Xt(Math.random() * h, n, s), x = Math.min(n - a, Math.max(a, b)), p = Math.atan2(v - s * 0.95, b - x) + S(-wt, wt), y = S(255, 680);
      this.pieces.push({
        x: b,
        y: v,
        vx: Math.cos(p) * y,
        vy: Math.sin(p) * y,
        rot: Math.random() * Math.PI * 2,
        spin: S(-6, 6),
        flip: Math.random() * Math.PI * 2,
        flipRate: S(6, 16),
        phase: Math.random() * Math.PI * 2,
        age: 0,
        life: S(1.1, 1.8),
        size: S(5, 9),
        shape: Yt(),
        color: e[Math.floor(Math.random() * e.length)]
      });
    }
    this.pieces.length > mt && this.pieces.splice(0, this.pieces.length - mt), this.spawnedAt = r;
  }
  /**
   * Advances every piece to the frame time and drops the ones whose life ran out. The first step after a burst
   * covers the wall time since the spawn, which can fall after the frame began.
   */
  step(t) {
    const n = this.last === null ? performance.now() - this.spawnedAt : t - this.last, s = Math.min(0.05, Math.max(0, n / 1e3));
    this.last = t;
    for (const e of this.pieces)
      e.vx += (-bt * e.vx + Ht * Math.sin(jt * e.age + e.phase)) * s, e.vy += (Ft - bt * e.vy) * s, e.x += e.vx * s, e.y += e.vy * s, e.rot += e.spin * s, e.flip += e.flipRate * s, e.age += s;
    this.pieces = this.pieces.filter((e) => e.age < e.life), this.pieces.length || (this.last = null);
  }
  /** Draws in CSS pixels with the origin at the button's top-left corner. */
  draw(t, n, s, e) {
    t.setTransform(e, 0, 0, e, 0, 0), t.clearRect(0, 0, n, s), t.translate(A.side, A.top);
    for (const r of this.pieces) {
      const a = Math.min(1, r.age / qt), h = r.shape === "circle" ? 1 : Math.max(0.12, Math.abs(Math.cos(r.flip))), c = r.size;
      t.save(), t.globalAlpha = Math.min(1, (r.life - r.age) / Gt), t.translate(r.x, r.y), t.rotate(r.rot), t.scale(a, a * h), t.fillStyle = r.color, t.beginPath(), r.shape === "square" ? t.roundRect(-c / 2, -c / 2, c, c, 1.5) : r.shape === "ribbon" ? t.roundRect(-0.35 * c, -c, 0.7 * c, 2 * c, 0.3 * c) : r.shape === "circle" ? t.arc(0, 0, 0.43 * c, 0, Math.PI * 2) : (t.moveTo(0, -0.6 * c), t.lineTo(0.55 * c, 0.45 * c), t.lineTo(-0.55 * c, 0.45 * c), t.closePath()), t.fill(), t.restore();
    }
  }
}
const Jt = "_root_1tibv_6", Qt = "_measure_1tibv_20", Zt = "_button_1tibv_20", te = "_pop_1tibv_40", ee = "_label_1tibv_91", se = "_icon_1tibv_98", ne = "_spinner_1tibv_105", re = "_canvas_1tibv_132", ie = "_srOnly_1tibv_139", w = {
  root: Jt,
  measure: Qt,
  button: Zt,
  pop: te,
  label: ee,
  icon: se,
  spinner: ne,
  canvas: re,
  srOnly: ie
}, oe = ["--cb-accent", "--cb-accent", "--cb-accent-soft", "--cb-accent-soft", "--cb-accent-strong", "--cb-sun", "--cb-sun", "--cb-ink"], vt = (o) => o === "success" ? { enter: 4, exit: -4 } : { enter: -4, exit: 4 };
function ce(o) {
  const t = document.createElement("span");
  t.style.display = "none", o.appendChild(t);
  const n = oe.map((s) => (t.style.color = `var(${s})`, getComputedStyle(t).color));
  return t.remove(), n;
}
function me({
  children: o,
  onAction: t,
  status: n,
  onStatusChange: s,
  successLabel: e = "Done",
  pendingLabel: r,
  errorLabel: a = "Try again",
  resetAfter: h = 2400,
  cooldown: c = 1200,
  colors: b,
  particles: v = 44,
  className: x,
  onClick: p,
  onPointerDown: y,
  ...g
}) {
  const M = Ot(), k = d(M);
  k.current = M;
  const [yt, Mt] = K("idle"), l = n ?? yt, Q = d(null), Z = d(null), j = d(null), q = d(null), tt = d(null), P = d(null);
  P.current ??= new Bt(q, tt);
  const C = d(new Vt()), et = d(-1 / 0), T = d(0), [$, st] = K(!1), O = d(null), W = d({ w: 0, h: 0, dpr: 1 }), z = d({ onStatusChange: s, controlled: n, onAction: t });
  z.current = { onStatusChange: s, controlled: n, onAction: t };
  const E = (i) => {
    z.current.controlled === void 0 && Mt(i), z.current.onStatusChange?.(i);
  }, [kt, nt] = K(() => [{ key: 0, status: l, exiting: !1 }]), [_t, xt] = K(l);
  _t !== l && (xt(l), nt((i) => [...i.map((u) => u.exiting ? u : { ...u, exiting: !0 }), { key: i[i.length - 1].key + 1, status: l, exiting: !1 }])), X(() => {
    if (l !== "success" && l !== "error" || h <= 0) return;
    const i = window.setTimeout(() => E("idle"), h);
    return () => window.clearTimeout(i);
  }, [l, h]), V(() => {
    const i = P.current, u = Z.current;
    i.setWidth(u.offsetWidth, !0);
    const f = new ResizeObserver(() => i.setWidth(u.offsetWidth, k.current));
    return f.observe(u), () => {
      f.disconnect(), i.dispose();
    };
  }, []);
  const rt = d(l);
  V(() => {
    const i = rt.current;
    if (rt.current = l, l !== "success" || i === "success" || M) return;
    const u = performance.now();
    u - et.current < c || (et.current = u, P.current.kickOff(), O.current = u, $ ? it() : st(!0));
  }, [l]);
  const G = d(null), it = () => {
    const i = j.current, u = q.current, f = Q.current;
    if (!i || !u || !f || O.current === null) return;
    const I = u.offsetWidth, L = u.offsetHeight, R = I + 2 * A.side, N = L + A.top + A.bottom, D = Math.min(2, window.devicePixelRatio || 1), U = W.current;
    (U.w !== R || U.h !== N || U.dpr !== D) && (W.current = { w: R, h: N, dpr: D }, i.width = Math.round(R * D), i.height = Math.round(N * D), Object.assign(i.style, { left: "-150px", top: "-190px", width: `${R}px`, height: `${N}px` })), C.current.burst(v, I, L, b?.length ? b : ce(f), O.current), O.current = null, G.current ??= new gt((ae, It) => {
      const ct = j.current, at = ct?.getContext("2d");
      if (!ct || !at) return !1;
      C.current.step(It);
      const { w: At, h: Ct, dpr: Tt } = W.current;
      return C.current.draw(at, At, Ct, Tt), C.current.alive ? !0 : (W.current = { w: 0, h: 0, dpr: 1 }, st(!1), !1);
    }), G.current.kick();
  };
  V(() => {
    $ && it();
  }, [$]), X(() => () => G.current?.stop(), []);
  const Et = (i) => {
    if (p?.(i), i.defaultPrevented || l === "pending" || l === "success") return;
    const u = ++T.current;
    let f;
    try {
      f = z.current.onAction?.();
    } catch {
      E("error");
      return;
    }
    f && typeof f.then == "function" ? (E("pending"), f.then(
      () => u === T.current && E("success"),
      () => u === T.current && E("error")
    )) : E("success");
  };
  X(() => () => {
    T.current++;
  }, []);
  const Rt = (i) => {
    if (y?.(i), i.button !== 0 || g.disabled || l === "pending" || l === "success") return;
    const u = P.current;
    u.pressIn(M);
    const f = () => {
      u.pressOut(), window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f);
    };
    window.addEventListener("pointerup", f), window.addEventListener("pointercancel", f);
  }, ot = (i) => i === "pending" ? /* @__PURE__ */ Y(ut, { children: [
    /* @__PURE__ */ m("span", { className: w.spinner, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { children: r ?? o })
  ] }) : i === "success" ? /* @__PURE__ */ Y(ut, { children: [
    /* @__PURE__ */ m($t, { size: 16, strokeWidth: "var(--pui-icon-stroke, 2)", className: w.icon, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { children: e })
  ] }) : /* @__PURE__ */ m("span", { children: i === "error" ? a : o }), St = (i) => (u) => {
    if (!u) return;
    const f = P.current, I = u.dataset.phase;
    if (i.exiting) {
      if (I === "exit") return;
      u.dataset.phase = "exit", f.exit(u, vt(i.status).exit, k.current, () => nt((L) => L.filter((R) => R.key !== i.key)));
    } else I || (u.dataset.phase = "enter", i.key > 0 && f.enter(u, vt(i.status).enter, k.current));
  }, Pt = l === "success" ? e : l === "error" ? a : null;
  return /* @__PURE__ */ Y("span", { ref: Q, className: x ? `${w.root} ${x}` : w.root, children: [
    /* @__PURE__ */ m("span", { ref: Z, className: w.measure, "aria-hidden": "true", children: /* @__PURE__ */ m("span", { className: w.label, children: ot(l) }) }),
    /* @__PURE__ */ m("span", { ref: tt, className: w.pop, children: /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        ...g,
        ref: q,
        className: w.button,
        "data-status": l,
        tabIndex: g.tabIndex ?? (M || l === "pending" ? void 0 : 0),
        "aria-disabled": l === "pending" ? !0 : g["aria-disabled"],
        "aria-busy": l === "pending" ? !0 : g["aria-busy"],
        onClick: Et,
        onPointerDown: Rt,
        children: kt.map((i) => /* @__PURE__ */ m("span", { ref: St(i), className: w.label, children: ot(i.status) }, i.key))
      }
    ) }),
    $ && /* @__PURE__ */ m("canvas", { ref: j, className: w.canvas, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { className: w.srOnly, role: "status", "aria-live": "polite", children: Pt })
  ] });
}
export {
  me as CelebrateButton
};
