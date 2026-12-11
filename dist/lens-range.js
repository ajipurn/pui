import "./lens-range.css";
import "./pui-foundation.css";
import { jsxs as C, jsx as d, Fragment as Dt } from "react/jsx-runtime";
import { useState as q, useRef as W, useId as Tt, useLayoutEffect as ut } from "react";
import { S as H } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const Wt = "_root_1mcfs_1", Ot = "_scale_1mcfs_45", Gt = "_label_1mcfs_49", Ct = "_bubbles_1mcfs_56", Ht = "_cap_1mcfs_69", Kt = "_mid_1mcfs_70", zt = "_bridge_1mcfs_71", Bt = "_tail_1mcfs_95", Ut = "_text_1mcfs_105", jt = "_ticks_1mcfs_122", qt = "_tick_1mcfs_122", Vt = "_tickOn_1mcfs_142", Yt = "_track_1mcfs_150", Jt = "_fill_1mcfs_160", Qt = "_stop_1mcfs_169", Zt = "_knobs_1mcfs_184", te = "_knob_1mcfs_184", ee = "_knobFace_1mcfs_209", se = "_presets_1mcfs_239", ne = "_preset_1mcfs_239", ae = "_presetInner_1mcfs_272", re = "_presetDot_1mcfs_277", i = {
  root: Wt,
  scale: Ot,
  label: Gt,
  bubbles: Ct,
  cap: Ht,
  mid: Kt,
  bridge: zt,
  tail: Bt,
  text: Ut,
  ticks: jt,
  tick: qt,
  tickOn: Vt,
  track: Yt,
  fill: Jt,
  stop: Qt,
  knobs: Zt,
  knob: te,
  knobFace: ee,
  presets: se,
  preset: ne,
  presetInner: ae,
  presetDot: re
}, nt = [0, 1], ce = [], K = 14, oe = 7, V = 28, wt = 11, Mt = 8, Nt = 0.35, ie = 0.6, le = 0.9, he = 24, ue = 12, de = 2.2, fe = 2, me = 10, pe = 0.35, dt = 1 / 240, F = (f, a, r) => Math.min(r, Math.max(a, f)), Y = (f) => F(f, 0, 1), et = (f, a, r) => f + (a - f) * r, S = (f) => `${f.toFixed(2)}px`;
function $t(f) {
  const a = String(f), r = a.indexOf(".");
  return r < 0 ? 0 : a.length - r - 1;
}
function be(f, a, r, o) {
  const _ = f.map((h, I) => I).sort((h, I) => f[h] - f[I]), u = f.slice();
  let p = r;
  for (const h of _)
    u[h] = Math.max(u[h], p + a[h] / 2), p = u[h] + a[h] / 2 + Mt;
  p = o;
  for (const h of _.reverse())
    u[h] = Math.min(u[h], p - a[h] / 2), p = u[h] - a[h] / 2 - Mt;
  return u;
}
const st = (f) => [f(), f()];
class ge {
  width = -1;
  pos = st(() => new H(0, { stiffness: 1100, damping: 66, eps: 0.01, restSpeed: 0.01 }));
  // thumb x, critically damped glide
  lens = st(() => new H(Nt, { stiffness: 280, damping: 30, eps: 1e-3, restSpeed: 1e-3 }));
  bub = st(() => new H(0, { stiffness: 520, damping: 30, eps: 0.01, restSpeed: 0.01 }));
  // bubble centre, slightly underdamped trail
  bw = st(() => new H(0, { stiffness: 420, damping: 38, eps: 0.01, restSpeed: 0.01 }));
  // bubble widths
  mw = new H(0, { stiffness: 420, damping: 38, eps: 0.01, restSpeed: 0.01 });
  // fused bubble width
  merge = new H(0, { stiffness: 380, damping: 36, eps: 1e-3, restSpeed: 1e-3 });
  springs = [...this.pos, ...this.lens, ...this.bub, ...this.bw, this.mw, this.merge];
  merged = !1;
  drag = null;
  hover = [!1, !1];
  focus = [!1, !1];
  reduced = !1;
  visible = !0;
  texts = ["", "", ""];
  textW = [0, 0, 0];
  el = {
    ticks: [],
    tickOn: [],
    fill: null,
    knobs: [null, null],
    caps: [null, null, null, null],
    mids: [null, null],
    bridge: null,
    tails: [null, null],
    texts: [null, null, null]
  };
  raf = 0;
  last = 0;
  acc = 0;
  written = /* @__PURE__ */ new WeakMap();
  kick() {
    this.raf || !this.visible || document.hidden || (this.last = performance.now(), this.acc = 0, this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  /** Jumps every spring to its target. */
  settle() {
    for (let a = 0; a < 2; a++) {
      this.aim();
      for (const r of this.springs) r.snap();
    }
  }
  /** Reads text widths, only when a bubble's text changed. */
  measure(a, r) {
    return !r && a.every((o, _) => o === this.texts[_]) ? !1 : (this.texts = a, this.textW = this.el.texts.map((o) => o?.offsetWidth ?? 0), !0);
  }
  frame = (a) => {
    if (this.raf = 0, this.reduced)
      this.settle();
    else
      for (this.acc += Math.min((a - this.last) / 1e3, 0.05); this.acc >= dt; ) {
        this.aim();
        for (const o of this.springs) o.step(dt);
        this.acc -= dt;
      }
    this.last = a;
    const r = this.springs.some((o) => !o.resting);
    r || this.settle(), this.render(), r && this.visible && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  clampPill(a, r) {
    const o = -K + r / 2, _ = this.width + K - r / 2;
    return o > _ ? this.width / 2 : F(a, o, _);
  }
  aim() {
    for (const p of nt)
      this.lens[p].target = this.drag === p ? le : this.hover[p] || this.focus[p] ? ie : Nt, this.bw[p].target = this.textW[p] + 2 * wt;
    this.mw.target = this.textW[2] + 2 * wt;
    const a = this.bw[0].target, r = this.bw[1].target, o = this.clampPill(this.pos[0].x, a), _ = this.clampPill(this.pos[1].x, r);
    this.bub[0].target = o, this.bub[1].target = _;
    const u = _ - r / 2 - (o + a / 2);
    this.merged = this.merged ? u < me : u < fe, this.merge.target = this.merged ? 1 : 0;
  }
  transform(a, r) {
    if (!a) return;
    let o = this.written.get(a);
    o || this.written.set(a, o = {}), o.t !== r && (a.style.transform = o.t = r);
  }
  opacity(a, r) {
    if (!a) return;
    const o = r.toFixed(2);
    let _ = this.written.get(a);
    _ || this.written.set(a, _ = {}), _.o !== o && (a.style.opacity = _.o = o);
  }
  render() {
    const a = this.width;
    if (a <= 0) return;
    const r = this.pos[0].x, o = this.pos[1].x, _ = this.lens[0].x, u = this.lens[1].x, { ticks: p, tickOn: h } = this.el, I = p.length;
    if (I > 1) {
      const b = 1 / (2 * he ** 2), x = 1 / (2 * ue ** 2), R = (M) => {
        const l = M - r, k = M - o;
        return _ * l * Math.exp(-l * l * b) + u * k * Math.exp(-k * k * b);
      }, T = R(0), B = R(a);
      for (let M = 0; M < I; M++) {
        const l = M * a / (I - 1), k = l - r, U = l - o, rt = l + R(l) - (T + (B - T) * l / a), Q = 1 + de * (_ * Math.exp(-k * k * x) + u * Math.exp(-U * U * x));
        this.transform(p[M], `translateX(${S(rt)}) scaleY(${Q.toFixed(3)})`), this.opacity(h[M], Y(k + 1) * Y(1 - U));
      }
    }
    this.transform(this.el.fill, `translateX(${S(r)}) scaleX(${(Math.max(0, o - r) / a).toFixed(4)})`), this.transform(this.el.knobs[0], `translateX(${S(r)})`), this.transform(this.el.knobs[1], `translateX(${S(o)})`);
    const P = Y(this.merge.x), v = [this.bw[0].x, this.bw[1].x], D = this.mw.x, X = this.clampPill((r + o) / 2, D), A = [
      et(this.bub[0].x, X - D / 2 + v[0] / 2, P),
      et(this.bub[1].x, X + D / 2 - v[1] / 2, P)
    ], z = A[0] - v[0] / 2, O = A[1] + v[1] / 2, { caps: $, mids: J, tails: at, texts: y } = this.el;
    for (const b of nt) {
      const x = A[b] - v[b] / 2;
      this.transform($[2 * b], `translateX(${S(x)})`), this.transform(J[b], `translateX(${S(x + V / 2)}) scaleX(${(Math.max(0, v[b] - V) / 100).toFixed(4)})`), this.transform($[2 * b + 1], `translateX(${S(x + v[b] - V)})`);
      const R = et(x, z, P) + V / 2 - 4, T = et(x + v[b], O, P) - V / 2 + 4, B = F(b === 0 ? r : o, R, T), M = F((this.bub[b].x - this.bub[b].target) * 0.6, -5, 5) * (1 - P);
      this.transform(at[b], `translateX(${S(B)}) skewX(${Math.atan(-M / 6).toFixed(3)}rad)`), this.transform(y[b], `translateX(${S(A[b] - this.textW[b] / 2)})`), this.opacity(y[b], Y(1 - P * 1.6));
    }
    this.transform(
      this.el.bridge,
      `translateX(${S(A[0])}) scale(${(Math.max(0, A[1] - A[0]) / 100).toFixed(4)}, ${P.toFixed(3)})`
    ), this.transform(y[2], `translateX(${S((z + O) / 2 - this.textW[2] / 2)})`), this.opacity(y[2], Y(P * 1.6 - 0.6));
  }
}
function we({
  label: f = "Range",
  value: a,
  defaultValue: r,
  onValueChange: o,
  onValueCommit: _,
  min: u = 0,
  max: p = 100,
  step: h = 1,
  largeStep: I,
  minStepsBetweenThumbs: P = 0,
  presets: v = ce,
  magnet: D = 16,
  format: X = String,
  thumbLabels: A,
  accent: z,
  name: O,
  disabled: $ = !1,
  className: J,
  style: at
}) {
  const y = p - u || 1, b = Math.max($t(h), $t(u)), x = (t) => Number((u + Math.round((t - u) / h) * h).toFixed(b)), R = I ?? Math.max(h, Math.round(y / 10 / h) * h), T = P * h, [B, M] = q(
    () => r ?? [x(u + y / 4), x(p - y / 4)]
  ), l = a ?? B, [k, U] = q(0), [rt, Q] = q(null), [yt, Lt] = q(null), [n] = q(() => new ge()), E = W(l), ft = W(null), mt = W(null), pt = W([null, null]), bt = W([]), gt = W([]), Z = W(null), _t = Tt(), ct = k > 0 ? Math.max(2, Math.round(k / oe) + 1) : 0, N = (t) => (t - u) / y * k, tt = (t, e) => t === 0 ? [u, e[1] - T] : [e[0] + T, p], vt = [X(l[0]), X(l[1]), `${X(l[0])} – ${X(l[1])}`], St = A ?? [`${f}, minimum`, `${f}, maximum`], Pt = (t) => {
    const e = E.current;
    t[0] === e[0] && t[1] === e[1] || (E.current = t, a === void 0 && M(t), o?.(t));
  }, ot = (t, e, s = N(e)) => {
    const c = E.current;
    Pt(t === 0 ? [e, c[1]] : [c[0], e]), n.pos[t].target = s, n.kick();
  }, it = () => _?.(E.current), kt = (t) => {
    n.reduced || (gt.current[t]?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }],
      { duration: 300, easing: "cubic-bezier(0.3, 0.7, 0.4, 1)" }
    ), navigator.vibrate?.(8));
  }, Et = (t, e) => {
    const [s, c] = tt(t, E.current);
    if (D > 0) {
      let g = -1, m = 0;
      if (v.forEach((L, G) => {
        if (L.value < s || L.value > c) return;
        const ht = e - N(L.value);
        Math.abs(ht) < D && (g < 0 || Math.abs(ht) < Math.abs(m)) && (g = G, m = ht);
      }), g >= 0) {
        const L = v[g].value, G = Math.sign(m) * D * pe * (Math.abs(m) / D) ** 3;
        return { v: L, x: F(N(L) + G, N(s), N(c)), held: g };
      }
    }
    const w = F(x(u + e / k * y), s, c);
    return { v: w, x: N(w), held: -1 };
  }, It = (t, e) => {
    const s = N(e[0]), c = N(e[1]);
    return s === c ? t < s || e[1] === p ? 0 : 1 : Math.abs(t - s) <= Math.abs(t - c) ? 0 : 1;
  }, xt = (t) => {
    const e = Z.current;
    if (!e) return;
    const s = Et(e.i, F(t - e.left - e.grab, 0, k));
    s.held >= 0 && s.held !== e.held && kt(s.held), e.held = s.held, ot(e.i, s.v, s.x);
  }, Xt = (t) => {
    if ($ || t.button !== 0 || k <= 0) return;
    const e = t.currentTarget.getBoundingClientRect().left + K, s = t.clientX - e, c = t.target.closest("[data-index]"), w = E.current, g = c ? Number(c.dataset.index) : It(s, w);
    t.preventDefault(), t.currentTarget.setPointerCapture(t.pointerId);
    const m = pt.current[g];
    m && document.activeElement !== m && (m.dataset.pointer = "", m.focus({ preventScroll: !0 })), Z.current = {
      i: g,
      grab: c ? s - n.pos[g].x : 0,
      left: e,
      held: v.findIndex((L) => L.value === w[g])
    }, n.drag = g, Q(g), xt(t.clientX);
  }, lt = () => {
    const t = Z.current;
    t && (Z.current = null, n.drag = null, Q(null), n.pos[t.i].target = N(E.current[t.i]), n.kick(), it());
  }, At = (t) => (e) => {
    if ($) return;
    e.currentTarget.dataset.pointer !== void 0 && (delete e.currentTarget.dataset.pointer, j(t, "focus", !0));
    const s = E.current, [c, w] = tt(t, s), g = e.shiftKey ? R : h;
    let m;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        m = x(s[t] + g);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        m = x(s[t] - g);
        break;
      case "PageUp":
        m = x(s[t] + R);
        break;
      case "PageDown":
        m = x(s[t] - R);
        break;
      case "Home":
        m = c;
        break;
      case "End":
        m = w;
        break;
      default:
        return;
    }
    e.preventDefault(), m = F(m, c, w), m !== s[t] && (ot(t, m), it());
  }, Rt = (t) => {
    if ($) return;
    const e = v[t].value, s = E.current, c = s[0] === s[1] ? e < s[0] ? 0 : 1 : Math.abs(e - s[0]) <= Math.abs(e - s[1]) ? 0 : 1, [w, g] = tt(c, s);
    ot(c, F(e, w, g)), it(), kt(t);
  }, j = (t, e, s) => {
    n[e][t] = s, n.kick();
  };
  ut(() => {
    const t = mt.current, e = () => U(Math.max(0, t.clientWidth - 2 * K));
    e();
    const s = new ResizeObserver(e);
    s.observe(t);
    const c = new IntersectionObserver(([G]) => {
      n.visible = G.isIntersecting, G.isIntersecting ? n.kick() : n.stop();
    });
    c.observe(ft.current);
    const w = matchMedia("(prefers-reduced-motion: reduce)"), g = () => {
      n.reduced = w.matches, n.kick();
    };
    g(), w.addEventListener("change", g);
    const m = () => n.kick();
    document.addEventListener("visibilitychange", m);
    let L = !0;
    return document.fonts?.ready.then(() => {
      L && n.measure(n.texts, !0) && n.kick();
    }), () => {
      L = !1, s.disconnect(), c.disconnect(), w.removeEventListener("change", g), document.removeEventListener("visibilitychange", m), n.stop();
    };
  }, [n]), ut(() => {
    E.current = l, n.el.ticks.length = ct, n.el.tickOn.length = ct;
    const t = n.width !== k;
    n.width = k;
    for (const e of nt) n.drag !== e && (n.pos[e].target = N(l[e]));
    n.measure(vt, t), t && n.settle(), n.render(), n.kick();
  });
  const Ft = v.map((t) => `${t.value}:${t.label}`).join("|");
  return ut(() => {
    if (k <= 0 || v.length === 0) return;
    const t = v.map((s, c) => bt.current[c]?.offsetWidth ?? 0), e = be(v.map((s) => N(s.value)), t, -K, k + K);
    Lt(
      (s) => s && s.length === e.length && s.every((c, w) => Math.abs(c - e[w]) < 0.5) ? s : e
    );
  }, [k, u, p, Ft]), /* @__PURE__ */ C(
    "div",
    {
      ref: ft,
      role: "group",
      "aria-labelledby": _t,
      "aria-disabled": $ || void 0,
      "data-disabled": $ || void 0,
      className: J ? `${i.root} ${J}` : i.root,
      style: { ...at, ...z ? { "--lr-accent": z } : null },
      children: [
        /* @__PURE__ */ d("span", { id: _t, className: i.label, children: f }),
        /* @__PURE__ */ C("div", { className: i.bubbles, "aria-hidden": "true", children: [
          /* @__PURE__ */ d("span", { className: i.cap, ref: (t) => {
            n.el.caps[0] = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.mid, ref: (t) => {
            n.el.mids[0] = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.cap, ref: (t) => {
            n.el.caps[1] = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.cap, ref: (t) => {
            n.el.caps[2] = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.mid, ref: (t) => {
            n.el.mids[1] = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.cap, ref: (t) => {
            n.el.caps[3] = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.bridge, ref: (t) => {
            n.el.bridge = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.tail, ref: (t) => {
            n.el.tails[0] = t;
          } }),
          /* @__PURE__ */ d("span", { className: i.tail, ref: (t) => {
            n.el.tails[1] = t;
          } }),
          vt.map((t, e) => /* @__PURE__ */ d("span", { className: i.text, ref: (s) => {
            n.el.texts[e] = s;
          }, children: t }, e))
        ] }),
        /* @__PURE__ */ C(
          "div",
          {
            ref: mt,
            className: i.scale,
            onPointerDown: Xt,
            onPointerMove: (t) => xt(t.clientX),
            onPointerUp: lt,
            onPointerCancel: lt,
            onLostPointerCapture: lt,
            children: [
              /* @__PURE__ */ d("div", { className: i.ticks, "aria-hidden": "true", children: Array.from({ length: ct }, (t, e) => /* @__PURE__ */ d("span", { className: i.tick, ref: (s) => {
                n.el.ticks[e] = s;
              }, children: /* @__PURE__ */ d("span", { className: i.tickOn, ref: (s) => {
                n.el.tickOn[e] = s;
              } }) }, e)) }),
              /* @__PURE__ */ C("span", { className: i.track, "aria-hidden": "true", children: [
                /* @__PURE__ */ d("span", { className: i.fill, ref: (t) => {
                  n.el.fill = t;
                } }),
                v.map((t) => /* @__PURE__ */ d(
                  "span",
                  {
                    className: i.stop,
                    "data-held": t.value === l[0] || t.value === l[1] || void 0,
                    style: { left: `${(t.value - u) / y * 100}%` }
                  },
                  `${t.value}:${t.label}`
                ))
              ] }),
              /* @__PURE__ */ d("div", { className: i.knobs, children: nt.map((t) => {
                const [e, s] = tt(t, l);
                return /* @__PURE__ */ d(
                  "div",
                  {
                    ref: (c) => {
                      n.el.knobs[t] = c, pt.current[t] = c;
                    },
                    role: "slider",
                    "data-index": t,
                    "data-active": rt === t || void 0,
                    className: i.knob,
                    tabIndex: $ ? -1 : 0,
                    "aria-label": St[t],
                    "aria-valuemin": e,
                    "aria-valuemax": s,
                    "aria-valuenow": l[t],
                    "aria-valuetext": X(l[t]),
                    "aria-orientation": "horizontal",
                    "aria-disabled": $ || void 0,
                    onKeyDown: At(t),
                    onFocus: (c) => j(
                      t,
                      "focus",
                      c.currentTarget.dataset.pointer === void 0 && c.currentTarget.matches(":focus-visible")
                    ),
                    onBlur: (c) => {
                      delete c.currentTarget.dataset.pointer, j(t, "focus", !1);
                    },
                    onPointerEnter: () => j(t, "hover", !0),
                    onPointerLeave: () => j(t, "hover", !1),
                    children: /* @__PURE__ */ d("span", { className: i.knobFace })
                  },
                  t
                );
              }) })
            ]
          }
        ),
        v.length > 0 && /* @__PURE__ */ d("div", { className: i.presets, children: v.map((t, e) => /* @__PURE__ */ d(
          "button",
          {
            ref: (s) => {
              bt.current[e] = s;
            },
            type: "button",
            className: i.preset,
            disabled: $,
            "data-held": t.value === l[0] || t.value === l[1] || void 0,
            "aria-label": `${t.label}, ${X(t.value)}`,
            style: { left: yt?.[e] ?? N(t.value) },
            onClick: () => Rt(e),
            children: /* @__PURE__ */ C("span", { className: i.presetInner, ref: (s) => {
              gt.current[e] = s;
            }, children: [
              /* @__PURE__ */ d("span", { className: i.presetDot, "aria-hidden": "true" }),
              t.label
            ] })
          },
          `${t.value}:${t.label}`
        )) }),
        O !== void 0 && /* @__PURE__ */ C(Dt, { children: [
          /* @__PURE__ */ d("input", { type: "hidden", name: O, value: l[0] }),
          /* @__PURE__ */ d("input", { type: "hidden", name: O, value: l[1] })
        ] })
      ]
    }
  );
}
export {
  we as LensRange
};
