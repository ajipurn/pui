import "./liquid-tab-bar.css";
import "./pui-foundation.css";
import { jsxs as I, jsx as u } from "react/jsx-runtime";
import { g as at } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useId as ot, useRef as v, useState as F, useLayoutEffect as X } from "react";
import { c as lt } from "./chunks/control.module-Dnxrmv0v.js";
import { u as ct } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as R, T as ht } from "./chunks/spring-D7E6BJgv.js";
const k = 17.45, B = 26.2, W = 58, j = 23, q = 14, dt = (() => {
  const t = [];
  for (let r = 0; r <= 40; r++) {
    const s = 0.55 * r / 40, i = k * s;
    t.push(`${(1 - Math.exp(-i) * (1 + i)).toFixed(4)} ${(100 * r / 40).toFixed(2)}%`);
  }
  return t[40] = "1 100%", `linear(${t.join(", ")})`;
})(), N = { pad: 4, gap: 2, height: 40, slot: 44 }, U = 0.14, ut = 0.05, H = 0.45, pt = 0.55, ft = 0.14, gt = 100, mt = 4, bt = (n) => Math.min(1, Math.max(0, n));
function K(n, t) {
  const r = n.length;
  if (r === 1) return n[0];
  const s = Math.min(r - 2, Math.max(0, Math.floor(t)));
  return n[s] + (t - s) * (n[s + 1] - n[s]);
}
function D(n, t) {
  const r = n.length;
  if (r === 1) return 0;
  let s = 0;
  for (; s < r - 2 && t > n[s + 1]; ) s++;
  return s + (t - n[s]) / (n[s + 1] - n[s]);
}
function xt(n, t) {
  const r = (s) => H * (1 - 1 / (s * pt / H + 1));
  return n < 0 ? -r(-n) : n > t ? t + r(n - t) : n;
}
function M(n, t, r) {
  n.tune({ omega: r }), n.step(t);
}
class wt {
  parts = null;
  config = { selected: 0, mode: "active", reduced: !1, openWidths: [], geometry: N };
  onSelect = () => {
  };
  open = [];
  left = new R(0, { omega: k });
  right = new R(0, { omega: k });
  lean = new R(0, { omega: B });
  press = new R(0, { omega: B, eps: 0.01 });
  drag = null;
  /** After a release the trailing edge settles on a softer spring until the lens comes to rest. */
  thrown = !1;
  swallowClick = !1;
  placed = !1;
  ticker = new ht((t) => this.frame(t));
  /** Applies new props: snaps on first placement and under reduced motion, springs otherwise. */
  update(t) {
    const r = this.config;
    this.config = t;
    const s = t.openWidths.length;
    for (; this.open.length < s; ) this.open.push(new R(0, { omega: k }));
    this.open.length = s;
    const i = !this.placed || t.reduced;
    this.open.forEach((a, l) => {
      a.target = this.openTarget(l), (i || t.mode === "none") && a.snap();
    }), this.drag || (r.selected !== t.selected && this.left.target !== t.selected && (this.thrown = !1), this.left.target = this.right.target = t.selected, i && (this.left.snap(), this.right.snap())), r.selected !== t.selected && (this.lean.target = 0), t.reduced && this.lean.snap(0), this.placed = !0, this.draw(), this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  openTarget(t) {
    const { mode: r, selected: s } = this.config;
    return r === "always" || r === "active" && t === s ? 1 : 0;
  }
  layout() {
    const { pad: t, gap: r, slot: s } = this.config.geometry, i = this.open.map((p, f) => s + p.x * this.config.openWidths[f]), a = [];
    let l = t;
    for (const p of i)
      a.push(l), l += p + r;
    const c = a.map((p, f) => p + i[f]), w = a.map((p, f) => p + i[f] / 2);
    return { widths: i, lefts: a, rights: c, centers: w, barWidth: l - r + t };
  }
  frame(t) {
    const r = this.drag;
    if (r) {
      const i = this.left.target;
      M(this.left, t, i < this.left.x ? W : j), M(this.right, t, i > this.right.x ? W : j);
    } else if (this.thrown) {
      const i = this.left.target;
      M(this.left, t, i < this.left.x ? k : q), M(this.right, t, i > this.right.x ? k : q), this.left.resting && this.right.resting && (this.thrown = !1);
    } else
      M(this.left, t, k), M(this.right, t, k);
    this.lean.step(t), M(this.press, t, this.press.target > this.press.x ? B : k);
    for (const i of this.open) i.step(t);
    this.draw();
    const s = [this.left, this.right, this.lean, this.press, ...this.open];
    return !!r || s.some((i) => !i.resting);
  }
  draw() {
    const t = this.parts;
    if (!t) return;
    const { widths: r, lefts: s, rights: i, barWidth: a } = this.layout(), l = this.config.reduced;
    t.bar.style.width = `${a}px`, this.open.forEach((g, b) => {
      const E = `${r[b]}px`;
      t.tabs[b] && (t.tabs[b].style.width = E), t.copies[b] && (t.copies[b].style.width = E);
      const L = g.target === 0 ? 0 : bt((g.x - 0.9) / 0.1), S = l || g.x >= 1 ? "none" : `translateX(${(-4 * (1 - g.x)).toFixed(3)}px)`;
      for (const T of [t.labels[b], t.rowLabels[b]])
        T && (T.style.opacity = String(L), T.style.transform = S);
    });
    const c = this.lean.x, w = K(s, this.left.x + Math.min(0, c)), p = K(i, this.right.x + Math.max(0, c)), f = this.press.x, { pad: x, height: m } = this.config.geometry, _ = (g) => `${Math.round(g * 100) / 100}px`;
    t.lens.style.clipPath = `inset(${_(x + f)} ${_(a - p + f)} ${_(x + f)} ${_(w + f)} round ${_(m / 2 - f)})`;
  }
  barX(t) {
    const r = this.parts?.bar;
    return r ? t - r.getBoundingClientRect().left : 0;
  }
  /** Hover lean: mouse only, toward the hovered tab, never under reduced motion. */
  hover(t, r) {
    if (this.drag || r !== "mouse" || this.config.reduced) return;
    let s = 0;
    if (t !== null) {
      const { lefts: i, rights: a } = this.layout(), l = this.barX(t), c = i.findIndex((w, p) => l >= w && l <= a[p]);
      c >= 0 && c !== this.config.selected && (s = c > this.config.selected ? U : -U);
    }
    s !== this.lean.target && (this.lean.target = s, this.ticker.kick());
  }
  /** Starts a drag when the press lands on the selected tab. Returns whether it did. */
  down(t, r) {
    if (this.drag) return !1;
    const { lefts: s, rights: i, centers: a } = this.layout(), l = this.config.selected, c = this.barX(r);
    if (c < s[l] || c > i[l]) return !1;
    const w = (this.left.x + this.right.x) / 2;
    return this.drag = { pointer: t, from: l, offset: D(a, c) - w, startX: c, moved: !1, samples: [{ t: performance.now(), x: c }] }, this.lean.target = 0, this.config.reduced || (this.press.target = ut * this.config.geometry.height), this.ticker.kick(), !0;
  }
  move(t, r) {
    const s = this.drag;
    if (!s || s.pointer !== t) return;
    const i = this.barX(r);
    Math.abs(i - s.startX) > mt && (s.moved = !0);
    const a = performance.now();
    for (s.samples.push({ t: a, x: i }); s.samples.length > 2 && a - s.samples[0].t > 100; ) s.samples.shift();
    const { centers: l } = this.layout(), c = xt(D(l, i) - s.offset, l.length - 1);
    this.left.target = this.right.target = c, this.config.reduced && (this.left.snap(), this.right.snap()), this.ticker.kick();
  }
  /** Lands the lens where its momentum reaches; a quick flick always moves at least one tab. */
  up(t, r) {
    const s = this.drag;
    if (!s || s.pointer !== t) return;
    this.drag = null, this.press.target = 0, this.swallowClick = s.moved;
    const { centers: i } = this.layout(), a = i.length - 1, l = r === null ? s.samples[s.samples.length - 1].x : this.barX(r), c = performance.now(), p = [...s.samples.filter((b) => c - b.t <= 100), { t: c, x: l }][0], f = c - p.t > 0 ? (l - p.x) / (c - p.t) * 1e3 : 0, x = D(i, l), m = Math.min(a - 1, Math.max(0, Math.floor(x))), _ = a > 0 ? i[m + 1] - i[m] : 1;
    let g = Math.round(x - s.offset + f / _ * ft);
    g === s.from && Math.abs(f) > gt && (g += Math.sign(f)), g = Math.min(a, Math.max(0, g)), this.left.target = this.right.target = g, this.thrown = !0, this.config.reduced && (this.left.snap(), this.right.snap(), this.press.snap(0)), g !== this.config.selected && this.onSelect(g), this.ticker.kick();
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
const _t = "_bar_1xnef_9", vt = "_row_1xnef_72", yt = "_tab_1xnef_81", kt = "_icon_1xnef_123", Mt = "_filled_1xnef_140", Nt = "_labelText_1xnef_150", Tt = "_label_1xnef_150", $t = "_lens_1xnef_172", Et = "_measure_1xnef_7", Rt = "_probe_1xnef_206", It = "_badgeAnchor_1xnef_214", Lt = "_badge_1xnef_214", St = "_plus_1xnef_229", At = "_digit_1xnef_255", Ct = "_column_1xnef_261", d = {
  bar: _t,
  row: vt,
  tab: yt,
  icon: kt,
  filled: Mt,
  labelText: Nt,
  label: Tt,
  lens: $t,
  measure: Et,
  probe: Rt,
  badgeAnchor: It,
  badge: Lt,
  plus: St,
  digit: At,
  column: Ct
}, Pt = (n, t) => `${n}-tab-${t}`, Xt = (n, t) => `${n}-panel-${t}`, C = (n, t) => {
  const r = parseFloat(n);
  return Number.isFinite(r) ? r : t;
};
function Bt(n) {
  if (!n) return N;
  const t = getComputedStyle(n);
  return {
    pad: C(t.paddingLeft, N.pad),
    gap: C(t.marginLeft, N.gap),
    height: C(t.height, N.height),
    slot: C(t.width, N.slot)
  };
}
const Dt = (n, t) => n.pad === t.pad && n.gap === t.gap && n.height === t.height && n.slot === t.slot, Y = 99;
function z({ count: n, inverted: t }) {
  const r = n > Y;
  return /* @__PURE__ */ u("span", { className: d.badgeAnchor, children: /* @__PURE__ */ I("span", { className: d.badge, "data-inverted": t || void 0, "data-capped": r || void 0, "aria-hidden": "true", children: [
    [...String(r ? Y : n)].map((s, i) => /* @__PURE__ */ u("span", { className: d.digit, children: /* @__PURE__ */ u("span", { className: d.column, style: { transform: `translateY(-${+s * 10}%)`, transitionTimingFunction: dt }, children: "0123456789".split("").map((a) => /* @__PURE__ */ u("span", { children: a }, a)) }) }, i)),
    r && /* @__PURE__ */ u("span", { className: d.plus, children: "+" })
  ] }) });
}
function Ht({ tabs: n, value: t, onValueChange: r, labels: s = "active", label: i = "Sections", size: a = "lg", id: l, className: c }) {
  const w = ot(), p = l ?? w, f = ct(), x = Math.max(0, n.findIndex((e) => e.value === t)), m = v(null);
  m.current ??= new wt();
  const _ = v(null), g = v(null), b = v([]), E = v([]), L = v([]), S = v([]), T = v([]), A = v(null), [J, Q] = F(() => n.map(() => 0)), [Z, V] = F(N), P = v({ tabs: n, onValueChange: r });
  P.current = { tabs: n, onValueChange: r };
  const tt = n.map((e) => `${e.label}:${e.badge ? 1 : 0}`).join("|");
  X(() => {
    const e = T.current.slice(0, n.length), o = () => {
      const $ = e.map((y) => y ? Math.round(y.getBoundingClientRect().width) : 0);
      Q((y) => y.length === $.length && y.every((rt, it) => rt === $[it]) ? y : $);
      const G = Bt(A.current);
      V((y) => Dt(y, G) ? y : G);
    };
    o();
    const h = new ResizeObserver(o);
    for (const $ of e) $ && h.observe($);
    return A.current && h.observe(A.current), () => h.disconnect();
  }, [tt, n.length, a]);
  const et = n.map((e, o) => s === "none" ? 0 : J[o] ?? 0);
  X(() => {
    const e = m.current;
    e.parts = {
      bar: _.current,
      lens: g.current,
      tabs: b.current.slice(0, n.length),
      copies: E.current.slice(0, n.length),
      labels: L.current.slice(0, n.length),
      rowLabels: S.current.slice(0, n.length)
    }, e.onSelect = (o) => {
      const h = P.current.tabs[o];
      h && P.current.onValueChange(h.value);
    }, e.update({ selected: x, mode: s, reduced: f, openWidths: et, geometry: Z });
  }), X(() => () => m.current?.stop(), []);
  const O = (e, o) => {
    const h = n[e];
    h && (h.value !== t && r(h.value), o && b.current[e]?.focus());
  }, nt = (e) => {
    const o = at(e, x, n.length);
    o < 0 || (e.preventDefault(), O(o, !0));
  }, st = (e) => e.badge ? `${e.label}, ${e.badgeLabel ?? e.badge}` : e.label;
  return /* @__PURE__ */ I(
    "div",
    {
      ref: _,
      role: "tablist",
      "aria-label": i,
      "aria-orientation": "horizontal",
      className: [d.bar, lt[a], c].filter(Boolean).join(" "),
      "data-size": a,
      onPointerDown: (e) => {
        e.button === 0 && (m.current.takeSwallowedClick(), m.current.down(e.pointerId, e.clientX) && e.currentTarget.setPointerCapture(e.pointerId));
      },
      onPointerMove: (e) => {
        const o = m.current;
        o.dragging ? o.move(e.pointerId, e.clientX) : o.hover(e.clientX, e.pointerType);
      },
      onPointerUp: (e) => m.current.up(e.pointerId, e.clientX),
      onPointerCancel: (e) => m.current.up(e.pointerId, null),
      onLostPointerCapture: (e) => m.current.up(e.pointerId, null),
      onPointerLeave: (e) => m.current.hover(null, e.pointerType),
      onClickCapture: (e) => {
        m.current.takeSwallowedClick() && (e.stopPropagation(), e.preventDefault());
      },
      children: [
        /* @__PURE__ */ u("div", { className: d.row, children: n.map((e, o) => /* @__PURE__ */ I(
          "button",
          {
            ref: (h) => {
              h && (b.current[o] = h);
            },
            type: "button",
            role: "tab",
            id: Pt(p, e.value),
            "aria-controls": Xt(p, e.value),
            "aria-selected": o === x,
            "aria-label": st(e),
            tabIndex: o === x ? 0 : -1,
            className: d.tab,
            "data-selected": o === x || void 0,
            "data-badged": e.badge ? !0 : void 0,
            onClick: () => O(o, !1),
            onKeyDown: nt,
            children: [
              /* @__PURE__ */ u("span", { className: d.icon, children: e.icon }),
              e.badge ? /* @__PURE__ */ u(z, { count: e.badge }) : null,
              s === "always" ? /* @__PURE__ */ u(
                "span",
                {
                  ref: (h) => {
                    S.current[o] = h;
                  },
                  className: d.label,
                  children: /* @__PURE__ */ u("span", { className: d.labelText, children: e.label })
                }
              ) : null
            ]
          },
          e.value
        )) }),
        /* @__PURE__ */ u("div", { ref: g, className: d.lens, "aria-hidden": "true", children: /* @__PURE__ */ u("div", { className: d.row, children: n.map((e, o) => /* @__PURE__ */ I(
          "span",
          {
            ref: (h) => {
              h && (E.current[o] = h);
            },
            className: d.tab,
            "data-badged": e.badge ? !0 : void 0,
            children: [
              /* @__PURE__ */ u("span", { className: d.icon, children: e.activeIcon ?? /* @__PURE__ */ u("span", { className: d.filled, children: e.icon }) }),
              e.badge ? /* @__PURE__ */ u(z, { count: e.badge, inverted: !0 }) : null,
              s !== "none" ? /* @__PURE__ */ u(
                "span",
                {
                  ref: (h) => {
                    L.current[o] = h;
                  },
                  className: d.label,
                  children: /* @__PURE__ */ u("span", { className: d.labelText, children: e.label })
                }
              ) : null
            ]
          },
          e.value
        )) }) }),
        /* @__PURE__ */ I("div", { className: d.measure, "aria-hidden": "true", children: [
          /* @__PURE__ */ u("span", { ref: A, className: d.probe }),
          n.map((e, o) => /* @__PURE__ */ u(
            "span",
            {
              ref: (h) => {
                T.current[o] = h;
              },
              className: d.label,
              "data-badged": e.badge ? !0 : void 0,
              children: /* @__PURE__ */ u("span", { className: d.labelText, children: e.label })
            },
            e.value
          ))
        ] })
      ]
    }
  );
}
export {
  Ht as LiquidTabBar,
  Xt as liquidPanelId,
  Pt as liquidTabId
};
