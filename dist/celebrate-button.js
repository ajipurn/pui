import "./celebrate-button.css";
import "./pui-foundation.css";
import { jsxs as Y, jsx as m, Fragment as ht } from "react/jsx-runtime";
import { useRef as d, useState as D, useEffect as X, useLayoutEffect as V } from "react";
import { u as $t } from "./chunks/use-reduced-motion-D6botKIT.js";
import { E as Ot, T as Mt } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
function F(o, t, s, n) {
  const e = 3 * o, r = 3 * (s - o) - e, c = 1 - e - r, u = 3 * t, a = 3 * (n - t) - u, w = 1 - u - a, g = (p) => ((c * p + r) * p + e) * p, x = (p) => ((w * p + a) * p + u) * p;
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let y = 0, M = 1;
    for (let v = 0; v < 30; v++) {
      const k = (y + M) / 2;
      g(k) < p ? y = k : M = k;
    }
    return x((y + M) / 2);
  };
}
const K = F(0, 0, 0.58, 1), ut = F(0.22, 1, 0.36, 1), jt = F(0.5, 1, 0.89, 1), Wt = F(0.32, 0.72, 0, 1);
function Lt(o, t, s) {
  if (s <= 0) return o;
  const n = t * s;
  return o * (1 + n) * Math.exp(-n);
}
const lt = 200, ft = 150, pt = 100, Nt = 25.5, B = 130, dt = 330, J = 1.07, zt = 0.96, _ = (o) => Math.round(o * 1e3) / 1e3;
class Dt {
  constructor(t, s) {
    this.buttonRef = t, this.popRef = s;
  }
  buttonRef;
  popRef;
  width = new Ot(0, { stiffness: 325, damping: 36.5 });
  sized = !1;
  widthClock = 0;
  layers = /* @__PURE__ */ new Set();
  kick = null;
  press = { from: 1, to: 1, start: 0, ms: 0, ease: K, value: 1, active: !1 };
  ticker = new Mt((t, s) => this.frame(s));
  get button() {
    return this.buttonRef.current;
  }
  setWidth(t, s) {
    if (!this.sized || s) {
      this.sized = !0, this.width.snap(t), this.writeWidth();
      return;
    }
    t !== this.width.target && (this.width.set(t), this.widthClock = performance.now(), this.wake());
  }
  enter(t, s, n) {
    this.layers.add({ el: t, enter: !0, offset: s, reduced: n, born: performance.now() }), t.style.opacity = "0", t.style.filter = n ? "none" : "blur(2px)", t.style.transform = n ? "none" : `translateY(${s}px)`, this.wake();
  }
  /** Pins the layer where it sat and fades it out; `done` runs when it can leave the DOM. */
  exit(t, s, n, e) {
    for (const c of this.layers) c.el === t && this.layers.delete(c);
    const r = this.button;
    r && (t.style.position = "absolute", t.style.left = `${(r.clientWidth - t.offsetWidth) / 2}px`, t.style.top = `${(r.clientHeight - t.offsetHeight) / 2}px`), this.layers.add({ el: t, enter: !1, offset: s, reduced: n, born: performance.now(), done: e }), this.wake();
  }
  kickOff() {
    this.kick = performance.now(), this.wake();
  }
  pressIn(t) {
    t || this.tweenPress(zt, 130, Wt);
  }
  pressOut() {
    this.press.to === 1 && !this.press.active || this.tweenPress(1, 110, K);
  }
  dispose() {
    this.ticker.stop();
  }
  tweenPress(t, s, n) {
    Object.assign(this.press, { from: this.press.value, to: t, start: performance.now(), ms: s, ease: n, active: !0 }), this.wake();
  }
  wake() {
    this.ticker.kick();
  }
  writeWidth() {
    this.button && (this.button.style.width = `${_(this.width.x)}px`);
  }
  frame(t) {
    let s = !1;
    this.width.x !== this.width.target && (this.width.step(Math.max(0, t - this.widthClock) / 1e3), this.widthClock = Math.max(t, this.widthClock), this.writeWidth(), s = this.width.x !== this.width.target);
    for (const r of this.layers) {
      const c = Math.max(0, t - r.born), u = r.el.style;
      if (r.reduced) {
        const a = jt(c / pt);
        u.opacity = String(_(r.enter ? a : 1 - a)), u.filter = "blur(0px)", c >= pt && this.finish(r);
        continue;
      }
      if (r.enter) {
        const a = K(c / lt), w = Lt(r.offset, Nt, c / 1e3);
        u.opacity = String(_(a)), u.filter = `blur(${_(2 * (1 - a))}px)`;
        const g = Math.abs(w) < 5e-4 && c >= lt;
        u.transform = g ? "none" : `translateY(${w}px)`, g && this.finish(r);
      } else {
        const a = K(c / ft);
        u.opacity = String(_(1 - a)), u.filter = `blur(${_(2 * a)}px)`, u.transform = `translateY(${r.offset * a}px)`, c >= ft && this.finish(r);
      }
    }
    s ||= this.layers.size > 0;
    const n = this.popRef.current;
    if (this.kick !== null && n) {
      const r = Math.max(0, t - this.kick);
      let c;
      r < B ? c = 1 + (J - 1) * ut(r / B) : c = J - (J - 1) * ut((r - B) / dt), r >= B + dt ? (n.style.transform = "none", this.kick = null) : (n.style.transform = `scale(${Math.round(c * 1e5) / 1e5})`, s = !0);
    }
    const e = this.press;
    if (e.active && this.button) {
      const r = Math.max(0, t - e.start) / e.ms;
      e.value = e.from + (e.to - e.from) * e.ease(r), r >= 1 && (e.value = e.to, e.active = !1), this.button.style.transform = e.value === 1 ? "none" : `scale(${_(e.value)})`, s ||= e.active;
    }
    return s;
  }
  finish(t) {
    this.layers.delete(t), t.done?.();
  }
}
const I = { side: 150, top: 190, bottom: 110 }, mt = 180, Kt = 900, wt = 2.08, Bt = 186.75, Ft = 7, Ht = 0.08, qt = 0.35, bt = 0.45, Gt = [
  ["ribbon", 0.4],
  ["circle", 0.25],
  ["triangle", 0.2],
  ["square", 0.15]
], S = (o, t) => o + Math.random() * (t - o);
function Ut() {
  let o = Math.random();
  for (const [t, s] of Gt) {
    if (o < s) return t;
    o -= s;
  }
  return "square";
}
function Yt(o, t, s) {
  const n = Math.min(s, t) / 2, e = Math.max(0, t - 2 * n), r = Math.PI * n;
  if (o < e) return [n + o, 0];
  if (o -= e, o < r) {
    const u = -Math.PI / 2 + o / n;
    return [t - n + Math.cos(u) * n, s / 2 + Math.sin(u) * n];
  }
  if (o -= r, o < e) return [t - n - o, s];
  o -= e;
  const c = Math.PI / 2 + o / n;
  return [n + Math.cos(c) * n, s / 2 + Math.sin(c) * n];
}
class Xt {
  pieces = [];
  /** Frame time of the last step; null right after a burst into an empty sky. */
  last = null;
  spawnedAt = 0;
  get alive() {
    return this.pieces.length > 0;
  }
  burst(t, s, n, e, r) {
    const c = Math.min(n, s) / 2, u = 2 * Math.max(0, s - 2 * c) + 2 * Math.PI * c;
    for (let a = 0; a < t; a++) {
      const [w, g] = Yt(Math.random() * u, s, n), x = Math.min(s - c, Math.max(c, w)), p = Math.atan2(g - n * 0.95, w - x) + S(-bt, bt), y = S(255, 680);
      this.pieces.push({
        x: w,
        y: g,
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
        shape: Ut(),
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
    const s = this.last === null ? performance.now() - this.spawnedAt : t - this.last, n = Math.min(0.05, Math.max(0, s / 1e3));
    this.last = t;
    for (const e of this.pieces)
      e.vx += (-wt * e.vx + Bt * Math.sin(Ft * e.age + e.phase)) * n, e.vy += (Kt - wt * e.vy) * n, e.x += e.vx * n, e.y += e.vy * n, e.rot += e.spin * n, e.flip += e.flipRate * n, e.age += n;
    this.pieces = this.pieces.filter((e) => e.age < e.life), this.pieces.length || (this.last = null);
  }
  /** Draws in CSS pixels with the origin at the button's top-left corner. */
  draw(t, s, n, e) {
    t.setTransform(e, 0, 0, e, 0, 0), t.clearRect(0, 0, s, n), t.translate(I.side, I.top);
    for (const r of this.pieces) {
      const c = Math.min(1, r.age / Ht), u = r.shape === "circle" ? 1 : Math.max(0.12, Math.abs(Math.cos(r.flip))), a = r.size;
      t.save(), t.globalAlpha = Math.min(1, (r.life - r.age) / qt), t.translate(r.x, r.y), t.rotate(r.rot), t.scale(c, c * u), t.fillStyle = r.color, t.beginPath(), r.shape === "square" ? t.roundRect(-a / 2, -a / 2, a, a, 1.5) : r.shape === "ribbon" ? t.roundRect(-0.35 * a, -a, 0.7 * a, 2 * a, 0.3 * a) : r.shape === "circle" ? t.arc(0, 0, 0.43 * a, 0, Math.PI * 2) : (t.moveTo(0, -0.6 * a), t.lineTo(0.55 * a, 0.45 * a), t.lineTo(-0.55 * a, 0.45 * a), t.closePath()), t.fill(), t.restore();
    }
  }
}
const Vt = "_root_1majt_6", Jt = "_measure_1majt_27", Qt = "_button_1majt_27", Zt = "_pop_1majt_47", te = "_label_1majt_99", ee = "_icon_1majt_106", ne = "_spinner_1majt_113", se = "_canvas_1majt_140", re = "_srOnly_1majt_147", b = {
  root: Vt,
  measure: Jt,
  button: Qt,
  pop: Zt,
  label: te,
  icon: ee,
  spinner: ne,
  canvas: se,
  srOnly: re
}, ie = ["--cb-accent", "--cb-accent", "--cb-accent-soft", "--cb-accent-soft", "--cb-accent-strong", "--cb-sun", "--cb-sun", "--cb-ink"], gt = (o) => o === "success" ? { enter: 4, exit: -4 } : { enter: -4, exit: 4 };
function oe() {
  return /* @__PURE__ */ m(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: b.icon,
      "aria-hidden": "true",
      children: /* @__PURE__ */ m("path", { d: "M20 6 9 17l-5-5" })
    }
  );
}
function ae(o) {
  const t = document.createElement("span");
  t.style.display = "none", o.appendChild(t);
  const s = ie.map((n) => (t.style.color = `var(${n})`, getComputedStyle(t).color));
  return t.remove(), s;
}
function de({
  children: o,
  onAction: t,
  status: s,
  onStatusChange: n,
  successLabel: e = "Done",
  pendingLabel: r,
  errorLabel: c = "Try again",
  resetAfter: u = 2400,
  cooldown: a = 1200,
  colors: w,
  particles: g = 44,
  className: x,
  onClick: p,
  onPointerDown: y,
  ...M
}) {
  const v = $t(), k = d(v);
  k.current = v;
  const [yt, vt] = D("idle"), l = s ?? yt, Q = d(null), Z = d(null), H = d(null), q = d(null), tt = d(null), P = d(null);
  P.current ??= new Dt(q, tt);
  const A = d(new Xt()), et = d(-1 / 0), T = d(0), [$, nt] = D(!1), O = d(null), j = d({ w: 0, h: 0, dpr: 1 }), W = d({ onStatusChange: n, controlled: s, onAction: t });
  W.current = { onStatusChange: n, controlled: s, onAction: t };
  const E = (i) => {
    W.current.controlled === void 0 && vt(i), W.current.onStatusChange?.(i);
  }, [kt, st] = D(() => [{ key: 0, status: l, exiting: !1 }]), [_t, xt] = D(l);
  _t !== l && (xt(l), st((i) => [...i.map((h) => h.exiting ? h : { ...h, exiting: !0 }), { key: i[i.length - 1].key + 1, status: l, exiting: !1 }])), X(() => {
    if (l !== "success" && l !== "error" || u <= 0) return;
    const i = window.setTimeout(() => E("idle"), u);
    return () => window.clearTimeout(i);
  }, [l, u]), V(() => {
    const i = P.current, h = Z.current;
    i.setWidth(h.offsetWidth, !0);
    const f = new ResizeObserver(() => i.setWidth(h.offsetWidth, k.current));
    return f.observe(h), () => {
      f.disconnect(), i.dispose();
    };
  }, []);
  const rt = d(l);
  V(() => {
    const i = rt.current;
    if (rt.current = l, l !== "success" || i === "success" || v) return;
    const h = performance.now();
    h - et.current < a || (et.current = h, P.current.kickOff(), O.current = h, $ ? it() : nt(!0));
  }, [l]);
  const G = d(null), it = () => {
    const i = H.current, h = q.current, f = Q.current;
    if (!i || !h || !f || O.current === null) return;
    const C = h.offsetWidth, L = h.offsetHeight, R = C + 2 * I.side, N = L + I.top + I.bottom, z = Math.min(2, window.devicePixelRatio || 1), U = j.current;
    (U.w !== R || U.h !== N || U.dpr !== z) && (j.current = { w: R, h: N, dpr: z }, i.width = Math.round(R * z), i.height = Math.round(N * z), Object.assign(i.style, { left: "-150px", top: "-190px", width: `${R}px`, height: `${N}px` })), A.current.burst(g, C, L, w?.length ? w : ae(f), O.current), O.current = null, G.current ??= new Mt((ce, Ct) => {
      const at = H.current, ct = at?.getContext("2d");
      if (!at || !ct) return !1;
      A.current.step(Ct);
      const { w: It, h: At, dpr: Tt } = j.current;
      return A.current.draw(ct, It, At, Tt), A.current.alive ? !0 : (j.current = { w: 0, h: 0, dpr: 1 }, nt(!1), !1);
    }), G.current.kick();
  };
  V(() => {
    $ && it();
  }, [$]), X(() => () => G.current?.stop(), []);
  const Et = (i) => {
    if (p?.(i), i.defaultPrevented || l === "pending" || l === "success") return;
    const h = ++T.current;
    let f;
    try {
      f = W.current.onAction?.();
    } catch {
      E("error");
      return;
    }
    f && typeof f.then == "function" ? (E("pending"), f.then(
      () => h === T.current && E("success"),
      () => h === T.current && E("error")
    )) : E("success");
  };
  X(() => () => {
    T.current++;
  }, []);
  const Rt = (i) => {
    if (y?.(i), i.button !== 0 || M.disabled || l === "pending" || l === "success") return;
    const h = P.current;
    h.pressIn(v);
    const f = () => {
      h.pressOut(), window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f);
    };
    window.addEventListener("pointerup", f), window.addEventListener("pointercancel", f);
  }, ot = (i) => i === "pending" ? /* @__PURE__ */ Y(ht, { children: [
    /* @__PURE__ */ m("span", { className: b.spinner, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { children: r ?? o })
  ] }) : i === "success" ? /* @__PURE__ */ Y(ht, { children: [
    /* @__PURE__ */ m(oe, {}),
    /* @__PURE__ */ m("span", { children: e })
  ] }) : /* @__PURE__ */ m("span", { children: i === "error" ? c : o }), St = (i) => (h) => {
    if (!h) return;
    const f = P.current, C = h.dataset.phase;
    if (i.exiting) {
      if (C === "exit") return;
      h.dataset.phase = "exit", f.exit(h, gt(i.status).exit, k.current, () => st((L) => L.filter((R) => R.key !== i.key)));
    } else C || (h.dataset.phase = "enter", i.key > 0 && f.enter(h, gt(i.status).enter, k.current));
  }, Pt = l === "success" ? e : l === "error" ? c : null;
  return /* @__PURE__ */ Y("span", { ref: Q, className: x ? `${b.root} ${x}` : b.root, children: [
    /* @__PURE__ */ m("span", { ref: Z, className: b.measure, "aria-hidden": "true", children: /* @__PURE__ */ m("span", { className: b.label, children: ot(l) }) }),
    /* @__PURE__ */ m("span", { ref: tt, className: b.pop, children: /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        ...M,
        ref: q,
        className: b.button,
        "data-status": l,
        tabIndex: M.tabIndex ?? (v || l === "pending" ? void 0 : 0),
        "aria-disabled": l === "pending" ? !0 : M["aria-disabled"],
        "aria-busy": l === "pending" ? !0 : M["aria-busy"],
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
  de as CelebrateButton
};
