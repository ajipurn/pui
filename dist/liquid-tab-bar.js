import "./liquid-tab-bar.css";
import { jsxs as L, jsx as p } from "react/jsx-runtime";
import { useState as U, useEffect as nt, useId as rt, useRef as k, useLayoutEffect as I } from "react";
const D = 1 / 240, v = 17.45, P = 26.2, X = 58, B = 23, O = 14, it = (() => {
  const t = [];
  for (let n = 0; n <= 40; n++) {
    const s = 0.55 * n / 40, i = v * s;
    t.push(`${(1 - Math.exp(-i) * (1 + i)).toFixed(4)} ${(100 * n / 40).toFixed(2)}%`);
  }
  return t[40] = "1 100%", `linear(${t.join(", ")})`;
})();
class R {
  constructor(t, n, s = 1e-3) {
    this.x = t, this.omega = n, this.eps = s, this.target = t;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(t = this.target) {
    this.x = this.target = t, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(t, n = this.omega) {
    const s = n * n, i = 2 * n;
    for (let l = Math.min(t, 0.064); l > 1e-9; l -= D) {
      const a = Math.min(D, l);
      this.v += (-s * (this.x - this.target) - i * this.v) * a, this.x += this.v * a;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class at {
  constructor(t) {
    this.frame = t;
  }
  frame;
  raf = 0;
  last = 0;
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = (t) => {
    const n = Math.max(0, (t - this.last) / 1e3);
    this.last = t, this.raf = 0, this.frame(n) && (this.raf = requestAnimationFrame(this.run));
  };
}
const F = "(prefers-reduced-motion: reduce)";
function ot() {
  const [r, t] = U(() => typeof matchMedia == "function" && matchMedia(F).matches);
  return nt(() => {
    const n = matchMedia(F), s = () => t(n.matches);
    return s(), n.addEventListener("change", s), () => n.removeEventListener("change", s);
  }, []), r;
}
const A = 4, C = 2, K = 40, z = 44, W = 0.14, ct = 2, G = 0.45, lt = 0.55, ht = 0.14, dt = 100, ut = 4, pt = (r) => Math.min(1, Math.max(0, r));
function H(r, t) {
  const n = r.length;
  if (n === 1) return r[0];
  const s = Math.min(n - 2, Math.max(0, Math.floor(t)));
  return r[s] + (t - s) * (r[s + 1] - r[s]);
}
function S(r, t) {
  const n = r.length;
  if (n === 1) return 0;
  let s = 0;
  for (; s < n - 2 && t > r[s + 1]; ) s++;
  return s + (t - r[s]) / (r[s + 1] - r[s]);
}
function ft(r, t) {
  const n = (s) => G * (1 - 1 / (s * lt / G + 1));
  return r < 0 ? -n(-r) : r > t ? t + n(r - t) : r;
}
class gt {
  parts = null;
  config = { selected: 0, mode: "active", reduced: !1, openWidths: [] };
  onSelect = () => {
  };
  open = [];
  left = new R(0, v);
  right = new R(0, v);
  lean = new R(0, P);
  press = new R(0, P, 0.01);
  drag = null;
  /** After a release the trailing edge settles on a softer spring until the lens comes to rest. */
  thrown = !1;
  swallowClick = !1;
  placed = !1;
  ticker = new at((t) => this.frame(t));
  /** Applies new props: snaps on first placement and under reduced motion, springs otherwise. */
  update(t) {
    const n = this.config;
    this.config = t;
    const s = t.openWidths.length;
    for (; this.open.length < s; ) this.open.push(new R(0, v));
    this.open.length = s;
    const i = !this.placed || t.reduced;
    this.open.forEach((l, a) => {
      l.target = this.openTarget(a), (i || t.mode === "none") && l.snap();
    }), this.drag || (n.selected !== t.selected && this.left.target !== t.selected && (this.thrown = !1), this.left.target = this.right.target = t.selected, i && (this.left.snap(), this.right.snap())), n.selected !== t.selected && (this.lean.target = 0), t.reduced && this.lean.snap(0), this.placed = !0, this.draw(), this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  openTarget(t) {
    const { mode: n, selected: s } = this.config;
    return n === "always" || n === "active" && t === s ? 1 : 0;
  }
  layout() {
    const t = this.open.map((a, c) => z + a.x * this.config.openWidths[c]), n = [];
    let s = A;
    for (const a of t)
      n.push(s), s += a + C;
    const i = n.map((a, c) => a + t[c]), l = n.map((a, c) => a + t[c] / 2);
    return { widths: t, lefts: n, rights: i, centers: l, barWidth: s - C + A };
  }
  frame(t) {
    const n = this.drag;
    if (n) {
      const i = this.left.target;
      this.left.step(t, i < this.left.x ? X : B), this.right.step(t, i > this.right.x ? X : B);
    } else if (this.thrown) {
      const i = this.left.target;
      this.left.step(t, i < this.left.x ? v : O), this.right.step(t, i > this.right.x ? v : O), this.left.resting && this.right.resting && (this.thrown = !1);
    } else
      this.left.step(t, v), this.right.step(t, v);
    this.lean.step(t), this.press.step(t, this.press.target > this.press.x ? P : v);
    for (const i of this.open) i.step(t);
    this.draw();
    const s = [this.left, this.right, this.lean, this.press, ...this.open];
    return !!n || s.some((i) => !i.resting);
  }
  draw() {
    const t = this.parts;
    if (!t) return;
    const { widths: n, lefts: s, rights: i, barWidth: l } = this.layout(), a = this.config.reduced;
    t.bar.style.width = `${l}px`, this.open.forEach((m, b) => {
      const g = `${n[b]}px`;
      t.tabs[b] && (t.tabs[b].style.width = g), t.copies[b] && (t.copies[b].style.width = g);
      const _ = m.target === 0 ? 0 : pt((m.x - 0.9) / 0.1), E = a || m.x >= 1 ? "none" : `translateX(${(-4 * (1 - m.x)).toFixed(3)}px)`;
      for (const M of [t.labels[b], t.rowLabels[b]])
        M && (M.style.opacity = String(_), M.style.transform = E);
    });
    const c = this.lean.x, w = H(s, this.left.x + Math.min(0, c)), x = H(i, this.right.x + Math.max(0, c)), f = this.press.x, d = (m) => `${Math.round(m * 100) / 100}px`;
    t.lens.style.clipPath = `inset(${d(A + f)} ${d(l - x + f)} ${d(A + f)} ${d(w + f)} round ${d(K / 2 - f)})`;
  }
  barX(t) {
    const n = this.parts?.bar;
    return n ? t - n.getBoundingClientRect().left : 0;
  }
  /** Hover lean: mouse only, toward the hovered tab, never under reduced motion. */
  hover(t, n) {
    if (this.drag || n !== "mouse" || this.config.reduced) return;
    let s = 0;
    if (t !== null) {
      const { lefts: i, rights: l } = this.layout(), a = this.barX(t), c = i.findIndex((w, x) => a >= w && a <= l[x]);
      c >= 0 && c !== this.config.selected && (s = c > this.config.selected ? W : -W);
    }
    s !== this.lean.target && (this.lean.target = s, this.ticker.kick());
  }
  /** Starts a drag when the press lands on the selected tab. Returns whether it did. */
  down(t, n) {
    if (this.drag) return !1;
    const { lefts: s, rights: i, centers: l } = this.layout(), a = this.config.selected, c = this.barX(n);
    if (c < s[a] || c > i[a]) return !1;
    const w = (this.left.x + this.right.x) / 2;
    return this.drag = { pointer: t, from: a, offset: S(l, c) - w, startX: c, moved: !1, samples: [{ t: performance.now(), x: c }] }, this.lean.target = 0, this.config.reduced || (this.press.target = ct), this.ticker.kick(), !0;
  }
  move(t, n) {
    const s = this.drag;
    if (!s || s.pointer !== t) return;
    const i = this.barX(n);
    Math.abs(i - s.startX) > ut && (s.moved = !0);
    const l = performance.now();
    for (s.samples.push({ t: l, x: i }); s.samples.length > 2 && l - s.samples[0].t > 100; ) s.samples.shift();
    const { centers: a } = this.layout(), c = ft(S(a, i) - s.offset, a.length - 1);
    this.left.target = this.right.target = c, this.config.reduced && (this.left.snap(), this.right.snap()), this.ticker.kick();
  }
  /** Lands the lens where its momentum reaches; a quick flick always moves at least one tab. */
  up(t, n) {
    const s = this.drag;
    if (!s || s.pointer !== t) return;
    this.drag = null, this.press.target = 0, this.swallowClick = s.moved;
    const { centers: i } = this.layout(), l = i.length - 1, a = n === null ? s.samples[s.samples.length - 1].x : this.barX(n), c = performance.now(), x = [...s.samples.filter((_) => c - _.t <= 100), { t: c, x: a }][0], f = c - x.t > 0 ? (a - x.x) / (c - x.t) * 1e3 : 0, d = S(i, a), m = Math.min(l - 1, Math.max(0, Math.floor(d))), b = l > 0 ? i[m + 1] - i[m] : 1;
    let g = Math.round(d - s.offset + f / b * ht);
    g === s.from && Math.abs(f) > dt && (g += Math.sign(f)), g = Math.min(l, Math.max(0, g)), this.left.target = this.right.target = g, this.thrown = !0, this.config.reduced && (this.left.snap(), this.right.snap(), this.press.snap(0)), g !== this.config.selected && this.onSelect(g), this.ticker.kick();
  }
  /** True once for the click that ends a drag, so it does not select the pressed tab. */
  takeSwallowedClick() {
    const t = this.swallowClick;
    return this.swallowClick = !1, t;
  }
  get dragging() {
    return this.drag !== null;
  }
}
const mt = "_bar_10k6p_5", bt = "_row_10k6p_40", wt = "_tab_10k6p_49", xt = "_icon_10k6p_91", kt = "_filled_10k6p_108", vt = "_label_10k6p_116", _t = "_lens_10k6p_128", Mt = "_measure_10k6p_141", yt = "_badgeAnchor_10k6p_159", $t = "_badge_10k6p_159", Rt = "_digit_10k6p_189", At = "_column_10k6p_195", u = {
  bar: mt,
  row: bt,
  tab: wt,
  icon: xt,
  filled: kt,
  label: vt,
  lens: _t,
  measure: Mt,
  badgeAnchor: yt,
  badge: $t,
  digit: Rt,
  column: At
}, Et = (r, t) => `${r}-tab-${t}`, Nt = (r, t) => `${r}-panel-${t}`, Lt = { "--liquid-pad": `${A}px`, "--liquid-gap": `${C}px`, "--liquid-height": `${K}px`, "--liquid-slot": `${z}px` };
function j({ count: r, inverted: t }) {
  return /* @__PURE__ */ p("span", { className: u.badgeAnchor, children: /* @__PURE__ */ p("span", { className: u.badge, "data-inverted": t || void 0, "aria-hidden": "true", children: [...String(r)].map((n, s) => /* @__PURE__ */ p("span", { className: u.digit, children: /* @__PURE__ */ p("span", { className: u.column, style: { transform: `translateY(-${+n * 10}%)`, transitionTimingFunction: it }, children: "0123456789".split("").map((i) => /* @__PURE__ */ p("span", { children: i }, i)) }) }, s)) }) });
}
function St({ tabs: r, value: t, onValueChange: n, labels: s = "active", label: i = "Sections", id: l, className: a }) {
  const c = rt(), w = l ?? c, x = ot(), f = Math.max(0, r.findIndex((e) => e.value === t)), d = k(null);
  d.current ??= new gt();
  const m = k(null), b = k(null), g = k([]), _ = k([]), E = k([]), M = k([]), T = k([]), [J, Y] = U(() => r.map(() => 0)), N = k({ tabs: r, onValueChange: n });
  N.current = { tabs: r, onValueChange: n };
  const Q = r.map((e) => `${e.label}:${e.badge ? 1 : 0}`).join("|");
  I(() => {
    const e = T.current.slice(0, r.length), o = () => {
      const y = e.map(($) => $ ? Math.round($.getBoundingClientRect().width + 10) : 0);
      Y(($) => $.length === y.length && $.every((et, st) => et === y[st]) ? $ : y);
    };
    o();
    const h = new ResizeObserver(o);
    for (const y of e) y && h.observe(y);
    return () => h.disconnect();
  }, [Q, r.length]);
  const V = r.map((e, o) => s === "none" ? 0 : J[o] ?? 0);
  I(() => {
    const e = d.current;
    e.parts = {
      bar: m.current,
      lens: b.current,
      tabs: g.current.slice(0, r.length),
      copies: _.current.slice(0, r.length),
      labels: E.current.slice(0, r.length),
      rowLabels: M.current.slice(0, r.length)
    }, e.onSelect = (o) => {
      const h = N.current.tabs[o];
      h && N.current.onValueChange(h.value);
    }, e.update({ selected: f, mode: s, reduced: x, openWidths: V });
  }), I(() => () => d.current?.stop(), []);
  const q = (e, o) => {
    const h = r[e];
    h && (h.value !== t && n(h.value), o && g.current[e]?.focus());
  }, Z = (e) => {
    const o = r.length, h = e.key === "ArrowRight" ? (f + 1) % o : e.key === "ArrowLeft" ? (f - 1 + o) % o : e.key === "Home" ? 0 : e.key === "End" ? o - 1 : -1;
    h < 0 || (e.preventDefault(), q(h, !0));
  }, tt = (e) => e.badge ? `${e.label}, ${e.badgeLabel ?? e.badge}` : e.label;
  return /* @__PURE__ */ L(
    "div",
    {
      ref: m,
      role: "tablist",
      "aria-label": i,
      "aria-orientation": "horizontal",
      className: a ? `${u.bar} ${a}` : u.bar,
      style: Lt,
      onPointerDown: (e) => {
        e.button === 0 && (d.current.takeSwallowedClick(), d.current.down(e.pointerId, e.clientX) && e.currentTarget.setPointerCapture(e.pointerId));
      },
      onPointerMove: (e) => {
        const o = d.current;
        o.dragging ? o.move(e.pointerId, e.clientX) : o.hover(e.clientX, e.pointerType);
      },
      onPointerUp: (e) => d.current.up(e.pointerId, e.clientX),
      onPointerCancel: (e) => d.current.up(e.pointerId, null),
      onLostPointerCapture: (e) => d.current.up(e.pointerId, null),
      onPointerLeave: (e) => d.current.hover(null, e.pointerType),
      onClickCapture: (e) => {
        d.current.takeSwallowedClick() && (e.stopPropagation(), e.preventDefault());
      },
      children: [
        /* @__PURE__ */ p("div", { className: u.row, children: r.map((e, o) => /* @__PURE__ */ L(
          "button",
          {
            ref: (h) => {
              h && (g.current[o] = h);
            },
            type: "button",
            role: "tab",
            id: Et(w, e.value),
            "aria-controls": Nt(w, e.value),
            "aria-selected": o === f,
            "aria-label": tt(e),
            tabIndex: o === f ? 0 : -1,
            className: u.tab,
            "data-selected": o === f || void 0,
            "data-badged": e.badge ? !0 : void 0,
            onClick: () => q(o, !1),
            onKeyDown: Z,
            children: [
              /* @__PURE__ */ p("span", { className: u.icon, children: e.icon }),
              e.badge ? /* @__PURE__ */ p(j, { count: e.badge }) : null,
              s === "always" ? /* @__PURE__ */ p(
                "span",
                {
                  ref: (h) => {
                    M.current[o] = h;
                  },
                  className: u.label,
                  children: e.label
                }
              ) : null
            ]
          },
          e.value
        )) }),
        /* @__PURE__ */ p("div", { ref: b, className: u.lens, "aria-hidden": "true", children: /* @__PURE__ */ p("div", { className: u.row, children: r.map((e, o) => /* @__PURE__ */ L(
          "span",
          {
            ref: (h) => {
              h && (_.current[o] = h);
            },
            className: u.tab,
            "data-badged": e.badge ? !0 : void 0,
            children: [
              /* @__PURE__ */ p("span", { className: u.icon, children: e.activeIcon ?? /* @__PURE__ */ p("span", { className: u.filled, children: e.icon }) }),
              e.badge ? /* @__PURE__ */ p(j, { count: e.badge, inverted: !0 }) : null,
              s !== "none" ? /* @__PURE__ */ p(
                "span",
                {
                  ref: (h) => {
                    E.current[o] = h;
                  },
                  className: u.label,
                  children: e.label
                }
              ) : null
            ]
          },
          e.value
        )) }) }),
        /* @__PURE__ */ p("div", { className: u.measure, "aria-hidden": "true", children: r.map((e, o) => /* @__PURE__ */ p(
          "span",
          {
            ref: (h) => {
              T.current[o] = h;
            },
            className: u.label,
            "data-badged": e.badge ? !0 : void 0,
            children: e.label
          },
          e.value
        )) })
      ]
    }
  );
}
export {
  St as LiquidTabBar,
  Nt as liquidPanelId,
  Et as liquidTabId
};
