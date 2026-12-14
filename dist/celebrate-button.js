import "./celebrate-button.css";
import "./pui-foundation.css";
import { jsxs as Y, jsx as m, Fragment as ut } from "react/jsx-runtime";
import { IconCheck as $t } from "@tabler/icons-react";
import { useRef as d, useState as D, useEffect as X, useLayoutEffect as V } from "react";
import { u as Ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { E as Wt, T as yt } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
function F(o, t, n, s) {
  const e = 3 * o, r = 3 * (n - o) - e, a = 1 - e - r, h = 3 * t, c = 3 * (s - t) - h, w = 1 - h - c, g = (p) => ((a * p + r) * p + e) * p, x = (p) => ((w * p + c) * p + h) * p;
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let M = 0, y = 1;
    for (let v = 0; v < 30; v++) {
      const k = (M + y) / 2;
      g(k) < p ? M = k : y = k;
    }
    return x((M + y) / 2);
  };
}
const K = F(0, 0, 0.58, 1), ht = F(0.22, 1, 0.36, 1), qt = F(0.5, 1, 0.89, 1), zt = F(0.32, 0.72, 0, 1);
function Lt(o, t, n) {
  if (n <= 0) return o;
  const s = t * n;
  return o * (1 + s) * Math.exp(-s);
}
const lt = 200, ft = 150, pt = 100, Nt = 25.5, B = 130, dt = 330, J = 1.07, Dt = 0.96, _ = (o) => Math.round(o * 1e3) / 1e3;
class Kt {
  constructor(t, n) {
    this.buttonRef = t, this.popRef = n;
  }
  buttonRef;
  popRef;
  width = new Wt(0, { stiffness: 325, damping: 36.5 });
  sized = !1;
  widthClock = 0;
  layers = /* @__PURE__ */ new Set();
  kick = null;
  press = { from: 1, to: 1, start: 0, ms: 0, ease: K, value: 1, active: !1 };
  ticker = new yt((t, n) => this.frame(n));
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
    t || this.tweenPress(Dt, 130, zt);
  }
  pressOut() {
    this.press.to === 1 && !this.press.active || this.tweenPress(1, 110, K);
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
        const c = qt(a / pt);
        h.opacity = String(_(r.enter ? c : 1 - c)), h.filter = "blur(0px)", a >= pt && this.finish(r);
        continue;
      }
      if (r.enter) {
        const c = K(a / lt), w = Lt(r.offset, Nt, a / 1e3);
        h.opacity = String(_(c)), h.filter = `blur(${_(2 * (1 - c))}px)`;
        const g = Math.abs(w) < 5e-4 && a >= lt;
        h.transform = g ? "none" : `translateY(${w}px)`, g && this.finish(r);
      } else {
        const c = K(a / ft);
        h.opacity = String(_(1 - c)), h.filter = `blur(${_(2 * c)}px)`, h.transform = `translateY(${r.offset * c}px)`, a >= ft && this.finish(r);
      }
    }
    n ||= this.layers.size > 0;
    const s = this.popRef.current;
    if (this.kick !== null && s) {
      const r = Math.max(0, t - this.kick);
      let a;
      r < B ? a = 1 + (J - 1) * ht(r / B) : a = J - (J - 1) * ht((r - B) / dt), r >= B + dt ? (s.style.transform = "none", this.kick = null) : (s.style.transform = `scale(${Math.round(a * 1e5) / 1e5})`, n = !0);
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
const A = { side: 150, top: 190, bottom: 110 }, mt = 180, Bt = 900, wt = 2.08, Ft = 186.75, Ht = 7, jt = 0.08, Gt = 0.35, bt = 0.45, Ut = [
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
      const [w, g] = Xt(Math.random() * h, n, s), x = Math.min(n - a, Math.max(a, w)), p = Math.atan2(g - s * 0.95, w - x) + S(-bt, bt), M = S(255, 680);
      this.pieces.push({
        x: w,
        y: g,
        vx: Math.cos(p) * M,
        vy: Math.sin(p) * M,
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
      e.vx += (-wt * e.vx + Ft * Math.sin(Ht * e.age + e.phase)) * s, e.vy += (Bt - wt * e.vy) * s, e.x += e.vx * s, e.y += e.vy * s, e.rot += e.spin * s, e.flip += e.flipRate * s, e.age += s;
    this.pieces = this.pieces.filter((e) => e.age < e.life), this.pieces.length || (this.last = null);
  }
  /** Draws in CSS pixels with the origin at the button's top-left corner. */
  draw(t, n, s, e) {
    t.setTransform(e, 0, 0, e, 0, 0), t.clearRect(0, 0, n, s), t.translate(A.side, A.top);
    for (const r of this.pieces) {
      const a = Math.min(1, r.age / jt), h = r.shape === "circle" ? 1 : Math.max(0.12, Math.abs(Math.cos(r.flip))), c = r.size;
      t.save(), t.globalAlpha = Math.min(1, (r.life - r.age) / Gt), t.translate(r.x, r.y), t.rotate(r.rot), t.scale(a, a * h), t.fillStyle = r.color, t.beginPath(), r.shape === "square" ? t.roundRect(-c / 2, -c / 2, c, c, 1.5) : r.shape === "ribbon" ? t.roundRect(-0.35 * c, -c, 0.7 * c, 2 * c, 0.3 * c) : r.shape === "circle" ? t.arc(0, 0, 0.43 * c, 0, Math.PI * 2) : (t.moveTo(0, -0.6 * c), t.lineTo(0.55 * c, 0.45 * c), t.lineTo(-0.55 * c, 0.45 * c), t.closePath()), t.fill(), t.restore();
    }
  }
}
const Jt = "_root_1q6o7_6", Qt = "_measure_1q6o7_20", Zt = "_button_1q6o7_20", te = "_pop_1q6o7_40", ee = "_label_1q6o7_91", se = "_icon_1q6o7_98", ne = "_spinner_1q6o7_105", re = "_canvas_1q6o7_132", ie = "_srOnly_1q6o7_139", b = {
  root: Jt,
  measure: Qt,
  button: Zt,
  pop: te,
  label: ee,
  icon: se,
  spinner: ne,
  canvas: re,
  srOnly: ie
}, oe = ["--cb-accent", "--cb-accent", "--cb-accent-soft", "--cb-accent-soft", "--cb-accent-strong", "--cb-sun", "--cb-sun", "--cb-ink"], gt = (o) => o === "success" ? { enter: 4, exit: -4 } : { enter: -4, exit: 4 };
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
  colors: w,
  particles: g = 44,
  className: x,
  onClick: p,
  onPointerDown: M,
  ...y
}) {
  const v = Ot(), k = d(v);
  k.current = v;
  const [Mt, vt] = D("idle"), l = n ?? Mt, Q = d(null), Z = d(null), H = d(null), j = d(null), tt = d(null), P = d(null);
  P.current ??= new Kt(j, tt);
  const C = d(new Vt()), et = d(-1 / 0), T = d(0), [$, st] = D(!1), O = d(null), W = d({ w: 0, h: 0, dpr: 1 }), q = d({ onStatusChange: s, controlled: n, onAction: t });
  q.current = { onStatusChange: s, controlled: n, onAction: t };
  const E = (i) => {
    q.current.controlled === void 0 && vt(i), q.current.onStatusChange?.(i);
  }, [kt, nt] = D(() => [{ key: 0, status: l, exiting: !1 }]), [_t, xt] = D(l);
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
    if (rt.current = l, l !== "success" || i === "success" || v) return;
    const u = performance.now();
    u - et.current < c || (et.current = u, P.current.kickOff(), O.current = u, $ ? it() : st(!0));
  }, [l]);
  const G = d(null), it = () => {
    const i = H.current, u = j.current, f = Q.current;
    if (!i || !u || !f || O.current === null) return;
    const I = u.offsetWidth, z = u.offsetHeight, R = I + 2 * A.side, L = z + A.top + A.bottom, N = Math.min(2, window.devicePixelRatio || 1), U = W.current;
    (U.w !== R || U.h !== L || U.dpr !== N) && (W.current = { w: R, h: L, dpr: N }, i.width = Math.round(R * N), i.height = Math.round(L * N), Object.assign(i.style, { left: "-150px", top: "-190px", width: `${R}px`, height: `${L}px` })), C.current.burst(g, I, z, w?.length ? w : ce(f), O.current), O.current = null, G.current ??= new yt((ae, It) => {
      const ct = H.current, at = ct?.getContext("2d");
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
      f = q.current.onAction?.();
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
    if (M?.(i), i.button !== 0 || y.disabled || l === "pending" || l === "success") return;
    const u = P.current;
    u.pressIn(v);
    const f = () => {
      u.pressOut(), window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f);
    };
    window.addEventListener("pointerup", f), window.addEventListener("pointercancel", f);
  }, ot = (i) => i === "pending" ? /* @__PURE__ */ Y(ut, { children: [
    /* @__PURE__ */ m("span", { className: b.spinner, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { children: r ?? o })
  ] }) : i === "success" ? /* @__PURE__ */ Y(ut, { children: [
    /* @__PURE__ */ m($t, { size: 16, strokeWidth: "var(--pui-icon-stroke, 2)", className: b.icon, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { children: e })
  ] }) : /* @__PURE__ */ m("span", { children: i === "error" ? a : o }), St = (i) => (u) => {
    if (!u) return;
    const f = P.current, I = u.dataset.phase;
    if (i.exiting) {
      if (I === "exit") return;
      u.dataset.phase = "exit", f.exit(u, gt(i.status).exit, k.current, () => nt((z) => z.filter((R) => R.key !== i.key)));
    } else I || (u.dataset.phase = "enter", i.key > 0 && f.enter(u, gt(i.status).enter, k.current));
  }, Pt = l === "success" ? e : l === "error" ? a : null;
  return /* @__PURE__ */ Y("span", { ref: Q, className: x ? `${b.root} ${x}` : b.root, children: [
    /* @__PURE__ */ m("span", { ref: Z, className: b.measure, "aria-hidden": "true", children: /* @__PURE__ */ m("span", { className: b.label, children: ot(l) }) }),
    /* @__PURE__ */ m("span", { ref: tt, className: b.pop, children: /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        ...y,
        ref: j,
        className: b.button,
        "data-status": l,
        tabIndex: y.tabIndex ?? (v || l === "pending" ? void 0 : 0),
        "aria-disabled": l === "pending" ? !0 : y["aria-disabled"],
        "aria-busy": l === "pending" ? !0 : y["aria-busy"],
        onClick: Et,
        onPointerDown: Rt,
        children: kt.map((i) => /* @__PURE__ */ m("span", { ref: St(i), className: b.label, children: ot(i.status) }, i.key))
      }
    ) }),
    $ && /* @__PURE__ */ m("canvas", { ref: H, className: b.canvas, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { className: b.srOnly, role: "status", "aria-live": "polite", children: Pt })
  ] });
}
export {
  me as CelebrateButton
};
