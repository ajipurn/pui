import "./liquid-tab-bar.css";
import "./pui-foundation.css";
import { jsxs as S, jsx as p } from "react/jsx-runtime";
import { g as st } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useId as nt, useRef as x, useState as rt, useLayoutEffect as P } from "react";
import { u as it } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as R, T as at } from "./chunks/spring-D7E6BJgv.js";
const _ = 17.45, C = 26.2, D = 58, O = 23, q = 14, ot = (() => {
  const t = [];
  for (let n = 0; n <= 40; n++) {
    const s = 0.55 * n / 40, i = _ * s;
    t.push(`${(1 - Math.exp(-i) * (1 + i)).toFixed(4)} ${(100 * n / 40).toFixed(2)}%`);
  }
  return t[40] = "1 100%", `linear(${t.join(", ")})`;
})(), A = 4, T = 2, K = 40, U = 44, G = 0.14, ct = 2, W = 0.45, lt = 0.55, ht = 0.14, ut = 100, dt = 4, pt = (r) => Math.min(1, Math.max(0, r));
function F(r, t) {
  const n = r.length;
  if (n === 1) return r[0];
  const s = Math.min(n - 2, Math.max(0, Math.floor(t)));
  return r[s] + (t - s) * (r[s + 1] - r[s]);
}
function L(r, t) {
  const n = r.length;
  if (n === 1) return 0;
  let s = 0;
  for (; s < n - 2 && t > r[s + 1]; ) s++;
  return s + (t - r[s]) / (r[s + 1] - r[s]);
}
function ft(r, t) {
  const n = (s) => W * (1 - 1 / (s * lt / W + 1));
  return r < 0 ? -n(-r) : r > t ? t + n(r - t) : r;
}
function k(r, t, n) {
  r.tune({ omega: n }), r.step(t);
}
class gt {
  parts = null;
  config = { selected: 0, mode: "active", reduced: !1, openWidths: [] };
  onSelect = () => {
  };
  open = [];
  left = new R(0, { omega: _ });
  right = new R(0, { omega: _ });
  lean = new R(0, { omega: C });
  press = new R(0, { omega: C, eps: 0.01 });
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
    for (; this.open.length < s; ) this.open.push(new R(0, { omega: _ }));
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
    const t = this.open.map((a, o) => U + a.x * this.config.openWidths[o]), n = [];
    let s = A;
    for (const a of t)
      n.push(s), s += a + T;
    const i = n.map((a, o) => a + t[o]), l = n.map((a, o) => a + t[o] / 2);
    return { widths: t, lefts: n, rights: i, centers: l, barWidth: s - T + A };
  }
  frame(t) {
    const n = this.drag;
    if (n) {
      const i = this.left.target;
      k(this.left, t, i < this.left.x ? D : O), k(this.right, t, i > this.right.x ? D : O);
    } else if (this.thrown) {
      const i = this.left.target;
      k(this.left, t, i < this.left.x ? _ : q), k(this.right, t, i > this.right.x ? _ : q), this.left.resting && this.right.resting && (this.thrown = !1);
    } else
      k(this.left, t, _), k(this.right, t, _);
    this.lean.step(t), k(this.press, t, this.press.target > this.press.x ? C : _);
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
      const y = m.target === 0 ? 0 : pt((m.x - 0.9) / 0.1), I = a || m.x >= 1 ? "none" : `translateX(${(-4 * (1 - m.x)).toFixed(3)}px)`;
      for (const M of [t.labels[b], t.rowLabels[b]])
        M && (M.style.opacity = String(y), M.style.transform = I);
    });
    const o = this.lean.x, w = F(s, this.left.x + Math.min(0, o)), v = F(i, this.right.x + Math.max(0, o)), f = this.press.x, u = (m) => `${Math.round(m * 100) / 100}px`;
    t.lens.style.clipPath = `inset(${u(A + f)} ${u(l - v + f)} ${u(A + f)} ${u(w + f)} round ${u(K / 2 - f)})`;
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
      const { lefts: i, rights: l } = this.layout(), a = this.barX(t), o = i.findIndex((w, v) => a >= w && a <= l[v]);
      o >= 0 && o !== this.config.selected && (s = o > this.config.selected ? G : -G);
    }
    s !== this.lean.target && (this.lean.target = s, this.ticker.kick());
  }
  /** Starts a drag when the press lands on the selected tab. Returns whether it did. */
  down(t, n) {
    if (this.drag) return !1;
    const { lefts: s, rights: i, centers: l } = this.layout(), a = this.config.selected, o = this.barX(n);
    if (o < s[a] || o > i[a]) return !1;
    const w = (this.left.x + this.right.x) / 2;
    return this.drag = { pointer: t, from: a, offset: L(l, o) - w, startX: o, moved: !1, samples: [{ t: performance.now(), x: o }] }, this.lean.target = 0, this.config.reduced || (this.press.target = ct), this.ticker.kick(), !0;
  }
  move(t, n) {
    const s = this.drag;
    if (!s || s.pointer !== t) return;
    const i = this.barX(n);
    Math.abs(i - s.startX) > dt && (s.moved = !0);
    const l = performance.now();
    for (s.samples.push({ t: l, x: i }); s.samples.length > 2 && l - s.samples[0].t > 100; ) s.samples.shift();
    const { centers: a } = this.layout(), o = ft(L(a, i) - s.offset, a.length - 1);
    this.left.target = this.right.target = o, this.config.reduced && (this.left.snap(), this.right.snap()), this.ticker.kick();
  }
  /** Lands the lens where its momentum reaches; a quick flick always moves at least one tab. */
  up(t, n) {
    const s = this.drag;
    if (!s || s.pointer !== t) return;
    this.drag = null, this.press.target = 0, this.swallowClick = s.moved;
    const { centers: i } = this.layout(), l = i.length - 1, a = n === null ? s.samples[s.samples.length - 1].x : this.barX(n), o = performance.now(), v = [...s.samples.filter((y) => o - y.t <= 100), { t: o, x: a }][0], f = o - v.t > 0 ? (a - v.x) / (o - v.t) * 1e3 : 0, u = L(i, a), m = Math.min(l - 1, Math.max(0, Math.floor(u))), b = l > 0 ? i[m + 1] - i[m] : 1;
    let g = Math.round(u - s.offset + f / b * ht);
    g === s.from && Math.abs(f) > ut && (g += Math.sign(f)), g = Math.min(l, Math.max(0, g)), this.left.target = this.right.target = g, this.thrown = !0, this.config.reduced && (this.left.snap(), this.right.snap(), this.press.snap(0)), g !== this.config.selected && this.onSelect(g), this.ticker.kick();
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
const mt = "_bar_ycvuk_5", bt = "_row_ycvuk_27", wt = "_tab_ycvuk_36", vt = "_icon_ycvuk_78", xt = "_filled_ycvuk_95", _t = "_label_ycvuk_104", kt = "_lens_ycvuk_117", yt = "_measure_ycvuk_131", Mt = "_badgeAnchor_ycvuk_149", $t = "_badge_ycvuk_149", Nt = "_plus_ycvuk_164", Rt = "_digit_ycvuk_190", At = "_column_ycvuk_196", d = {
  bar: mt,
  row: bt,
  tab: wt,
  icon: vt,
  filled: xt,
  label: _t,
  lens: kt,
  measure: yt,
  badgeAnchor: Mt,
  badge: $t,
  plus: Nt,
  digit: Rt,
  column: At
}, It = (r, t) => `${r}-tab-${t}`, St = (r, t) => `${r}-panel-${t}`, Et = { "--liquid-pad": `${A}px`, "--liquid-gap": `${T}px`, "--liquid-height": `${K}px`, "--liquid-slot": `${U}px` }, H = 99;
function j({ count: r, inverted: t }) {
  const n = r > H;
  return /* @__PURE__ */ p("span", { className: d.badgeAnchor, children: /* @__PURE__ */ S("span", { className: d.badge, "data-inverted": t || void 0, "data-capped": n || void 0, "aria-hidden": "true", children: [
    [...String(n ? H : r)].map((s, i) => /* @__PURE__ */ p("span", { className: d.digit, children: /* @__PURE__ */ p("span", { className: d.column, style: { transform: `translateY(-${+s * 10}%)`, transitionTimingFunction: ot }, children: "0123456789".split("").map((l) => /* @__PURE__ */ p("span", { children: l }, l)) }) }, i)),
    n && /* @__PURE__ */ p("span", { className: d.plus, children: "+" })
  ] }) });
}
function Dt({ tabs: r, value: t, onValueChange: n, labels: s = "active", label: i = "Sections", id: l, className: a }) {
  const o = nt(), w = l ?? o, v = it(), f = Math.max(0, r.findIndex((e) => e.value === t)), u = x(null);
  u.current ??= new gt();
  const m = x(null), b = x(null), g = x([]), y = x([]), I = x([]), M = x([]), X = x([]), [z, J] = rt(() => r.map(() => 0)), E = x({ tabs: r, onValueChange: n });
  E.current = { tabs: r, onValueChange: n };
  const Y = r.map((e) => `${e.label}:${e.badge ? 1 : 0}`).join("|");
  P(() => {
    const e = X.current.slice(0, r.length), c = () => {
      const $ = e.map((N) => N ? Math.round(N.getBoundingClientRect().width + 10) : 0);
      J((N) => N.length === $.length && N.every((tt, et) => tt === $[et]) ? N : $);
    };
    c();
    const h = new ResizeObserver(c);
    for (const $ of e) $ && h.observe($);
    return () => h.disconnect();
  }, [Y, r.length]);
  const Q = r.map((e, c) => s === "none" ? 0 : z[c] ?? 0);
  P(() => {
    const e = u.current;
    e.parts = {
      bar: m.current,
      lens: b.current,
      tabs: g.current.slice(0, r.length),
      copies: y.current.slice(0, r.length),
      labels: I.current.slice(0, r.length),
      rowLabels: M.current.slice(0, r.length)
    }, e.onSelect = (c) => {
      const h = E.current.tabs[c];
      h && E.current.onValueChange(h.value);
    }, e.update({ selected: f, mode: s, reduced: v, openWidths: Q });
  }), P(() => () => u.current?.stop(), []);
  const B = (e, c) => {
    const h = r[e];
    h && (h.value !== t && n(h.value), c && g.current[e]?.focus());
  }, V = (e) => {
    const c = st(e, f, r.length);
    c < 0 || (e.preventDefault(), B(c, !0));
  }, Z = (e) => e.badge ? `${e.label}, ${e.badgeLabel ?? e.badge}` : e.label;
  return /* @__PURE__ */ S(
    "div",
    {
      ref: m,
      role: "tablist",
      "aria-label": i,
      "aria-orientation": "horizontal",
      className: a ? `${d.bar} ${a}` : d.bar,
      style: Et,
      onPointerDown: (e) => {
        e.button === 0 && (u.current.takeSwallowedClick(), u.current.down(e.pointerId, e.clientX) && e.currentTarget.setPointerCapture(e.pointerId));
      },
      onPointerMove: (e) => {
        const c = u.current;
        c.dragging ? c.move(e.pointerId, e.clientX) : c.hover(e.clientX, e.pointerType);
      },
      onPointerUp: (e) => u.current.up(e.pointerId, e.clientX),
      onPointerCancel: (e) => u.current.up(e.pointerId, null),
      onLostPointerCapture: (e) => u.current.up(e.pointerId, null),
      onPointerLeave: (e) => u.current.hover(null, e.pointerType),
      onClickCapture: (e) => {
        u.current.takeSwallowedClick() && (e.stopPropagation(), e.preventDefault());
      },
      children: [
        /* @__PURE__ */ p("div", { className: d.row, children: r.map((e, c) => /* @__PURE__ */ S(
          "button",
          {
            ref: (h) => {
              h && (g.current[c] = h);
            },
            type: "button",
            role: "tab",
            id: It(w, e.value),
            "aria-controls": St(w, e.value),
            "aria-selected": c === f,
            "aria-label": Z(e),
            tabIndex: c === f ? 0 : -1,
            className: d.tab,
            "data-selected": c === f || void 0,
            "data-badged": e.badge ? !0 : void 0,
            onClick: () => B(c, !1),
            onKeyDown: V,
            children: [
              /* @__PURE__ */ p("span", { className: d.icon, children: e.icon }),
              e.badge ? /* @__PURE__ */ p(j, { count: e.badge }) : null,
              s === "always" ? /* @__PURE__ */ p(
                "span",
                {
                  ref: (h) => {
                    M.current[c] = h;
                  },
                  className: d.label,
                  children: e.label
                }
              ) : null
            ]
          },
          e.value
        )) }),
        /* @__PURE__ */ p("div", { ref: b, className: d.lens, "aria-hidden": "true", children: /* @__PURE__ */ p("div", { className: d.row, children: r.map((e, c) => /* @__PURE__ */ S(
          "span",
          {
            ref: (h) => {
              h && (y.current[c] = h);
            },
            className: d.tab,
            "data-badged": e.badge ? !0 : void 0,
            children: [
              /* @__PURE__ */ p("span", { className: d.icon, children: e.activeIcon ?? /* @__PURE__ */ p("span", { className: d.filled, children: e.icon }) }),
              e.badge ? /* @__PURE__ */ p(j, { count: e.badge, inverted: !0 }) : null,
              s !== "none" ? /* @__PURE__ */ p(
                "span",
                {
                  ref: (h) => {
                    I.current[c] = h;
                  },
                  className: d.label,
                  children: e.label
                }
              ) : null
            ]
          },
          e.value
        )) }) }),
        /* @__PURE__ */ p("div", { className: d.measure, "aria-hidden": "true", children: r.map((e, c) => /* @__PURE__ */ p(
          "span",
          {
            ref: (h) => {
              X.current[c] = h;
            },
            className: d.label,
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
  Dt as LiquidTabBar,
  St as liquidPanelId,
  It as liquidTabId
};
