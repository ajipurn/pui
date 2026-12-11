import "./folder-stack.css";
import "./pui-foundation.css";
import { jsxs as N, jsx as d, Fragment as we } from "react/jsx-runtime";
import { useId as ee, useState as E, useRef as v, useLayoutEffect as U, useEffect as ne } from "react";
import { u as ye } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { E as T, T as xe } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const I = { omega: 14.6, zeta: 1 }, be = { omega: 17.8, zeta: 1 }, ke = { omega: 17.3, zeta: 1 }, te = { omega: 17.6, zeta: 1 }, re = { omega: 25.3, zeta: 1 }, K = "cubic-bezier(0.22, 1, 0.36, 1)", Ee = "cubic-bezier(0.7, 0, 0.84, 0)", ie = 160, Te = 178, Ne = 13, Ae = 3.5, se = 320, Re = 16, Se = 1.06, oe = Math.PI / 180;
function Me(t) {
  return Math.min(1, Math.max(0.55, t.w / 460));
}
function Ie(t) {
  return { x: 12 * t, y: 35 + 4 * Math.abs(t), s: 0.44, r: 4 * t };
}
function Pe(t, e, c) {
  const o = Me(c), a = e === null || t === e ? 0 : Math.sign(t - e) * Ae, r = Ne * t + a, l = se * o * Math.sin(r * oe), m = -146 * o + se * o * (1 - Math.cos(r * oe)), s = e !== null && t === e;
  return { x: l, y: s ? m - Re : m, s: 0.5 * o * (s ? Se : 1), r };
}
function ce(t) {
  return Math.min(1, (t.w - 40) / 200, (t.h - 96) / 250);
}
function Ce(t) {
  return { x: 0, y: (t.h - 28) / 2 - (t.h - ie), s: ce(t), r: 0 };
}
function Fe(t) {
  return (t.h - 28) / 2 + 125 * ce(t) + 14;
}
function Le({ x: t, y: e, s: c, r: o }) {
  const a = [];
  return t && a.push(`translateX(${t}px)`), e && a.push(`translateY(${e}px)`), c !== 1 && a.push(`scale(${c})`), o && a.push(`rotate(${o}deg)`), a.length ? a.join(" ") : "none";
}
const $e = 35, De = 12, ze = 20, Ge = 61, Ue = (t, e) => t.x === e.x && t.y === e.y && t.s === e.s && t.r === e.r;
class Ke {
  cards = [];
  front = null;
  back = null;
  rigs = [];
  flap = new T(0, te);
  lift = new T(1, re);
  ticker = new xe((e, c) => this.frame(e, c));
  update(e, c, o) {
    const a = performance.now(), r = Math.max(0, ...e.map((l) => Math.abs(l.offset)));
    this.rigs.length = Math.min(this.rigs.length, e.length), e.forEach((l, m) => {
      const s = this.rigs[m];
      if (!s) {
        this.rigs[m] = this.rest(l);
        return;
      }
      if (s.place === l.place && Ue(s.target, l.pose)) return;
      const _ = s.place === "preview", x = l.place === "preview" || _ ? ke : l.place === "fan" ? I : be, A = l.place === "preview" || _ ? 0 : l.place === "fan" ? $e * Math.abs(l.offset) : De + ze * (r - Math.abs(l.offset));
      if (s.place = l.place, s.target = l.pose, l.place === "preview" && (s.flying = !0), o) {
        s.pending = null, this.aim(s, l.pose, x);
        for (const L of [s.x, s.y, s.s, s.r]) L.snap();
        l.place !== "preview" && (s.flying = !1);
      } else A > 0 ? s.pending = { at: a + A, pose: l.pose, config: x } : (s.pending = null, this.aim(s, l.pose, x));
    }), this.flap.set(c ? -34 : 0, te), this.lift.set(c ? 1.04 : 1, re), o && (this.flap.snap(), this.lift.snap()), this.write(), o ? this.ticker.stop() : this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  rest(e) {
    const { x: c, y: o, s: a, r } = e.pose;
    return {
      x: new T(c, I),
      y: new T(o, I),
      s: new T(a, I),
      r: new T(r, I),
      place: e.place,
      target: e.pose,
      pending: null,
      flying: e.place === "preview"
    };
  }
  aim(e, c, o) {
    e.x.set(c.x, o), e.y.set(c.y, o), e.s.set(c.s, o), e.r.set(c.r, o);
  }
  frame(e, c) {
    const o = Math.min(e, 0.064);
    let a = !1;
    for (const r of this.rigs) {
      r.pending && c >= r.pending.at && (this.aim(r, r.pending.pose, r.pending.config), r.pending = null);
      const l = [r.x, r.y, r.s, r.r];
      for (const s of l) (s.x !== s.target || s.v) && s.step(o);
      const m = l.every((s) => s.x === s.target && !s.v) && !r.pending;
      r.flying && m && r.place !== "preview" && (r.flying = !1), m || (a = !0);
    }
    for (const r of [this.flap, this.lift])
      (r.x !== r.target || r.v) && r.step(o), (r.x !== r.target || r.v) && (a = !0);
    return this.write(), a;
  }
  write() {
    this.rigs.forEach((e, c) => {
      const o = this.cards[c];
      if (!o) return;
      o.style.transform = Le({ x: e.x.x, y: e.y.x, s: e.s.x, r: e.r.x });
      const a = o.parentElement;
      a && (a.style.zIndex = String(e.flying ? Ge : c + 1));
    }), this.front && (this.front.style.transform = this.flap.x ? `perspective(520px) rotateX(${this.flap.x}deg)` : "perspective(520px)"), this.back && (this.back.style.transform = this.lift.x === 1 ? "none" : `scaleY(${this.lift.x})`);
  }
}
const Oe = "_root_17out_1", Be = "_anchor_17out_44", He = "_back_17out_51", je = "_files_17out_79", We = "_file_17out_79", Ye = "_card_17out_92", Xe = "_image_17out_111", Ze = "_front_17out_119", qe = "_trigger_17out_147", Je = "_label_17out_162", Qe = "_name_17out_177", Ve = "_count_17out_181", en = "_scrim_17out_188", nn = "_preview_17out_198", tn = "_previewTitle_17out_210", rn = "_close_17out_225", p = {
  root: Oe,
  anchor: Be,
  back: He,
  files: je,
  file: We,
  card: Ye,
  image: Xe,
  front: Ze,
  trigger: qe,
  label: Je,
  name: Qe,
  count: Ve,
  scrim: en,
  preview: nn,
  previewTitle: tn,
  close: rn
}, sn = /* @__PURE__ */ N("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ d("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ d("path", { d: "m6 6 12 12" })
] }), le = (t) => t.title ?? t.alt, on = { w: 520, h: 400 };
function dn({
  items: t,
  label: e,
  open: c,
  defaultOpen: o = !1,
  onOpenChange: a,
  openOnHover: r = !0,
  onPreview: l,
  maxVisible: m = 5,
  className: s
}) {
  const _ = ye(), x = ee(), A = ee(), [L, ae] = E(o), h = c ?? L, [u, $] = E(null), [D, O] = E(null), [ue, P] = E(null), [fe, B] = E(null), [H, pe] = E(null), R = H ?? on, j = v(null), W = v(null), Y = v(null), X = v(null), Z = v(null), w = v(null);
  w.current ??= new Ke();
  const y = v(o), z = v(!1), G = v(!1), b = t.slice(0, Math.max(0, m)), q = (b.length - 1) / 2, J = h && u === null ? ue ?? fe : null, S = (n) => {
    n !== h && (c === void 0 && ae(n), n || P(null), a?.(n));
  };
  !h && u !== null && $(null), U(() => {
    const n = j.current;
    if (!n) return;
    const f = () => {
      const g = n.clientWidth, M = n.clientHeight;
      pe((k) => k && k.w === g && k.h === M ? k : { w: g, h: M });
    };
    f();
    const i = new ResizeObserver(f);
    return i.observe(n), () => i.disconnect();
  }, []), U(() => {
    if (!H) return;
    const n = b.map((f, i) => {
      const g = i - q;
      return u === i ? { offset: g, place: "preview", pose: Ce(R) } : h && u === null ? { offset: g, place: "fan", pose: Pe(g, J === null ? null : J - q, R) } : { offset: g, place: "folder", pose: Ie(g) };
    });
    w.current.update(n, h, _);
  }), ne(() => () => w.current?.stop(), []), U(() => {
    const n = Y.current, f = X.current;
    if (!n || !f) return;
    for (const g of [...n.getAnimations(), ...f.getAnimations()]) g.cancel();
    const i = (g, M, k) => g.animate([{ opacity: 1 - M }, { opacity: M }], k);
    if (u !== null) {
      i(n, 1, { duration: _ ? 100 : 200, easing: K, fill: "both" }), i(f, 1, { duration: 200, delay: _ ? 0 : 100, easing: K, fill: "both" });
      return;
    }
    i(f, 0, { duration: 100, easing: Ee, fill: "forwards" }), i(n, 0, { duration: _ ? 100 : 200, easing: K, fill: "forwards" }).onfinish = () => O(null);
  }, [u, D !== null, _]);
  const C = v(null);
  ne(() => {
    u !== null ? Z.current?.focus() : C.current !== null && w.current.cards[C.current]?.focus(), C.current = null;
  }, [u]);
  const de = (n) => {
    y.current = !0, $(n), O(n), l?.(b[n]);
  }, F = () => {
    u !== null && (C.current = u, $(null), l?.(null));
  }, he = () => {
    h && y.current ? (y.current = !1, z.current = G.current, S(!1)) : (y.current = !0, S(!0));
  }, ge = (n) => {
    n.pointerType !== "mouse" || !r || z.current || h || (y.current = !1, S(!0));
  }, me = (n) => {
    G.current = !1, z.current = !1, P(null), n.pointerType === "mouse" && h && !y.current && u === null && S(!1);
  }, ve = (n) => {
    n.key === "Escape" && (u !== null ? (n.preventDefault(), F()) : h && (n.preventDefault(), y.current = !1, S(!1), W.current?.focus()));
  }, _e = (n, f) => {
    if (n.key !== "ArrowLeft" && n.key !== "ArrowRight") return;
    n.preventDefault();
    const i = b.length;
    w.current.cards[(f + (n.key === "ArrowLeft" ? i - 1 : 1)) % i]?.focus();
  }, Q = `${t.length} ${t.length === 1 ? "file" : "files"}`, V = D === null ? null : b[D];
  return /* @__PURE__ */ N(
    "div",
    {
      ref: j,
      className: s ? `${p.root} ${s}` : p.root,
      "data-open": h ? "" : void 0,
      "data-preview": u !== null ? "" : void 0,
      onPointerEnter: () => G.current = !0,
      onPointerLeave: me,
      onKeyDown: ve,
      children: [
        /* @__PURE__ */ d(
          "button",
          {
            ref: W,
            type: "button",
            className: p.trigger,
            style: { top: R.h - Te, height: 126 },
            "aria-expanded": h,
            "aria-controls": x,
            "aria-label": `${e}, ${Q}`,
            onClick: he,
            onPointerEnter: ge
          }
        ),
        /* @__PURE__ */ N("div", { className: p.anchor, style: { top: R.h - ie }, children: [
          /* @__PURE__ */ d("div", { ref: (n) => {
            w.current.back = n;
          }, className: p.back, "aria-hidden": "true" }),
          /* @__PURE__ */ d("ul", { id: x, className: p.files, "aria-label": `${e} files`, inert: !h, children: b.map((n, f) => /* @__PURE__ */ d("li", { className: p.file, children: /* @__PURE__ */ d(
            "button",
            {
              ref: (i) => {
                w.current.cards[f] = i;
              },
              type: "button",
              className: p.card,
              "aria-label": `Preview ${le(n)}`,
              tabIndex: u === null ? 0 : -1,
              onClick: () => u === f ? F() : de(f),
              onKeyDown: (i) => _e(i, f),
              onPointerEnter: (i) => i.pointerType === "mouse" && u === null && P(f),
              onPointerLeave: () => P((i) => i === f ? null : i),
              onFocus: () => u === null && B(f),
              onBlur: () => B((i) => i === f ? null : i),
              children: /* @__PURE__ */ d("img", { className: p.image, src: n.src, alt: "", draggable: !1, decoding: "async" })
            }
          ) }, n.id)) }),
          /* @__PURE__ */ d("div", { ref: (n) => {
            w.current.front = n;
          }, className: p.front, "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ N("p", { className: p.label, "aria-hidden": "true", children: [
          /* @__PURE__ */ d("span", { className: p.name, children: e }),
          /* @__PURE__ */ d("span", { className: p.count, children: Q })
        ] }),
        V && /* @__PURE__ */ N(we, { children: [
          /* @__PURE__ */ d("div", { ref: Y, className: p.scrim, "data-leaving": u === null ? "" : void 0, onClick: F }),
          /* @__PURE__ */ N("div", { ref: X, className: p.preview, role: "dialog", "aria-labelledby": A, "data-leaving": u === null ? "" : void 0, children: [
            /* @__PURE__ */ d("p", { id: A, className: p.previewTitle, style: { top: Fe(R) }, children: le(V) }),
            /* @__PURE__ */ d("button", { ref: Z, type: "button", className: p.close, "aria-label": "Close preview", onClick: F, children: sn })
          ] })
        ] })
      ]
    }
  );
}
export {
  dn as FolderStack
};
