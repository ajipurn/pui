import "./folder-stack.css";
import { jsxs as R, jsx as m, Fragment as ye } from "react/jsx-runtime";
import { useState as E, useEffect as q, useId as ne, useRef as y, useLayoutEffect as K } from "react";
const C = { omega: 14.6, zeta: 1 }, be = { omega: 17.8, zeta: 1 }, Me = { omega: 17.3, zeta: 1 }, se = { omega: 17.6, zeta: 1 }, re = { omega: 25.3, zeta: 1 }, oe = (r) => Math.abs(r) < 5 ? { delta: 5e-3, speed: 0.01 } : { delta: 0.5, speed: 2 };
class N {
  constructor(e, n) {
    this.x = e, this.config = n, this.target = e;
  }
  x;
  config;
  v = 0;
  target;
  rest = oe(0);
  set(e, n) {
    e !== this.target && (this.rest = oe(e - this.x)), this.target = e, this.config = n;
  }
  snap(e = this.target) {
    this.x = this.target = e, this.v = 0;
  }
  /** The closed-form solution, so the motion is exact at any frame rate. A long frame is capped at 64 ms. */
  step(e) {
    const { omega: n, zeta: s } = this.config, t = Math.min(e, 0.064), u = this.x - this.target, i = this.v;
    let l, c;
    if (s === 1) {
      const f = Math.exp(-n * t), d = i + n * u;
      l = (u + d * t) * f, c = (i - n * d * t) * f;
    } else if (s < 1) {
      const f = n * Math.sqrt(1 - s * s), d = Math.exp(-s * n * t), x = Math.cos(f * t), _ = Math.sin(f * t), M = (i + s * n * u) / f;
      l = d * (u * x + M * _), c = -s * n * l + d * (-u * f * _ + M * f * x);
    } else {
      const f = n * Math.sqrt(s * s - 1), d = -s * n + f, x = -s * n - f, _ = (i - d * u) / (x - d), M = u - _;
      l = M * Math.exp(d * t) + _ * Math.exp(x * t), c = M * d * Math.exp(d * t) + _ * x * Math.exp(x * t);
    }
    this.x = this.target + l, this.v = c, this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) <= this.rest.delta && Math.abs(this.v) <= this.rest.speed;
  }
}
class ke {
  constructor(e) {
    this.frame = e;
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
  run = (e) => {
    const n = Math.max(0, (e - this.last) / 1e3);
    this.last = e, this.raf = 0, this.frame(n, e) && (this.raf = requestAnimationFrame(this.run));
  };
}
const O = "cubic-bezier(0.22, 1, 0.36, 1)", Ee = "cubic-bezier(0.7, 0, 0.84, 0)", ie = "(prefers-reduced-motion: reduce)";
function Te() {
  const [r, e] = E(() => typeof matchMedia == "function" && matchMedia(ie).matches);
  return q(() => {
    const n = matchMedia(ie), s = () => e(n.matches);
    return s(), n.addEventListener("change", s), () => n.removeEventListener("change", s);
  }, []), r;
}
const ue = 160, Ae = 178, Ne = 13, Re = 3.5, ce = 320, Se = 16, Fe = 1.06, ae = Math.PI / 180;
function Ie(r) {
  return Math.min(1, Math.max(0.55, r.w / 460));
}
function Ce(r) {
  return { x: 12 * r, y: 35 + 4 * Math.abs(r), s: 0.44, r: 4 * r };
}
function Le(r, e, n) {
  const s = Ie(n), t = e === null || r === e ? 0 : Math.sign(r - e) * Re, u = Ne * r + t, i = ce * s * Math.sin(u * ae), l = -146 * s + ce * s * (1 - Math.cos(u * ae)), c = e !== null && r === e;
  return { x: i, y: c ? l - Se : l, s: 0.5 * s * (c ? Fe : 1), r: u };
}
function fe(r) {
  return Math.min(1, (r.w - 40) / 200, (r.h - 96) / 250);
}
function Pe(r) {
  return { x: 0, y: (r.h - 28) / 2 - (r.h - ue), s: fe(r), r: 0 };
}
function $e(r) {
  return (r.h - 28) / 2 + 125 * fe(r) + 14;
}
function ze({ x: r, y: e, s: n, r: s }) {
  const t = [];
  return r && t.push(`translateX(${r}px)`), e && t.push(`translateY(${e}px)`), n !== 1 && t.push(`scale(${n})`), s && t.push(`rotate(${s}deg)`), t.length ? t.join(" ") : "none";
}
const De = 35, Ue = 12, Ge = 20, Ke = 61, Oe = (r, e) => r.x === e.x && r.y === e.y && r.s === e.s && r.r === e.r;
class qe {
  cards = [];
  front = null;
  back = null;
  rigs = [];
  flap = new N(0, se);
  lift = new N(1, re);
  ticker = new ke((e, n) => this.frame(e, n));
  update(e, n, s) {
    const t = performance.now(), u = Math.max(0, ...e.map((i) => Math.abs(i.offset)));
    this.rigs.length = Math.min(this.rigs.length, e.length), e.forEach((i, l) => {
      const c = this.rigs[l];
      if (!c) {
        this.rigs[l] = this.rest(i);
        return;
      }
      if (c.place === i.place && Oe(c.target, i.pose)) return;
      const f = c.place === "preview", d = i.place === "preview" || f ? Me : i.place === "fan" ? C : be, x = i.place === "preview" || f ? 0 : i.place === "fan" ? De * Math.abs(i.offset) : Ue + Ge * (u - Math.abs(i.offset));
      if (c.place = i.place, c.target = i.pose, i.place === "preview" && (c.flying = !0), s) {
        c.pending = null, this.aim(c, i.pose, d);
        for (const _ of [c.x, c.y, c.s, c.r]) _.snap();
        i.place !== "preview" && (c.flying = !1);
      } else x > 0 ? c.pending = { at: t + x, pose: i.pose, config: d } : (c.pending = null, this.aim(c, i.pose, d));
    }), this.flap.set(n ? -34 : 0, se), this.lift.set(n ? 1.04 : 1, re), s && (this.flap.snap(), this.lift.snap()), this.write(), s ? this.ticker.stop() : this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  rest(e) {
    const { x: n, y: s, s: t, r: u } = e.pose;
    return {
      x: new N(n, C),
      y: new N(s, C),
      s: new N(t, C),
      r: new N(u, C),
      place: e.place,
      target: e.pose,
      pending: null,
      flying: e.place === "preview"
    };
  }
  aim(e, n, s) {
    e.x.set(n.x, s), e.y.set(n.y, s), e.s.set(n.s, s), e.r.set(n.r, s);
  }
  frame(e, n) {
    let s = !1;
    for (const t of this.rigs) {
      t.pending && n >= t.pending.at && (this.aim(t, t.pending.pose, t.pending.config), t.pending = null);
      const u = [t.x, t.y, t.s, t.r];
      for (const l of u) (l.x !== l.target || l.v) && l.step(e);
      const i = u.every((l) => l.x === l.target && !l.v) && !t.pending;
      t.flying && i && t.place !== "preview" && (t.flying = !1), i || (s = !0);
    }
    for (const t of [this.flap, this.lift])
      (t.x !== t.target || t.v) && t.step(e), (t.x !== t.target || t.v) && (s = !0);
    return this.write(), s;
  }
  write() {
    this.rigs.forEach((e, n) => {
      const s = this.cards[n];
      if (!s) return;
      s.style.transform = ze({ x: e.x.x, y: e.y.x, s: e.s.x, r: e.r.x });
      const t = s.parentElement;
      t && (t.style.zIndex = String(e.flying ? Ke : n + 1));
    }), this.front && (this.front.style.transform = this.flap.x ? `perspective(520px) rotateX(${this.flap.x}deg)` : "perspective(520px)"), this.back && (this.back.style.transform = this.lift.x === 1 ? "none" : `scaleY(${this.lift.x})`);
  }
}
const Be = "_root_1xdxl_1", He = "_anchor_1xdxl_44", je = "_back_1xdxl_51", We = "_files_1xdxl_79", Ye = "_file_1xdxl_79", Xe = "_card_1xdxl_92", Ze = "_image_1xdxl_111", Je = "_front_1xdxl_119", Qe = "_trigger_1xdxl_147", Ve = "_label_1xdxl_162", et = "_name_1xdxl_177", tt = "_count_1xdxl_181", nt = "_scrim_1xdxl_188", st = "_preview_1xdxl_198", rt = "_previewTitle_1xdxl_210", ot = "_close_1xdxl_225", g = {
  root: Be,
  anchor: He,
  back: je,
  files: We,
  file: Ye,
  card: Xe,
  image: Ze,
  front: Je,
  trigger: Qe,
  label: Ve,
  name: et,
  count: tt,
  scrim: nt,
  preview: st,
  previewTitle: rt,
  close: ot
}, it = /* @__PURE__ */ R("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ m("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ m("path", { d: "m6 6 12 12" })
] }), le = (r) => r.title ?? r.alt, ct = { w: 520, h: 400 };
function ft({
  items: r,
  label: e,
  open: n,
  defaultOpen: s = !1,
  onOpenChange: t,
  openOnHover: u = !0,
  onPreview: i,
  maxVisible: l = 5,
  className: c
}) {
  const f = Te(), d = ne(), x = ne(), [_, M] = E(s), v = n ?? _, [h, z] = E(null), [D, B] = E(null), [he, L] = E(null), [pe, H] = E(null), [j, de] = E(null), S = j ?? ct, W = y(null), Y = y(null), X = y(null), Z = y(null), J = y(null), b = y(null);
  b.current ??= new qe();
  const k = y(s), U = y(!1), G = y(!1), T = r.slice(0, Math.max(0, l)), Q = (T.length - 1) / 2, V = v && h === null ? he ?? pe : null, F = (o) => {
    o !== v && (n === void 0 && M(o), o || L(null), t?.(o));
  };
  !v && h !== null && z(null), K(() => {
    const o = W.current;
    if (!o) return;
    const p = () => {
      const w = o.clientWidth, I = o.clientHeight;
      de((A) => A && A.w === w && A.h === I ? A : { w, h: I });
    };
    p();
    const a = new ResizeObserver(p);
    return a.observe(o), () => a.disconnect();
  }, []), K(() => {
    if (!j) return;
    const o = T.map((p, a) => {
      const w = a - Q;
      return h === a ? { offset: w, place: "preview", pose: Pe(S) } : v && h === null ? { offset: w, place: "fan", pose: Le(w, V === null ? null : V - Q, S) } : { offset: w, place: "folder", pose: Ce(w) };
    });
    b.current.update(o, v, f);
  }), q(() => () => b.current?.stop(), []), K(() => {
    const o = X.current, p = Z.current;
    if (!o || !p) return;
    for (const w of [...o.getAnimations(), ...p.getAnimations()]) w.cancel();
    const a = (w, I, A) => w.animate([{ opacity: 1 - I }, { opacity: I }], A);
    if (h !== null) {
      a(o, 1, { duration: f ? 100 : 200, easing: O, fill: "both" }), a(p, 1, { duration: 200, delay: f ? 0 : 100, easing: O, fill: "both" });
      return;
    }
    a(p, 0, { duration: 100, easing: Ee, fill: "forwards" }), a(o, 0, { duration: f ? 100 : 200, easing: O, fill: "forwards" }).onfinish = () => B(null);
  }, [h, D !== null, f]);
  const P = y(null);
  q(() => {
    h !== null ? J.current?.focus() : P.current !== null && b.current.cards[P.current]?.focus(), P.current = null;
  }, [h]);
  const ge = (o) => {
    k.current = !0, z(o), B(o), i?.(T[o]);
  }, $ = () => {
    h !== null && (P.current = h, z(null), i?.(null));
  }, me = () => {
    v && k.current ? (k.current = !1, U.current = G.current, F(!1)) : (k.current = !0, F(!0));
  }, xe = (o) => {
    o.pointerType !== "mouse" || !u || U.current || v || (k.current = !1, F(!0));
  }, ve = (o) => {
    G.current = !1, U.current = !1, L(null), o.pointerType === "mouse" && v && !k.current && h === null && F(!1);
  }, we = (o) => {
    o.key === "Escape" && (h !== null ? (o.preventDefault(), $()) : v && (o.preventDefault(), k.current = !1, F(!1), Y.current?.focus()));
  }, _e = (o, p) => {
    if (o.key !== "ArrowLeft" && o.key !== "ArrowRight") return;
    o.preventDefault();
    const a = T.length;
    b.current.cards[(p + (o.key === "ArrowLeft" ? a - 1 : 1)) % a]?.focus();
  }, ee = `${r.length} ${r.length === 1 ? "file" : "files"}`, te = D === null ? null : T[D];
  return /* @__PURE__ */ R(
    "div",
    {
      ref: W,
      className: c ? `${g.root} ${c}` : g.root,
      "data-open": v ? "" : void 0,
      "data-preview": h !== null ? "" : void 0,
      onPointerEnter: () => G.current = !0,
      onPointerLeave: ve,
      onKeyDown: we,
      children: [
        /* @__PURE__ */ m(
          "button",
          {
            ref: Y,
            type: "button",
            className: g.trigger,
            style: { top: S.h - Ae, height: 126 },
            "aria-expanded": v,
            "aria-controls": d,
            "aria-label": `${e}, ${ee}`,
            onClick: me,
            onPointerEnter: xe
          }
        ),
        /* @__PURE__ */ R("div", { className: g.anchor, style: { top: S.h - ue }, children: [
          /* @__PURE__ */ m("div", { ref: (o) => {
            b.current.back = o;
          }, className: g.back, "aria-hidden": "true" }),
          /* @__PURE__ */ m("ul", { id: d, className: g.files, "aria-label": `${e} files`, inert: !v, children: T.map((o, p) => /* @__PURE__ */ m("li", { className: g.file, children: /* @__PURE__ */ m(
            "button",
            {
              ref: (a) => {
                b.current.cards[p] = a;
              },
              type: "button",
              className: g.card,
              "aria-label": `Preview ${le(o)}`,
              tabIndex: h === null ? 0 : -1,
              onClick: () => h === p ? $() : ge(p),
              onKeyDown: (a) => _e(a, p),
              onPointerEnter: (a) => a.pointerType === "mouse" && h === null && L(p),
              onPointerLeave: () => L((a) => a === p ? null : a),
              onFocus: () => h === null && H(p),
              onBlur: () => H((a) => a === p ? null : a),
              children: /* @__PURE__ */ m("img", { className: g.image, src: o.src, alt: "", draggable: !1, decoding: "async" })
            }
          ) }, o.id)) }),
          /* @__PURE__ */ m("div", { ref: (o) => {
            b.current.front = o;
          }, className: g.front, "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ R("p", { className: g.label, "aria-hidden": "true", children: [
          /* @__PURE__ */ m("span", { className: g.name, children: e }),
          /* @__PURE__ */ m("span", { className: g.count, children: ee })
        ] }),
        te && /* @__PURE__ */ R(ye, { children: [
          /* @__PURE__ */ m("div", { ref: X, className: g.scrim, "data-leaving": h === null ? "" : void 0, onClick: $ }),
          /* @__PURE__ */ R("div", { ref: Z, className: g.preview, role: "dialog", "aria-labelledby": x, "data-leaving": h === null ? "" : void 0, children: [
            /* @__PURE__ */ m("p", { id: x, className: g.previewTitle, style: { top: $e(S) }, children: le(te) }),
            /* @__PURE__ */ m("button", { ref: J, type: "button", className: g.close, "aria-label": "Close preview", onClick: $, children: it })
          ] })
        ] })
      ]
    }
  );
}
export {
  ft as FolderStack
};
