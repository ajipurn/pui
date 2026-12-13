import "./folder-stack.css";
import "./pui-foundation.css";
import { jsxs as N, jsx as d, Fragment as we } from "react/jsx-runtime";
import { isComposing as ye } from "@ui-sdk/core";
import { g as xe } from "./chunks/keyboard-CWo-RCLL.js";
import { useId as ee, useState as E, useRef as v, useLayoutEffect as U, useEffect as ne } from "react";
import { u as be } from "./chunks/use-reduced-motion-D6botKIT.js";
import { E as T, T as ke } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
const I = { omega: 14.6, zeta: 1 }, Ee = { omega: 17.8, zeta: 1 }, Te = { omega: 17.3, zeta: 1 }, te = { omega: 17.6, zeta: 1 }, re = { omega: 25.3, zeta: 1 }, K = "cubic-bezier(0.22, 1, 0.36, 1)", Ne = "cubic-bezier(0.7, 0, 0.84, 0)", le = 160, Re = 178, Se = 13, Ae = 3.5, se = 320, Me = 16, Ie = 1.06, oe = Math.PI / 180;
function Ce(t) {
  return Math.min(1, Math.max(0.55, t.w / 460));
}
function Pe(t) {
  return { x: 12 * t, y: 35 + 4 * Math.abs(t), s: 0.44, r: 4 * t };
}
function Fe(t, e, c) {
  const o = Ce(c), a = e === null || t === e ? 0 : Math.sign(t - e) * Ae, r = Se * t + a, i = se * o * Math.sin(r * oe), m = -146 * o + se * o * (1 - Math.cos(r * oe)), s = e !== null && t === e;
  return { x: i, y: s ? m - Me : m, s: 0.5 * o * (s ? Ie : 1), r };
}
function ce(t) {
  return Math.min(1, (t.w - 40) / 200, (t.h - 96) / 250);
}
function $e(t) {
  return { x: 0, y: (t.h - 28) / 2 - (t.h - le), s: ce(t), r: 0 };
}
function Le(t) {
  return (t.h - 28) / 2 + 125 * ce(t) + 14;
}
function De({ x: t, y: e, s: c, r: o }) {
  const a = [];
  return t && a.push(`translateX(${t}px)`), e && a.push(`translateY(${e}px)`), c !== 1 && a.push(`scale(${c})`), o && a.push(`rotate(${o}deg)`), a.length ? a.join(" ") : "none";
}
const ze = 35, Ge = 12, Ue = 20, Ke = 61, Oe = (t, e) => t.x === e.x && t.y === e.y && t.s === e.s && t.r === e.r;
class Be {
  cards = [];
  front = null;
  back = null;
  rigs = [];
  flap = new T(0, te);
  lift = new T(1, re);
  ticker = new ke((e, c) => this.frame(e, c));
  update(e, c, o) {
    const a = performance.now(), r = Math.max(0, ...e.map((i) => Math.abs(i.offset)));
    this.rigs.length = Math.min(this.rigs.length, e.length), e.forEach((i, m) => {
      const s = this.rigs[m];
      if (!s) {
        this.rigs[m] = this.rest(i);
        return;
      }
      if (s.place === i.place && Oe(s.target, i.pose)) return;
      const _ = s.place === "preview", x = i.place === "preview" || _ ? Te : i.place === "fan" ? I : Ee, R = i.place === "preview" || _ ? 0 : i.place === "fan" ? ze * Math.abs(i.offset) : Ge + Ue * (r - Math.abs(i.offset));
      if (s.place = i.place, s.target = i.pose, i.place === "preview" && (s.flying = !0), o) {
        s.pending = null, this.aim(s, i.pose, x);
        for (const $ of [s.x, s.y, s.s, s.r]) $.snap();
        i.place !== "preview" && (s.flying = !1);
      } else R > 0 ? s.pending = { at: a + R, pose: i.pose, config: x } : (s.pending = null, this.aim(s, i.pose, x));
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
      const m = i.every((s) => s.x === s.target && !s.v) && !r.pending;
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
      o.style.transform = De({ x: e.x.x, y: e.y.x, s: e.s.x, r: e.r.x });
      const a = o.parentElement;
      a && (a.style.zIndex = String(e.flying ? Ke : c + 1));
    }), this.front && (this.front.style.transform = this.flap.x ? `perspective(520px) rotateX(${this.flap.x}deg)` : "perspective(520px)"), this.back && (this.back.style.transform = this.lift.x === 1 ? "none" : `scaleY(${this.lift.x})`);
  }
}
const He = "_root_1rf22_1", je = "_anchor_1rf22_28", We = "_back_1rf22_35", Ye = "_files_1rf22_63", Xe = "_file_1rf22_63", Ze = "_card_1rf22_76", qe = "_image_1rf22_95", Je = "_front_1rf22_103", Qe = "_trigger_1rf22_133", Ve = "_label_1rf22_148", en = "_name_1rf22_163", nn = "_count_1rf22_167", tn = "_scrim_1rf22_174", rn = "_preview_1rf22_184", sn = "_previewTitle_1rf22_196", on = "_close_1rf22_211", p = {
  root: He,
  anchor: je,
  back: We,
  files: Ye,
  file: Xe,
  card: Ze,
  image: qe,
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
] }), ie = (t) => t.title ?? t.alt, cn = { w: 520, h: 400 };
function vn({
  items: t,
  label: e,
  open: c,
  defaultOpen: o = !1,
  onOpenChange: a,
  openOnHover: r = !0,
  onPreview: i,
  maxVisible: m = 5,
  className: s
}) {
  const _ = be(), x = ee(), R = ee(), [$, ae] = E(o), h = c ?? $, [u, L] = E(null), [D, O] = E(null), [ue, C] = E(null), [fe, B] = E(null), [H, pe] = E(null), S = H ?? cn, j = v(null), W = v(null), Y = v(null), X = v(null), Z = v(null), w = v(null);
  w.current ??= new Be();
  const y = v(o), z = v(!1), G = v(!1), b = t.slice(0, Math.max(0, m)), q = (b.length - 1) / 2, J = h && u === null ? ue ?? fe : null, A = (n) => {
    n !== h && (c === void 0 && ae(n), n || C(null), a?.(n));
  };
  !h && u !== null && L(null), U(() => {
    const n = j.current;
    if (!n) return;
    const f = () => {
      const g = n.clientWidth, M = n.clientHeight;
      pe((k) => k && k.w === g && k.h === M ? k : { w: g, h: M });
    };
    f();
    const l = new ResizeObserver(f);
    return l.observe(n), () => l.disconnect();
  }, []), U(() => {
    if (!H) return;
    const n = b.map((f, l) => {
      const g = l - q;
      return u === l ? { offset: g, place: "preview", pose: $e(S) } : h && u === null ? { offset: g, place: "fan", pose: Fe(g, J === null ? null : J - q, S) } : { offset: g, place: "folder", pose: Pe(g) };
    });
    w.current.update(n, h, _);
  }), ne(() => () => w.current?.stop(), []), U(() => {
    const n = Y.current, f = X.current;
    if (!n || !f) return;
    for (const g of [...n.getAnimations(), ...f.getAnimations()]) g.cancel();
    const l = (g, M, k) => g.animate([{ opacity: 1 - M }, { opacity: M }], k);
    if (u !== null) {
      l(n, 1, { duration: _ ? 100 : 200, easing: K, fill: "both" }), l(f, 1, { duration: 200, delay: _ ? 0 : 100, easing: K, fill: "both" });
      return;
    }
    l(f, 0, { duration: 100, easing: Ne, fill: "forwards" }), l(n, 0, { duration: _ ? 100 : 200, easing: K, fill: "forwards" }).onfinish = () => O(null);
  }, [u, D !== null, _]);
  const P = v(null);
  ne(() => {
    u !== null ? Z.current?.focus() : P.current !== null && w.current.cards[P.current]?.focus(), P.current = null;
  }, [u]);
  const de = (n) => {
    y.current = !0, L(n), O(n), i?.(b[n]);
  }, F = () => {
    u !== null && (P.current = u, L(null), i?.(null));
  }, he = () => {
    h && y.current ? (y.current = !1, z.current = G.current, A(!1)) : (y.current = !0, A(!0));
  }, ge = (n) => {
    n.pointerType !== "mouse" || !r || z.current || h || (y.current = !1, A(!0));
  }, me = (n) => {
    G.current = !1, z.current = !1, C(null), n.pointerType === "mouse" && h && !y.current && u === null && A(!1);
  }, ve = (n) => {
    ye(n) || n.key === "Escape" && (u !== null ? (n.preventDefault(), F()) : h && (n.preventDefault(), y.current = !1, A(!1), W.current?.focus()));
  }, _e = (n, f) => {
    const l = xe(n, f, b.length);
    l < 0 || (n.preventDefault(), w.current.cards[l]?.focus());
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
            w.current.back = n;
          }, className: p.back, "aria-hidden": "true" }),
          /* @__PURE__ */ d("ul", { id: x, className: p.files, "aria-label": `${e} files`, inert: !h, children: b.map((n, f) => /* @__PURE__ */ d("li", { className: p.file, children: /* @__PURE__ */ d(
            "button",
            {
              ref: (l) => {
                w.current.cards[f] = l;
              },
              type: "button",
              className: p.card,
              "aria-label": `Preview ${ie(n)}`,
              tabIndex: u === null ? 0 : -1,
              onClick: () => u === f ? F() : de(f),
              onKeyDown: (l) => _e(l, f),
              onPointerEnter: (l) => l.pointerType === "mouse" && u === null && C(f),
              onPointerLeave: () => C((l) => l === f ? null : l),
              onFocus: () => u === null && B(f),
              onBlur: () => B((l) => l === f ? null : l),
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
          /* @__PURE__ */ N("div", { ref: X, className: p.preview, role: "dialog", "aria-labelledby": R, "data-leaving": u === null ? "" : void 0, children: [
            /* @__PURE__ */ d("p", { id: R, className: p.previewTitle, style: { top: Le(S) }, children: ie(V) }),
            /* @__PURE__ */ d("button", { ref: Z, type: "button", className: p.close, "aria-label": "Close preview", onClick: F, children: ln })
          ] })
        ] })
      ]
    }
  );
}
export {
  vn as FolderStack
};
