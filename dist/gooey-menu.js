import "./gooey-menu.css";
import "./pui-foundation.css";
import { jsxs as $, jsx as u } from "react/jsx-runtime";
import { useId as ue, useState as he, useRef as g, useLayoutEffect as F, useEffect as fe } from "react";
import { u as de } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { S as A, T as pe } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const M = { omega: 11.4, zeta: 0.68 }, te = { omega: 16.4, zeta: 1 }, q = { omega: 22.4, zeta: 0.8 }, B = { omega: 10.5, zeta: 0.66 }, re = { omega: 14.8, zeta: 0.75 };
(() => {
  const s = [];
  for (let e = 0; e <= 40; e++) {
    const n = 17.45 * (0.55 * e / 40);
    s.push(`${(1 - Math.exp(-n) * (1 + n)).toFixed(4)} ${(100 * e / 40).toFixed(2)}%`);
  }
  return s[40] = "1 100%", `linear(${s.join(", ")})`;
})();
const ne = "cubic-bezier(0.16, 1, 0.3, 1)", ge = 40, me = 26, se = 0.7, we = 1.12, be = 0.9, ye = 0.92;
function S(s, e, n) {
  s.target = e, s.tune(n);
}
const ve = { up: ["Y", -1], down: ["Y", 1], left: ["X", -1], right: ["X", 1] };
class _e {
  parts = null;
  offsets = [];
  direction = "up";
  travel = [];
  grow = [];
  swell = [];
  dip = new A(1, { ...B, eps: 5e-4 });
  turn = new A(0, { ...re, eps: 0.01 });
  queue = [];
  /** Springs started part-way through the current frame, with the time they started. */
  late = /* @__PURE__ */ new Map();
  open = !1;
  placed = !1;
  ticker = new pe((e, n) => this.frame(e, n));
  /** Sizes the spring set to the items and lays them at rest, open or closed. */
  layout(e, n, a) {
    for (this.offsets = e, this.direction = n, this.placed || (this.open = a), this.placed = !0; this.travel.length < e.length; )
      this.travel.push(new A(a ? 1 : 0, { ...M, eps: 5e-4 })), this.grow.push(new A(a ? 1 : se, { ...M, eps: 5e-4 })), this.swell.push(new A(1, { ...q, eps: 5e-4 }));
    this.travel.length = this.grow.length = this.swell.length = e.length, this.draw();
  }
  stop() {
    this.ticker.stop();
  }
  /** Opens with a staggered bounce or closes last-first, critically damped; reduced motion holds bubbles in place. */
  setOpen(e, n) {
    if (e === this.open) return;
    this.open = e, this.queue = [];
    const a = this.travel.length, o = performance.now();
    if (S(this.turn, e ? 45 : 0, re), n) {
      this.turn.snap(), this.travel.forEach((c, f) => {
        c.snap(1), this.grow[f].snap(1);
      }), this.draw();
      return;
    }
    this.travel.forEach((c, f) => {
      const m = o + (e ? f * ge : (a - 1 - f) * me);
      this.queue.push({
        at: m,
        run: () => {
          S(c, e ? 1 : 0, e ? M : te), S(this.grow[f], e ? 1 : se, e ? M : te), this.late.set(c, m), this.late.set(this.grow[f], m);
        }
      });
    }), this.flush(o), this.late.clear(), this.ticker.kick();
  }
  /** Swell for hover or focus, dip for press; letting go settles with a slow bounce. */
  setSwell(e, n) {
    const a = this.swell[e];
    a && (S(a, n === "swell" ? we : n === "dip" ? be : 1, n === "rest" ? B : q), this.ticker.kick());
  }
  setTriggerDip(e) {
    S(this.dip, e ? ye : 1, e ? q : B), this.ticker.kick();
  }
  flush(e) {
    this.queue = this.queue.filter((n) => n.at > e ? !0 : (n.run(), !1));
  }
  frame(e, n) {
    this.flush(n);
    const a = [this.dip, this.turn, ...this.travel, ...this.grow, ...this.swell];
    for (const o of a) o.step(this.late.has(o) ? Math.min(e, Math.max(0, (n - this.late.get(o)) / 1e3)) : e);
    return this.late.clear(), this.draw(), this.queue.length > 0 || a.some((o) => !o.resting);
  }
  draw() {
    const e = this.parts;
    if (!e) return;
    const [n, a] = ve[this.direction], o = (m) => Math.abs(m - 1) < 1e-4 ? "" : ` scale(${m.toFixed(4)})`;
    this.travel.forEach((m, l) => {
      const y = m.x * this.offsets[l] * a, x = Math.abs(y) < 1e-3 ? "" : `translate${n}(${y.toFixed(2)}px)`, I = this.grow[l].x;
      e.blobs[l] && (e.blobs[l].style.transform = `${x}${o(I * this.swell[l].x)}`.trim() || "none"), e.items[l] && (e.items[l].style.transform = `${x}${o(I)}`.trim() || "none");
    });
    const c = this.dip.x;
    e.main.style.transform = o(c).trim() || "none";
    const f = this.turn.x;
    e.icon.style.transform = `${Math.abs(f) < 1e-3 ? "" : `rotate(${f.toFixed(2)}deg)`}${o(c)}`.trim() || "none";
  }
}
const Ee = "_root_1ds81_5", xe = "_defs_1ds81_36", ke = "_goo_1ds81_44", De = "_blob_1ds81_54", Ae = "_menu_1ds81_73", Se = "_item_1ds81_80", $e = "_icon_1ds81_107", Ie = "_label_1ds81_120", Pe = "_trigger_1ds81_157", Te = "_triggerIcon_1ds81_180", p = {
  root: Ee,
  defs: xe,
  goo: ke,
  blob: De,
  menu: Ae,
  item: Se,
  icon: $e,
  label: Ie,
  trigger: Pe,
  triggerIcon: Te
}, Le = /* @__PURE__ */ $("svg", { xmlns: "http://www.w3.org/2000/svg", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ u("path", { d: "M5 12h14" }),
  /* @__PURE__ */ u("path", { d: "M12 5v14" })
] }), Oe = {
  up: { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 },
  down: { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 },
  left: { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 },
  right: { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
};
function X(s, e, n) {
  const a = getComputedStyle(s), o = Object.fromEntries(Object.keys(e).map((c) => [c, a.getPropertyValue(c)]));
  for (const c of s.getAnimations()) c.cancel();
  Object.assign(s.style, e), s.animate([o, e], { ...n, fill: "backwards" });
}
function Ue({
  items: s,
  open: e,
  defaultOpen: n = !1,
  onOpenChange: a,
  direction: o = "up",
  labelSide: c = "start",
  label: f = "Create",
  icon: m,
  size: l = 56,
  gap: y = 14,
  className: x,
  style: I
}) {
  const K = ue(), b = de(), [oe, ie] = he(n), i = e ?? oe, w = g(null);
  w.current ??= new _e();
  const z = g(null), R = g(null), H = g(null), W = g(null), N = g([]), v = g([]), Y = g([]), k = g(null), h = g({ hover: -1, press: -1, focus: -1 }), V = g(!1), P = o === "up" || o === "down", T = Math.round(l * 0.8), C = s.map((t, r) => l / 2 + y + T / 2 + r * (T + y)), ae = (C[C.length - 1] ?? l / 2) + T / 2 + y, J = `goo-${K}`, Q = `menu-${K}`, _ = (t) => {
    t !== i && (e === void 0 && ie(t), a?.(t));
  };
  F(() => {
    const t = w.current;
    t.parts = { blobs: N.current.slice(0, s.length), main: W.current, items: v.current.slice(0, s.length), icon: H.current }, t.layout(C, o, i);
  }), F(() => () => w.current?.stop(), []), F(() => {
    const t = w.current, r = !V.current;
    V.current = !0, t.setOpen(i, b);
    const d = c === "end" ? "-6px" : "6px";
    v.current.slice(0, s.length).forEach((U, D) => {
      const L = Y.current[D], O = N.current[D], Z = { opacity: i ? "1" : "0" }, ee = { opacity: i ? "1" : "0", transform: i ? "none" : `translateX(${d})` };
      if (r) {
        Object.assign(U.style, Z), L && P && Object.assign(L.style, ee), O && (O.style.opacity = b && !i ? "0" : "1");
        return;
      }
      const j = b ? 0 : D * 40;
      X(U, Z, i ? { duration: 140, delay: 140 + j, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" }), L && P && X(L, ee, i ? { duration: 200, delay: 160 + j, easing: ne } : { duration: 80, delay: 0, easing: ne }), O && X(O, { opacity: b && !i ? "0" : "1" }, i ? { duration: 140, delay: b ? 0 : 140 + j, easing: "ease-out" } : { duration: 100, delay: 0, easing: "ease-out" });
    }), i && k.current !== null && (v.current[k.current]?.focus(), k.current = null), i || (h.current = { hover: -1, press: -1, focus: -1 }, s.forEach((U, D) => t.setSwell(D, "rest")));
  }, [i, b]), fe(() => {
    if (!i) return;
    const t = (r) => {
      z.current?.contains(r.target) || _(!1);
    };
    return document.addEventListener("pointerdown", t), () => document.removeEventListener("pointerdown", t);
  });
  const E = (t) => {
    const r = h.current;
    w.current.setSwell(t, r.press === t ? "dip" : r.hover === t || r.focus === t ? "swell" : "rest");
  }, G = (t) => v.current[(t + s.length) % s.length]?.focus(), ce = () => v.current.findIndex((t) => t === document.activeElement), le = (t) => {
    const r = Oe[o][t.key];
    r ? (t.preventDefault(), G(ce() + r)) : t.key === "Home" || t.key === "End" ? (t.preventDefault(), G(t.key === "Home" ? 0 : s.length - 1)) : t.key === "Escape" ? (t.preventDefault(), _(!1), R.current?.focus()) : t.key === "Tab" && _(!1);
  };
  return /* @__PURE__ */ $(
    "div",
    {
      ref: z,
      className: x ? `${p.root} ${x}` : p.root,
      style: { "--goo-size": `${l}px`, "--goo-item": `${T}px`, "--goo-reach": `${ae}px`, ...I },
      "data-direction": o,
      "data-open": i || void 0,
      children: [
        /* @__PURE__ */ u("svg", { className: p.defs, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ $("filter", { id: J, colorInterpolationFilters: "sRGB", children: [
          /* @__PURE__ */ u("feGaussianBlur", { in: "SourceGraphic", stdDeviation: l / 7, result: "blur" }),
          /* @__PURE__ */ u("feColorMatrix", { in: "blur", mode: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9", result: "goo" }),
          /* @__PURE__ */ u("feComposite", { in: "SourceGraphic", in2: "goo", operator: "atop", result: "shape" }),
          /* @__PURE__ */ u("feDropShadow", { in: "shape", dx: "0", dy: l / 9, stdDeviation: l / 7, floodColor: "#000", floodOpacity: ".16" })
        ] }) }),
        /* @__PURE__ */ $("div", { className: p.goo, style: b ? void 0 : { filter: `url(#${J})` }, "aria-hidden": "true", children: [
          s.map((t, r) => /* @__PURE__ */ u(
            "span",
            {
              ref: (d) => {
                d && (N.current[r] = d);
              },
              className: p.blob,
              "data-item": ""
            },
            t.label
          )),
          /* @__PURE__ */ u("span", { ref: W, className: p.blob })
        ] }),
        /* @__PURE__ */ u("div", { id: Q, role: "menu", "aria-label": f, "aria-orientation": P ? "vertical" : "horizontal", className: p.menu, inert: !i, onKeyDown: le, children: s.map((t, r) => /* @__PURE__ */ $(
          "button",
          {
            ref: (d) => {
              d && (v.current[r] = d);
            },
            type: "button",
            role: "menuitem",
            tabIndex: -1,
            disabled: t.disabled,
            className: p.item,
            onPointerEnter: (d) => {
              d.pointerType === "mouse" && (h.current.hover = r, E(r));
            },
            onPointerLeave: () => {
              h.current.hover === r && (h.current.hover = -1), h.current.press === r && (h.current.press = -1), E(r);
            },
            onPointerDown: () => {
              h.current.press = r, E(r);
            },
            onPointerUp: () => {
              h.current.press === r && (h.current.press = -1), E(r);
            },
            onFocus: () => {
              h.current.focus = r, E(r);
            },
            onBlur: () => {
              h.current.focus === r && (h.current.focus = -1), E(r);
            },
            onClick: () => {
              t.onSelect?.(), _(!1), R.current?.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ u("span", { className: p.icon, "aria-hidden": "true", children: t.icon }),
              /* @__PURE__ */ u(
                "span",
                {
                  ref: (d) => {
                    d && (Y.current[r] = d);
                  },
                  className: p.label,
                  "data-side": P ? c : void 0,
                  children: t.label
                }
              )
            ]
          },
          t.label
        )) }),
        /* @__PURE__ */ u(
          "button",
          {
            ref: R,
            type: "button",
            className: p.trigger,
            "aria-label": f,
            "aria-haspopup": "menu",
            "aria-expanded": i,
            "aria-controls": Q,
            onPointerDown: () => w.current.setTriggerDip(!0),
            onPointerUp: () => w.current.setTriggerDip(!1),
            onPointerLeave: () => w.current.setTriggerDip(!1),
            onPointerCancel: () => w.current.setTriggerDip(!1),
            onClick: (t) => {
              !i && t.detail === 0 && (k.current = 0), _(!i);
            },
            onKeyDown: (t) => {
              if (!(t.key !== "ArrowUp" && t.key !== "ArrowDown")) {
                if (t.preventDefault(), i) return G(0);
                k.current = 0, _(!0);
              }
            },
            children: /* @__PURE__ */ u("span", { ref: H, className: p.triggerIcon, "aria-hidden": "true", children: m ?? Le })
          }
        )
      ]
    }
  );
}
export {
  Ue as GooeyMenu
};
