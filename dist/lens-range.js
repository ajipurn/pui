import "./lens-range.css";
import { jsxs as C, jsx as f, Fragment as Dt } from "react/jsx-runtime";
import { useState as q, useRef as W, useId as Tt, useLayoutEffect as ut } from "react";
const Wt = "_root_1y98a_1", Ot = "_scale_1y98a_45", Gt = "_label_1y98a_49", Ct = "_bubbles_1y98a_56", Ht = "_cap_1y98a_69", Kt = "_mid_1y98a_70", zt = "_bridge_1y98a_71", Bt = "_tail_1y98a_95", Ut = "_text_1y98a_105", jt = "_ticks_1y98a_122", qt = "_tick_1y98a_122", Vt = "_tickOn_1y98a_142", Yt = "_track_1y98a_150", Jt = "_fill_1y98a_160", Qt = "_stop_1y98a_169", Zt = "_knobs_1y98a_184", te = "_knob_1y98a_184", ee = "_knobFace_1y98a_209", se = "_presets_1y98a_239", ne = "_preset_1y98a_239", ae = "_presetInner_1y98a_272", re = "_presetDot_1y98a_277", c = {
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
}, nt = [0, 1], ie = [], K = 14, oe = 7, V = 28, yt = 11, wt = 8, Mt = 0.35, ce = 0.6, le = 0.9, he = 24, ue = 12, de = 2.2, fe = 2, me = 10, be = 0.35, dt = 1 / 240, F = (u, n, r) => Math.min(r, Math.max(n, u)), Y = (u) => F(u, 0, 1), et = (u, n, r) => u + (n - u) * r, P = (u) => `${u.toFixed(2)}px`;
function Nt(u) {
  const n = String(u), r = n.indexOf(".");
  return r < 0 ? 0 : n.length - r - 1;
}
function pe(u, n, r, i) {
  const b = u.map((h, X) => X).sort((h, X) => u[h] - u[X]), d = u.slice();
  let p = r;
  for (const h of b)
    d[h] = Math.max(d[h], p + n[h] / 2), p = d[h] + n[h] / 2 + wt;
  p = i;
  for (const h of b.reverse())
    d[h] = Math.min(d[h], p - n[h] / 2), p = d[h] - n[h] / 2 - wt;
  return d;
}
class H {
  constructor(n, r, i, b) {
    this.x = n, this.k = r, this.c = i, this.eps = b, this.t = n;
  }
  x;
  k;
  c;
  eps;
  v = 0;
  t;
  step(n) {
    this.v += (-this.k * (this.x - this.t) - this.c * this.v) * n, this.x += this.v * n;
  }
  snap() {
    this.x = this.t, this.v = 0;
  }
  get resting() {
    return Math.abs(this.x - this.t) < this.eps && Math.abs(this.v) < this.eps;
  }
}
const st = (u) => [u(), u()];
class ve {
  width = -1;
  pos = st(() => new H(0, 1100, 66, 0.01));
  // thumb x, critically damped glide
  lens = st(() => new H(Mt, 280, 30, 1e-3));
  bub = st(() => new H(0, 520, 30, 0.01));
  // bubble centre, slightly underdamped trail
  bw = st(() => new H(0, 420, 38, 0.01));
  // bubble widths
  mw = new H(0, 420, 38, 0.01);
  // fused bubble width
  merge = new H(0, 380, 36, 1e-3);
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
    for (let n = 0; n < 2; n++) {
      this.aim();
      for (const r of this.springs) r.snap();
    }
  }
  /** Reads text widths, only when a bubble's text changed. */
  measure(n, r) {
    return !r && n.every((i, b) => i === this.texts[b]) ? !1 : (this.texts = n, this.textW = this.el.texts.map((i) => i?.offsetWidth ?? 0), !0);
  }
  frame = (n) => {
    if (this.raf = 0, this.reduced)
      this.settle();
    else
      for (this.acc += Math.min((n - this.last) / 1e3, 0.05); this.acc >= dt; ) {
        this.aim();
        for (const i of this.springs) i.step(dt);
        this.acc -= dt;
      }
    this.last = n;
    const r = this.springs.some((i) => !i.resting);
    r || this.settle(), this.render(), r && this.visible && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  clampPill(n, r) {
    const i = -K + r / 2, b = this.width + K - r / 2;
    return i > b ? this.width / 2 : F(n, i, b);
  }
  aim() {
    for (const p of nt)
      this.lens[p].t = this.drag === p ? le : this.hover[p] || this.focus[p] ? ce : Mt, this.bw[p].t = this.textW[p] + 2 * yt;
    this.mw.t = this.textW[2] + 2 * yt;
    const n = this.bw[0].t, r = this.bw[1].t, i = this.clampPill(this.pos[0].x, n), b = this.clampPill(this.pos[1].x, r);
    this.bub[0].t = i, this.bub[1].t = b;
    const d = b - r / 2 - (i + n / 2);
    this.merged = this.merged ? d < me : d < fe, this.merge.t = this.merged ? 1 : 0;
  }
  transform(n, r) {
    if (!n) return;
    let i = this.written.get(n);
    i || this.written.set(n, i = {}), i.t !== r && (n.style.transform = i.t = r);
  }
  opacity(n, r) {
    if (!n) return;
    const i = r.toFixed(2);
    let b = this.written.get(n);
    b || this.written.set(n, b = {}), b.o !== i && (n.style.opacity = b.o = i);
  }
  render() {
    const n = this.width;
    if (n <= 0) return;
    const r = this.pos[0].x, i = this.pos[1].x, b = this.lens[0].x, d = this.lens[1].x, { ticks: p, tickOn: h } = this.el, X = p.length;
    if (X > 1) {
      const v = 1 / (2 * he ** 2), x = 1 / (2 * ue ** 2), S = (w) => {
        const l = w - r, k = w - i;
        return b * l * Math.exp(-l * l * v) + d * k * Math.exp(-k * k * v);
      }, T = S(0), B = S(n);
      for (let w = 0; w < X; w++) {
        const l = w * n / (X - 1), k = l - r, U = l - i, rt = l + S(l) - (T + (B - T) * l / n), Q = 1 + de * (b * Math.exp(-k * k * x) + d * Math.exp(-U * U * x));
        this.transform(p[w], `translateX(${P(rt)}) scaleY(${Q.toFixed(3)})`), this.opacity(h[w], Y(k + 1) * Y(1 - U));
      }
    }
    this.transform(this.el.fill, `translateX(${P(r)}) scaleX(${(Math.max(0, i - r) / n).toFixed(4)})`), this.transform(this.el.knobs[0], `translateX(${P(r)})`), this.transform(this.el.knobs[1], `translateX(${P(i)})`);
    const E = Y(this.merge.x), g = [this.bw[0].x, this.bw[1].x], D = this.mw.x, A = this.clampPill((r + i) / 2, D), R = [
      et(this.bub[0].x, A - D / 2 + g[0] / 2, E),
      et(this.bub[1].x, A + D / 2 - g[1] / 2, E)
    ], z = R[0] - g[0] / 2, O = R[1] + g[1] / 2, { caps: N, mids: J, tails: at, texts: $ } = this.el;
    for (const v of nt) {
      const x = R[v] - g[v] / 2;
      this.transform(N[2 * v], `translateX(${P(x)})`), this.transform(J[v], `translateX(${P(x + V / 2)}) scaleX(${(Math.max(0, g[v] - V) / 100).toFixed(4)})`), this.transform(N[2 * v + 1], `translateX(${P(x + g[v] - V)})`);
      const S = et(x, z, E) + V / 2 - 4, T = et(x + g[v], O, E) - V / 2 + 4, B = F(v === 0 ? r : i, S, T), w = F((this.bub[v].x - this.bub[v].t) * 0.6, -5, 5) * (1 - E);
      this.transform(at[v], `translateX(${P(B)}) skewX(${Math.atan(-w / 6).toFixed(3)}rad)`), this.transform($[v], `translateX(${P(R[v] - this.textW[v] / 2)})`), this.opacity($[v], Y(1 - E * 1.6));
    }
    this.transform(
      this.el.bridge,
      `translateX(${P(R[0])}) scale(${(Math.max(0, R[1] - R[0]) / 100).toFixed(4)}, ${E.toFixed(3)})`
    ), this.transform($[2], `translateX(${P((z + O) / 2 - this.textW[2] / 2)})`), this.opacity($[2], Y(E * 1.6 - 0.6));
  }
}
function ke({
  label: u = "Range",
  value: n,
  defaultValue: r,
  onValueChange: i,
  onValueCommit: b,
  min: d = 0,
  max: p = 100,
  step: h = 1,
  largeStep: X,
  minStepsBetweenThumbs: E = 0,
  presets: g = ie,
  magnet: D = 16,
  format: A = String,
  thumbLabels: R,
  accent: z,
  name: O,
  disabled: N = !1,
  className: J,
  style: at
}) {
  const $ = p - d || 1, v = Math.max(Nt(h), Nt(d)), x = (t) => Number((d + Math.round((t - d) / h) * h).toFixed(v)), S = X ?? Math.max(h, Math.round($ / 10 / h) * h), T = E * h, [B, w] = q(
    () => r ?? [x(d + $ / 4), x(p - $ / 4)]
  ), l = n ?? B, [k, U] = q(0), [rt, Q] = q(null), [$t, Lt] = q(null), [a] = q(() => new ve()), I = W(l), ft = W(null), mt = W(null), bt = W([null, null]), pt = W([]), vt = W([]), Z = W(null), _t = Tt(), it = k > 0 ? Math.max(2, Math.round(k / oe) + 1) : 0, M = (t) => (t - d) / $ * k, tt = (t, e) => t === 0 ? [d, e[1] - T] : [e[0] + T, p], gt = [A(l[0]), A(l[1]), `${A(l[0])} – ${A(l[1])}`], Pt = R ?? [`${u}, minimum`, `${u}, maximum`], Et = (t) => {
    const e = I.current;
    t[0] === e[0] && t[1] === e[1] || (I.current = t, n === void 0 && w(t), i?.(t));
  }, ot = (t, e, s = M(e)) => {
    const o = I.current;
    Et(t === 0 ? [e, o[1]] : [o[0], e]), a.pos[t].t = s, a.kick();
  }, ct = () => b?.(I.current), kt = (t) => {
    a.reduced || (vt.current[t]?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }],
      { duration: 300, easing: "cubic-bezier(0.3, 0.7, 0.4, 1)" }
    ), navigator.vibrate?.(8));
  }, It = (t, e) => {
    const [s, o] = tt(t, I.current);
    if (D > 0) {
      let _ = -1, m = 0;
      if (g.forEach((L, G) => {
        if (L.value < s || L.value > o) return;
        const ht = e - M(L.value);
        Math.abs(ht) < D && (_ < 0 || Math.abs(ht) < Math.abs(m)) && (_ = G, m = ht);
      }), _ >= 0) {
        const L = g[_].value, G = Math.sign(m) * D * be * (Math.abs(m) / D) ** 3;
        return { v: L, x: F(M(L) + G, M(s), M(o)), held: _ };
      }
    }
    const y = F(x(d + e / k * $), s, o);
    return { v: y, x: M(y), held: -1 };
  }, Xt = (t, e) => {
    const s = M(e[0]), o = M(e[1]);
    return s === o ? t < s || e[1] === p ? 0 : 1 : Math.abs(t - s) <= Math.abs(t - o) ? 0 : 1;
  }, xt = (t) => {
    const e = Z.current;
    if (!e) return;
    const s = It(e.i, F(t - e.left - e.grab, 0, k));
    s.held >= 0 && s.held !== e.held && kt(s.held), e.held = s.held, ot(e.i, s.v, s.x);
  }, At = (t) => {
    if (N || t.button !== 0 || k <= 0) return;
    const e = t.currentTarget.getBoundingClientRect().left + K, s = t.clientX - e, o = t.target.closest("[data-index]"), y = I.current, _ = o ? Number(o.dataset.index) : Xt(s, y);
    t.preventDefault(), t.currentTarget.setPointerCapture(t.pointerId);
    const m = bt.current[_];
    m && document.activeElement !== m && (m.dataset.pointer = "", m.focus({ preventScroll: !0 })), Z.current = {
      i: _,
      grab: o ? s - a.pos[_].x : 0,
      left: e,
      held: g.findIndex((L) => L.value === y[_])
    }, a.drag = _, Q(_), xt(t.clientX);
  }, lt = () => {
    const t = Z.current;
    t && (Z.current = null, a.drag = null, Q(null), a.pos[t.i].t = M(I.current[t.i]), a.kick(), ct());
  }, Rt = (t) => (e) => {
    if (N) return;
    e.currentTarget.dataset.pointer !== void 0 && (delete e.currentTarget.dataset.pointer, j(t, "focus", !0));
    const s = I.current, [o, y] = tt(t, s), _ = e.shiftKey ? S : h;
    let m;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        m = x(s[t] + _);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        m = x(s[t] - _);
        break;
      case "PageUp":
        m = x(s[t] + S);
        break;
      case "PageDown":
        m = x(s[t] - S);
        break;
      case "Home":
        m = o;
        break;
      case "End":
        m = y;
        break;
      default:
        return;
    }
    e.preventDefault(), m = F(m, o, y), m !== s[t] && (ot(t, m), ct());
  }, St = (t) => {
    if (N) return;
    const e = g[t].value, s = I.current, o = s[0] === s[1] ? e < s[0] ? 0 : 1 : Math.abs(e - s[0]) <= Math.abs(e - s[1]) ? 0 : 1, [y, _] = tt(o, s);
    ot(o, F(e, y, _)), ct(), kt(t);
  }, j = (t, e, s) => {
    a[e][t] = s, a.kick();
  };
  ut(() => {
    const t = mt.current, e = () => U(Math.max(0, t.clientWidth - 2 * K));
    e();
    const s = new ResizeObserver(e);
    s.observe(t);
    const o = new IntersectionObserver(([G]) => {
      a.visible = G.isIntersecting, G.isIntersecting ? a.kick() : a.stop();
    });
    o.observe(ft.current);
    const y = matchMedia("(prefers-reduced-motion: reduce)"), _ = () => {
      a.reduced = y.matches, a.kick();
    };
    _(), y.addEventListener("change", _);
    const m = () => a.kick();
    document.addEventListener("visibilitychange", m);
    let L = !0;
    return document.fonts?.ready.then(() => {
      L && a.measure(a.texts, !0) && a.kick();
    }), () => {
      L = !1, s.disconnect(), o.disconnect(), y.removeEventListener("change", _), document.removeEventListener("visibilitychange", m), a.stop();
    };
  }, [a]), ut(() => {
    I.current = l, a.el.ticks.length = it, a.el.tickOn.length = it;
    const t = a.width !== k;
    a.width = k;
    for (const e of nt) a.drag !== e && (a.pos[e].t = M(l[e]));
    a.measure(gt, t), t && a.settle(), a.render(), a.kick();
  });
  const Ft = g.map((t) => `${t.value}:${t.label}`).join("|");
  return ut(() => {
    if (k <= 0 || g.length === 0) return;
    const t = g.map((s, o) => pt.current[o]?.offsetWidth ?? 0), e = pe(g.map((s) => M(s.value)), t, -K, k + K);
    Lt(
      (s) => s && s.length === e.length && s.every((o, y) => Math.abs(o - e[y]) < 0.5) ? s : e
    );
  }, [k, d, p, Ft]), /* @__PURE__ */ C(
    "div",
    {
      ref: ft,
      role: "group",
      "aria-labelledby": _t,
      "aria-disabled": N || void 0,
      "data-disabled": N || void 0,
      className: J ? `${c.root} ${J}` : c.root,
      style: { ...at, ...z ? { "--lr-accent": z } : null },
      children: [
        /* @__PURE__ */ f("span", { id: _t, className: c.label, children: u }),
        /* @__PURE__ */ C("div", { className: c.bubbles, "aria-hidden": "true", children: [
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            a.el.caps[0] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.mid, ref: (t) => {
            a.el.mids[0] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            a.el.caps[1] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            a.el.caps[2] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.mid, ref: (t) => {
            a.el.mids[1] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.cap, ref: (t) => {
            a.el.caps[3] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.bridge, ref: (t) => {
            a.el.bridge = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.tail, ref: (t) => {
            a.el.tails[0] = t;
          } }),
          /* @__PURE__ */ f("span", { className: c.tail, ref: (t) => {
            a.el.tails[1] = t;
          } }),
          gt.map((t, e) => /* @__PURE__ */ f("span", { className: c.text, ref: (s) => {
            a.el.texts[e] = s;
          }, children: t }, e))
        ] }),
        /* @__PURE__ */ C(
          "div",
          {
            ref: mt,
            className: c.scale,
            onPointerDown: At,
            onPointerMove: (t) => xt(t.clientX),
            onPointerUp: lt,
            onPointerCancel: lt,
            onLostPointerCapture: lt,
            children: [
              /* @__PURE__ */ f("div", { className: c.ticks, "aria-hidden": "true", children: Array.from({ length: it }, (t, e) => /* @__PURE__ */ f("span", { className: c.tick, ref: (s) => {
                a.el.ticks[e] = s;
              }, children: /* @__PURE__ */ f("span", { className: c.tickOn, ref: (s) => {
                a.el.tickOn[e] = s;
              } }) }, e)) }),
              /* @__PURE__ */ C("span", { className: c.track, "aria-hidden": "true", children: [
                /* @__PURE__ */ f("span", { className: c.fill, ref: (t) => {
                  a.el.fill = t;
                } }),
                g.map((t) => /* @__PURE__ */ f(
                  "span",
                  {
                    className: c.stop,
                    "data-held": t.value === l[0] || t.value === l[1] || void 0,
                    style: { left: `${(t.value - d) / $ * 100}%` }
                  },
                  `${t.value}:${t.label}`
                ))
              ] }),
              /* @__PURE__ */ f("div", { className: c.knobs, children: nt.map((t) => {
                const [e, s] = tt(t, l);
                return /* @__PURE__ */ f(
                  "div",
                  {
                    ref: (o) => {
                      a.el.knobs[t] = o, bt.current[t] = o;
                    },
                    role: "slider",
                    "data-index": t,
                    "data-active": rt === t || void 0,
                    className: c.knob,
                    tabIndex: N ? -1 : 0,
                    "aria-label": Pt[t],
                    "aria-valuemin": e,
                    "aria-valuemax": s,
                    "aria-valuenow": l[t],
                    "aria-valuetext": A(l[t]),
                    "aria-orientation": "horizontal",
                    "aria-disabled": N || void 0,
                    onKeyDown: Rt(t),
                    onFocus: (o) => j(
                      t,
                      "focus",
                      o.currentTarget.dataset.pointer === void 0 && o.currentTarget.matches(":focus-visible")
                    ),
                    onBlur: (o) => {
                      delete o.currentTarget.dataset.pointer, j(t, "focus", !1);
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
        g.length > 0 && /* @__PURE__ */ f("div", { className: c.presets, children: g.map((t, e) => /* @__PURE__ */ f(
          "button",
          {
            ref: (s) => {
              pt.current[e] = s;
            },
            type: "button",
            className: c.preset,
            disabled: N,
            "data-held": t.value === l[0] || t.value === l[1] || void 0,
            "aria-label": `${t.label}, ${A(t.value)}`,
            style: { left: $t?.[e] ?? M(t.value) },
            onClick: () => St(e),
            children: /* @__PURE__ */ C("span", { className: c.presetInner, ref: (s) => {
              vt.current[e] = s;
            }, children: [
              /* @__PURE__ */ f("span", { className: c.presetDot, "aria-hidden": "true" }),
              t.label
            ] })
          },
          `${t.value}:${t.label}`
        )) }),
        O !== void 0 && /* @__PURE__ */ C(Dt, { children: [
          /* @__PURE__ */ f("input", { type: "hidden", name: O, value: l[0] }),
          /* @__PURE__ */ f("input", { type: "hidden", name: O, value: l[1] })
        ] })
      ]
    }
  );
}
export {
  ke as LensRange
};
