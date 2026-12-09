import "./celebrate-button.css";
import { jsxs as X, jsx as b, Fragment as ht } from "react/jsx-runtime";
import { useState as C, useEffect as B, useRef as w, useLayoutEffect as V } from "react";
function j(c, t, s, e) {
  const n = 3 * c, r = 3 * (s - c) - n, a = 1 - n - r, h = 3 * t, i = 3 * (e - t) - h, l = 1 - h - i, d = (f) => ((a * f + r) * f + n) * f, M = (f) => ((l * f + i) * f + h) * f;
  return (f) => {
    if (f <= 0) return 0;
    if (f >= 1) return 1;
    let y = 0, v = 1;
    for (let k = 0; k < 30; k++) {
      const x = (y + v) / 2;
      d(x) < f ? y = x : v = x;
    }
    return M((y + v) / 2);
  };
}
const F = j(0, 0, 0.58, 1), ut = j(0.22, 1, 0.36, 1), $t = j(0.5, 1, 0.89, 1), Lt = j(0.32, 0.72, 0, 1);
function Ot(c, t, s) {
  if (s <= 0) return c;
  const e = t * s;
  return c * (1 + e) * Math.exp(-e);
}
class Wt {
  constructor(t, s, e) {
    this.x = t, this.k = s, this.c = e, this.target = t;
  }
  x;
  k;
  c;
  v = 0;
  target;
  restDelta = 0.5;
  restSpeed = 2;
  snap(t = this.target) {
    this.x = this.target = t, this.v = 0;
  }
  retarget(t) {
    const s = Math.abs(t - this.x) < 5;
    this.restDelta = s ? 5e-3 : 0.5, this.restSpeed = s ? 0.01 : 2, this.target = t;
  }
  step(t) {
    const s = Math.sqrt(this.k), e = this.c / (2 * s), n = this.x - this.target, r = this.v;
    let a, h;
    if (e < 1) {
      const i = s * Math.sqrt(1 - e * e), l = Math.exp(-e * s * t), d = (r + e * s * n) / i, M = Math.cos(i * t), f = Math.sin(i * t);
      a = l * (n * M + d * f), h = l * (-e * s * (n * M + d * f) + i * (d * M - n * f));
    } else if (e === 1) {
      const i = Math.exp(-s * t), l = r + s * n;
      a = i * (n + l * t), h = i * (l - s * (n + l * t));
    } else {
      const i = s * Math.sqrt(e * e - 1), l = -e * s + i, d = -e * s - i, M = (r - l * n) / (d - l), f = n - M;
      a = f * Math.exp(l * t) + M * Math.exp(d * t), h = f * l * Math.exp(l * t) + M * d * Math.exp(d * t);
    }
    this.x = this.target + a, this.v = h, Math.abs(a) < this.restDelta && Math.abs(h) < this.restSpeed && this.snap();
  }
}
class vt {
  constructor(t) {
    this.frame = t;
  }
  frame;
  raf = 0;
  kick() {
    this.raf || (this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = (t) => {
    this.raf = 0, this.frame(t) && (this.raf = requestAnimationFrame(this.run));
  };
}
const lt = "(prefers-reduced-motion: reduce)";
function Dt() {
  const [c, t] = C(() => typeof matchMedia == "function" && matchMedia(lt).matches);
  return B(() => {
    const s = matchMedia(lt), e = () => t(s.matches);
    return e(), s.addEventListener("change", e), () => s.removeEventListener("change", e);
  }, []), c;
}
const ft = 200, pt = 150, dt = 100, Nt = 25.5, K = 130, mt = 330, J = 1.07, qt = 0.96, _ = (c) => Math.round(c * 1e3) / 1e3;
class Ft {
  constructor(t, s) {
    this.buttonRef = t, this.popRef = s;
  }
  buttonRef;
  popRef;
  width = new Wt(0, 325, 36.5);
  sized = !1;
  widthClock = 0;
  layers = /* @__PURE__ */ new Set();
  kick = null;
  press = { from: 1, to: 1, start: 0, ms: 0, ease: F, value: 1, active: !1 };
  ticker = new vt((t) => this.frame(t));
  get button() {
    return this.buttonRef.current;
  }
  setWidth(t, s) {
    if (!this.sized || s) {
      this.sized = !0, this.width.snap(t), this.writeWidth();
      return;
    }
    t !== this.width.target && (this.width.retarget(t), this.widthClock = performance.now(), this.wake());
  }
  enter(t, s, e) {
    this.layers.add({ el: t, enter: !0, offset: s, reduced: e, born: performance.now() }), t.style.opacity = "0", t.style.filter = e ? "none" : "blur(2px)", t.style.transform = e ? "none" : `translateY(${s}px)`, this.wake();
  }
  /** Pins the layer where it sat and fades it out; `done` runs when it can leave the DOM. */
  exit(t, s, e, n) {
    for (const a of this.layers) a.el === t && this.layers.delete(a);
    const r = this.button;
    r && (t.style.position = "absolute", t.style.left = `${(r.clientWidth - t.offsetWidth) / 2}px`, t.style.top = `${(r.clientHeight - t.offsetHeight) / 2}px`), this.layers.add({ el: t, enter: !1, offset: s, reduced: e, born: performance.now(), done: n }), this.wake();
  }
  kickOff() {
    this.kick = performance.now(), this.wake();
  }
  pressIn(t) {
    t || this.tweenPress(qt, 130, Lt);
  }
  pressOut() {
    this.press.to === 1 && !this.press.active || this.tweenPress(1, 110, F);
  }
  dispose() {
    this.ticker.stop();
  }
  tweenPress(t, s, e) {
    Object.assign(this.press, { from: this.press.value, to: t, start: performance.now(), ms: s, ease: e, active: !0 }), this.wake();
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
      const a = Math.max(0, t - r.born), h = r.el.style;
      if (r.reduced) {
        const i = $t(a / dt);
        h.opacity = String(_(r.enter ? i : 1 - i)), h.filter = "blur(0px)", a >= dt && this.finish(r);
        continue;
      }
      if (r.enter) {
        const i = F(a / ft), l = Ot(r.offset, Nt, a / 1e3);
        h.opacity = String(_(i)), h.filter = `blur(${_(2 * (1 - i))}px)`;
        const d = Math.abs(l) < 5e-4 && a >= ft;
        h.transform = d ? "none" : `translateY(${l}px)`, d && this.finish(r);
      } else {
        const i = F(a / pt);
        h.opacity = String(_(1 - i)), h.filter = `blur(${_(2 * i)}px)`, h.transform = `translateY(${r.offset * i}px)`, a >= pt && this.finish(r);
      }
    }
    s ||= this.layers.size > 0;
    const e = this.popRef.current;
    if (this.kick !== null && e) {
      const r = Math.max(0, t - this.kick);
      let a;
      r < K ? a = 1 + (J - 1) * ut(r / K) : a = J - (J - 1) * ut((r - K) / mt), r >= K + mt ? (e.style.transform = "none", this.kick = null) : (e.style.transform = `scale(${Math.round(a * 1e5) / 1e5})`, s = !0);
    }
    const n = this.press;
    if (n.active && this.button) {
      const r = Math.max(0, t - n.start) / n.ms;
      n.value = n.from + (n.to - n.from) * n.ease(r), r >= 1 && (n.value = n.to, n.active = !1), this.button.style.transform = n.value === 1 ? "none" : `scale(${_(n.value)})`, s ||= n.active;
    }
    return s;
  }
  finish(t) {
    this.layers.delete(t), t.done?.();
  }
}
const I = { side: 150, top: 190, bottom: 110 }, wt = 180, Kt = 900, Mt = 2.08, Bt = 186.75, jt = 7, Ht = 0.08, Ut = 0.35, bt = 0.45, Gt = [
  ["ribbon", 0.4],
  ["circle", 0.25],
  ["triangle", 0.2],
  ["square", 0.15]
], S = (c, t) => c + Math.random() * (t - c);
function Yt() {
  let c = Math.random();
  for (const [t, s] of Gt) {
    if (c < s) return t;
    c -= s;
  }
  return "square";
}
function Xt(c, t, s) {
  const e = Math.min(s, t) / 2, n = Math.max(0, t - 2 * e), r = Math.PI * e;
  if (c < n) return [e + c, 0];
  if (c -= n, c < r) {
    const h = -Math.PI / 2 + c / e;
    return [t - e + Math.cos(h) * e, s / 2 + Math.sin(h) * e];
  }
  if (c -= r, c < n) return [t - e - c, s];
  c -= n;
  const a = Math.PI / 2 + c / e;
  return [e + Math.cos(a) * e, s / 2 + Math.sin(a) * e];
}
class Vt {
  pieces = [];
  /** Frame time of the last step; null right after a burst into an empty sky. */
  last = null;
  spawnedAt = 0;
  get alive() {
    return this.pieces.length > 0;
  }
  burst(t, s, e, n, r) {
    const a = Math.min(e, s) / 2, h = 2 * Math.max(0, s - 2 * a) + 2 * Math.PI * a;
    for (let i = 0; i < t; i++) {
      const [l, d] = Xt(Math.random() * h, s, e), M = Math.min(s - a, Math.max(a, l)), f = Math.atan2(d - e * 0.95, l - M) + S(-bt, bt), y = S(255, 680);
      this.pieces.push({
        x: l,
        y: d,
        vx: Math.cos(f) * y,
        vy: Math.sin(f) * y,
        rot: Math.random() * Math.PI * 2,
        spin: S(-6, 6),
        flip: Math.random() * Math.PI * 2,
        flipRate: S(6, 16),
        phase: Math.random() * Math.PI * 2,
        age: 0,
        life: S(1.1, 1.8),
        size: S(5, 9),
        shape: Yt(),
        color: n[Math.floor(Math.random() * n.length)]
      });
    }
    this.pieces.length > wt && this.pieces.splice(0, this.pieces.length - wt), this.spawnedAt = r;
  }
  /**
   * Advances every piece to the frame time and drops the ones whose life ran out. The first step after a burst
   * covers the wall time since the spawn, which can fall after the frame began.
   */
  step(t) {
    const s = this.last === null ? performance.now() - this.spawnedAt : t - this.last, e = Math.min(0.05, Math.max(0, s / 1e3));
    this.last = t;
    for (const n of this.pieces)
      n.vx += (-Mt * n.vx + Bt * Math.sin(jt * n.age + n.phase)) * e, n.vy += (Kt - Mt * n.vy) * e, n.x += n.vx * e, n.y += n.vy * e, n.rot += n.spin * e, n.flip += n.flipRate * e, n.age += e;
    this.pieces = this.pieces.filter((n) => n.age < n.life), this.pieces.length || (this.last = null);
  }
  /** Draws in CSS pixels with the origin at the button's top-left corner. */
  draw(t, s, e, n) {
    t.setTransform(n, 0, 0, n, 0, 0), t.clearRect(0, 0, s, e), t.translate(I.side, I.top);
    for (const r of this.pieces) {
      const a = Math.min(1, r.age / Ht), h = r.shape === "circle" ? 1 : Math.max(0.12, Math.abs(Math.cos(r.flip))), i = r.size;
      t.save(), t.globalAlpha = Math.min(1, (r.life - r.age) / Ut), t.translate(r.x, r.y), t.rotate(r.rot), t.scale(a, a * h), t.fillStyle = r.color, t.beginPath(), r.shape === "square" ? t.roundRect(-i / 2, -i / 2, i, i, 1.5) : r.shape === "ribbon" ? t.roundRect(-0.35 * i, -i, 0.7 * i, 2 * i, 0.3 * i) : r.shape === "circle" ? t.arc(0, 0, 0.43 * i, 0, Math.PI * 2) : (t.moveTo(0, -0.6 * i), t.lineTo(0.55 * i, 0.45 * i), t.lineTo(-0.55 * i, 0.45 * i), t.closePath()), t.fill(), t.restore();
    }
  }
}
const Jt = "_root_uivz3_5", Qt = "_measure_uivz3_28", Zt = "_pop_uivz3_44", te = "_button_uivz3_48", ee = "_label_uivz3_93", se = "_icon_uivz3_99", ne = "_spinner_uivz3_106", re = "_canvas_uivz3_123", ie = "_srOnly_uivz3_130", g = {
  root: Jt,
  measure: Qt,
  pop: Zt,
  button: te,
  label: ee,
  icon: se,
  spinner: ne,
  canvas: re,
  srOnly: ie
}, oe = ["--cb-accent", "--cb-accent", "--cb-accent-soft", "--cb-accent-soft", "--cb-accent-strong", "--cb-sun", "--cb-sun", "--cb-ink"], gt = (c) => c === "success" ? { enter: 4, exit: -4 } : { enter: -4, exit: 4 };
function ce() {
  return /* @__PURE__ */ b(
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
      className: g.icon,
      "aria-hidden": "true",
      children: /* @__PURE__ */ b("path", { d: "M20 6 9 17l-5-5" })
    }
  );
}
function ae(c) {
  const t = document.createElement("span");
  t.style.display = "none", c.appendChild(t);
  const s = oe.map((e) => (t.style.color = `var(${e})`, getComputedStyle(t).color));
  return t.remove(), s;
}
function le({
  children: c,
  onAction: t,
  status: s,
  onStatusChange: e,
  successLabel: n = "Done",
  pendingLabel: r,
  errorLabel: a = "Try again",
  resetAfter: h = 2400,
  cooldown: i = 1200,
  colors: l,
  particles: d = 44,
  className: M,
  onClick: f,
  onPointerDown: y,
  ...v
}) {
  const k = Dt(), x = w(k);
  x.current = k;
  const [yt, kt] = C("idle"), p = s ?? yt, Q = w(null), Z = w(null), H = w(null), U = w(null), tt = w(null), A = w(null);
  A.current ??= new Ft(U, tt);
  const z = w(new Vt()), et = w(-1 / 0), T = w(0), [$, st] = C(!1), L = w(null), O = w({ w: 0, h: 0, dpr: 1 }), W = w({ onStatusChange: e, controlled: s, onAction: t });
  W.current = { onStatusChange: e, controlled: s, onAction: t };
  const E = (o) => {
    W.current.controlled === void 0 && kt(o), W.current.onStatusChange?.(o);
  }, [xt, nt] = C(() => [{ key: 0, status: p, exiting: !1 }]), [_t, Et] = C(p);
  _t !== p && (Et(p), nt((o) => [...o.map((u) => u.exiting ? u : { ...u, exiting: !0 }), { key: o[o.length - 1].key + 1, status: p, exiting: !1 }])), B(() => {
    if (p !== "success" && p !== "error" || h <= 0) return;
    const o = window.setTimeout(() => E("idle"), h);
    return () => window.clearTimeout(o);
  }, [p, h]), V(() => {
    const o = A.current, u = Z.current;
    o.setWidth(u.offsetWidth, !0);
    const m = new ResizeObserver(() => o.setWidth(u.offsetWidth, x.current));
    return m.observe(u), () => {
      m.disconnect(), o.dispose();
    };
  }, []);
  const rt = w(p);
  V(() => {
    const o = rt.current;
    if (rt.current = p, p !== "success" || o === "success" || k) return;
    const u = performance.now();
    u - et.current < i || (et.current = u, A.current.kickOff(), L.current = u, $ ? it() : st(!0));
  }, [p]);
  const G = w(null), it = () => {
    const o = H.current, u = U.current, m = Q.current;
    if (!o || !u || !m || L.current === null) return;
    const P = u.offsetWidth, D = u.offsetHeight, R = P + 2 * I.side, N = D + I.top + I.bottom, q = Math.min(2, window.devicePixelRatio || 1), Y = O.current;
    (Y.w !== R || Y.h !== N || Y.dpr !== q) && (O.current = { w: R, h: N, dpr: q }, o.width = Math.round(R * q), o.height = Math.round(N * q), Object.assign(o.style, { left: "-150px", top: "-190px", width: `${R}px`, height: `${N}px` })), z.current.burst(d, P, D, l?.length ? l : ae(m), L.current), L.current = null, G.current ??= new vt((Ct) => {
      const ct = H.current, at = ct?.getContext("2d");
      if (!ct || !at) return !1;
      z.current.step(Ct);
      const { w: It, h: zt, dpr: Tt } = O.current;
      return z.current.draw(at, It, zt, Tt), z.current.alive ? !0 : (O.current = { w: 0, h: 0, dpr: 1 }, st(!1), !1);
    }), G.current.kick();
  };
  V(() => {
    $ && it();
  }, [$]), B(() => () => G.current?.stop(), []);
  const Rt = (o) => {
    if (f?.(o), o.defaultPrevented || p === "pending" || p === "success") return;
    const u = ++T.current;
    let m;
    try {
      m = W.current.onAction?.();
    } catch {
      E("error");
      return;
    }
    m && typeof m.then == "function" ? (E("pending"), m.then(
      () => u === T.current && E("success"),
      () => u === T.current && E("error")
    )) : E("success");
  };
  B(() => () => {
    T.current++;
  }, []);
  const St = (o) => {
    if (y?.(o), o.button !== 0 || v.disabled || p === "pending" || p === "success") return;
    const u = A.current;
    u.pressIn(k);
    const m = () => {
      u.pressOut(), window.removeEventListener("pointerup", m), window.removeEventListener("pointercancel", m);
    };
    window.addEventListener("pointerup", m), window.addEventListener("pointercancel", m);
  }, ot = (o) => o === "pending" ? /* @__PURE__ */ X(ht, { children: [
    /* @__PURE__ */ b("span", { className: g.spinner, "aria-hidden": "true" }),
    /* @__PURE__ */ b("span", { children: r ?? c })
  ] }) : o === "success" ? /* @__PURE__ */ X(ht, { children: [
    /* @__PURE__ */ b(ce, {}),
    /* @__PURE__ */ b("span", { children: n })
  ] }) : /* @__PURE__ */ b("span", { children: o === "error" ? a : c }), At = (o) => (u) => {
    if (!u) return;
    const m = A.current, P = u.dataset.phase;
    if (o.exiting) {
      if (P === "exit") return;
      u.dataset.phase = "exit", m.exit(u, gt(o.status).exit, x.current, () => nt((D) => D.filter((R) => R.key !== o.key)));
    } else P || (u.dataset.phase = "enter", o.key > 0 && m.enter(u, gt(o.status).enter, x.current));
  }, Pt = p === "success" ? n : p === "error" ? a : null;
  return /* @__PURE__ */ X("span", { ref: Q, className: M ? `${g.root} ${M}` : g.root, children: [
    /* @__PURE__ */ b("span", { ref: Z, className: g.measure, "aria-hidden": "true", children: /* @__PURE__ */ b("span", { className: g.label, children: ot(p) }) }),
    /* @__PURE__ */ b("span", { ref: tt, className: g.pop, children: /* @__PURE__ */ b(
      "button",
      {
        type: "button",
        ...v,
        ref: U,
        className: g.button,
        "data-status": p,
        tabIndex: v.tabIndex ?? (k || p === "pending" ? void 0 : 0),
        "aria-disabled": p === "pending" ? !0 : v["aria-disabled"],
        "aria-busy": p === "pending" ? !0 : v["aria-busy"],
        onClick: Rt,
        onPointerDown: St,
        children: xt.map((o) => /* @__PURE__ */ b("span", { ref: At(o), className: g.label, children: ot(o.status) }, o.key))
      }
    ) }),
    $ && /* @__PURE__ */ b("canvas", { ref: H, className: g.canvas, "aria-hidden": "true" }),
    /* @__PURE__ */ b("span", { className: g.srOnly, role: "status", "aria-live": "polite", children: Pt })
  ] });
}
export {
  le as CelebrateButton
};
