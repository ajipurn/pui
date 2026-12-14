import "./gooey-menu.css";
import "./pui-foundation.css";
import { jsxs as j, jsx as h } from "react/jsx-runtime";
import { isComposing as he, isTypeaheadKey as fe } from "@ui-sdk/core";
import { u as pe } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as de } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as ge, useState as me, useRef as g, useLayoutEffect as F } from "react";
import { u as we } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S, T as ye } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const C = { omega: 11.4, zeta: 0.68 }, re = { omega: 16.4, zeta: 1 }, q = { omega: 22.4, zeta: 0.8 }, B = { omega: 10.5, zeta: 0.66 }, ne = { omega: 14.8, zeta: 0.75 };
(() => {
  const s = [];
  for (let t = 0; t <= 40; t++) {
    const n = 17.45 * (0.55 * t / 40);
    s.push(`${(1 - Math.exp(-n) * (1 + n)).toFixed(4)} ${(100 * t / 40).toFixed(2)}%`);
  }
  return s[40] = "1 100%", `linear(${s.join(", ")})`;
})();
const se = "cubic-bezier(0.16, 1, 0.3, 1)", be = 40, ve = 26, oe = 0.7, _e = 1.12, Ee = 0.9, ke = 0.92;
function $(s, t, n) {
  s.target = t, s.tune(n);
}
const xe = { up: ["Y", -1], down: ["Y", 1], left: ["X", -1], right: ["X", 1] };
class De {
  parts = null;
  offsets = [];
  direction = "up";
  travel = [];
  grow = [];
  swell = [];
  dip = new S(1, { ...B, eps: 5e-4 });
  turn = new S(0, { ...ne, eps: 0.01 });
  queue = [];
  /** Springs started part-way through the current frame, with the time they started. */
  late = /* @__PURE__ */ new Map();
  open = !1;
  placed = !1;
  ticker = new ye((t, n) => this.frame(t, n));
  /** Sizes the spring set to the items and lays them at rest, open or closed. */
  layout(t, n, a) {
    for (this.offsets = t, this.direction = n, this.placed || (this.open = a), this.placed = !0; this.travel.length < t.length; )
      this.travel.push(new S(a ? 1 : 0, { ...C, eps: 5e-4 })), this.grow.push(new S(a ? 1 : oe, { ...C, eps: 5e-4 })), this.swell.push(new S(1, { ...q, eps: 5e-4 }));
    this.travel.length = this.grow.length = this.swell.length = t.length, this.draw();
  }
  stop() {
    this.ticker.stop();
  }
  /** Opens with a staggered bounce or closes last-first, critically damped; reduced motion holds bubbles in place. */
  setOpen(t, n) {
    if (t === this.open) return;
    this.open = t, this.queue = [];
    const a = this.travel.length, i = performance.now();
    if ($(this.turn, t ? 45 : 0, ne), n) {
      this.turn.snap(), this.travel.forEach((c, p) => {
        c.snap(1), this.grow[p].snap(1);
      }), this.draw();
      return;
    }
    this.travel.forEach((c, p) => {
      const m = i + (t ? p * be : (a - 1 - p) * ve);
      this.queue.push({
        at: m,
        run: () => {
          $(c, t ? 1 : 0, t ? C : re), $(this.grow[p], t ? 1 : oe, t ? C : re), this.late.set(c, m), this.late.set(this.grow[p], m);
        }
      });
    }), this.flush(i), this.late.clear(), this.ticker.kick();
  }
  /** Swell for hover or focus, dip for press; letting go settles with a slow bounce. */
  setSwell(t, n) {
    const a = this.swell[t];
    a && ($(a, n === "swell" ? _e : n === "dip" ? Ee : 1, n === "rest" ? B : q), this.ticker.kick());
  }
  setTriggerDip(t) {
    $(this.dip, t ? ke : 1, t ? q : B), this.ticker.kick();
  }
  flush(t) {
    this.queue = this.queue.filter((n) => n.at > t ? !0 : (n.run(), !1));
  }
  frame(t, n) {
    this.flush(n);
    const a = [this.dip, this.turn, ...this.travel, ...this.grow, ...this.swell];
    for (const i of a) i.step(this.late.has(i) ? Math.min(t, Math.max(0, (n - this.late.get(i)) / 1e3)) : t);
    return this.late.clear(), this.draw(), this.queue.length > 0 || a.some((i) => !i.resting);
  }
  draw() {
    const t = this.parts;
    if (!t) return;
    const [n, a] = xe[this.direction], i = (m) => Math.abs(m - 1) < 1e-4 ? "" : ` scale(${m.toFixed(4)})`;
    this.travel.forEach((m, l) => {
      const b = m.x * this.offsets[l] * a, k = Math.abs(b) < 1e-3 ? "" : `translate${n}(${b.toFixed(2)}px)`, T = this.grow[l].x;
      t.blobs[l] && (t.blobs[l].style.transform = `${k}${i(T * this.swell[l].x)}`.trim() || "none"), t.items[l] && (t.items[l].style.transform = `${k}${i(T)}`.trim() || "none");
    });
    const c = this.dip.x;
    t.main.style.transform = i(c).trim() || "none";
    const p = this.turn.x;
    t.icon.style.transform = `${Math.abs(p) < 1e-3 ? "" : `rotate(${p.toFixed(2)}deg)`}${i(c)}`.trim() || "none";
  }
}
const Ae = "_root_1juyy_5", Se = "_defs_1juyy_16", $e = "_goo_1juyy_24", je = "_blob_1juyy_34", Te = "_menu_1juyy_57", Ie = "_item_1juyy_64", Pe = "_icon_1juyy_91", Oe = "_label_1juyy_105", Le = "_trigger_1juyy_146", Me = "_triggerIcon_1juyy_170", d = {
  root: Ae,
  defs: Se,
  goo: $e,
  blob: je,
  menu: Te,
  item: Ie,
  icon: Pe,
  label: Oe,
  trigger: Le,
  triggerIcon: Me
}, Re = /* @__PURE__ */ j("svg", { xmlns: "http://www.w3.org/2000/svg", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "var(--pui-icon-stroke, 2)", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ h("path", { d: "M5 12h14" }),
  /* @__PURE__ */ h("path", { d: "M12 5v14" })
] }), Ce = {
  up: { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 },
  down: { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 },
  left: { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 },
  right: { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
};
function K(s, t, n) {
  const a = getComputedStyle(s), i = Object.fromEntries(Object.keys(t).map((c) => [c, a.getPropertyValue(c)]));
  for (const c of s.getAnimations()) c.cancel();
  Object.assign(s.style, t), s.animate([i, t], { ...n, fill: "backwards" });
}
function ze({
  items: s,
  open: t,
  defaultOpen: n = !1,
  onOpenChange: a,
  direction: i = "up",
  labelSide: c = "start",
  label: p = "Create",
  icon: m,
  size: l = 56,
  gap: b = 14,
  className: k,
  style: T
}) {
  const X = ge(), y = we(), [ie, ae] = me(n), o = t ?? ie, w = g(null);
  w.current ??= new De();
  const z = g(null), I = g(null), H = g(null), W = g(null), N = g([]), v = g([]), Y = g([]), x = g(null), f = g({ hover: -1, press: -1, focus: -1 }), V = g(!1), P = i === "up" || i === "down", O = Math.round(l * 0.8), G = s.map((e, r) => l / 2 + b + O / 2 + r * (O + b)), ce = (G[G.length - 1] ?? l / 2) + O / 2 + b, J = `goo-${X}`, Q = `menu-${X}`, _ = (e) => {
    e !== o && (t === void 0 && ae(e), a?.(e));
  };
  F(() => {
    const e = w.current;
    e.parts = { blobs: N.current.slice(0, s.length), main: W.current, items: v.current.slice(0, s.length), icon: H.current }, e.layout(G, i, o);
  }), F(() => () => w.current?.stop(), []), F(() => {
    const e = w.current, r = !V.current;
    V.current = !0, e.setOpen(o, y);
    const u = c === "end" ? "-6px" : "6px";
    v.current.slice(0, s.length).forEach((D, A) => {
      const M = Y.current[A], R = N.current[A], ee = { opacity: o ? "1" : "0" }, te = { opacity: o ? "1" : "0", transform: o ? "none" : `translateX(${u})` };
      if (r) {
        Object.assign(D.style, ee), M && P && Object.assign(M.style, te), R && (R.style.opacity = y && !o ? "0" : "1");
        return;
      }
      const U = y ? 0 : A * 40;
      K(D, ee, o ? { duration: 140, delay: 140 + U, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" }), M && P && K(M, te, o ? { duration: 200, delay: 160 + U, easing: se } : { duration: 80, delay: 0, easing: se }), R && K(R, { opacity: y && !o ? "0" : "1" }, o ? { duration: 140, delay: y ? 0 : 140 + U, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" });
    }), o && x.current !== null && (v.current[x.current]?.focus(), x.current = null), o || (f.current = { hover: -1, press: -1, focus: -1 }, s.forEach((D, A) => e.setSwell(A, "rest")));
  }, [o, y]), de(o, z, (e) => {
    _(!1), e && I.current?.focus();
  });
  const E = (e) => {
    const r = f.current;
    w.current.setSwell(e, r.press === e ? "dip" : r.hover === e || r.focus === e ? "swell" : "rest");
  }, le = pe(o), L = (e) => v.current[(e + s.length) % s.length]?.focus(), Z = () => v.current.findIndex((e) => e === document.activeElement), ue = (e) => {
    if (he(e)) return;
    const r = Ce[i][e.key];
    if (r)
      e.preventDefault(), L(Z() + r);
    else if (e.key === "Home" || e.key === "End")
      e.preventDefault(), L(e.key === "Home" ? 0 : s.length - 1);
    else if (e.key === "Escape")
      e.preventDefault(), _(!1), I.current?.focus();
    else if (e.key === "Tab")
      _(!1);
    else if (e.key !== " " && fe(e.nativeEvent)) {
      const u = le(e.key, s.map((D) => D.label), Z());
      u >= 0 && (e.preventDefault(), L(u));
    }
  };
  return /* @__PURE__ */ j(
    "div",
    {
      ref: z,
      className: k ? `${d.root} ${k}` : d.root,
      style: { "--goo-size": `${l}px`, "--goo-item": `${O}px`, "--goo-reach": `${ce}px`, ...T },
      "data-direction": i,
      "data-open": o || void 0,
      children: [
        /* @__PURE__ */ h("svg", { className: d.defs, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ j("filter", { id: J, colorInterpolationFilters: "sRGB", children: [
          /* @__PURE__ */ h("feGaussianBlur", { in: "SourceGraphic", stdDeviation: l / 7, result: "blur" }),
          /* @__PURE__ */ h("feColorMatrix", { in: "blur", mode: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9", result: "goo" }),
          /* @__PURE__ */ h("feComposite", { in: "SourceGraphic", in2: "goo", operator: "atop", result: "shape" }),
          /* @__PURE__ */ h("feDropShadow", { in: "shape", dx: "0", dy: l / 9, stdDeviation: l / 7, floodColor: "#000", floodOpacity: ".16" })
        ] }) }),
        /* @__PURE__ */ j("div", { className: d.goo, style: y ? void 0 : { filter: `url(#${J})` }, "aria-hidden": "true", children: [
          s.map((e, r) => /* @__PURE__ */ h(
            "span",
            {
              ref: (u) => {
                u && (N.current[r] = u);
              },
              className: d.blob,
              "data-item": ""
            },
            e.label
          )),
          /* @__PURE__ */ h("span", { ref: W, className: d.blob })
        ] }),
        /* @__PURE__ */ h("div", { id: Q, role: "menu", "aria-label": p, "aria-orientation": P ? "vertical" : "horizontal", className: d.menu, inert: !o, onKeyDown: ue, children: s.map((e, r) => /* @__PURE__ */ j(
          "button",
          {
            ref: (u) => {
              u && (v.current[r] = u);
            },
            type: "button",
            role: "menuitem",
            tabIndex: -1,
            disabled: e.disabled,
            className: d.item,
            onPointerEnter: (u) => {
              u.pointerType === "mouse" && (f.current.hover = r, E(r));
            },
            onPointerLeave: () => {
              f.current.hover === r && (f.current.hover = -1), f.current.press === r && (f.current.press = -1), E(r);
            },
            onPointerDown: () => {
              f.current.press = r, E(r);
            },
            onPointerUp: () => {
              f.current.press === r && (f.current.press = -1), E(r);
            },
            onFocus: () => {
              f.current.focus = r, E(r);
            },
            onBlur: () => {
              f.current.focus === r && (f.current.focus = -1), E(r);
            },
            onClick: () => {
              e.onSelect?.(), _(!1), I.current?.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ h("span", { className: d.icon, "aria-hidden": "true", children: e.icon }),
              /* @__PURE__ */ h(
                "span",
                {
                  ref: (u) => {
                    u && (Y.current[r] = u);
                  },
                  className: d.label,
                  "data-side": P ? c : void 0,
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
            ref: I,
            type: "button",
            className: d.trigger,
            "aria-label": p,
            "aria-haspopup": "menu",
            "aria-expanded": o,
            "aria-controls": Q,
            onPointerDown: () => w.current.setTriggerDip(!0),
            onPointerUp: () => w.current.setTriggerDip(!1),
            onPointerLeave: () => w.current.setTriggerDip(!1),
            onPointerCancel: () => w.current.setTriggerDip(!1),
            onClick: (e) => {
              !o && e.detail === 0 && (x.current = 0), _(!o);
            },
            onKeyDown: (e) => {
              if (!(e.key !== "ArrowUp" && e.key !== "ArrowDown")) {
                if (e.preventDefault(), o) return L(0);
                x.current = 0, _(!0);
              }
            },
            children: /* @__PURE__ */ h("span", { ref: H, className: d.triggerIcon, "aria-hidden": "true", children: m ?? Re })
          }
        )
      ]
    }
  );
}
export {
  ze as GooeyMenu
};
