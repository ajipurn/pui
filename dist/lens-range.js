import "./lens-range.css";
import "./pui-foundation.css";
import { jsxs as G, jsx as f, Fragment as At } from "react/jsx-runtime";
import { r as Tt } from "./chunks/keyboard-CWo-RCLL.js";
import { u as Wt } from "./chunks/use-drag-DxpD1QCo.js";
import { useState as V, useRef as T, useId as Ot, useLayoutEffect as ht } from "react";
import { S as H } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const Gt = "_root_qy3w3_1", Ht = "_scale_qy3w3_24", zt = "_label_qy3w3_28", Bt = "_bubbles_qy3w3_34", Ct = "_cap_qy3w3_47", Kt = "_mid_qy3w3_48", jt = "_bridge_qy3w3_49", Vt = "_tail_qy3w3_50", Ut = "_text_qy3w3_88", Yt = "_ticks_qy3w3_106", Jt = "_tick_qy3w3_106", Qt = "_tickOn_qy3w3_126", Zt = "_track_qy3w3_134", te = "_fill_qy3w3_145", ee = "_stop_qy3w3_154", se = "_knobs_qy3w3_169", ne = "_knob_qy3w3_169", ae = "_knobFace_qy3w3_194", re = "_presets_qy3w3_218", ie = "_preset_qy3w3_218", oe = "_presetInner_qy3w3_259", ce = "_presetDot_qy3w3_264", c = {
  root: Gt,
  scale: Ht,
  label: zt,
  bubbles: Bt,
  cap: Ct,
  mid: Kt,
  bridge: jt,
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
}, nt = [0, 1], le = [], z = 14, he = 7, U = 28, xt = 11, kt = 8, yt = 0.35, ue = 0.6, de = 0.9, fe = 24, me = 12, pe = 2.2, be = 2, ge = 10, _e = 0.35, ut = 1 / 240, F = (m, a, r) => Math.min(r, Math.max(a, m)), Y = (m) => F(m, 0, 1), et = (m, a, r) => m + (a - m) * r, S = (m) => `${m.toFixed(2)}px`;
function Mt(m) {
  const a = String(m), r = a.indexOf(".");
  return r < 0 ? 0 : a.length - r - 1;
}
function ve(m, a, r, o) {
  const g = m.map((h, I) => I).sort((h, I) => m[h] - m[I]), u = m.slice();
  let p = r;
  for (const h of g)
    u[h] = Math.max(u[h], p + a[h] / 2), p = u[h] + a[h] / 2 + kt;
  p = o;
  for (const h of g.reverse())
    u[h] = Math.min(u[h], p - a[h] / 2), p = u[h] - a[h] / 2 - kt;
  return u;
}
const st = (m) => [m(), m()];
class we {
  width = -1;
  pos = st(() => new H(0, { stiffness: 1100, damping: 66, eps: 0.01, restSpeed: 0.01 }));
  // thumb x, critically damped glide
  lens = st(() => new H(yt, { stiffness: 280, damping: 30, eps: 1e-3, restSpeed: 1e-3 }));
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
    const o = -z + r / 2, g = this.width + z - r / 2;
    return o > g ? this.width / 2 : F(a, o, g);
  }
  aim() {
    for (const p of nt)
      this.lens[p].target = this.drag === p ? de : this.hover[p] || this.focus[p] ? ue : yt, this.bw[p].target = this.textW[p] + 2 * xt;
    this.mw.target = this.textW[2] + 2 * xt;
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
    const r = this.pos[0].x, o = this.pos[1].x, g = this.lens[0].x, u = this.lens[1].x, { ticks: p, tickOn: h } = this.el, I = p.length;
    if (I > 1) {
      const b = 1 / (2 * fe ** 2), k = 1 / (2 * me ** 2), D = (M) => {
        const l = M - r, v = M - o;
        return g * l * Math.exp(-l * l * b) + u * v * Math.exp(-v * v * b);
      }, A = D(0), C = D(a);
      for (let M = 0; M < I; M++) {
        const l = M * a / (I - 1), v = l - r, K = l - o, rt = l + D(l) - (A + (C - A) * l / a), Q = 1 + pe * (g * Math.exp(-v * v * k) + u * Math.exp(-K * K * k));
        this.transform(p[M], `translateX(${S(rt)}) scaleY(${Q.toFixed(3)})`), this.opacity(h[M], Y(v + 1) * Y(1 - K));
      }
    }
    this.transform(this.el.fill, `translateX(${S(r)}) scaleX(${(Math.max(0, o - r) / a).toFixed(4)})`), this.transform(this.el.knobs[0], `translateX(${S(r)})`), this.transform(this.el.knobs[1], `translateX(${S(o)})`);
    const q = Y(this.merge.x), _ = [this.bw[0].x, this.bw[1].x], R = this.mw.x, P = this.clampPill((r + o) / 2, R), X = [
      et(this.bub[0].x, P - R / 2 + _[0] / 2, q),
      et(this.bub[1].x, P + R / 2 - _[1] / 2, q)
    ], B = X[0] - _[0] / 2, W = X[1] + _[1] / 2, { caps: $, mids: J, tails: at, texts: L } = this.el;
    for (const b of nt) {
      const k = X[b] - _[b] / 2;
      this.transform($[2 * b], `translateX(${S(k)})`), this.transform(J[b], `translateX(${S(k + U / 2)}) scaleX(${(Math.max(0, _[b] - U) / 100).toFixed(4)})`), this.transform($[2 * b + 1], `translateX(${S(k + _[b] - U)})`);
      const D = et(k, B, q) + U / 2 - 4, A = et(k + _[b], W, q) - U / 2 + 4, C = F(b === 0 ? r : o, D, A), M = F((this.bub[b].x - this.bub[b].target) * 0.6, -5, 5) * (1 - q);
      this.transform(at[b], `translateX(${S(C)}) skewX(${Math.atan(-M / 6).toFixed(3)}rad)`), this.transform(L[b], `translateX(${S(X[b] - this.textW[b] / 2)})`), this.opacity(L[b], Y(1 - q * 1.6));
    }
    this.transform(
      this.el.bridge,
      `translateX(${S(X[0])}) scale(${(Math.max(0, X[1] - X[0]) / 100).toFixed(4)}, ${q.toFixed(3)})`
    ), this.transform(L[2], `translateX(${S((B + W) / 2 - this.textW[2] / 2)})`), this.opacity(L[2], Y(q * 1.6 - 0.6));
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
  largeStep: I,
  minStepsBetweenThumbs: q = 0,
  presets: _ = le,
  magnet: R = 16,
  format: P = String,
  thumbLabels: X,
  accent: B,
  name: W,
  disabled: $ = !1,
  className: J,
  style: at
}) {
  const L = p - u || 1, b = Math.max(Mt(h), Mt(u)), k = (t) => Number((u + Math.round((t - u) / h) * h).toFixed(b)), D = I ?? Math.max(h, Math.round(L / 10 / h) * h), A = q * h, [C, M] = V(
    () => r ?? [k(u + L / 4), k(p - L / 4)]
  ), l = a ?? C, [v, K] = V(0), [rt, Q] = V(null), [Nt, $t] = V(null), [n] = V(() => new we()), E = T(l), dt = T(null), ft = T(null), mt = T([null, null]), pt = T([]), bt = T([]), Z = T(null), gt = Ot(), it = v > 0 ? Math.max(2, Math.round(v / he) + 1) : 0, N = (t) => (t - u) / L * v, tt = (t, e) => t === 0 ? [u, e[1] - A] : [e[0] + A, p], _t = [P(l[0]), P(l[1]), `${P(l[0])} – ${P(l[1])}`], Lt = X ?? [`${m}, minimum`, `${m}, maximum`], St = (t) => {
    const e = E.current;
    t[0] === e[0] && t[1] === e[1] || (E.current = t, a === void 0 && M(t), o?.(t));
  }, ot = (t, e, s = N(e)) => {
    const i = E.current;
    St(t === 0 ? [e, i[1]] : [i[0], e]), n.pos[t].target = s, n.kick();
  }, ct = () => g?.(E.current), vt = (t) => {
    n.reduced || (bt.current[t]?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }],
      { duration: 300, easing: "cubic-bezier(0.3, 0.7, 0.4, 1)" }
    ), navigator.vibrate?.(8));
  }, qt = (t, e) => {
    const [s, i] = tt(t, E.current);
    if (R > 0) {
      let d = -1, x = 0;
      if (_.forEach((y, O) => {
        if (y.value < s || y.value > i) return;
        const lt = e - N(y.value);
        Math.abs(lt) < R && (d < 0 || Math.abs(lt) < Math.abs(x)) && (d = O, x = lt);
      }), d >= 0) {
        const y = _[d].value, O = Math.sign(x) * R * _e * (Math.abs(x) / R) ** 3;
        return { v: y, x: F(N(y) + O, N(s), N(i)), held: d };
      }
    }
    const w = F(k(u + e / v * L), s, i);
    return { v: w, x: N(w), held: -1 };
  }, Et = (t, e) => {
    const s = N(e[0]), i = N(e[1]);
    return s === i ? t < s || e[1] === p ? 0 : 1 : Math.abs(t - s) <= Math.abs(t - i) ? 0 : 1;
  }, wt = (t) => {
    const e = Z.current;
    if (!e) return;
    const s = qt(e.i, F(t - e.left - e.grab, 0, v));
    s.held >= 0 && s.held !== e.held && vt(s.held), e.held = s.held, ot(e.i, s.v, s.x);
  }, It = Wt(), Pt = (t) => {
    if ($ || t.button !== 0 || !t.isPrimary || v <= 0) return;
    const e = t.currentTarget.getBoundingClientRect().left + z, s = t.clientX - e, i = t.target.closest("[data-index]"), w = E.current, d = i ? Number(i.dataset.index) : Et(s, w);
    t.preventDefault(), It(t, { onMove: ({ x: y }) => wt(y), onEnd: Xt });
    const x = mt.current[d];
    x && document.activeElement !== x && (x.dataset.pointer = "", x.focus({ preventScroll: !0 })), Z.current = {
      i: d,
      grab: i ? s - n.pos[d].x : 0,
      left: e,
      held: _.findIndex((y) => y.value === w[d])
    }, n.drag = d, Q(d), wt(t.clientX);
  }, Xt = () => {
    const t = Z.current;
    t && (Z.current = null, n.drag = null, Q(null), n.pos[t.i].target = N(E.current[t.i]), n.kick(), ct());
  }, Ft = (t) => (e) => {
    if ($) return;
    e.currentTarget.dataset.pointer !== void 0 && (delete e.currentTarget.dataset.pointer, j(t, "focus", !0));
    const s = E.current, [i, w] = tt(t, s), d = Tt(e, s[t], i, w, h, D);
    if (d === void 0) return;
    e.preventDefault();
    const x = F(d === i || d === w ? d : k(d), i, w);
    x !== s[t] && (ot(t, x), ct());
  }, Rt = (t) => {
    if ($) return;
    const e = _[t].value, s = E.current, i = s[0] === s[1] ? e < s[0] ? 0 : 1 : Math.abs(e - s[0]) <= Math.abs(e - s[1]) ? 0 : 1, [w, d] = tt(i, s);
    ot(i, F(e, w, d)), ct(), vt(t);
  }, j = (t, e, s) => {
    n[e][t] = s, n.kick();
  };
  ht(() => {
    const t = ft.current, e = () => K(Math.max(0, t.clientWidth - 2 * z));
    e();
    const s = new ResizeObserver(e);
    s.observe(t);
    const i = new IntersectionObserver(([O]) => {
      n.visible = O.isIntersecting, O.isIntersecting ? n.kick() : n.stop();
    });
    i.observe(dt.current);
    const w = matchMedia("(prefers-reduced-motion: reduce)"), d = () => {
      n.reduced = w.matches, n.kick();
    };
    d(), w.addEventListener("change", d);
    const x = () => n.kick();
    document.addEventListener("visibilitychange", x);
    let y = !0;
    return document.fonts?.ready.then(() => {
      y && n.measure(n.texts, !0) && n.kick();
    }), () => {
      y = !1, s.disconnect(), i.disconnect(), w.removeEventListener("change", d), document.removeEventListener("visibilitychange", x), n.stop();
    };
  }, [n]), ht(() => {
    E.current = l, n.el.ticks.length = it, n.el.tickOn.length = it;
    const t = n.width !== v;
    n.width = v;
    for (const e of nt) n.drag !== e && (n.pos[e].target = N(l[e]));
    n.measure(_t, t), t && n.settle(), n.render(), n.kick();
  });
  const Dt = _.map((t) => `${t.value}:${t.label}`).join("|");
  return ht(() => {
    if (v <= 0 || _.length === 0) return;
    const t = _.map((s, i) => pt.current[i]?.offsetWidth ?? 0), e = ve(_.map((s) => N(s.value)), t, -z, v + z);
    $t(
      (s) => s && s.length === e.length && s.every((i, w) => Math.abs(i - e[w]) < 0.5) ? s : e
    );
  }, [v, u, p, Dt]), /* @__PURE__ */ G(
    "div",
    {
      ref: dt,
      role: "group",
      "aria-labelledby": gt,
      "aria-disabled": $ || void 0,
      "data-disabled": $ || void 0,
      className: J ? `${c.root} ${J}` : c.root,
      style: { ...at, ...B ? { "--lr-accent": B } : null },
      children: [
        /* @__PURE__ */ f("span", { id: gt, className: c.label, children: m }),
        /* @__PURE__ */ G("div", { className: c.bubbles, "aria-hidden": "true", children: [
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
        /* @__PURE__ */ G(
          "div",
          {
            ref: ft,
            className: c.scale,
            onPointerDown: Pt,
            children: [
              /* @__PURE__ */ f("div", { className: c.ticks, "aria-hidden": "true", children: Array.from({ length: it }, (t, e) => /* @__PURE__ */ f("span", { className: c.tick, ref: (s) => {
                n.el.ticks[e] = s;
              }, children: /* @__PURE__ */ f("span", { className: c.tickOn, ref: (s) => {
                n.el.tickOn[e] = s;
              } }) }, e)) }),
              /* @__PURE__ */ G("span", { className: c.track, "aria-hidden": "true", children: [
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
                    tabIndex: $ ? -1 : 0,
                    "aria-label": Lt[t],
                    "aria-valuemin": e,
                    "aria-valuemax": s,
                    "aria-valuenow": l[t],
                    "aria-valuetext": P(l[t]),
                    "aria-orientation": "horizontal",
                    "aria-disabled": $ || void 0,
                    onKeyDown: Ft(t),
                    onFocus: (i) => j(
                      t,
                      "focus",
                      i.currentTarget.dataset.pointer === void 0 && i.currentTarget.matches(":focus-visible")
                    ),
                    onBlur: (i) => {
                      delete i.currentTarget.dataset.pointer, j(t, "focus", !1);
                    },
                    onPointerEnter: () => j(t, "hover", !0),
                    onPointerLeave: () => j(t, "hover", !1),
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
            disabled: $,
            "data-held": t.value === l[0] || t.value === l[1] || void 0,
            "aria-label": `${t.label}, ${P(t.value)}`,
            style: { left: Nt?.[e] ?? N(t.value) },
            onClick: () => Rt(e),
            children: /* @__PURE__ */ G("span", { className: c.presetInner, ref: (s) => {
              bt.current[e] = s;
            }, children: [
              /* @__PURE__ */ f("span", { className: c.presetDot, "aria-hidden": "true" }),
              t.label
            ] })
          },
          `${t.value}:${t.label}`
        )) }),
        W !== void 0 && /* @__PURE__ */ G(At, { children: [
          /* @__PURE__ */ f("input", { type: "hidden", name: W, value: l[0] }),
          /* @__PURE__ */ f("input", { type: "hidden", name: W, value: l[1] })
        ] })
      ]
    }
  );
}
export {
  Le as LensRange
};
