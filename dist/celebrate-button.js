import "./celebrate-button.css";
import "./pui-foundation.css";
import { jsxs as Y, jsx as m, Fragment as ht } from "react/jsx-runtime";
import { useRef as d, useState as K, useEffect as X, useLayoutEffect as V } from "react";
import { u as $t } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { E as Ot, T as kt } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
function j(o, t, s, n) {
  const e = 3 * o, r = 3 * (s - o) - e, a = 1 - e - r, u = 3 * t, c = 3 * (n - t) - u, w = 1 - u - c, g = (p) => ((a * p + r) * p + e) * p, _ = (p) => ((w * p + c) * p + u) * p;
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let M = 0, k = 1;
    for (let y = 0; y < 30; y++) {
      const v = (M + k) / 2;
      g(v) < p ? M = v : k = v;
    }
    return _((M + k) / 2);
  };
}
const B = j(0, 0, 0.58, 1), ut = j(0.22, 1, 0.36, 1), Wt = j(0.5, 1, 0.89, 1), Lt = j(0.32, 0.72, 0, 1);
function Nt(o, t, s) {
  if (s <= 0) return o;
  const n = t * s;
  return o * (1 + n) * Math.exp(-n);
}
const lt = 200, ft = 150, pt = 100, zt = 25.5, F = 130, dt = 330, J = 1.07, Dt = 0.96, x = (o) => Math.round(o * 1e3) / 1e3;
class Kt {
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
  press = { from: 1, to: 1, start: 0, ms: 0, ease: B, value: 1, active: !1 };
  ticker = new kt((t, s) => this.frame(s));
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
    for (const a of this.layers) a.el === t && this.layers.delete(a);
    const r = this.button;
    r && (t.style.position = "absolute", t.style.left = `${(r.clientWidth - t.offsetWidth) / 2}px`, t.style.top = `${(r.clientHeight - t.offsetHeight) / 2}px`), this.layers.add({ el: t, enter: !1, offset: s, reduced: n, born: performance.now(), done: e }), this.wake();
  }
  kickOff() {
    this.kick = performance.now(), this.wake();
  }
  pressIn(t) {
    t || this.tweenPress(Dt, 130, Lt);
  }
  pressOut() {
    this.press.to === 1 && !this.press.active || this.tweenPress(1, 110, B);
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
    this.button && (this.button.style.width = `${x(this.width.x)}px`);
  }
  frame(t) {
    let s = !1;
    this.width.x !== this.width.target && (this.width.step(Math.max(0, t - this.widthClock) / 1e3), this.widthClock = Math.max(t, this.widthClock), this.writeWidth(), s = this.width.x !== this.width.target);
    for (const r of this.layers) {
      const a = Math.max(0, t - r.born), u = r.el.style;
      if (r.reduced) {
        const c = Wt(a / pt);
        u.opacity = String(x(r.enter ? c : 1 - c)), u.filter = "blur(0px)", a >= pt && this.finish(r);
        continue;
      }
      if (r.enter) {
        const c = B(a / lt), w = Nt(r.offset, zt, a / 1e3);
        u.opacity = String(x(c)), u.filter = `blur(${x(2 * (1 - c))}px)`;
        const g = Math.abs(w) < 5e-4 && a >= lt;
        u.transform = g ? "none" : `translateY(${w}px)`, g && this.finish(r);
      } else {
        const c = B(a / ft);
        u.opacity = String(x(1 - c)), u.filter = `blur(${x(2 * c)}px)`, u.transform = `translateY(${r.offset * c}px)`, a >= ft && this.finish(r);
      }
    }
    s ||= this.layers.size > 0;
    const n = this.popRef.current;
    if (this.kick !== null && n) {
      const r = Math.max(0, t - this.kick);
      let a;
      r < F ? a = 1 + (J - 1) * ut(r / F) : a = J - (J - 1) * ut((r - F) / dt), r >= F + dt ? (n.style.transform = "none", this.kick = null) : (n.style.transform = `scale(${Math.round(a * 1e5) / 1e5})`, s = !0);
    }
    const e = this.press;
    if (e.active && this.button) {
      const r = Math.max(0, t - e.start) / e.ms;
      e.value = e.from + (e.to - e.from) * e.ease(r), r >= 1 && (e.value = e.to, e.active = !1), this.button.style.transform = e.value === 1 ? "none" : `scale(${x(e.value)})`, s ||= e.active;
    }
    return s;
  }
  finish(t) {
    this.layers.delete(t), t.done?.();
  }
}
const I = { side: 150, top: 190, bottom: 110 }, mt = 180, Bt = 900, wt = 2.08, Ft = 186.75, jt = 7, Ht = 0.08, qt = 0.35, bt = 0.45, Gt = [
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
  const a = Math.PI / 2 + o / n;
  return [n + Math.cos(a) * n, s / 2 + Math.sin(a) * n];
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
    const a = Math.min(n, s) / 2, u = 2 * Math.max(0, s - 2 * a) + 2 * Math.PI * a;
    for (let c = 0; c < t; c++) {
      const [w, g] = Yt(Math.random() * u, s, n), _ = Math.min(s - a, Math.max(a, w)), p = Math.atan2(g - n * 0.95, w - _) + S(-bt, bt), M = S(255, 680);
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
      e.vx += (-wt * e.vx + Ft * Math.sin(jt * e.age + e.phase)) * n, e.vy += (Bt - wt * e.vy) * n, e.x += e.vx * n, e.y += e.vy * n, e.rot += e.spin * n, e.flip += e.flipRate * n, e.age += n;
    this.pieces = this.pieces.filter((e) => e.age < e.life), this.pieces.length || (this.last = null);
  }
  /** Draws in CSS pixels with the origin at the button's top-left corner. */
  draw(t, s, n, e) {
    t.setTransform(e, 0, 0, e, 0, 0), t.clearRect(0, 0, s, n), t.translate(I.side, I.top);
    for (const r of this.pieces) {
      const a = Math.min(1, r.age / Ht), u = r.shape === "circle" ? 1 : Math.max(0.12, Math.abs(Math.cos(r.flip))), c = r.size;
      t.save(), t.globalAlpha = Math.min(1, (r.life - r.age) / qt), t.translate(r.x, r.y), t.rotate(r.rot), t.scale(a, a * u), t.fillStyle = r.color, t.beginPath(), r.shape === "square" ? t.roundRect(-c / 2, -c / 2, c, c, 1.5) : r.shape === "ribbon" ? t.roundRect(-0.35 * c, -c, 0.7 * c, 2 * c, 0.3 * c) : r.shape === "circle" ? t.arc(0, 0, 0.43 * c, 0, Math.PI * 2) : (t.moveTo(0, -0.6 * c), t.lineTo(0.55 * c, 0.45 * c), t.lineTo(-0.55 * c, 0.45 * c), t.closePath()), t.fill(), t.restore();
    }
  }
}
const Vt = "_root_kxf9w_5", Jt = "_measure_kxf9w_28", Qt = "_pop_kxf9w_44", Zt = "_button_kxf9w_48", te = "_label_kxf9w_93", ee = "_icon_kxf9w_99", ne = "_spinner_kxf9w_106", se = "_canvas_kxf9w_123", re = "_srOnly_kxf9w_130", b = {
  root: Vt,
  measure: Jt,
  pop: Qt,
  button: Zt,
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
function ce(o) {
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
  errorLabel: a = "Try again",
  resetAfter: u = 2400,
  cooldown: c = 1200,
  colors: w,
  particles: g = 44,
  className: _,
  onClick: p,
  onPointerDown: M,
  ...k
}) {
  const y = $t(), v = d(y);
  v.current = y;
  const [Mt, yt] = K("idle"), l = s ?? Mt, Q = d(null), Z = d(null), H = d(null), q = d(null), tt = d(null), P = d(null);
  P.current ??= new Kt(q, tt);
  const A = d(new Xt()), et = d(-1 / 0), T = d(0), [$, nt] = K(!1), O = d(null), W = d({ w: 0, h: 0, dpr: 1 }), L = d({ onStatusChange: n, controlled: s, onAction: t });
  L.current = { onStatusChange: n, controlled: s, onAction: t };
  const E = (i) => {
    L.current.controlled === void 0 && yt(i), L.current.onStatusChange?.(i);
  }, [vt, st] = K(() => [{ key: 0, status: l, exiting: !1 }]), [xt, _t] = K(l);
  xt !== l && (_t(l), st((i) => [...i.map((h) => h.exiting ? h : { ...h, exiting: !0 }), { key: i[i.length - 1].key + 1, status: l, exiting: !1 }])), X(() => {
    if (l !== "success" && l !== "error" || u <= 0) return;
    const i = window.setTimeout(() => E("idle"), u);
    return () => window.clearTimeout(i);
  }, [l, u]), V(() => {
    const i = P.current, h = Z.current;
    i.setWidth(h.offsetWidth, !0);
    const f = new ResizeObserver(() => i.setWidth(h.offsetWidth, v.current));
    return f.observe(h), () => {
      f.disconnect(), i.dispose();
    };
  }, []);
  const rt = d(l);
  V(() => {
    const i = rt.current;
    if (rt.current = l, l !== "success" || i === "success" || y) return;
    const h = performance.now();
    h - et.current < c || (et.current = h, P.current.kickOff(), O.current = h, $ ? it() : nt(!0));
  }, [l]);
  const G = d(null), it = () => {
    const i = H.current, h = q.current, f = Q.current;
    if (!i || !h || !f || O.current === null) return;
    const C = h.offsetWidth, N = h.offsetHeight, R = C + 2 * I.side, z = N + I.top + I.bottom, D = Math.min(2, window.devicePixelRatio || 1), U = W.current;
    (U.w !== R || U.h !== z || U.dpr !== D) && (W.current = { w: R, h: z, dpr: D }, i.width = Math.round(R * D), i.height = Math.round(z * D), Object.assign(i.style, { left: "-150px", top: "-190px", width: `${R}px`, height: `${z}px` })), A.current.burst(g, C, N, w?.length ? w : ce(f), O.current), O.current = null, G.current ??= new kt((ae, Ct) => {
      const ct = H.current, at = ct?.getContext("2d");
      if (!ct || !at) return !1;
      A.current.step(Ct);
      const { w: It, h: At, dpr: Tt } = W.current;
      return A.current.draw(at, It, At, Tt), A.current.alive ? !0 : (W.current = { w: 0, h: 0, dpr: 1 }, nt(!1), !1);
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
      f = L.current.onAction?.();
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
    if (M?.(i), i.button !== 0 || k.disabled || l === "pending" || l === "success") return;
    const h = P.current;
    h.pressIn(y);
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
  ] }) : /* @__PURE__ */ m("span", { children: i === "error" ? a : o }), St = (i) => (h) => {
    if (!h) return;
    const f = P.current, C = h.dataset.phase;
    if (i.exiting) {
      if (C === "exit") return;
      h.dataset.phase = "exit", f.exit(h, gt(i.status).exit, v.current, () => st((N) => N.filter((R) => R.key !== i.key)));
    } else C || (h.dataset.phase = "enter", i.key > 0 && f.enter(h, gt(i.status).enter, v.current));
  }, Pt = l === "success" ? e : l === "error" ? a : null;
  return /* @__PURE__ */ Y("span", { ref: Q, className: _ ? `${b.root} ${_}` : b.root, children: [
    /* @__PURE__ */ m("span", { ref: Z, className: b.measure, "aria-hidden": "true", children: /* @__PURE__ */ m("span", { className: b.label, children: ot(l) }) }),
    /* @__PURE__ */ m("span", { ref: tt, className: b.pop, children: /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        ...k,
        ref: q,
        className: b.button,
        "data-status": l,
        tabIndex: k.tabIndex ?? (y || l === "pending" ? void 0 : 0),
        "aria-disabled": l === "pending" ? !0 : k["aria-disabled"],
        "aria-busy": l === "pending" ? !0 : k["aria-busy"],
        onClick: Et,
        onPointerDown: Rt,
        children: vt.map((i) => /* @__PURE__ */ m("span", { ref: St(i), className: b.label, children: ot(i.status) }, i.key))
      }
    ) }),
    $ && /* @__PURE__ */ m("canvas", { ref: H, className: b.canvas, "aria-hidden": "true" }),
    /* @__PURE__ */ m("span", { className: b.srOnly, role: "status", "aria-live": "polite", children: Pt })
  ] });
}
export {
  de as CelebrateButton
};
