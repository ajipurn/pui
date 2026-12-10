import "./model-picker.css";
import { jsxs as c, jsx as e, Fragment as oe } from "react/jsx-runtime";
import { useState as H, useEffect as ve, useRef as v, useLayoutEffect as U, useId as be, useReducer as ct, useMemo as fe } from "react";
import { createPortal as Nt } from "react-dom";
function ae({ className: r, children: s }) {
  return /* @__PURE__ */ e("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: r, "aria-hidden": "true", children: s });
}
const et = ({ className: r }) => /* @__PURE__ */ e(ae, { className: r, children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), Et = ({ className: r }) => /* @__PURE__ */ e(ae, { className: r, children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) }), Ft = ({ className: r }) => /* @__PURE__ */ e(ae, { className: r, children: /* @__PURE__ */ e("path", { d: "m9 18 6-6-6-6" }) }), Lt = ({ className: r }) => /* @__PURE__ */ e(ae, { className: r, children: /* @__PURE__ */ e("path", { d: "m15 18-6-6 6-6" }) }), St = ({ className: r }) => /* @__PURE__ */ c(ae, { className: r, children: [
  /* @__PURE__ */ e("path", { d: "m12 14 4-4" }),
  /* @__PURE__ */ e("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
] }), zt = ({ className: r }) => /* @__PURE__ */ c(ae, { className: r, children: [
  /* @__PURE__ */ e("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }),
  /* @__PURE__ */ e("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }),
  /* @__PURE__ */ e("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })
] }), Se = { omega: 23.5, zeta: 0.94 }, At = { omega: 18, zeta: 1 };
class ge {
  constructor(s, { omega: o, zeta: d }, h = 0.01) {
    this.x = s, this.eps = h, this.target = s, this.omega = o, this.zeta = d;
  }
  x;
  eps;
  v = 0;
  target;
  omega;
  zeta;
  snap(s = this.target) {
    this.x = this.target = s, this.v = 0;
  }
  step(s) {
    const o = this.omega * this.omega, d = 2 * this.zeta * this.omega;
    for (let h = Math.min(s, 0.064); h > 1e-9; h -= 1 / 240) {
      const k = Math.min(0.004166666666666667, h);
      this.v += (-o * (this.x - this.target) - d * this.v) * k, this.x += this.v * k;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class ze {
  constructor(s) {
    this.frame = s;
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
  run = (s) => {
    const o = Math.max(0, (s - this.last) / 1e3);
    this.last = s, this.raf = 0, this.frame(o) && (this.raf = requestAnimationFrame(this.run));
  };
}
function lt(r) {
  const [s, o] = H(() => typeof matchMedia == "function" && matchMedia(r).matches);
  return ve(() => {
    const d = matchMedia(r), h = () => o(d.matches);
    return h(), d.addEventListener("change", h), () => d.removeEventListener("change", h);
  }, [r]), s;
}
const Ot = () => lt("(prefers-reduced-motion: reduce)"), ce = "cubic-bezier(0.22, 1, 0.36, 1)", Tt = "_root_cxdsl_2", It = "_menu_cxdsl_3", Bt = "_stage_cxdsl_55", Dt = "_trigger_cxdsl_66", Gt = "_triggerMark_cxdsl_107", Ht = "_triggerMarkLayer_cxdsl_115", Rt = "_mark_cxdsl_120", Pt = "_triggerText_cxdsl_126", Vt = "_triggerInner_cxdsl_133", Kt = "_measure_cxdsl_148", qt = "_triggerName_cxdsl_157", Ut = "_triggerEffort_cxdsl_164", Wt = "_chevron_cxdsl_169", Yt = "_summary_cxdsl_184", Qt = "_descriptionSlot_cxdsl_192", Xt = "_description_cxdsl_192", jt = "_facts_cxdsl_209", Zt = "_fact_cxdsl_209", Jt = "_swap_cxdsl_260", er = "_note_cxdsl_273", tr = "_changeSlot_cxdsl_280", rr = "_change_cxdsl_280", nr = "_srOnly_cxdsl_304", or = "_popper_cxdsl_316", ar = "_effortMenu_cxdsl_352", ir = "_moreMenu_cxdsl_353", sr = "_autoHeight_cxdsl_379", cr = "_list_cxdsl_383", lr = "_highlight_cxdsl_392", dr = "_item_cxdsl_405", ur = "_row_cxdsl_406", mr = "_itemMark_cxdsl_423", fr = "_itemText_cxdsl_429", pr = "_itemName_cxdsl_436", hr = "_itemBlurb_cxdsl_450", gr = "_check_cxdsl_459", vr = "_separator_cxdsl_472", br = "_rowIcon_cxdsl_482", xr = "_rowLabel_cxdsl_490", _r = "_rowValue_cxdsl_494", kr = "_rowChevron_cxdsl_502", yr = "_effortItem_cxdsl_511", wr = "_groupLabel_cxdsl_516", Mr = "_compact_cxdsl_528", Cr = "_compactMark_cxdsl_533", $r = "_compactName_cxdsl_539", Nr = "_tag_cxdsl_548", Er = "_page_cxdsl_564", Fr = "_back_cxdsl_568", i = {
  root: Tt,
  menu: It,
  stage: Bt,
  trigger: Dt,
  triggerMark: Gt,
  triggerMarkLayer: Ht,
  mark: Rt,
  triggerText: Pt,
  triggerInner: Vt,
  measure: Kt,
  triggerName: qt,
  triggerEffort: Ut,
  chevron: Wt,
  summary: Yt,
  descriptionSlot: Qt,
  description: Xt,
  facts: jt,
  fact: Zt,
  swap: Jt,
  note: er,
  changeSlot: tr,
  change: rr,
  srOnly: nr,
  popper: or,
  effortMenu: ar,
  moreMenu: ir,
  autoHeight: sr,
  list: cr,
  highlight: lr,
  item: dr,
  row: ur,
  itemMark: mr,
  itemText: fr,
  itemName: pr,
  default: "_default_cxdsl_444",
  itemBlurb: hr,
  check: gr,
  separator: vr,
  rowIcon: br,
  rowLabel: xr,
  rowValue: _r,
  rowChevron: kr,
  effortItem: yr,
  groupLabel: wr,
  compact: Mr,
  compactMark: Cr,
  compactName: $r,
  tag: Nr,
  page: Er,
  back: Fr
};
function tt(r, s) {
  const [o, d] = H(r);
  return r && !o && d(!0), ve(() => {
    if (r || !o) return;
    if (s) return d(!1);
    const h = setTimeout(() => d(!1), 110);
    return () => clearTimeout(h);
  }, [r, o, s]), o ? r ? "open" : "closed" : null;
}
const G = 12, K = 8, rt = (r, s, o) => Math.max(s, Math.min(r, o)), nt = (r) => Math.round(r * devicePixelRatio) / devicePixelRatio;
function Lr(r, s, o, d) {
  const h = document.documentElement.clientWidth, k = document.documentElement.clientHeight;
  if (!d) {
    const u = k - G - (r.bottom + K), m = r.top - K - G, C = o <= u ? "bottom" : o <= m ? "top" : u >= m ? "bottom" : "top", $ = C === "bottom" ? u : m, O = Math.min(o, $), E = r.left + r.width / 2, y = rt(E - s / 2, G, h - G - s);
    return {
      x: y,
      y: C === "bottom" ? r.bottom + K : r.top - K - O,
      side: C,
      availableHeight: $,
      availableWidth: h - 2 * G,
      origin: `${E - y}px ${C === "bottom" ? 0 : O}px`
    };
  }
  const b = h - G - (r.right + K), L = r.left - K - G, N = s <= b ? "right" : s <= L ? "left" : b >= L ? "right" : "left", M = k - 2 * G;
  return {
    x: N === "right" ? r.right + K : r.left - K - s,
    // The list's padding and the border line the first item up with the row.
    y: rt(r.top - 7, G, k - G - Math.min(o, M)),
    side: N,
    availableHeight: M,
    availableWidth: N === "right" ? b : L,
    origin: N === "right" ? "0px 0px" : "100% 0px"
  };
}
function ot(r) {
  const { state: s, menuRef: o, page: d, pointer: h } = r, k = v(null), b = v(null), L = v(null), N = v(null), M = v(null), u = v(null), m = v(r);
  m.current = r, U(() => {
    const p = o.current, f = m.current.host();
    if (f) {
      const T = getComputedStyle(f);
      p.style.colorScheme = T.colorScheme, p.style.fontFamily = T.fontFamily;
    }
    const x = () => {
      const T = m.current.anchor();
      if (!T || !k.current) return;
      const l = Lr(T.getBoundingClientRect(), p.offsetWidth, p.offsetHeight, !!m.current.beside);
      k.current.style.transform = `translate(${nt(l.x)}px, ${nt(l.y)}px)`, p.dataset.side = l.side, p.style.setProperty("--mp-origin", l.origin), p.style.setProperty("--mp-available-height", `${l.availableHeight}px`), p.style.setProperty("--mp-available-width", `${l.availableWidth}px`);
    };
    x();
    const B = new ResizeObserver(x);
    return B.observe(p), addEventListener("resize", x), addEventListener("scroll", x, !0), () => {
      B.disconnect(), removeEventListener("resize", x), removeEventListener("scroll", x, !0);
    };
  }, [o]);
  const C = v(null);
  U(() => {
    const p = L.current, f = new ge(0, Se, 0.05), x = new ge(0, Se, 0.05);
    let B = !1, T = null;
    const l = (S) => {
      T?.removeAttribute("data-highlighted"), S?.setAttribute("data-highlighted", ""), T = S;
    }, j = () => {
      p.style.transform = `translateY(${f.x}px)`, p.style.height = `${x.x}px`;
    }, R = new ze((S) => (f.step(S), x.step(S), j(), !(f.resting && x.resting)));
    C.current = {
      show(S) {
        let g = 0;
        for (let I = S; I && I !== b.current; I = I.offsetParent) g += I.offsetTop;
        const w = S.offsetHeight;
        !B || m.current.reduced || !h.current ? (R.stop(), f.snap(g), x.snap(w), j()) : (f.target = g, x.target = w, R.kick()), B = !0, p.style.opacity = "1", l(S);
      },
      hide() {
        B = !1, p.style.opacity = "0", l(null);
      }
    };
    const D = b.current, A = (S) => {
      const g = S.target.closest("[data-item]");
      g && D.contains(g) && C.current?.show(g);
    }, le = (S) => {
      const g = S.relatedTarget;
      (!g?.closest("[data-item]") || !D.contains(g)) && C.current?.hide();
    };
    return D.addEventListener("focusin", A), D.addEventListener("focusout", le), () => {
      R.stop(), D.removeEventListener("focusin", A), D.removeEventListener("focusout", le);
    };
  }, [h]);
  const $ = v(null), O = v(d);
  U(() => {
    if (d === void 0) return;
    const p = N.current, f = M.current;
    if (!$.current) {
      const l = new ge(f.offsetHeight, At, 0.1), j = new ze((R) => (l.step(R), p.style.height = `${l.x}px`, !l.resting));
      $.current = { spring: l, ticker: j };
    }
    const { spring: x, ticker: B } = $.current, T = O.current !== d;
    if (O.current = d, T && C.current?.hide(), T && !m.current.reduced) {
      x.target = f.offsetHeight, B.kick();
      const l = 12 * (m.current.direction ?? 1);
      u.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: ce }), u.current?.animate([{ transform: `translateX(${l}px)` }, { transform: "none" }], { duration: 170, easing: ce });
    } else
      B.stop(), x.snap(f.offsetHeight), p.style.height = `${x.x}px`;
  }, [d]), U(() => {
    if (d === void 0) return;
    const p = new ResizeObserver(() => {
      const f = $.current;
      !f || !M.current || !f.spring.resting || (f.spring.snap(M.current.offsetHeight), N.current.style.height = `${f.spring.x}px`);
    });
    return p.observe(M.current), () => {
      p.disconnect(), $.current?.ticker.stop();
    };
  }, [d === void 0]);
  const E = (p) => {
    if (p.pointerType !== "mouse" || s !== "open" || m.current.ignorePointer?.(p)) return;
    h.current = !0;
    const f = o.current, x = p.target.closest("[data-item]");
    x && f.contains(x) ? (document.activeElement !== x && x.focus({ preventScroll: !0 }), m.current.onItemHover?.(x)) : f.contains(document.activeElement) && document.activeElement !== f && f.focus({ preventScroll: !0 });
  }, y = (p) => {
    if (p.pointerType !== "mouse" || s !== "open" || m.current.ignorePointer?.(p)) return;
    const f = o.current;
    f.contains(document.activeElement) && document.activeElement !== f && f.focus({ preventScroll: !0 });
  }, W = /* @__PURE__ */ c("div", { ref: b, className: i.list, "data-page": d, children: [
    /* @__PURE__ */ e("span", { ref: L, className: i.highlight, "aria-hidden": "true" }),
    d === void 0 ? r.children : /* @__PURE__ */ e("div", { ref: u, className: i.page, children: r.children }, d)
  ] });
  return Nt(
    /* @__PURE__ */ e("div", { ref: k, className: i.popper, children: /* @__PURE__ */ e(
      "div",
      {
        ref: o,
        role: "menu",
        "aria-orientation": "vertical",
        "aria-label": r.label,
        "aria-labelledby": r.labelledBy,
        id: r.id,
        tabIndex: -1,
        "data-state": s,
        className: r.className,
        onKeyDown: (p) => {
          h.current = !1, r.onKeyDown(p);
        },
        onPointerMove: E,
        onPointerLeave: y,
        children: d === void 0 ? W : /* @__PURE__ */ e("div", { ref: N, className: i.autoHeight, children: /* @__PURE__ */ e("div", { ref: M, children: W }) })
      }
    ) }),
    document.body
  );
}
function Sr({ className: r, style: s }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: r, style: s, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function zr({ className: r, style: s }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", className: r, style: s, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
function Ar({ className: r, style: s }) {
  const o = be();
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", className: r, style: s, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: "#3186FF" }),
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-0-${o})` }),
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-1-${o})` }),
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-2-${o})` }),
    /* @__PURE__ */ c("defs", { children: [
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-0-${o}`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-1-${o}`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-2-${o}`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ e("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function Or({ className: r, style: s }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", fillRule: "evenodd", role: "img", "aria-label": "Grok", className: r, style: s, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" }) });
}
function Tr({ className: r, style: s }) {
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Mistral AI", className: r, style: s, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z", fill: "gold" }),
    /* @__PURE__ */ e("path", { d: "M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z", fill: "#FFAF00" }),
    /* @__PURE__ */ e("path", { d: "M3.428 10.258h17.144v3.428H3.428v-3.428z", fill: "#FF8205" }),
    /* @__PURE__ */ e("path", { d: "M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z", fill: "#FA500F" }),
    /* @__PURE__ */ e("path", { d: "M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z", fill: "#E10500" })
  ] });
}
function Ir({ className: r, style: s }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "DeepSeek", className: r, style: s, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z", fill: "#4D6BFE" }) });
}
function Br({ className: r, style: s }) {
  const o = be();
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Meta", className: r, style: s, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M6.897 4h-.024l-.031 2.615h.022c1.715 0 3.046 1.357 5.94 6.246l.175.297.012.02 1.62-2.438-.012-.019a48.763 48.763 0 00-1.098-1.716 28.01 28.01 0 00-1.175-1.629C10.413 4.932 8.812 4 6.896 4z", fill: `url(#lobe-icons-meta-0-${o})` }),
    /* @__PURE__ */ e("path", { d: "M6.873 4C4.95 4.01 3.247 5.258 2.02 7.17a4.352 4.352 0 00-.01.017l2.254 1.231.011-.017c.718-1.083 1.61-1.774 2.568-1.785h.021L6.896 4h-.023z", fill: `url(#lobe-icons-meta-1-${o})` }),
    /* @__PURE__ */ e("path", { d: "M2.019 7.17l-.011.017C1.2 8.447.598 9.995.274 11.664l-.005.022 2.534.6.004-.022c.27-1.467.786-2.828 1.456-3.845l.011-.017L2.02 7.17z", fill: `url(#lobe-icons-meta-2-${o})` }),
    /* @__PURE__ */ e("path", { d: "M2.807 12.264l-2.533-.6-.005.022c-.177.918-.267 1.851-.269 2.786v.023l2.598.233v-.023a12.591 12.591 0 01.21-2.44z", fill: `url(#lobe-icons-meta-3-${o})` }),
    /* @__PURE__ */ e("path", { d: "M2.677 15.537a5.462 5.462 0 01-.079-.813v-.022L0 14.468v.024a8.89 8.89 0 00.146 1.652l2.535-.585a4.106 4.106 0 01-.004-.022z", fill: `url(#lobe-icons-meta-4-${o})` }),
    /* @__PURE__ */ e("path", { d: "M3.27 16.89c-.284-.31-.484-.756-.589-1.328l-.004-.021-2.535.585.004.021c.192 1.01.568 1.85 1.106 2.487l.014.017 2.018-1.745a2.106 2.106 0 01-.015-.016z", fill: `url(#lobe-icons-meta-5-${o})` }),
    /* @__PURE__ */ e("path", { d: "M10.78 9.654c-1.528 2.35-2.454 3.825-2.454 3.825-2.035 3.2-2.739 3.917-3.871 3.917a1.545 1.545 0 01-1.186-.508l-2.017 1.744.014.017C2.01 19.518 3.058 20 4.356 20c1.963 0 3.374-.928 5.884-5.33l1.766-3.13a41.283 41.283 0 00-1.227-1.886z", fill: "#0082FB" }),
    /* @__PURE__ */ e("path", { d: "M13.502 5.946l-.016.016c-.4.43-.786.908-1.16 1.416.378.483.768 1.024 1.175 1.63.48-.743.928-1.345 1.367-1.807l.016-.016-1.382-1.24z", fill: `url(#lobe-icons-meta-6-${o})` }),
    /* @__PURE__ */ e("path", { d: "M20.918 5.713C19.853 4.633 18.583 4 17.225 4c-1.432 0-2.637.787-3.723 1.944l-.016.016 1.382 1.24.016-.017c.715-.747 1.408-1.12 2.176-1.12.826 0 1.6.39 2.27 1.075l.015.016 1.589-1.425-.016-.016z", fill: "#0082FB" }),
    /* @__PURE__ */ e("path", { d: "M23.998 14.125c-.06-3.467-1.27-6.566-3.064-8.396l-.016-.016-1.588 1.424.015.016c1.35 1.392 2.277 3.98 2.361 6.971v.023h2.292v-.022z", fill: `url(#lobe-icons-meta-7-${o})` }),
    /* @__PURE__ */ e("path", { d: "M23.998 14.15v-.023h-2.292v.022c.004.14.006.282.006.424 0 .815-.121 1.474-.368 1.95l-.011.022 1.708 1.782.013-.02c.62-.96.946-2.293.946-3.91 0-.083 0-.165-.002-.247z", fill: `url(#lobe-icons-meta-8-${o})` }),
    /* @__PURE__ */ e("path", { d: "M21.344 16.52l-.011.02c-.214.402-.519.67-.917.787l.778 2.462a3.493 3.493 0 00.438-.182 3.558 3.558 0 001.366-1.218l.044-.065.012-.02-1.71-1.784z", fill: `url(#lobe-icons-meta-9-${o})` }),
    /* @__PURE__ */ e("path", { d: "M19.92 17.393c-.262 0-.492-.039-.718-.14l-.798 2.522c.449.153.927.222 1.46.222.492 0 .943-.073 1.352-.215l-.78-2.462c-.167.05-.341.075-.517.073z", fill: `url(#lobe-icons-meta-10-${o})` }),
    /* @__PURE__ */ e("path", { d: "M18.323 16.534l-.014-.017-1.836 1.914.016.017c.637.682 1.246 1.105 1.937 1.337l.797-2.52c-.291-.125-.573-.353-.9-.731z", fill: `url(#lobe-icons-meta-11-${o})` }),
    /* @__PURE__ */ e("path", { d: "M18.309 16.515c-.55-.642-1.232-1.712-2.303-3.44l-1.396-2.336-.011-.02-1.62 2.438.012.02.989 1.668c.959 1.61 1.74 2.774 2.493 3.585l.016.016 1.834-1.914a2.353 2.353 0 01-.014-.017z", fill: `url(#lobe-icons-meta-12-${o})` }),
    /* @__PURE__ */ c("defs", { children: [
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-0-${o}`, x1: "75.897%", x2: "26.312%", y1: "89.199%", y2: "12.194%", children: [
        /* @__PURE__ */ e("stop", { offset: ".06%", stopColor: "#0867DF" }),
        /* @__PURE__ */ e("stop", { offset: "45.39%", stopColor: "#0668E1" }),
        /* @__PURE__ */ e("stop", { offset: "85.91%", stopColor: "#0064E0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-1-${o}`, x1: "21.67%", x2: "97.068%", y1: "75.874%", y2: "23.985%", children: [
        /* @__PURE__ */ e("stop", { offset: "13.23%", stopColor: "#0064DF" }),
        /* @__PURE__ */ e("stop", { offset: "99.88%", stopColor: "#0064E0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-2-${o}`, x1: "38.263%", x2: "60.895%", y1: "89.127%", y2: "16.131%", children: [
        /* @__PURE__ */ e("stop", { offset: "1.47%", stopColor: "#0072EC" }),
        /* @__PURE__ */ e("stop", { offset: "68.81%", stopColor: "#0064DF" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-3-${o}`, x1: "47.032%", x2: "52.15%", y1: "90.19%", y2: "15.745%", children: [
        /* @__PURE__ */ e("stop", { offset: "7.31%", stopColor: "#007CF6" }),
        /* @__PURE__ */ e("stop", { offset: "99.43%", stopColor: "#0072EC" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-4-${o}`, x1: "52.155%", x2: "47.591%", y1: "58.301%", y2: "37.004%", children: [
        /* @__PURE__ */ e("stop", { offset: "7.31%", stopColor: "#007FF9" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#007CF6" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-5-${o}`, x1: "37.689%", x2: "61.961%", y1: "12.502%", y2: "63.624%", children: [
        /* @__PURE__ */ e("stop", { offset: "7.31%", stopColor: "#007FF9" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0082FB" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-6-${o}`, x1: "34.808%", x2: "62.313%", y1: "68.859%", y2: "23.174%", children: [
        /* @__PURE__ */ e("stop", { offset: "27.99%", stopColor: "#007FF8" }),
        /* @__PURE__ */ e("stop", { offset: "91.41%", stopColor: "#0082FB" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-7-${o}`, x1: "43.762%", x2: "57.602%", y1: "6.235%", y2: "98.514%", children: [
        /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#0082FB" }),
        /* @__PURE__ */ e("stop", { offset: "99.95%", stopColor: "#0081FA" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-8-${o}`, x1: "60.055%", x2: "39.88%", y1: "4.661%", y2: "69.077%", children: [
        /* @__PURE__ */ e("stop", { offset: "6.19%", stopColor: "#0081FA" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0080F9" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-9-${o}`, x1: "30.282%", x2: "61.081%", y1: "59.32%", y2: "33.244%", children: [
        /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#027AF3" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0080F9" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-10-${o}`, x1: "20.433%", x2: "82.112%", y1: "50.001%", y2: "50.001%", children: [
        /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#0377EF" }),
        /* @__PURE__ */ e("stop", { offset: "99.94%", stopColor: "#0279F1" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-11-${o}`, x1: "40.303%", x2: "72.394%", y1: "35.298%", y2: "57.811%", children: [
        /* @__PURE__ */ e("stop", { offset: ".19%", stopColor: "#0471E9" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0377EF" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-meta-12-${o}`, x1: "32.254%", x2: "68.003%", y1: "19.719%", y2: "84.908%", children: [
        /* @__PURE__ */ e("stop", { offset: "27.65%", stopColor: "#0867DF" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0471E9" })
      ] })
    ] })
  ] });
}
function Dr({ className: r, style: s }) {
  const o = be();
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Qwen", className: r, style: s, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 00.157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 00-.081.05 575.097 575.097 0 01-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 01-.465-.271l-1.335-2.323a.09.09 0 00-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 01-.002-.54l1.207-2.12a.198.198 0 000-.197 550.951 550.951 0 01-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 012.589-.001.124.124 0 00.107-.063l2.806-4.895a.488.488 0 01.422-.246c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34zm-3.432.403a.06.06 0 00-.052.03L6.254 6.788a.157.157 0 01-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 00-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 01.096 0l1.424 2.53a.122.122 0 00.107.062l2.763-.02a.04.04 0 00.035-.02.041.041 0 000-.04l-2.9-5.086a.108.108 0 010-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 000-.114L9.225 1.774a.06.06 0 00-.053-.031zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 01-.05.029.058.058 0 01-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012z", fill: `url(#lobe-icons-qwen-${o})`, fillRule: "nonzero" }),
    /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ c("linearGradient", { id: `lobe-icons-qwen-${o}`, x1: "0%", x2: "100%", y1: "0%", y2: "0%", children: [
      /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#6336E7", stopOpacity: ".84" }),
      /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#6F69F7", stopOpacity: ".84" })
    ] }) })
  ] });
}
const Fe = ["low", "medium", "high", "xhigh", "max"], X = {
  low: { label: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", blurb: "Balanced speed and depth" },
  high: { label: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", blurb: "Thinks much longer" },
  max: { label: "Max", blurb: "Deepest thinking, slowest" }
}, Gr = "#D97757", Hr = [
  { id: "anthropic", name: "Anthropic", mark: Sr, color: Gr },
  { id: "openai", name: "OpenAI", mark: zr },
  { id: "google", name: "Google", mark: Ar },
  { id: "xai", name: "xAI", mark: Or },
  { id: "mistral", name: "Mistral", mark: Tr },
  { id: "deepseek", name: "DeepSeek", mark: Ir },
  { id: "meta", name: "Meta", mark: Br },
  { id: "qwen", name: "Qwen", mark: Dr }
], pe = ["low", "medium", "high", "xhigh", "max"], ne = ["low", "medium", "high"], Le = [
  {
    id: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    provider: "anthropic",
    blurb: "Complex coding, agents and analysis",
    description: "The default flagship for complex coding, long agent runs and careful analysis. Effort sets how long it thinks.",
    context: 1e6,
    maxOutput: 128e3,
    price: { input: 4, output: 20 },
    released: "2026-11-01",
    effort: { levels: pe, default: "medium" }
  },
  {
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "anthropic",
    blurb: "Smart and efficient for everyday work",
    description: "Everyday coding and agents at a lower price, with strong tool use across a full 1M token context.",
    context: 1e6,
    maxOutput: 64e3,
    price: { input: 2, output: 10 },
    released: "2026-11-01",
    effort: { levels: pe, default: "high" }
  },
  {
    id: "gpt-6.1-sol",
    name: "GPT-6.1 Sol",
    provider: "openai",
    blurb: "General reasoning across text and images",
    description: "A general reasoning model for coding, analysis and multimodal work, tuned for long tool loops.",
    context: 1e6,
    maxOutput: 128e3,
    price: { input: 5, output: 30 },
    released: "2026-10-01",
    effort: { levels: ne, default: "medium" }
  },
  {
    id: "gemini-4-argon",
    name: "Gemini 4 Argon",
    provider: "google",
    blurb: "Long context, reads whole repositories",
    description: "A long context reasoning model that reads whole repositories, videos and document sets in one pass.",
    context: 2e6,
    maxOutput: 64e3,
    price: { input: 3.5, output: 21 },
    released: "2026-09-01",
    effort: { levels: ne, default: "medium" }
  },
  {
    id: "claude-fable-5-1",
    name: "Claude Fable 5.1",
    provider: "anthropic",
    blurb: "The most capable widely released Claude",
    description: "The most capable widely released Claude. Thinking is always on, for the hardest research, coding and agent work.",
    context: 1e6,
    maxOutput: 128e3,
    price: { input: 10, output: 50 },
    released: "2026-08-01",
    tag: "Most capable",
    effort: { levels: pe, default: "high" }
  },
  {
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    provider: "anthropic",
    blurb: "Fastest and cheapest",
    description: "The fastest and cheapest Claude, for high volume work, sub-agents and quick replies.",
    context: 1e6,
    maxOutput: 64e3,
    price: { input: 0.1, output: 0.5 },
    released: "2026-11-01",
    tag: "Fast",
    effort: { levels: pe, default: "medium" }
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "openai",
    blurb: "Small and quick",
    description: "A small, quick model for classification, extraction and chat that has to feel instant.",
    context: 4e5,
    maxOutput: 32e3,
    price: { input: 0.4, output: 2 },
    released: "2026-06-01",
    tag: "Fast"
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    provider: "google",
    blurb: "Fast multimodal pipelines",
    description: "A fast multimodal model for high volume pipelines, with light thinking when it helps.",
    context: 1e6,
    maxOutput: 64e3,
    price: { input: 0.3, output: 2.5 },
    released: "2026-07-01",
    tag: "Fast",
    effort: { levels: ne, default: "medium" }
  },
  {
    id: "grok-4.7",
    name: "Grok 4.7",
    provider: "xai",
    blurb: "Reasoning with live search",
    description: "A reasoning model with live search tools, for research and fast moving topics.",
    context: 512e3,
    maxOutput: 64e3,
    price: { input: 3, output: 15 },
    released: "2026-08-01",
    effort: { levels: ne, default: "medium" }
  },
  {
    id: "mistral-large-4",
    name: "Mistral Large 4",
    provider: "mistral",
    blurb: "Multilingual generalist",
    description: "A strong multilingual generalist for European languages, documents and agents.",
    context: 256e3,
    maxOutput: 32e3,
    price: { input: 1.5, output: 6 },
    released: "2026-05-01"
  },
  {
    id: "deepseek-v4.1-flash",
    name: "DeepSeek V4.1 Flash",
    provider: "deepseek",
    blurb: "Low cost reasoning",
    description: "A low cost reasoning model you can also run on your own hardware.",
    context: 256e3,
    maxOutput: 32e3,
    price: { input: 0.14, output: 0.56 },
    released: "2026-07-01",
    tag: "Open weights",
    effort: { levels: ne, default: "medium" }
  },
  {
    id: "muse-spark-1.3",
    name: "Muse Spark 1.3",
    provider: "meta",
    blurb: "Multimodal assistant",
    description: "A multimodal assistant model for chat, images and everyday writing.",
    context: 1e6,
    maxOutput: 32e3,
    price: { input: 0.6, output: 2.4 },
    released: "2026-06-01"
  },
  {
    id: "qwen3.8-max",
    name: "Qwen3.8 Max",
    provider: "qwen",
    blurb: "Code, math and many languages",
    description: "A large reasoning model with strong code and math, and wide language coverage.",
    context: 1e6,
    maxOutput: 64e3,
    price: { input: 1.2, output: 6 },
    released: "2026-09-01",
    effort: { levels: ne, default: "medium" }
  }
], Rr = ["claude-opus-5-5", "claude-sonnet-5-5", "gpt-6.1-sol", "gemini-4-argon"];
function se({ id: r, children: s, as: o = "span", className: d, from: h, reduced: k }) {
  const b = v([{ id: r, node: s, phase: "idle", started: !0 }]), L = v(/* @__PURE__ */ new Map()), [, N] = ct((u) => u + 1, 0), M = b.current[b.current.length - 1];
  if (M.id !== r) {
    const u = b.current.filter((m) => m.id !== r && m.node != null).map((m) => m.phase === "exit" ? m : { ...m, phase: "exit", started: !1 });
    b.current = k ? [{ id: r, node: s, phase: "idle", started: !0 }] : [...u, { id: r, node: s, phase: "enter", started: !1 }];
  } else
    M.node = s;
  return U(() => {
    for (const u of b.current) {
      const m = L.current.get(u.id);
      if (u.started || !m) continue;
      u.started = !0;
      const C = getComputedStyle(m).opacity;
      for (const $ of m.getAnimations()) $.cancel();
      u.phase === "enter" ? (m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: ce }), m.animate([{ transform: h }, { transform: "none" }], { duration: 180, easing: ce }), u.phase = "idle") : u.phase === "exit" && (m.animate([{ opacity: C }, { opacity: 0 }], { duration: 100, easing: ce, fill: "forwards" }).onfinish = () => {
        b.current = b.current.filter(($) => $ !== u), N();
      });
    }
  }), /* @__PURE__ */ e(oe, { children: b.current.map((u, m) => {
    const C = m === b.current.length - 1, $ = C ? s : u.node;
    return $ == null ? null : /* @__PURE__ */ e(
      o,
      {
        ref: (O) => {
          O ? L.current.set(u.id, O) : L.current.delete(u.id);
        },
        className: d,
        "data-phase": C ? void 0 : "exit",
        "aria-hidden": C ? void 0 : !0,
        children: $
      },
      u.id
    );
  }) });
}
const q = (...r) => r.filter(Boolean).join(" "), he = (r) => X[r].label.toLowerCase(), at = (r) => String(Math.round(r * 10) / 10), Pr = (r) => r >= 1e6 ? `${at(r / 1e6)}M tokens` : `${at(r / 1e3)}K tokens`, it = (r) => `$${r.toFixed(2)}`;
function st(r, s) {
  if (s.includes(r)) return r;
  const o = Fe.indexOf(r);
  return s.reduce((d, h) => Math.abs(Fe.indexOf(h) - o) < Math.abs(Fe.indexOf(d) - o) ? h : d, s[0]);
}
function Vr(r, s, [o, d, h]) {
  const k = (M, u) => (r - u[0]) * (M[1] - u[1]) - (M[0] - u[0]) * (s - u[1]), b = k(o, d), L = k(d, h), N = k(h, o);
  return !((b < 0 || L < 0 || N < 0) && (b > 0 || L > 0 || N > 0));
}
function Wr({
  models: r = Le,
  providers: s = Hr,
  featured: o,
  value: d,
  defaultValue: h,
  onValueChange: k,
  effort: b,
  defaultEffort: L,
  onEffortChange: N,
  open: M,
  defaultOpen: u = !1,
  onOpenChange: m,
  showSummary: C = !0,
  className: $
}) {
  const O = be(), E = Ot(), y = lt("(max-width: 639.98px)"), W = fe(() => new Map(r.map((t) => [t.id, t])), [r]), p = fe(() => new Map(s.map((t) => [t.id, t])), [s]), f = fe(() => (o ?? (r === Le ? Rr : r.slice(0, 4).map((n) => n.id))).map((n) => W.get(n)).filter((n) => !!n), [o, r, W]), x = fe(() => {
    const t = new Set(f.map((n) => n.id));
    return s.map((n) => ({ provider: n, models: r.filter((a) => a.provider === n.id && !t.has(a.id)) })).filter((n) => n.models.length);
  }, [s, r, f]), [B, T] = H(() => h ?? f[0]?.id ?? r[0].id), l = W.get(d ?? B) ?? r[0], [j, R] = H(() => L ?? l.effort?.default ?? "medium"), D = b ?? j, A = l.effort ? st(D, l.effort.levels) : void 0, [le, S] = H(u), g = M ?? le, [w, I] = H(null), [dt, Ae] = H(1), [ut, mt] = H(""), [Z, Oe] = H(null), xe = v(null), J = v(null), Te = v(null), Ie = v(null), ee = v(null), te = v(null), de = v(!1), ue = v(u ? { on: "main", target: "menu" } : null), _e = v(null), Y = v(0), ke = v(g), [, ft] = ct((t) => t + 1, 0), me = (t) => {
    ue.current = t, ft();
  }, Be = tt(g, E), De = tt(g && !y && w !== null, E), Q = v("effort");
  w && (Q.current = w);
  const Ge = `${O}-trigger`, He = `${O}-menu`, Re = `${O}-sub`, Pe = (t) => `${O}-row-${t}`, re = (t, n) => {
    clearTimeout(Y.current), me(t ? { on: "main", target: n === "keyboard" ? "first" : "menu" } : { on: "pill", ring: n === "keyboard" }), t || I(null), ke.current = t, M === void 0 && S(t), m?.(t);
  }, Ve = (t, n) => {
    mt(t), Oe((a) => ({ n: (a?.n ?? 0) + 1, text: n }));
  };
  ve(() => {
    if (!Z) return;
    const t = setTimeout(() => Oe(null), 2600);
    return () => clearTimeout(t);
  }, [Z]);
  const pt = (t, n) => {
    if (re(!1, n), t.id === l.id) return;
    d === void 0 && T(t.id), k?.(t.id, t);
    let a;
    t.effort && (a = st(D, t.effort.levels), a !== D && (b === void 0 && R(a), N?.(a))), Ve(`Now using ${t.name}${a ? `, ${he(a)} effort` : ""}`, `Switched from ${l.name}`);
  }, ht = (t, n) => {
    re(!1, n), t !== A && (b === void 0 && R(t), N?.(t), Ve(`${l.name}, ${he(t)} effort`, `Effort set to ${he(t)}`));
  }, gt = (t, n) => {
    clearTimeout(Y.current), y ? (Ae(1), me({ on: "main", target: n === "keyboard" ? "checked" : "menu" })) : n === "keyboard" && me({ on: "sub", target: "first" }), I(t);
  }, Ke = () => {
    w && (Ae(-1), me({ on: "main", target: `sub:${w}` }), I(null));
  }, ye = (t, n) => {
    const [a, _] = [t.slice(0, t.indexOf(":")), t.slice(t.indexOf(":") + 1)];
    a === "model" ? pt(W.get(_), n) : a === "effort" ? ht(_, n) : a === "sub" ? gt(_, n) : a === "back" && Ke();
  };
  U(() => {
    const t = ue.current;
    if (!t) return;
    if (t.on === "pill") {
      ue.current = null, J.current?.focus({ preventScroll: !0, focusVisible: t.ring });
      return;
    }
    const n = (t.on === "main" ? ee : te).current;
    if (!n) return;
    ue.current = null;
    const a = n.querySelectorAll('[data-item]:not([data-action="back:"])'), _ = t.target === "menu" ? n : t.target === "first" ? a[0] : t.target === "checked" ? n.querySelector('[data-item][aria-checked="true"]') ?? a[0] : n.querySelector(`[data-action="${t.target}"]`);
    _?.focus({ preventScroll: !0 }), _ !== n && _?.scrollIntoView({ block: "nearest" });
  }), U(() => {
    g !== ke.current && (ke.current = g, g ? ee.current?.focus({ preventScroll: !0 }) : (ee.current?.contains(document.activeElement) || te.current?.contains(document.activeElement)) && J.current?.focus({ preventScroll: !0, focusVisible: !1 }));
  }, [g]), ve(() => {
    if (!g) return;
    const t = (n) => {
      const a = n.target;
      J.current?.contains(a) || ee.current?.contains(a) || te.current?.contains(a) || (re(!1, "pointer"), setTimeout(() => {
        document.activeElement === document.body && J.current?.focus({ preventScroll: !0, focusVisible: !1 });
      }));
    };
    return document.addEventListener("pointerdown", t, !0), () => document.removeEventListener("pointerdown", t, !0);
  });
  const qe = v(E);
  qe.current = E, U(() => {
    const t = Te.current, n = Ie.current, a = new ge(0, Se, 0.05);
    let _ = !1;
    const z = () => {
      t.style.width = `${a.x}px`;
    }, P = new ze((F) => (a.step(F), z(), !a.resting)), V = new ResizeObserver(() => {
      const F = Math.ceil(n.getBoundingClientRect().width);
      !_ || qe.current ? (_ = !0, P.stop(), a.snap(F), z()) : F !== a.target && (a.target = F, P.kick());
    });
    return V.observe(n), () => {
      V.disconnect(), P.stop();
    };
  }, []);
  const vt = (t) => {
    t.button !== 0 || t.ctrlKey || (de.current = !0, g || t.preventDefault(), re(!g, "pointer"));
  }, bt = (t) => {
    t.key !== "Enter" && t.key !== " " && t.key !== "ArrowDown" || (t.preventDefault(), de.current = !1, re(t.key === "ArrowDown" ? !0 : !g, "keyboard"));
  }, Ue = (t) => (n) => {
    const a = [...n.currentTarget.querySelectorAll("[data-item]")], _ = document.activeElement, z = a.indexOf(_), P = z >= 0 ? _.dataset.action : void 0, V = ($e) => {
      const Ne = a[($e + a.length) % a.length];
      Ne?.focus({ preventScroll: !0 }), Ne?.scrollIntoView({ block: "nearest" });
    }, F = () => n.preventDefault();
    switch (n.key) {
      case "ArrowDown":
        return F(), V(z < 0 ? 0 : z + 1);
      case "ArrowUp":
        return F(), V(z < 0 ? a.length - 1 : z - 1);
      case "Home":
        return F(), V(0);
      case "End":
        return F(), V(a.length - 1);
      case "Tab":
        return F();
      case "Escape":
        return F(), re(!1, "keyboard");
      case "ArrowRight":
        P?.startsWith("sub:") && (F(), ye(P, "keyboard"));
        return;
      case "ArrowLeft":
        (t === "sub" || y && w) && (F(), Ke());
        return;
      case "Enter":
      case " ":
        P && (F(), ye(P, "keyboard"));
        return;
    }
    if (n.key.length === 1 && !n.ctrlKey && !n.metaKey && !n.altKey) {
      const $e = n.key.toLowerCase(), Je = [...a.slice(z + 1), ...a.slice(0, z + 1)].filter((Ee) => Ee !== _).find((Ee) => Ee.dataset.text?.toLowerCase().startsWith($e));
      Je && (F(), V(a.indexOf(Je)));
    }
  }, xt = (t) => {
    const n = t.dataset.action ?? "";
    if (!n.startsWith("sub:")) {
      clearTimeout(Y.current), Y.current = 0, w && I(null);
      return;
    }
    const a = n.slice(4);
    w === a || Y.current || (w && I(null), Y.current = window.setTimeout(() => {
      Y.current = 0, I(a);
    }, 100));
  }, _t = (t) => (n) => {
    if (y || w !== t || !te.current) return;
    const a = te.current.getBoundingClientRect(), _ = a.left >= n.clientX ? a.left : a.right, z = [n.clientX + (_ > n.clientX ? -5 : 5), n.clientY];
    _e.current = { area: [z, [_, a.top - 8], [_, a.bottom + 8]], until: performance.now() + 300 };
  }, kt = (t) => {
    const n = _e.current;
    return n ? performance.now() < n.until && Vr(t.clientX, t.clientY, n.area) ? !0 : (_e.current = null, !1) : !1;
  }, we = (t, n) => {
    const a = p.get(t.provider), _ = t.mark ?? a?.mark, z = t.color ?? (t.mark ? void 0 : a?.color);
    return _ ? /* @__PURE__ */ e(_, { className: n, style: z ? { color: z } : void 0 }) : null;
  }, Me = /* @__PURE__ */ e("span", { className: i.check, "data-state": "checked", children: /* @__PURE__ */ e(et, {}) }), ie = (t, n) => ({
    "data-item": "",
    "data-action": t,
    "data-text": n,
    tabIndex: -1,
    onClick: (a) => ye(t, a.detail ? "pointer" : "keyboard")
  }), yt = /* @__PURE__ */ e("div", { role: "group", children: f.map((t, n) => {
    const a = t.id === l.id;
    return /* @__PURE__ */ c("div", { role: "menuitemradio", "aria-checked": a, "data-state": a ? "checked" : "unchecked", className: i.item, style: { "--i": n }, ...ie(`model:${t.id}`, t.name), children: [
      we(t, q(i.mark, i.itemMark)),
      /* @__PURE__ */ c("span", { className: i.itemText, children: [
        /* @__PURE__ */ e("span", { className: i.itemName, children: t.name }),
        /* @__PURE__ */ e("span", { className: i.itemBlurb, children: t.blurb })
      ] }),
      a && Me
    ] }, t.id);
  }) }), We = /* @__PURE__ */ e("div", { role: "group", children: (l.effort?.levels ?? []).map((t) => {
    const n = t === A;
    return /* @__PURE__ */ c("div", { role: "menuitemradio", "aria-checked": n, "data-state": n ? "checked" : "unchecked", className: q(i.item, i.effortItem), ...ie(`effort:${t}`, X[t].label), children: [
      /* @__PURE__ */ c("span", { className: i.itemText, children: [
        /* @__PURE__ */ c("span", { className: i.itemName, children: [
          X[t].label,
          t === l.effort?.default && /* @__PURE__ */ e("span", { className: i.default, children: "Default" })
        ] }),
        /* @__PURE__ */ e("span", { className: i.itemBlurb, children: X[t].blurb })
      ] }),
      n && Me
    ] }, t);
  }) }), Ye = /* @__PURE__ */ e("div", { role: "group", children: x.map((t) => [
    /* @__PURE__ */ e("div", { className: i.groupLabel, children: t.provider.name }, `label-${t.provider.id}`),
    ...t.models.map((n) => {
      const a = n.id === l.id;
      return /* @__PURE__ */ c("div", { role: "menuitemradio", "aria-checked": a, "data-state": a ? "checked" : "unchecked", className: q(i.item, i.compact), ...ie(`model:${n.id}`, n.name), children: [
        we(n, q(i.mark, i.compactMark)),
        /* @__PURE__ */ e("span", { className: i.compactName, children: n.name }),
        n.tag && /* @__PURE__ */ e("span", { className: i.tag, children: n.tag }),
        a && Me
      ] }, n.id);
    })
  ]) }), wt = f.some((t) => t.id === l.id) ? void 0 : l.name, Qe = (t, n, a, _) => /* @__PURE__ */ c(
    "div",
    {
      role: "menuitem",
      id: y ? void 0 : Pe(t),
      "aria-haspopup": y ? void 0 : "menu",
      "aria-expanded": y ? void 0 : w === t,
      "aria-controls": !y && w === t ? Re : void 0,
      "data-state": y ? void 0 : w === t ? "open" : "closed",
      "data-row": y ? t : void 0,
      className: i.row,
      onPointerLeave: _t(t),
      ...ie(`sub:${t}`, n),
      children: [
        /* @__PURE__ */ e(a, { className: i.rowIcon }),
        /* @__PURE__ */ e("span", { className: i.rowLabel, children: n }),
        _ && /* @__PURE__ */ e("span", { className: i.rowValue, children: _ }),
        /* @__PURE__ */ e(Ft, { className: i.rowChevron })
      ]
    }
  ), Xe = (t) => /* @__PURE__ */ c("div", { role: "menuitem", "aria-label": `Back to all models, ${t}`, className: q(i.row, i.back), ...ie("back:", t), children: [
    /* @__PURE__ */ e(Lt, { className: i.rowIcon }),
    /* @__PURE__ */ e("span", { className: i.rowLabel, children: t })
  ] }), Ce = y && w ? w : "main", Mt = Ce === "effort" ? /* @__PURE__ */ c(oe, { children: [
    Xe("Effort"),
    /* @__PURE__ */ e("div", { role: "separator", "aria-orientation": "horizontal", className: i.separator }),
    We
  ] }) : Ce === "more" ? /* @__PURE__ */ c(oe, { children: [
    Xe("More models"),
    /* @__PURE__ */ e("div", { role: "separator", "aria-orientation": "horizontal", className: i.separator }),
    Ye
  ] }) : /* @__PURE__ */ c(oe, { children: [
    yt,
    /* @__PURE__ */ e("div", { role: "separator", "aria-orientation": "horizontal", className: i.separator }),
    A && Qe("effort", "Effort", St, X[A].label),
    Qe("more", "More models", zt, wt)
  ] }), Ct = `Model: ${l.name}${A ? `, ${he(A)} effort` : ""}. Change model`, je = `${l.id}|${A ?? ""}`, Ze = /* @__PURE__ */ c(oe, { children: [
    /* @__PURE__ */ e("span", { className: i.triggerName, children: l.name }),
    A && /* @__PURE__ */ e("span", { className: i.triggerEffort, children: X[A].label })
  ] }), $t = [
    ["Context", Pr(l.context)],
    ["Input", it(l.price.input)],
    ["Output", it(l.price.output)],
    ["Effort", A ? X[A].label : "Fixed"]
  ];
  return /* @__PURE__ */ c("div", { ref: xe, className: q(i.root, $), children: [
    /* @__PURE__ */ c("div", { className: i.stage, children: [
      /* @__PURE__ */ c(
        "button",
        {
          ref: J,
          type: "button",
          id: Ge,
          "aria-haspopup": "menu",
          "aria-expanded": g,
          "aria-controls": g ? He : void 0,
          "data-state": g ? "open" : "closed",
          className: i.trigger,
          "aria-label": Ct,
          onPointerDown: vt,
          onKeyDown: bt,
          children: [
            /* @__PURE__ */ e("span", { className: i.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ e(se, { id: l.id, className: i.triggerMarkLayer, from: "scale(0.9)", reduced: E, children: we(l, i.mark) }) }),
            /* @__PURE__ */ c("span", { ref: Te, className: i.triggerText, children: [
              /* @__PURE__ */ e("span", { ref: Ie, "data-key": je, className: q(i.triggerInner, i.measure), "aria-hidden": "true", children: Ze }),
              /* @__PURE__ */ e(se, { id: je, className: i.triggerInner, from: "translateY(3px)", reduced: E, children: Ze })
            ] }),
            /* @__PURE__ */ e(Et, { className: i.chevron })
          ]
        }
      ),
      C && /* @__PURE__ */ c("section", { className: i.summary, "aria-label": "Selected model", children: [
        /* @__PURE__ */ e("div", { className: i.descriptionSlot, children: /* @__PURE__ */ e(se, { id: l.id, as: "p", className: i.description, from: "translateY(4px)", reduced: E, children: l.description }) }),
        /* @__PURE__ */ e("dl", { className: i.facts, children: $t.map(([t, n]) => /* @__PURE__ */ c("div", { className: i.fact, children: [
          /* @__PURE__ */ e("dt", { children: t }),
          /* @__PURE__ */ e("dd", { children: /* @__PURE__ */ e("span", { className: i.swap, children: /* @__PURE__ */ e(se, { id: n, from: "translateY(3px)", reduced: E, children: n }) }) })
        ] }, t)) }),
        /* @__PURE__ */ c("p", { className: i.note, children: [
          "Prices per million tokens",
          r === Le ? ". Non-Anthropic prices are sample values" : ""
        ] }),
        /* @__PURE__ */ e("div", { className: i.changeSlot, children: /* @__PURE__ */ e(se, { id: Z ? `c${Z.n}` : "none", as: "p", className: i.change, from: "translateY(4px)", reduced: E, children: Z && /* @__PURE__ */ c(oe, { children: [
          /* @__PURE__ */ e(et, {}),
          Z.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ e("p", { className: i.srOnly, role: "status", "aria-live": "polite", children: ut }),
    Be && /* @__PURE__ */ e(
      ot,
      {
        state: Be,
        anchor: () => J.current,
        host: () => xe.current,
        menuRef: ee,
        className: i.menu,
        id: He,
        labelledBy: Ge,
        page: Ce,
        direction: dt,
        reduced: E,
        pointer: de,
        ignorePointer: y ? void 0 : kt,
        onItemHover: y ? void 0 : xt,
        onKeyDown: Ue("main"),
        children: Mt
      }
    ),
    De && /* @__PURE__ */ e(
      ot,
      {
        state: De,
        beside: !0,
        anchor: () => ee.current?.querySelector(`[data-action="sub:${Q.current}"]`) ?? null,
        host: () => xe.current,
        menuRef: te,
        className: q(i.menu, Q.current === "effort" ? i.effortMenu : i.moreMenu),
        id: Re,
        label: Q.current === "effort" ? "Effort" : "More models",
        labelledBy: Pe(Q.current),
        reduced: E,
        pointer: de,
        onKeyDown: Ue("sub"),
        children: Q.current === "effort" ? We : Ye
      },
      Q.current
    )
  ] });
}
export {
  Wr as ModelPicker,
  Le as sampleModels,
  Hr as sampleProviders
};
