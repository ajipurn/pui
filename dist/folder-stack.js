import "./folder-stack.css";
import "./pui-foundation.css";
import { jsxs as N, jsx as d, Fragment as ye } from "react/jsx-runtime";
import { isComposing as we } from "@ui-sdk/core";
import { g as xe } from "./chunks/keyboard-CWo-RCLL.js";
import { useId as ee, useState as E, useRef as v, useLayoutEffect as G, useEffect as ne } from "react";
import { u as be } from "./chunks/use-reduced-motion-D6botKIT.js";
import { E as T, T as ke } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const I = { omega: 14.6, zeta: 1 }, Ee = { omega: 17.8, zeta: 1 }, Te = { omega: 17.3, zeta: 1 }, te = { omega: 17.6, zeta: 1 }, re = { omega: 25.3, zeta: 1 }, U = "cubic-bezier(0.22, 1, 0.36, 1)", Ne = "cubic-bezier(0.7, 0, 0.84, 0)", le = 160, Re = 178, Se = 13, Ae = 3.5, se = 320, Me = 16, Ie = 1.06, oe = Math.PI / 180;
function qe(t) {
  return Math.min(1, Math.max(0.55, t.w / 460));
}
function Ce(t) {
  return { x: 12 * t, y: 35 + 4 * Math.abs(t), s: 0.44, r: 4 * t };
}
function Pe(t, e, a) {
  const o = qe(a), c = e === null || t === e ? 0 : Math.sign(t - e) * Ae, r = Se * t + c, i = se * o * Math.sin(r * oe), m = -146 * o + se * o * (1 - Math.cos(r * oe)), s = e !== null && t === e;
  return { x: i, y: s ? m - Me : m, s: 0.5 * o * (s ? Ie : 1), r };
}
function ae(t) {
  return Math.min(1, (t.w - 40) / 200, (t.h - 96) / 250);
}
function Fe(t) {
  return { x: 0, y: (t.h - 28) / 2 - (t.h - le), s: ae(t), r: 0 };
}
function $e(t) {
  return (t.h - 28) / 2 + 125 * ae(t) + 14;
}
function Le({ x: t, y: e, s: a, r: o }) {
  const c = [];
  return t && c.push(`translateX(${t}px)`), e && c.push(`translateY(${e}px)`), a !== 1 && c.push(`scale(${a})`), o && c.push(`rotate(${o}deg)`), c.length ? c.join(" ") : "none";
}
const De = 35, ze = 12, Ge = 20, Ue = 61, Ke = (t, e) => t.x === e.x && t.y === e.y && t.s === e.s && t.r === e.r;
class Oe {
  cards = [];
  front = null;
  back = null;
  rigs = [];
  flap = new T(0, te);
  lift = new T(1, re);
  ticker = new ke((e, a) => this.frame(e, a));
  update(e, a, o) {
    const c = performance.now(), r = Math.max(0, ...e.map((i) => Math.abs(i.offset)));
    this.rigs.length = Math.min(this.rigs.length, e.length), e.forEach((i, m) => {
      const s = this.rigs[m];
      if (!s) {
        this.rigs[m] = this.rest(i);
        return;
      }
      if (s.place === i.place && Ke(s.target, i.pose)) return;
      const _ = s.place === "preview", x = i.place === "preview" || _ ? Te : i.place === "fan" ? I : Ee, R = i.place === "preview" || _ ? 0 : i.place === "fan" ? De * Math.abs(i.offset) : ze + Ge * (r - Math.abs(i.offset));
      if (s.place = i.place, s.target = i.pose, i.place === "preview" && (s.flying = !0), o) {
        s.pending = null, this.aim(s, i.pose, x);
        for (const F of [s.x, s.y, s.s, s.r]) F.snap();
        i.place !== "preview" && (s.flying = !1);
      } else R > 0 ? s.pending = { at: c + R, pose: i.pose, config: x } : (s.pending = null, this.aim(s, i.pose, x));
    }), this.flap.set(a ? -34 : 0, te), this.lift.set(a ? 1.04 : 1, re), o && (this.flap.snap(), this.lift.snap()), this.write(), o ? this.ticker.stop() : this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  rest(e) {
    const { x: a, y: o, s: c, r } = e.pose;
    return {
      x: new T(a, I),
      y: new T(o, I),
      s: new T(c, I),
      r: new T(r, I),
      place: e.place,
      target: e.pose,
      pending: null,
      flying: e.place === "preview"
    };
  }
  aim(e, a, o) {
    e.x.set(a.x, o), e.y.set(a.y, o), e.s.set(a.s, o), e.r.set(a.r, o);
  }
  frame(e, a) {
    const o = Math.min(e, 0.064);
    let c = !1;
    for (const r of this.rigs) {
      r.pending && a >= r.pending.at && (this.aim(r, r.pending.pose, r.pending.config), r.pending = null);
      const i = [r.x, r.y, r.s, r.r];
      for (const s of i) (s.x !== s.target || s.v) && s.step(o);
      const m = i.every((s) => s.x === s.target && !s.v) && !r.pending;
      r.flying && m && r.place !== "preview" && (r.flying = !1), m || (c = !0);
    }
    for (const r of [this.flap, this.lift])
      (r.x !== r.target || r.v) && r.step(o), (r.x !== r.target || r.v) && (c = !0);
    return this.write(), c;
  }
  write() {
    this.rigs.forEach((e, a) => {
      const o = this.cards[a];
      if (!o) return;
      o.style.transform = Le({ x: e.x.x, y: e.y.x, s: e.s.x, r: e.r.x });
      const c = o.parentElement;
      c && (c.style.zIndex = String(e.flying ? Ue : a + 1));
    }), this.front && (this.front.style.transform = this.flap.x ? `perspective(520px) rotateX(${this.flap.x}deg)` : "perspective(520px)"), this.back && (this.back.style.transform = this.lift.x === 1 ? "none" : `scaleY(${this.lift.x})`);
  }
}
const Be = "_root_e3yaq_1", He = "_anchor_e3yaq_35", je = "_back_e3yaq_42", We = "_files_e3yaq_70", Ye = "_file_e3yaq_70", Xe = "_card_e3yaq_83", Ze = "_image_e3yaq_102", Je = "_front_e3yaq_110", Qe = "_trigger_e3yaq_140", Ve = "_label_e3yaq_155", en = "_name_e3yaq_170", nn = "_count_e3yaq_174", tn = "_scrim_e3yaq_181", rn = "_preview_e3yaq_191", sn = "_previewTitle_e3yaq_203", on = "_close_e3yaq_218", p = {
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
  name: en,
  count: nn,
  scrim: tn,
  preview: rn,
  previewTitle: sn,
  close: on
}, ln = /* @__PURE__ */ N("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ d("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ d("path", { d: "m6 6 12 12" })
] }), ie = (t) => t.title ?? t.alt, an = { w: 520, h: 400 };
function vn({
  items: t,
  label: e,
  open: a,
  defaultOpen: o = !1,
  onOpenChange: c,
  openOnHover: r = !0,
  onPreview: i,
  maxVisible: m = 5,
  className: s
}) {
  const _ = be(), x = ee(), R = ee(), [F, ce] = E(o), h = a ?? F, [u, $] = E(null), [L, K] = E(null), [ue, q] = E(null), [fe, O] = E(null), [B, pe] = E(null), S = B ?? an, H = v(null), j = v(null), W = v(null), Y = v(null), X = v(null), y = v(null);
  y.current ??= new Oe();
  const w = v(o), D = v(!1), z = v(!1), b = t.slice(0, Math.max(0, m)), Z = (b.length - 1) / 2, J = h && u === null ? ue ?? fe : null, A = (n) => {
    n !== h && (a === void 0 && ce(n), n || q(null), c?.(n));
  };
  !h && u !== null && $(null), G(() => {
    const n = H.current;
    if (!n) return;
    const f = () => {
      const g = n.clientWidth, M = n.clientHeight;
      pe((k) => k && k.w === g && k.h === M ? k : { w: g, h: M });
    };
    f();
    const l = new ResizeObserver(f);
    return l.observe(n), () => l.disconnect();
  }, []), G(() => {
    if (!B) return;
    const n = b.map((f, l) => {
      const g = l - Z;
      return u === l ? { offset: g, place: "preview", pose: Fe(S) } : h && u === null ? { offset: g, place: "fan", pose: Pe(g, J === null ? null : J - Z, S) } : { offset: g, place: "folder", pose: Ce(g) };
    });
    y.current.update(n, h, _);
  }), ne(() => () => y.current?.stop(), []), G(() => {
    const n = W.current, f = Y.current;
    if (!n || !f) return;
    for (const g of [...n.getAnimations(), ...f.getAnimations()]) g.cancel();
    const l = (g, M, k) => g.animate([{ opacity: 1 - M }, { opacity: M }], k);
    if (u !== null) {
      l(n, 1, { duration: _ ? 100 : 200, easing: U, fill: "both" }), l(f, 1, { duration: 200, delay: _ ? 0 : 100, easing: U, fill: "both" });
      return;
    }
    l(f, 0, { duration: 100, easing: Ne, fill: "forwards" }), l(n, 0, { duration: _ ? 100 : 200, easing: U, fill: "forwards" }).onfinish = () => K(null);
  }, [u, L !== null, _]);
  const C = v(null);
  ne(() => {
    u !== null ? X.current?.focus() : C.current !== null && y.current.cards[C.current]?.focus(), C.current = null;
  }, [u]);
  const de = (n) => {
    w.current = !0, $(n), K(n), i?.(b[n]);
  }, P = () => {
    u !== null && (C.current = u, $(null), i?.(null));
  }, he = () => {
    h && w.current ? (w.current = !1, D.current = z.current, A(!1)) : (w.current = !0, A(!0));
  }, ge = (n) => {
    n.pointerType !== "mouse" || !r || D.current || h || (w.current = !1, A(!0));
  }, me = (n) => {
    z.current = !1, D.current = !1, q(null), n.pointerType === "mouse" && h && !w.current && u === null && A(!1);
  }, ve = (n) => {
    we(n) || n.key === "Escape" && (u !== null ? (n.preventDefault(), P()) : h && (n.preventDefault(), w.current = !1, A(!1), j.current?.focus()));
  }, _e = (n, f) => {
    const l = xe(n, f, b.length);
    l < 0 || (n.preventDefault(), y.current.cards[l]?.focus());
  }, Q = `${t.length} ${t.length === 1 ? "file" : "files"}`, V = L === null ? null : b[L];
  return /* @__PURE__ */ N(
    "div",
    {
      ref: H,
      className: s ? `${p.root} ${s}` : p.root,
      "data-open": h ? "" : void 0,
      "data-preview": u !== null ? "" : void 0,
      onPointerEnter: () => z.current = !0,
      onPointerLeave: me,
      onKeyDown: ve,
      children: [
        /* @__PURE__ */ d(
          "button",
          {
            ref: j,
            type: "button",
            className: p.trigger,
            style: { top: S.h - Re, height: 126 },
            "aria-expanded": h,
            "aria-controls": x,
            "aria-label": `${e}, ${Q}`,
            onClick: he,
            onPointerEnter: ge
          }
        ),
        /* @__PURE__ */ N("div", { className: p.anchor, style: { top: S.h - le }, children: [
          /* @__PURE__ */ d("div", { ref: (n) => {
            y.current.back = n;
          }, className: p.back, "aria-hidden": "true" }),
          /* @__PURE__ */ d("ul", { id: x, className: p.files, "aria-label": `${e} files`, inert: !h, children: b.map((n, f) => /* @__PURE__ */ d("li", { className: p.file, children: /* @__PURE__ */ d(
            "button",
            {
              ref: (l) => {
                y.current.cards[f] = l;
              },
              type: "button",
              className: p.card,
              "aria-label": `Preview ${ie(n)}`,
              tabIndex: u === null ? 0 : -1,
              onClick: () => u === f ? P() : de(f),
              onKeyDown: (l) => _e(l, f),
              onPointerEnter: (l) => l.pointerType === "mouse" && u === null && q(f),
              onPointerLeave: () => q((l) => l === f ? null : l),
              onFocus: () => u === null && O(f),
              onBlur: () => O((l) => l === f ? null : l),
              children: /* @__PURE__ */ d("img", { className: p.image, src: n.src, alt: "", draggable: !1, decoding: "async" })
            }
          ) }, n.id)) }),
          /* @__PURE__ */ d("div", { ref: (n) => {
            y.current.front = n;
          }, className: p.front, "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ N("p", { className: p.label, "aria-hidden": "true", children: [
          /* @__PURE__ */ d("span", { className: p.name, children: e }),
          /* @__PURE__ */ d("span", { className: p.count, children: Q })
        ] }),
        V && /* @__PURE__ */ N(ye, { children: [
          /* @__PURE__ */ d("div", { ref: W, className: p.scrim, "data-leaving": u === null ? "" : void 0, onClick: P }),
          /* @__PURE__ */ N("div", { ref: Y, className: p.preview, role: "dialog", "aria-labelledby": R, "data-leaving": u === null ? "" : void 0, children: [
            /* @__PURE__ */ d("p", { id: R, className: p.previewTitle, style: { top: $e(S) }, children: ie(V) }),
            /* @__PURE__ */ d("button", { ref: X, type: "button", className: p.close, "aria-label": "Close preview", onClick: P, children: ln })
          ] })
        ] })
      ]
    }
  );
}
export {
  vn as FolderStack
};
