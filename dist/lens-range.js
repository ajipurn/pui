import "./lens-range.css";
import "./pui-foundation.css";
import { jsxs as H, jsx as f, Fragment as Tt } from "react/jsx-runtime";
import { r as Wt } from "./chunks/keyboard-CWo-RCLL.js";
import { u as Ot } from "./chunks/use-drag-DxpD1QCo.js";
import { useState as V, useRef as W, useId as Gt, useLayoutEffect as ht } from "react";
import { S as z } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const Ht = "_root_1i2ah_1", zt = "_scale_1i2ah_24", Bt = "_label_1i2ah_28", Ct = "_bubbles_1i2ah_34", Kt = "_cap_1i2ah_47", jt = "_mid_1i2ah_48", qt = "_bridge_1i2ah_49", Vt = "_tail_1i2ah_50", Ut = "_text_1i2ah_88", Yt = "_ticks_1i2ah_106", Jt = "_tick_1i2ah_106", Qt = "_tickOn_1i2ah_126", Zt = "_track_1i2ah_134", te = "_fill_1i2ah_145", ee = "_stop_1i2ah_154", se = "_knobs_1i2ah_169", ne = "_knob_1i2ah_169", ae = "_knobFace_1i2ah_194", re = "_presets_1i2ah_218", ie = "_preset_1i2ah_218", oe = "_presetInner_1i2ah_259", ce = "_presetDot_1i2ah_264", c = {
  root: Ht,
  scale: zt,
  label: Bt,
  bubbles: Ct,
  cap: Kt,
  mid: jt,
  bridge: qt,
  tail: Vt,
  text: Ut,
  ticks: Yt,
  tick: Jt,
  tickOn: Qt,
  track: Zt,
  fill: te,
  stop: ee,
  knobs: se,
  knob: ne,
  knobFace: ae,
  presets: re,
  preset: ie,
  presetInner: oe,
  presetDot: ce
}, nt = [0, 1], le = [], B = 14, he = 7, U = 28, kt = 11, wt = 8, Mt = 0.35, ue = 0.6, de = 0.9, fe = 24, me = 12, pe = 2.2, be = 2, ge = 10, _e = 0.35, ut = 1 / 240, R = (m, a, r) => Math.min(r, Math.max(a, m)), Y = (m) => R(m, 0, 1), et = (m, a, r) => m + (a - m) * r, S = (m) => `${m.toFixed(2)}px`;
function Nt(m) {
  const a = String(m), r = a.indexOf(".");
  return r < 0 ? 0 : a.length - r - 1;
}
function ve(m, a, r, o) {
  const g = m.map((h, P) => P).sort((h, P) => m[h] - m[P]), u = m.slice();
  let p = r;
  for (const h of g)
    u[h] = Math.max(u[h], p + a[h] / 2), p = u[h] + a[h] / 2 + wt;
  p = o;
  for (const h of g.reverse())
    u[h] = Math.min(u[h], p - a[h] / 2), p = u[h] - a[h] / 2 - wt;
  return u;
}
const st = (m) => [m(), m()];
class xe {
  width = -1;
  pos = st(() => new z(0, { stiffness: 1100, damping: 66, eps: 0.01, restSpeed: 0.01 }));
  // thumb x, critically damped glide
  lens = st(() => new z(Mt, { stiffness: 280, damping: 30, eps: 1e-3, restSpeed: 1e-3 }));
  bub = st(() => new z(0, { stiffness: 520, damping: 30, eps: 0.01, restSpeed: 0.01 }));
  // bubble centre, slightly underdamped trail
  bw = st(() => new z(0, { stiffness: 420, damping: 38, eps: 0.01, restSpeed: 0.01 }));
  // bubble widths
  mw = new z(0, { stiffness: 420, damping: 38, eps: 0.01, restSpeed: 0.01 });
  // fused bubble width
  merge = new z(0, { stiffness: 380, damping: 36, eps: 1e-3, restSpeed: 1e-3 });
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
    return !r && a.every((o, g) => o === this.texts[g]) ? !1 : (this.texts = a, this.textW = this.el.texts.map((o) => o?.offsetWidth ?? 0), !0);
  }
  frame = (a) => {
    if (this.raf = 0, this.reduced)
      this.settle();
    else
      for (this.acc += Math.min((a - this.last) / 1e3, 0.05); this.acc >= ut; ) {
        this.aim();
        for (const o of this.springs) o.step(ut);
        this.acc -= ut;
      }
    this.last = a;
    const r = this.springs.some((o) => !o.resting);
    r || this.settle(), this.render(), r && this.visible && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  clampPill(a, r) {
    const o = -B + r / 2, g = this.width + B - r / 2;
    return o > g ? this.width / 2 : R(a, o, g);
  }
  aim() {
    for (const p of nt)
      this.lens[p].target = this.drag === p ? de : this.hover[p] || this.focus[p] ? ue : Mt, this.bw[p].target = this.textW[p] + 2 * kt;
    this.mw.target = this.textW[2] + 2 * kt;
    const a = this.bw[0].target, r = this.bw[1].target, o = this.clampPill(this.pos[0].x, a), g = this.clampPill(this.pos[1].x, r);
    this.bub[0].target = o, this.bub[1].target = g;
    const u = g - r / 2 - (o + a / 2);
    this.merged = this.merged ? u < ge : u < be, this.merge.target = this.merged ? 1 : 0;
  }
  transform(a, r) {
    if (!a) return;
    let o = this.written.get(a);
    o || this.written.set(a, o = {}), o.t !== r && (a.style.transform = o.t = r);
  }
  opacity(a, r) {
    if (!a) return;
    const o = r.toFixed(2);
    let g = this.written.get(a);
    g || this.written.set(a, g = {}), g.o !== o && (a.style.opacity = g.o = o);
  }
  render() {
    const a = this.width;
    if (a <= 0) return;
    const r = this.pos[0].x, o = this.pos[1].x, g = this.lens[0].x, u = this.lens[1].x, { ticks: p, tickOn: h } = this.el, P = p.length;
    if (P > 1) {
      const b = 1 / (2 * fe ** 2), w = 1 / (2 * me ** 2), A = (N) => {
        const l = N - r, v = N - o;
        return g * l * Math.exp(-l * l * b) + u * v * Math.exp(-v * v * b);
      }, T = A(0), K = A(a);
      for (let N = 0; N < P; N++) {
        const l = N * a / (P - 1), v = l - r, j = l - o, rt = l + A(l) - (T + (K - T) * l / a), Q = 1 + pe * (g * Math.exp(-v * v * w) + u * Math.exp(-j * j * w));
        this.transform(p[N], `translateX(${S(rt)}) scaleY(${Q.toFixed(3)})`), this.opacity(h[N], Y(v + 1) * Y(1 - j));
      }
    }
    this.transform(this.el.fill, `translateX(${S(r)}) scaleX(${(Math.max(0, o - r) / a).toFixed(4)})`), this.transform(this.el.knobs[0], `translateX(${S(r)})`), this.transform(this.el.knobs[1], `translateX(${S(o)})`);
    const E = Y(this.merge.x), _ = [this.bw[0].x, this.bw[1].x], D = this.mw.x, X = this.clampPill((r + o) / 2, D), F = [
      et(this.bub[0].x, X - D / 2 + _[0] / 2, E),
      et(this.bub[1].x, X + D / 2 - _[1] / 2, E)
    ], C = F[0] - _[0] / 2, O = F[1] + _[1] / 2, { caps: y, mids: J, tails: at, texts: L } = this.el;
    for (const b of nt) {
      const w = F[b] - _[b] / 2;
      this.transform(y[2 * b], `translateX(${S(w)})`), this.transform(J[b], `translateX(${S(w + U / 2)}) scaleX(${(Math.max(0, _[b] - U) / 100).toFixed(4)})`), this.transform(y[2 * b + 1], `translateX(${S(w + _[b] - U)})`);
      const A = et(w, C, E) + U / 2 - 4, T = et(w + _[b], O, E) - U / 2 + 4, K = R(b === 0 ? r : o, A, T), N = R((this.bub[b].x - this.bub[b].target) * 0.6, -5, 5) * (1 - E);
      this.transform(at[b], `translateX(${S(K)}) skewX(${Math.atan(-N / 6).toFixed(3)}rad)`), this.transform(L[b], `translateX(${S(F[b] - this.textW[b] / 2)})`), this.opacity(L[b], Y(1 - E * 1.6));
    }
    this.transform(
      this.el.bridge,
      `translateX(${S(F[0])}) scale(${(Math.max(0, F[1] - F[0]) / 100).toFixed(4)}, ${E.toFixed(3)})`
    ), this.transform(L[2], `translateX(${S((C + O) / 2 - this.textW[2] / 2)})`), this.opacity(L[2], Y(E * 1.6 - 0.6));
  }
}
function Le({
  label: m = "Range",
  value: a,
  defaultValue: r,
  onValueChange: o,
  onValueCommit: g,
  min: u = 0,
  max: p = 100,
  step: h = 1,
  largeStep: P,
  minStepsBetweenThumbs: E = 0,
  presets: _ = le,
  magnet: D = 16,
  format: X = String,
  thumbLabels: F,
  accent: C,
  name: O,
  disabled: y = !1,
  className: J,
  style: at
}) {
  const L = p - u || 1, b = Math.max(Nt(h), Nt(u)), w = (t) => Number((u + Math.round((t - u) / h) * h).toFixed(b)), A = P ?? Math.max(h, Math.round(L / 10 / h) * h), T = E * h, [K, N] = V(
    () => r ?? [w(u + L / 4), w(p - L / 4)]
  ), l = a ?? K, [v, j] = V(0), [rt, Q] = V(null), [$t, yt] = V(null), [n] = V(() => new xe()), I = W(l), dt = W(null), ft = W(null), mt = W([null, null]), pt = W([]), bt = W([]), Z = W(null), gt = Gt(), it = v > 0 ? Math.max(2, Math.round(v / he) + 1) : 0, $ = (t) => (t - u) / L * v, tt = (t, e) => t === 0 ? [u, e[1] - T] : [e[0] + T, p], _t = [X(l[0]), X(l[1]), `${X(l[0])} – ${X(l[1])}`], Lt = F ?? [`${m}, minimum`, `${m}, maximum`], St = (t) => {
    const e = I.current;
    t[0] === e[0] && t[1] === e[1] || (I.current = t, a === void 0 && N(t), o?.(t));
  }, ot = (t, e, s = $(e)) => {
    const i = I.current;
    St(t === 0 ? [e, i[1]] : [i[0], e]), n.pos[t].target = s, n.kick();
  }, ct = () => g?.(I.current), vt = (t) => {
    n.reduced || (bt.current[t]?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }],
      { duration: 300, easing: "cubic-bezier(0.3, 0.7, 0.4, 1)" }
    ), navigator.vibrate?.(8));
  }, Et = (t, e) => {
    const [s, i] = tt(t, I.current);
    if (D > 0) {
      let d = -1, k = 0;
      if (_.forEach((M, G) => {
        if (M.value < s || M.value > i) return;
        const lt = e - $(M.value);
        Math.abs(lt) < D && (d < 0 || Math.abs(lt) < Math.abs(k)) && (d = G, k = lt);
      }), d >= 0) {
        const M = _[d].value, G = Math.sign(k) * D * _e * (Math.abs(k) / D) ** 3;
        return { v: M, x: R($(M) + G, $(s), $(i)), held: d };
      }
    }
    const x = R(w(u + e / v * L), s, i);
    return { v: x, x: $(x), held: -1 };
  }, It = (t, e) => {
    const s = $(e[0]), i = $(e[1]);
    return s === i ? t < s || e[1] === p ? 0 : 1 : Math.abs(t - s) <= Math.abs(t - i) ? 0 : 1;
  }, xt = (t) => {
    const e = Z.current;
    if (!e) return;
    const s = Et(e.i, R(t - e.left - e.grab, 0, v));
    s.held >= 0 && s.held !== e.held && vt(s.held), e.held = s.held, ot(e.i, s.v, s.x);
  }, Pt = Ot(), Xt = (t) => {
    if (y || t.button !== 0 || !t.isPrimary || v <= 0) return;
    const e = t.currentTarget.getBoundingClientRect().left + B, s = t.clientX - e, i = t.target.closest("[data-index]"), x = I.current, d = i ? Number(i.dataset.index) : It(s, x);
    t.preventDefault(), Pt(t, { onMove: ({ x: M }) => xt(M), onEnd: Ft });
    const k = mt.current[d];
    k && document.activeElement !== k && (k.dataset.pointer = "", k.focus({ preventScroll: !0 })), Z.current = {
      i: d,
      grab: i ? s - n.pos[d].x : 0,
      left: e,
      held: _.findIndex((M) => M.value === x[d])
    }, n.drag = d, Q(d), xt(t.clientX);
  }, Ft = () => {
    const t = Z.current;
    t && (Z.current = null, n.drag = null, Q(null), n.pos[t.i].target = $(I.current[t.i]), n.kick(), ct());
  }, Rt = (t) => (e) => {
    if (y) return;
    e.currentTarget.dataset.pointer !== void 0 && (delete e.currentTarget.dataset.pointer, q(t, "focus", !0));
    const s = I.current, [i, x] = tt(t, s), d = Wt(e, s[t], i, x, h, A);
    if (d === void 0) return;
    e.preventDefault();
    const k = R(d === i || d === x ? d : w(d), i, x);
    k !== s[t] && (ot(t, k), ct());
  }, Dt = (t) => {
    if (y) return;
    const e = _[t].value, s = I.current, i = s[0] === s[1] ? e < s[0] ? 0 : 1 : Math.abs(e - s[0]) <= Math.abs(e - s[1]) ? 0 : 1, [x, d] = tt(i, s);
    ot(i, R(e, x, d)), ct(), vt(t);
  }, q = (t, e, s) => {
    n[e][t] = s, n.kick();
  };
  ht(() => {
    const t = ft.current, e = () => j(Math.max(0, t.clientWidth - 2 * B));
    e();
    const s = new ResizeObserver(e);
    s.observe(t);
    const i = new IntersectionObserver(([G]) => {
      n.visible = G.isIntersecting, G.isIntersecting ? n.kick() : n.stop();
    });
    i.observe(dt.current);
    const x = matchMedia("(prefers-reduced-motion: reduce)"), d = () => {
      n.reduced = x.matches, n.kick();
    };
    d(), x.addEventListener("change", d);
    const k = () => n.kick();
    document.addEventListener("visibilitychange", k);
    let M = !0;
    return document.fonts?.ready.then(() => {
      M && n.measure(n.texts, !0) && n.kick();
    }), () => {
      M = !1, s.disconnect(), i.disconnect(), x.removeEventListener("change", d), document.removeEventListener("visibilitychange", k), n.stop();
    };
  }, [n]), ht(() => {
    I.current = l, n.el.ticks.length = it, n.el.tickOn.length = it;
    const t = n.width !== v;
    n.width = v;
    for (const e of nt) n.drag !== e && (n.pos[e].target = $(l[e]));
    n.measure(_t, t), t && n.settle(), n.render(), n.kick();
  });
  const At = _.map((t) => `${t.value}:${t.label}`).join("|");
  return ht(() => {
    if (v <= 0 || _.length === 0) return;
    const t = _.map((s, i) => pt.current[i]?.offsetWidth ?? 0), e = ve(_.map((s) => $(s.value)), t, -B, v + B);
    yt(
      (s) => s && s.length === e.length && s.every((i, x) => Math.abs(i - e[x]) < 0.5) ? s : e
    );
  }, [v, u, p, At]), /* @__PURE__ */ H(
    "div",
    {
      ref: dt,
      role: "group",
      "aria-labelledby": gt,
      "aria-disabled": y || void 0,
      "data-disabled": y || void 0,
      className: J ? `${c.root} ${J}` : c.root,
      style: { ...at, ...C ? { "--lr-accent": C } : null },
      children: [
        /* @__PURE__ */ f("span", { id: gt, className: c.label, children: m }),
        /* @__PURE__ */ H("div", { className: c.bubbles, "aria-hidden": "true", children: [
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            n.el.caps[0] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.mid, ref: (t) => {
            n.el.mids[0] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            n.el.caps[1] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            n.el.caps[2] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.mid, ref: (t) => {
            n.el.mids[1] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            n.el.caps[3] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.bridge, ref: (t) => {
            n.el.bridge = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.tail, ref: (t) => {
            n.el.tails[0] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.tail, ref: (t) => {
            n.el.tails[1] = t;
          } }),
          _t.map((t, e) => /* @__PURE__ */ f("span", { className: c.text, ref: (s) => {
            n.el.texts[e] = s;
          }, children: t }, e))
        ] }),
        /* @__PURE__ */ H(
          "div",
          {
            ref: ft,
            className: c.scale,
            onPointerDown: Xt,
            children: [
              /* @__PURE__ */ f("div", { className: c.ticks, "aria-hidden": "true", children: Array.from({ length: it }, (t, e) => /* @__PURE__ */ f("span", { className: c.tick, ref: (s) => {
                n.el.ticks[e] = s;
              }, children: /* @__PURE__ */ f("span", { className: c.tickOn, ref: (s) => {
                n.el.tickOn[e] = s;
              } }) }, e)) }),
              /* @__PURE__ */ H("span", { className: c.track, "aria-hidden": "true", children: [
                /* @__PURE__ */ f("span", { className: c.fill, ref: (t) => {
                  n.el.fill = t;
                } }),
                _.map((t) => /* @__PURE__ */ f(
                  "span",
                  {
                    className: c.stop,
                    "data-held": t.value === l[0] || t.value === l[1] || void 0,
                    style: { left: `${(t.value - u) / L * 100}%` }
                  },
                  `${t.value}:${t.label}`
                ))
              ] }),
              /* @__PURE__ */ f("div", { className: c.knobs, children: nt.map((t) => {
                const [e, s] = tt(t, l);
                return /* @__PURE__ */ f(
                  "div",
                  {
                    ref: (i) => {
                      n.el.knobs[t] = i, mt.current[t] = i;
                    },
                    role: "slider",
                    "data-index": t,
                    "data-active": rt === t || void 0,
                    className: c.knob,
                    tabIndex: y ? -1 : 0,
                    "aria-label": Lt[t],
                    "aria-valuemin": e,
                    "aria-valuemax": s,
                    "aria-valuenow": l[t],
                    "aria-valuetext": X(l[t]),
                    "aria-orientation": "horizontal",
                    "aria-disabled": y || void 0,
                    onKeyDown: Rt(t),
                    onFocus: (i) => q(
                      t,
                      "focus",
                      i.currentTarget.dataset.pointer === void 0 && i.currentTarget.matches(":focus-visible")
                    ),
                    onBlur: (i) => {
                      delete i.currentTarget.dataset.pointer, q(t, "focus", !1);
                    },
                    onPointerEnter: () => q(t, "hover", !0),
                    onPointerLeave: () => q(t, "hover", !1),
                    children: /* @__PURE__ */ f("span", { className: c.knobFace })
                  },
                  t
                );
              }) })
            ]
          }
        ),
        _.length > 0 && /* @__PURE__ */ f("div", { className: c.presets, children: _.map((t, e) => /* @__PURE__ */ f(
          "button",
          {
            ref: (s) => {
              pt.current[e] = s;
            },
            type: "button",
            className: c.preset,
            disabled: y,
            "data-held": t.value === l[0] || t.value === l[1] || void 0,
            "aria-label": `${t.label}, ${X(t.value)}`,
            style: { left: $t?.[e] ?? $(t.value) },
            onClick: () => Dt(e),
            children: /* @__PURE__ */ H("span", { className: c.presetInner, ref: (s) => {
              bt.current[e] = s;
            }, children: [
              /* @__PURE__ */ f("span", { className: c.presetDot, "aria-hidden": "true" }),
              t.label
            ] })
          },
          `${t.value}:${t.label}`
        )) }),
        O !== void 0 && /* @__PURE__ */ H(Tt, { children: [
          /* @__PURE__ */ f("input", { type: "hidden", name: O, value: l[0] }),
          /* @__PURE__ */ f("input", { type: "hidden", name: O, value: l[1] })
        ] })
      ]
    }
  );
}
export {
  Le as LensRange
};
