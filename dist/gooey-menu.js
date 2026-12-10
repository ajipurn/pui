import "./gooey-menu.css";
import { jsxs as M, jsx as h } from "react/jsx-runtime";
import { useState as it, useEffect as at, useId as dt, useRef as m, useLayoutEffect as F } from "react";
const tt = 1 / 240, T = { omega: 11.4, zeta: 0.68 }, et = { omega: 16.4, zeta: 1 }, j = { omega: 22.4, zeta: 0.8 }, q = { omega: 10.5, zeta: 0.66 }, rt = { omega: 14.8, zeta: 0.75 };
(() => {
  const o = [];
  for (let t = 0; t <= 40; t++) {
    const r = 17.45 * (0.55 * t / 40);
    o.push(`${(1 - Math.exp(-r) * (1 + r)).toFixed(4)} ${(100 * t / 40).toFixed(2)}%`);
  }
  return o[40] = "1 100%", `linear(${o.join(", ")})`;
})();
const nt = "cubic-bezier(0.16, 1, 0.3, 1)";
class A {
  constructor(t, r, s = 5e-4) {
    this.x = t, this.eps = s, this.target = t, this.config = r;
  }
  x;
  eps;
  v = 0;
  target;
  config;
  set(t, r) {
    this.target = t, this.config = r;
  }
  snap(t = this.target) {
    this.x = this.target = t, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(t) {
    const { omega: r, zeta: s } = this.config, i = r * r, c = 2 * s * r;
    for (let l = Math.min(t, 0.064); l > 1e-9; l -= tt) {
      const f = Math.min(tt, l);
      this.v += (-i * (this.x - this.target) - c * this.v) * f, this.x += this.v * f;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class pt {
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
    const r = Math.max(0, (t - this.last) / 1e3);
    this.last = t, this.raf = 0, this.frame(r, t) && (this.raf = requestAnimationFrame(this.run));
  };
}
const st = "(prefers-reduced-motion: reduce)";
function gt() {
  const [o, t] = it(() => typeof matchMedia == "function" && matchMedia(st).matches);
  return at(() => {
    const r = matchMedia(st), s = () => t(r.matches);
    return s(), r.addEventListener("change", s), () => r.removeEventListener("change", s);
  }, []), o;
}
const mt = 40, wt = 26, ot = 0.7, vt = 1.12, bt = 0.9, yt = 0.92, Et = { up: ["Y", -1], down: ["Y", 1], left: ["X", -1], right: ["X", 1] };
class _t {
  parts = null;
  offsets = [];
  direction = "up";
  travel = [];
  grow = [];
  swell = [];
  dip = new A(1, q);
  turn = new A(0, rt, 0.01);
  queue = [];
  /** Springs started part-way through the current frame, with the time they started. */
  late = /* @__PURE__ */ new Map();
  open = !1;
  placed = !1;
  ticker = new pt((t, r) => this.frame(t, r));
  /** Sizes the spring set to the items and lays them at rest, open or closed. */
  layout(t, r, s) {
    for (this.offsets = t, this.direction = r, this.placed || (this.open = s), this.placed = !0; this.travel.length < t.length; )
      this.travel.push(new A(s ? 1 : 0, T)), this.grow.push(new A(s ? 1 : ot, T)), this.swell.push(new A(1, j));
    this.travel.length = this.grow.length = this.swell.length = t.length, this.draw();
  }
  stop() {
    this.ticker.stop();
  }
  /** Opens with a staggered bounce or closes last-first, critically damped; reduced motion holds bubbles in place. */
  setOpen(t, r) {
    if (t === this.open) return;
    this.open = t, this.queue = [];
    const s = this.travel.length, i = performance.now();
    if (this.turn.set(t ? 45 : 0, rt), r) {
      this.turn.snap(), this.travel.forEach((c, l) => {
        c.snap(1), this.grow[l].snap(1);
      }), this.draw();
      return;
    }
    this.travel.forEach((c, l) => {
      const f = i + (t ? l * mt : (s - 1 - l) * wt);
      this.queue.push({
        at: f,
        run: () => {
          c.set(t ? 1 : 0, t ? T : et), this.grow[l].set(t ? 1 : ot, t ? T : et), this.late.set(c, f), this.late.set(this.grow[l], f);
        }
      });
    }), this.flush(i), this.late.clear(), this.ticker.kick();
  }
  /** Swell for hover or focus, dip for press; letting go settles with a slow bounce. */
  setSwell(t, r) {
    const s = this.swell[t];
    s && (s.set(r === "swell" ? vt : r === "dip" ? bt : 1, r === "rest" ? q : j), this.ticker.kick());
  }
  setTriggerDip(t) {
    this.dip.set(t ? yt : 1, t ? j : q), this.ticker.kick();
  }
  flush(t) {
    this.queue = this.queue.filter((r) => r.at > t ? !0 : (r.run(), !1));
  }
  frame(t, r) {
    this.flush(r);
    const s = [this.dip, this.turn, ...this.travel, ...this.grow, ...this.swell];
    for (const i of s) i.step(this.late.has(i) ? Math.min(t, Math.max(0, (r - this.late.get(i)) / 1e3)) : t);
    return this.late.clear(), this.draw(), this.queue.length > 0 || s.some((i) => !i.resting);
  }
  draw() {
    const t = this.parts;
    if (!t) return;
    const [r, s] = Et[this.direction], i = (f) => Math.abs(f - 1) < 1e-4 ? "" : ` scale(${f.toFixed(4)})`;
    this.travel.forEach((f, u) => {
      const b = f.x * this.offsets[u] * s, x = Math.abs(b) < 1e-3 ? "" : `translate${r}(${b.toFixed(2)}px)`, $ = this.grow[u].x;
      t.blobs[u] && (t.blobs[u].style.transform = `${x}${i($ * this.swell[u].x)}`.trim() || "none"), t.items[u] && (t.items[u].style.transform = `${x}${i($)}`.trim() || "none");
    });
    const c = this.dip.x;
    t.main.style.transform = i(c).trim() || "none";
    const l = this.turn.x;
    t.icon.style.transform = `${Math.abs(l) < 1e-3 ? "" : `rotate(${l.toFixed(2)}deg)`}${i(c)}`.trim() || "none";
  }
}
const xt = "_root_1whvn_5", kt = "_defs_1whvn_36", Dt = "_goo_1whvn_44", At = "_blob_1whvn_54", Mt = "_menu_1whvn_73", $t = "_item_1whvn_80", St = "_icon_1whvn_107", Lt = "_label_1whvn_120", It = "_trigger_1whvn_157", Pt = "_triggerIcon_1whvn_180", g = {
  root: xt,
  defs: kt,
  goo: Dt,
  blob: At,
  menu: Mt,
  item: $t,
  icon: St,
  label: Lt,
  trigger: It,
  triggerIcon: Pt
}, Tt = /* @__PURE__ */ M("svg", { xmlns: "http://www.w3.org/2000/svg", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ h("path", { d: "M5 12h14" }),
  /* @__PURE__ */ h("path", { d: "M12 5v14" })
] }), Ot = {
  up: { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 },
  down: { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 },
  left: { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 },
  right: { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
};
function B(o, t, r) {
  const s = getComputedStyle(o), i = Object.fromEntries(Object.keys(t).map((c) => [c, s.getPropertyValue(c)]));
  for (const c of o.getAnimations()) c.cancel();
  Object.assign(o.style, t), o.animate([i, t], { ...r, fill: "backwards" });
}
function Nt({
  items: o,
  open: t,
  defaultOpen: r = !1,
  onOpenChange: s,
  direction: i = "up",
  labelSide: c = "start",
  label: l = "Create",
  icon: f,
  size: u = 56,
  gap: b = 14,
  className: x,
  style: $
}) {
  const X = dt(), v = gt(), [ct, lt] = it(r), a = t ?? ct, w = m(null);
  w.current ??= new _t();
  const K = m(null), O = m(null), z = m(null), H = m(null), R = m([]), y = m([]), W = m([]), k = m(null), d = m({ hover: -1, press: -1, focus: -1 }), Y = m(!1), S = i === "up" || i === "down", L = Math.round(u * 0.8), C = o.map((e, n) => u / 2 + b + L / 2 + n * (L + b)), ut = (C[C.length - 1] ?? u / 2) + L / 2 + b, V = `goo-${X}`, J = `menu-${X}`, E = (e) => {
    e !== a && (t === void 0 && lt(e), s?.(e));
  };
  F(() => {
    const e = w.current;
    e.parts = { blobs: R.current.slice(0, o.length), main: H.current, items: y.current.slice(0, o.length), icon: z.current }, e.layout(C, i, a);
  }), F(() => () => w.current?.stop(), []), F(() => {
    const e = w.current, n = !Y.current;
    Y.current = !0, e.setOpen(a, v);
    const p = c === "end" ? "-6px" : "6px";
    y.current.slice(0, o.length).forEach((G, D) => {
      const I = W.current[D], P = R.current[D], Q = { opacity: a ? "1" : "0" }, Z = { opacity: a ? "1" : "0", transform: a ? "none" : `translateX(${p})` };
      if (n) {
        Object.assign(G.style, Q), I && S && Object.assign(I.style, Z), P && (P.style.opacity = v && !a ? "0" : "1");
        return;
      }
      const U = v ? 0 : D * 40;
      B(G, Q, a ? { duration: 140, delay: 140 + U, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" }), I && S && B(I, Z, a ? { duration: 200, delay: 160 + U, easing: nt } : { duration: 80, delay: 0, easing: nt }), P && B(P, { opacity: v && !a ? "0" : "1" }, a ? { duration: 140, delay: v ? 0 : 140 + U, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" });
    }), a && k.current !== null && (y.current[k.current]?.focus(), k.current = null), a || (d.current = { hover: -1, press: -1, focus: -1 }, o.forEach((G, D) => e.setSwell(D, "rest")));
  }, [a, v]), at(() => {
    if (!a) return;
    const e = (n) => {
      K.current?.contains(n.target) || E(!1);
    };
    return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
  });
  const _ = (e) => {
    const n = d.current;
    w.current.setSwell(e, n.press === e ? "dip" : n.hover === e || n.focus === e ? "swell" : "rest");
  }, N = (e) => y.current[(e + o.length) % o.length]?.focus(), ht = () => y.current.findIndex((e) => e === document.activeElement), ft = (e) => {
    const n = Ot[i][e.key];
    n ? (e.preventDefault(), N(ht() + n)) : e.key === "Home" || e.key === "End" ? (e.preventDefault(), N(e.key === "Home" ? 0 : o.length - 1)) : e.key === "Escape" ? (e.preventDefault(), E(!1), O.current?.focus()) : e.key === "Tab" && E(!1);
  };
  return /* @__PURE__ */ M(
    "div",
    {
      ref: K,
      className: x ? `${g.root} ${x}` : g.root,
      style: { "--goo-size": `${u}px`, "--goo-item": `${L}px`, "--goo-reach": `${ut}px`, ...$ },
      "data-direction": i,
      "data-open": a || void 0,
      children: [
        /* @__PURE__ */ h("svg", { className: g.defs, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ M("filter", { id: V, colorInterpolationFilters: "sRGB", children: [
          /* @__PURE__ */ h("feGaussianBlur", { in: "SourceGraphic", stdDeviation: u / 7, result: "blur" }),
          /* @__PURE__ */ h("feColorMatrix", { in: "blur", mode: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9", result: "goo" }),
          /* @__PURE__ */ h("feComposite", { in: "SourceGraphic", in2: "goo", operator: "atop", result: "shape" }),
          /* @__PURE__ */ h("feDropShadow", { in: "shape", dx: "0", dy: u / 9, stdDeviation: u / 7, floodColor: "#000", floodOpacity: ".16" })
        ] }) }),
        /* @__PURE__ */ M("div", { className: g.goo, style: v ? void 0 : { filter: `url(#${V})` }, "aria-hidden": "true", children: [
          o.map((e, n) => /* @__PURE__ */ h(
            "span",
            {
              ref: (p) => {
                p && (R.current[n] = p);
              },
              className: g.blob,
              "data-item": ""
            },
            e.label
          )),
          /* @__PURE__ */ h("span", { ref: H, className: g.blob })
        ] }),
        /* @__PURE__ */ h("div", { id: J, role: "menu", "aria-label": l, "aria-orientation": S ? "vertical" : "horizontal", className: g.menu, inert: !a, onKeyDown: ft, children: o.map((e, n) => /* @__PURE__ */ M(
          "button",
          {
            ref: (p) => {
              p && (y.current[n] = p);
            },
            type: "button",
            role: "menuitem",
            tabIndex: -1,
            disabled: e.disabled,
            className: g.item,
            onPointerEnter: (p) => {
              p.pointerType === "mouse" && (d.current.hover = n, _(n));
            },
            onPointerLeave: () => {
              d.current.hover === n && (d.current.hover = -1), d.current.press === n && (d.current.press = -1), _(n);
            },
            onPointerDown: () => {
              d.current.press = n, _(n);
            },
            onPointerUp: () => {
              d.current.press === n && (d.current.press = -1), _(n);
            },
            onFocus: () => {
              d.current.focus = n, _(n);
            },
            onBlur: () => {
              d.current.focus === n && (d.current.focus = -1), _(n);
            },
            onClick: () => {
              e.onSelect?.(), E(!1), O.current?.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ h("span", { className: g.icon, "aria-hidden": "true", children: e.icon }),
              /* @__PURE__ */ h(
                "span",
                {
                  ref: (p) => {
                    p && (W.current[n] = p);
                  },
                  className: g.label,
                  "data-side": S ? c : void 0,
                  children: e.label
                }
              )
            ]
          },
          e.label
        )) }),
        /* @__PURE__ */ h(
          "button",
          {
            ref: O,
            type: "button",
            className: g.trigger,
            "aria-label": l,
            "aria-haspopup": "menu",
            "aria-expanded": a,
            "aria-controls": J,
            onPointerDown: () => w.current.setTriggerDip(!0),
            onPointerUp: () => w.current.setTriggerDip(!1),
            onPointerLeave: () => w.current.setTriggerDip(!1),
            onPointerCancel: () => w.current.setTriggerDip(!1),
            onClick: (e) => {
              !a && e.detail === 0 && (k.current = 0), E(!a);
            },
            onKeyDown: (e) => {
              if (!(e.key !== "ArrowUp" && e.key !== "ArrowDown")) {
                if (e.preventDefault(), a) return N(0);
                k.current = 0, E(!0);
              }
            },
            children: /* @__PURE__ */ h("span", { ref: z, className: g.triggerIcon, "aria-hidden": "true", children: f ?? Tt })
          }
        )
      ]
    }
  );
}
export {
  Nt as GooeyMenu
};
