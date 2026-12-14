import "./folder-stack.css";
import "./pui-foundation.css";
import { jsxs as N, jsx as d, Fragment as we } from "react/jsx-runtime";
import { isComposing as xe } from "@ui-sdk/core";
import { g as ye } from "./chunks/keyboard-CWo-RCLL.js";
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
function Pe(t, e, c) {
  const o = qe(c), a = e === null || t === e ? 0 : Math.sign(t - e) * Ae, r = Se * t + a, i = se * o * Math.sin(r * oe), g = -146 * o + se * o * (1 - Math.cos(r * oe)), s = e !== null && t === e;
  return { x: i, y: s ? g - Me : g, s: 0.5 * o * (s ? Ie : 1), r };
}
function ce(t) {
  return Math.min(1, (t.w - 40) / 200, (t.h - 96) / 250);
}
function Fe(t) {
  return { x: 0, y: (t.h - 28) / 2 - (t.h - le), s: ce(t), r: 0 };
}
function $e(t) {
  return (t.h - 28) / 2 + 125 * ce(t) + 14;
}
function Le({ x: t, y: e, s: c, r: o }) {
  const a = [];
  return t && a.push(`translateX(${t}px)`), e && a.push(`translateY(${e}px)`), c !== 1 && a.push(`scale(${c})`), o && a.push(`rotate(${o}deg)`), a.length ? a.join(" ") : "none";
}
const De = 35, ze = 12, Ge = 20, Ue = 61, Ke = (t, e) => t.x === e.x && t.y === e.y && t.s === e.s && t.r === e.r;
class Oe {
  cards = [];
  front = null;
  back = null;
  rigs = [];
  flap = new T(0, te);
  lift = new T(1, re);
  ticker = new ke((e, c) => this.frame(e, c));
  update(e, c, o) {
    const a = performance.now(), r = Math.max(0, ...e.map((i) => Math.abs(i.offset)));
    this.rigs.length = Math.min(this.rigs.length, e.length), e.forEach((i, g) => {
      const s = this.rigs[g];
      if (!s) {
        this.rigs[g] = this.rest(i);
        return;
      }
      if (s.place === i.place && Ke(s.target, i.pose)) return;
      const _ = s.place === "preview", y = i.place === "preview" || _ ? Te : i.place === "fan" ? I : Ee, R = i.place === "preview" || _ ? 0 : i.place === "fan" ? De * Math.abs(i.offset) : ze + Ge * (r - Math.abs(i.offset));
      if (s.place = i.place, s.target = i.pose, i.place === "preview" && (s.flying = !0), o) {
        s.pending = null, this.aim(s, i.pose, y);
        for (const F of [s.x, s.y, s.s, s.r]) F.snap();
        i.place !== "preview" && (s.flying = !1);
      } else R > 0 ? s.pending = { at: a + R, pose: i.pose, config: y } : (s.pending = null, this.aim(s, i.pose, y));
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
      const i = [r.x, r.y, r.s, r.r];
      for (const s of i) (s.x !== s.target || s.v) && s.step(o);
      const g = i.every((s) => s.x === s.target && !s.v) && !r.pending;
      r.flying && g && r.place !== "preview" && (r.flying = !1), g || (a = !0);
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
      a && (a.style.zIndex = String(e.flying ? Ue : c + 1));
    }), this.front && (this.front.style.transform = this.flap.x ? `perspective(520px) rotateX(${this.flap.x}deg)` : "perspective(520px)"), this.back && (this.back.style.transform = this.lift.x === 1 ? "none" : `scaleY(${this.lift.x})`);
  }
}
const Be = "_root_1mdxq_1", He = "_anchor_1mdxq_28", je = "_back_1mdxq_35", We = "_files_1mdxq_63", Ye = "_file_1mdxq_63", Xe = "_card_1mdxq_76", Ze = "_image_1mdxq_95", Je = "_front_1mdxq_103", Qe = "_trigger_1mdxq_133", Ve = "_label_1mdxq_148", en = "_name_1mdxq_163", nn = "_count_1mdxq_167", tn = "_scrim_1mdxq_174", rn = "_preview_1mdxq_184", sn = "_previewTitle_1mdxq_196", on = "_close_1mdxq_211", p = {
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
}, ln = /* @__PURE__ */ N("svg", { xmlns: "http://www.w3.org/2000/svg", width: "var(--pui-icon-md)", height: "var(--pui-icon-md)", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "var(--pui-icon-stroke, 2)", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ d("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ d("path", { d: "m6 6 12 12" })
] }), ie = (t) => t.title ?? t.alt, cn = { w: 520, h: 400 };
function vn({
  items: t,
  label: e,
  open: c,
  defaultOpen: o = !1,
  onOpenChange: a,
  openOnHover: r = !0,
  onPreview: i,
  maxVisible: g = 5,
  className: s
}) {
  const _ = be(), y = ee(), R = ee(), [F, ae] = E(o), h = c ?? F, [u, $] = E(null), [L, K] = E(null), [ue, q] = E(null), [fe, O] = E(null), [B, pe] = E(null), S = B ?? cn, H = v(null), j = v(null), W = v(null), Y = v(null), X = v(null), w = v(null);
  w.current ??= new Oe();
  const x = v(o), D = v(!1), z = v(!1), b = t.slice(0, Math.max(0, g)), Z = (b.length - 1) / 2, J = h && u === null ? ue ?? fe : null, A = (n) => {
    n !== h && (c === void 0 && ae(n), n || q(null), a?.(n));
  };
  !h && u !== null && $(null), G(() => {
    const n = H.current;
    if (!n) return;
    const f = () => {
      const m = n.clientWidth, M = n.clientHeight;
      pe((k) => k && k.w === m && k.h === M ? k : { w: m, h: M });
    };
    f();
    const l = new ResizeObserver(f);
    return l.observe(n), () => l.disconnect();
  }, []), G(() => {
    if (!B) return;
    const n = b.map((f, l) => {
      const m = l - Z;
      return u === l ? { offset: m, place: "preview", pose: Fe(S) } : h && u === null ? { offset: m, place: "fan", pose: Pe(m, J === null ? null : J - Z, S) } : { offset: m, place: "folder", pose: Ce(m) };
    });
    w.current.update(n, h, _);
  }), ne(() => () => w.current?.stop(), []), G(() => {
    const n = W.current, f = Y.current;
    if (!n || !f) return;
    for (const m of [...n.getAnimations(), ...f.getAnimations()]) m.cancel();
    const l = (m, M, k) => m.animate([{ opacity: 1 - M }, { opacity: M }], k);
    if (u !== null) {
      l(n, 1, { duration: _ ? 100 : 200, easing: U, fill: "both" }), l(f, 1, { duration: 200, delay: _ ? 0 : 100, easing: U, fill: "both" });
      return;
    }
    l(f, 0, { duration: 100, easing: Ne, fill: "forwards" }), l(n, 0, { duration: _ ? 100 : 200, easing: U, fill: "forwards" }).onfinish = () => K(null);
  }, [u, L !== null, _]);
  const C = v(null);
  ne(() => {
    u !== null ? X.current?.focus() : C.current !== null && w.current.cards[C.current]?.focus(), C.current = null;
  }, [u]);
  const de = (n) => {
    x.current = !0, $(n), K(n), i?.(b[n]);
  }, P = () => {
    u !== null && (C.current = u, $(null), i?.(null));
  }, he = () => {
    h && x.current ? (x.current = !1, D.current = z.current, A(!1)) : (x.current = !0, A(!0));
  }, me = (n) => {
    n.pointerType !== "mouse" || !r || D.current || h || (x.current = !1, A(!0));
  }, ge = (n) => {
    z.current = !1, D.current = !1, q(null), n.pointerType === "mouse" && h && !x.current && u === null && A(!1);
  }, ve = (n) => {
    xe(n) || n.key === "Escape" && (u !== null ? (n.preventDefault(), P()) : h && (n.preventDefault(), x.current = !1, A(!1), j.current?.focus()));
  }, _e = (n, f) => {
    const l = ye(n, f, b.length);
    l < 0 || (n.preventDefault(), w.current.cards[l]?.focus());
  }, Q = `${t.length} ${t.length === 1 ? "file" : "files"}`, V = L === null ? null : b[L];
  return /* @__PURE__ */ N(
    "div",
    {
      ref: H,
      className: s ? `${p.root} ${s}` : p.root,
      "data-open": h ? "" : void 0,
      "data-preview": u !== null ? "" : void 0,
      onPointerEnter: () => z.current = !0,
      onPointerLeave: ge,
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
            "aria-controls": y,
            "aria-label": `${e}, ${Q}`,
            onClick: he,
            onPointerEnter: me
          }
        ),
        /* @__PURE__ */ N("div", { className: p.anchor, style: { top: S.h - le }, children: [
          /* @__PURE__ */ d("div", { ref: (n) => {
            w.current.back = n;
          }, className: p.back, "aria-hidden": "true" }),
          /* @__PURE__ */ d("ul", { id: y, className: p.files, "aria-label": `${e} files`, inert: !h, children: b.map((n, f) => /* @__PURE__ */ d("li", { className: p.file, children: /* @__PURE__ */ d(
            "button",
            {
              ref: (l) => {
                w.current.cards[f] = l;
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
            w.current.front = n;
          }, className: p.front, "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ N("p", { className: p.label, "aria-hidden": "true", children: [
          /* @__PURE__ */ d("span", { className: p.name, children: e }),
          /* @__PURE__ */ d("span", { className: p.count, children: Q })
        ] }),
        V && /* @__PURE__ */ N(we, { children: [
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
