import "./liquid-tab-bar.css";
import { jsxs as S, jsx as p } from "react/jsx-runtime";
import { useId as nt, useRef as _, useState as st, useLayoutEffect as P } from "react";
import { u as rt } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { S as R, T as it } from "./chunks/spring-D7E6BJgv.js";
const v = 17.45, L = 26.2, D = 58, O = 23, q = 14, ot = (() => {
  const t = [];
  for (let s = 0; s <= 40; s++) {
    const n = 0.55 * s / 40, i = v * n;
    t.push(`${(1 - Math.exp(-i) * (1 + i)).toFixed(4)} ${(100 * s / 40).toFixed(2)}%`);
  }
  return t[40] = "1 100%", `linear(${t.join(", ")})`;
})(), N = 4, T = 2, K = 40, U = 44, G = 0.14, at = 2, W = 0.45, lt = 0.55, ct = 0.14, ht = 100, dt = 4, ut = (r) => Math.min(1, Math.max(0, r));
function H(r, t) {
  const s = r.length;
  if (s === 1) return r[0];
  const n = Math.min(s - 2, Math.max(0, Math.floor(t)));
  return r[n] + (t - n) * (r[n + 1] - r[n]);
}
function C(r, t) {
  const s = r.length;
  if (s === 1) return 0;
  let n = 0;
  for (; n < s - 2 && t > r[n + 1]; ) n++;
  return n + (t - r[n]) / (r[n + 1] - r[n]);
}
function pt(r, t) {
  const s = (n) => W * (1 - 1 / (n * lt / W + 1));
  return r < 0 ? -s(-r) : r > t ? t + s(r - t) : r;
}
function k(r, t, s) {
  r.tune({ omega: s }), r.step(t);
}
class ft {
  parts = null;
  config = { selected: 0, mode: "active", reduced: !1, openWidths: [] };
  onSelect = () => {
  };
  open = [];
  left = new R(0, { omega: v });
  right = new R(0, { omega: v });
  lean = new R(0, { omega: L });
  press = new R(0, { omega: L, eps: 0.01 });
  drag = null;
  /** After a release the trailing edge settles on a softer spring until the lens comes to rest. */
  thrown = !1;
  swallowClick = !1;
  placed = !1;
  ticker = new it((t) => this.frame(t));
  /** Applies new props: snaps on first placement and under reduced motion, springs otherwise. */
  update(t) {
    const s = this.config;
    this.config = t;
    const n = t.openWidths.length;
    for (; this.open.length < n; ) this.open.push(new R(0, { omega: v }));
    this.open.length = n;
    const i = !this.placed || t.reduced;
    this.open.forEach((h, a) => {
      h.target = this.openTarget(a), (i || t.mode === "none") && h.snap();
    }), this.drag || (s.selected !== t.selected && this.left.target !== t.selected && (this.thrown = !1), this.left.target = this.right.target = t.selected, i && (this.left.snap(), this.right.snap())), s.selected !== t.selected && (this.lean.target = 0), t.reduced && this.lean.snap(0), this.placed = !0, this.draw(), this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  openTarget(t) {
    const { mode: s, selected: n } = this.config;
    return s === "always" || s === "active" && t === n ? 1 : 0;
  }
  layout() {
    const t = this.open.map((a, l) => U + a.x * this.config.openWidths[l]), s = [];
    let n = N;
    for (const a of t)
      s.push(n), n += a + T;
    const i = s.map((a, l) => a + t[l]), h = s.map((a, l) => a + t[l] / 2);
    return { widths: t, lefts: s, rights: i, centers: h, barWidth: n - T + N };
  }
  frame(t) {
    const s = this.drag;
    if (s) {
      const i = this.left.target;
      k(this.left, t, i < this.left.x ? D : O), k(this.right, t, i > this.right.x ? D : O);
    } else if (this.thrown) {
      const i = this.left.target;
      k(this.left, t, i < this.left.x ? v : q), k(this.right, t, i > this.right.x ? v : q), this.left.resting && this.right.resting && (this.thrown = !1);
    } else
      k(this.left, t, v), k(this.right, t, v);
    this.lean.step(t), k(this.press, t, this.press.target > this.press.x ? L : v);
    for (const i of this.open) i.step(t);
    this.draw();
    const n = [this.left, this.right, this.lean, this.press, ...this.open];
    return !!s || n.some((i) => !i.resting);
  }
  draw() {
    const t = this.parts;
    if (!t) return;
    const { widths: s, lefts: n, rights: i, barWidth: h } = this.layout(), a = this.config.reduced;
    t.bar.style.width = `${h}px`, this.open.forEach((m, b) => {
      const g = `${s[b]}px`;
      t.tabs[b] && (t.tabs[b].style.width = g), t.copies[b] && (t.copies[b].style.width = g);
      const y = m.target === 0 ? 0 : ut((m.x - 0.9) / 0.1), E = a || m.x >= 1 ? "none" : `translateX(${(-4 * (1 - m.x)).toFixed(3)}px)`;
      for (const M of [t.labels[b], t.rowLabels[b]])
        M && (M.style.opacity = String(y), M.style.transform = E);
    });
    const l = this.lean.x, w = H(n, this.left.x + Math.min(0, l)), x = H(i, this.right.x + Math.max(0, l)), f = this.press.x, d = (m) => `${Math.round(m * 100) / 100}px`;
    t.lens.style.clipPath = `inset(${d(N + f)} ${d(h - x + f)} ${d(N + f)} ${d(w + f)} round ${d(K / 2 - f)})`;
  }
  barX(t) {
    const s = this.parts?.bar;
    return s ? t - s.getBoundingClientRect().left : 0;
  }
  /** Hover lean: mouse only, toward the hovered tab, never under reduced motion. */
  hover(t, s) {
    if (this.drag || s !== "mouse" || this.config.reduced) return;
    let n = 0;
    if (t !== null) {
      const { lefts: i, rights: h } = this.layout(), a = this.barX(t), l = i.findIndex((w, x) => a >= w && a <= h[x]);
      l >= 0 && l !== this.config.selected && (n = l > this.config.selected ? G : -G);
    }
    n !== this.lean.target && (this.lean.target = n, this.ticker.kick());
  }
  /** Starts a drag when the press lands on the selected tab. Returns whether it did. */
  down(t, s) {
    if (this.drag) return !1;
    const { lefts: n, rights: i, centers: h } = this.layout(), a = this.config.selected, l = this.barX(s);
    if (l < n[a] || l > i[a]) return !1;
    const w = (this.left.x + this.right.x) / 2;
    return this.drag = { pointer: t, from: a, offset: C(h, l) - w, startX: l, moved: !1, samples: [{ t: performance.now(), x: l }] }, this.lean.target = 0, this.config.reduced || (this.press.target = at), this.ticker.kick(), !0;
  }
  move(t, s) {
    const n = this.drag;
    if (!n || n.pointer !== t) return;
    const i = this.barX(s);
    Math.abs(i - n.startX) > dt && (n.moved = !0);
    const h = performance.now();
    for (n.samples.push({ t: h, x: i }); n.samples.length > 2 && h - n.samples[0].t > 100; ) n.samples.shift();
    const { centers: a } = this.layout(), l = pt(C(a, i) - n.offset, a.length - 1);
    this.left.target = this.right.target = l, this.config.reduced && (this.left.snap(), this.right.snap()), this.ticker.kick();
  }
  /** Lands the lens where its momentum reaches; a quick flick always moves at least one tab. */
  up(t, s) {
    const n = this.drag;
    if (!n || n.pointer !== t) return;
    this.drag = null, this.press.target = 0, this.swallowClick = n.moved;
    const { centers: i } = this.layout(), h = i.length - 1, a = s === null ? n.samples[n.samples.length - 1].x : this.barX(s), l = performance.now(), x = [...n.samples.filter((y) => l - y.t <= 100), { t: l, x: a }][0], f = l - x.t > 0 ? (a - x.x) / (l - x.t) * 1e3 : 0, d = C(i, a), m = Math.min(h - 1, Math.max(0, Math.floor(d))), b = h > 0 ? i[m + 1] - i[m] : 1;
    let g = Math.round(d - n.offset + f / b * ct);
    g === n.from && Math.abs(f) > ht && (g += Math.sign(f)), g = Math.min(h, Math.max(0, g)), this.left.target = this.right.target = g, this.thrown = !0, this.config.reduced && (this.left.snap(), this.right.snap(), this.press.snap(0)), g !== this.config.selected && this.onSelect(g), this.ticker.kick();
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
const gt = "_bar_o95eo_5", mt = "_row_o95eo_40", bt = "_tab_o95eo_49", wt = "_icon_o95eo_91", xt = "_filled_o95eo_108", _t = "_label_o95eo_116", vt = "_lens_o95eo_128", kt = "_measure_o95eo_141", yt = "_badgeAnchor_o95eo_159", Mt = "_badge_o95eo_159", $t = "_plus_o95eo_174", At = "_digit_o95eo_200", Rt = "_column_o95eo_206", u = {
  bar: gt,
  row: mt,
  tab: bt,
  icon: wt,
  filled: xt,
  label: _t,
  lens: vt,
  measure: kt,
  badgeAnchor: yt,
  badge: Mt,
  plus: $t,
  digit: At,
  column: Rt
}, Nt = (r, t) => `${r}-tab-${t}`, Et = (r, t) => `${r}-panel-${t}`, St = { "--liquid-pad": `${N}px`, "--liquid-gap": `${T}px`, "--liquid-height": `${K}px`, "--liquid-slot": `${U}px` }, F = 99;
function j({ count: r, inverted: t }) {
  const s = r > F;
  return /* @__PURE__ */ p("span", { className: u.badgeAnchor, children: /* @__PURE__ */ S("span", { className: u.badge, "data-inverted": t || void 0, "data-capped": s || void 0, "aria-hidden": "true", children: [
    [...String(s ? F : r)].map((n, i) => /* @__PURE__ */ p("span", { className: u.digit, children: /* @__PURE__ */ p("span", { className: u.column, style: { transform: `translateY(-${+n * 10}%)`, transitionTimingFunction: ot }, children: "0123456789".split("").map((h) => /* @__PURE__ */ p("span", { children: h }, h)) }) }, i)),
    s && /* @__PURE__ */ p("span", { className: u.plus, children: "+" })
  ] }) });
}
function Tt({ tabs: r, value: t, onValueChange: s, labels: n = "active", label: i = "Sections", id: h, className: a }) {
  const l = nt(), w = h ?? l, x = rt(), f = Math.max(0, r.findIndex((e) => e.value === t)), d = _(null);
  d.current ??= new ft();
  const m = _(null), b = _(null), g = _([]), y = _([]), E = _([]), M = _([]), X = _([]), [z, J] = st(() => r.map(() => 0)), I = _({ tabs: r, onValueChange: s });
  I.current = { tabs: r, onValueChange: s };
  const Y = r.map((e) => `${e.label}:${e.badge ? 1 : 0}`).join("|");
  P(() => {
    const e = X.current.slice(0, r.length), o = () => {
      const $ = e.map((A) => A ? Math.round(A.getBoundingClientRect().width + 10) : 0);
      J((A) => A.length === $.length && A.every((tt, et) => tt === $[et]) ? A : $);
    };
    o();
    const c = new ResizeObserver(o);
    for (const $ of e) $ && c.observe($);
    return () => c.disconnect();
  }, [Y, r.length]);
  const Q = r.map((e, o) => n === "none" ? 0 : z[o] ?? 0);
  P(() => {
    const e = d.current;
    e.parts = {
      bar: m.current,
      lens: b.current,
      tabs: g.current.slice(0, r.length),
      copies: y.current.slice(0, r.length),
      labels: E.current.slice(0, r.length),
      rowLabels: M.current.slice(0, r.length)
    }, e.onSelect = (o) => {
      const c = I.current.tabs[o];
      c && I.current.onValueChange(c.value);
    }, e.update({ selected: f, mode: n, reduced: x, openWidths: Q });
  }), P(() => () => d.current?.stop(), []);
  const B = (e, o) => {
    const c = r[e];
    c && (c.value !== t && s(c.value), o && g.current[e]?.focus());
  }, V = (e) => {
    const o = r.length, c = e.key === "ArrowRight" ? (f + 1) % o : e.key === "ArrowLeft" ? (f - 1 + o) % o : e.key === "Home" ? 0 : e.key === "End" ? o - 1 : -1;
    c < 0 || (e.preventDefault(), B(c, !0));
  }, Z = (e) => e.badge ? `${e.label}, ${e.badgeLabel ?? e.badge}` : e.label;
  return /* @__PURE__ */ S(
    "div",
    {
      ref: m,
      role: "tablist",
      "aria-label": i,
      "aria-orientation": "horizontal",
      className: a ? `${u.bar} ${a}` : u.bar,
      style: St,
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
        /* @__PURE__ */ p("div", { className: u.row, children: r.map((e, o) => /* @__PURE__ */ S(
          "button",
          {
            ref: (c) => {
              c && (g.current[o] = c);
            },
            type: "button",
            role: "tab",
            id: Nt(w, e.value),
            "aria-controls": Et(w, e.value),
            "aria-selected": o === f,
            "aria-label": Z(e),
            tabIndex: o === f ? 0 : -1,
            className: u.tab,
            "data-selected": o === f || void 0,
            "data-badged": e.badge ? !0 : void 0,
            onClick: () => B(o, !1),
            onKeyDown: V,
            children: [
              /* @__PURE__ */ p("span", { className: u.icon, children: e.icon }),
              e.badge ? /* @__PURE__ */ p(j, { count: e.badge }) : null,
              n === "always" ? /* @__PURE__ */ p(
                "span",
                {
                  ref: (c) => {
                    M.current[o] = c;
                  },
                  className: u.label,
                  children: e.label
                }
              ) : null
            ]
          },
          e.value
        )) }),
        /* @__PURE__ */ p("div", { ref: b, className: u.lens, "aria-hidden": "true", children: /* @__PURE__ */ p("div", { className: u.row, children: r.map((e, o) => /* @__PURE__ */ S(
          "span",
          {
            ref: (c) => {
              c && (y.current[o] = c);
            },
            className: u.tab,
            "data-badged": e.badge ? !0 : void 0,
            children: [
              /* @__PURE__ */ p("span", { className: u.icon, children: e.activeIcon ?? /* @__PURE__ */ p("span", { className: u.filled, children: e.icon }) }),
              e.badge ? /* @__PURE__ */ p(j, { count: e.badge, inverted: !0 }) : null,
              n !== "none" ? /* @__PURE__ */ p(
                "span",
                {
                  ref: (c) => {
                    E.current[o] = c;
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
            ref: (c) => {
              X.current[o] = c;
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
  Tt as LiquidTabBar,
  Et as liquidPanelId,
  Nt as liquidTabId
};
