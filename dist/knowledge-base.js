import "./knowledge-base.css";
import { jsx as t, jsxs as i, Fragment as N } from "react/jsx-runtime";
import { useState as O, useCallback as Y, useRef as b, useLayoutEffect as W, useEffect as A, useId as me, useMemo as Z } from "react";
import { u as pe } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as We } from "./segmented-control.js";
import { S as Ue } from "./chunks/swap-BqmEHyVP.js";
import { T as je } from "./chunks/text-shimmer-BLfAKInS.js";
import { S as Me, T as Se } from "./chunks/spring-D7E6BJgv.js";
import { createPortal as Xe } from "react-dom";
import { IconButton as Ye, Button as te } from "./button.js";
import { DropdownMenu as Qe } from "./dropdown-menu.js";
import { Select as Je } from "./select.js";
import { Switch as he } from "./switch.js";
import { SearchField as Ze } from "./search-field.js";
function P(e, n = 2) {
  return function(r) {
    return /* @__PURE__ */ t(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: n,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...r,
        children: e
      }
    );
  };
}
const Te = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", et = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: "M10 5H3" }),
    /* @__PURE__ */ t("path", { d: "M12 19H3" }),
    /* @__PURE__ */ t("path", { d: "M14 3v4" }),
    /* @__PURE__ */ t("path", { d: "M16 17v4" }),
    /* @__PURE__ */ t("path", { d: "M21 12h-9" }),
    /* @__PURE__ */ t("path", { d: "M21 19h-5" }),
    /* @__PURE__ */ t("path", { d: "M21 5h-7" }),
    /* @__PURE__ */ t("path", { d: "M8 10v4" }),
    /* @__PURE__ */ t("path", { d: "M8 12H3" })
  ] })
), tt = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: "M5 12h14" }),
    /* @__PURE__ */ t("path", { d: "M12 5v14" })
  ] }),
  1.75
), nt = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: Te }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ t("path", { d: "M10 9H8" }),
    /* @__PURE__ */ t("path", { d: "M16 13H8" }),
    /* @__PURE__ */ t("path", { d: "M16 17H8" })
  ] }),
  1.75
), st = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: Te }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
  ] }),
  1.75
), rt = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ t("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ t("path", { d: "M2 12h20" })
  ] }),
  1.75
), fe = P(/* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" })), Ce = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
    /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
  ] })
), Ie = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: "M12 3v12" }),
    /* @__PURE__ */ t("path", { d: "m17 8-5-5-5 5" }),
    /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" })
  ] })
), at = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ t("circle", { cx: "11", cy: "11", r: "8" })
  ] })
), ot = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: "M20 4v7a4 4 0 0 1-4 4H4" }),
    /* @__PURE__ */ t("path", { d: "m9 10-5 5 5 5" })
  ] })
), it = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
    /* @__PURE__ */ t("path", { d: "M12 19V5" })
  ] })
), ct = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("path", { d: "M12 5v14" }),
    /* @__PURE__ */ t("path", { d: "m19 12-7 7-7-7" })
  ] })
), lt = P(
  /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  1.75
);
function dt(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
}
function ut(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z" }) });
}
function ae({ kind: e, ...n }) {
  switch (e) {
    case "pdf":
      return /* @__PURE__ */ t(nt, { ...n });
    case "notion":
      return /* @__PURE__ */ t(dt, { ...n });
    case "drive":
      return /* @__PURE__ */ t(ut, { ...n });
    case "web":
      return /* @__PURE__ */ t(rt, { ...n });
    case "file":
      return /* @__PURE__ */ t(st, { ...n });
  }
}
const $e = 16, ht = 25;
function oe(e, n, c, r, o) {
  const a = new Me(e, { omega: c, eps: Math.max(0.01, Math.abs(n - e) * 5e-4) });
  a.target = n;
  const l = new Se((d) => (a.step(d), r(a.x), a.resting ? (o?.(), !1) : !0));
  return r(e), l.kick(), () => l.stop();
}
const ce = /* @__PURE__ */ new WeakMap();
function ee(e, n, { reduced: c, onDone: r }) {
  ce.get(e)?.();
  const o = () => {
    e.style.height = n ? "" : "0px", e.style.opacity = n ? "" : "0", ce.delete(e), r?.();
  };
  if (c) {
    o();
    return;
  }
  const a = e.getBoundingClientRect().height, l = Number(getComputedStyle(e).opacity), d = n ? e.scrollHeight : 0, u = n ? 1 : 0, _ = Math.abs(d - a) || 1, m = oe(
    a,
    d,
    $e,
    (h) => {
      e.style.height = `${Math.max(0, h)}px`;
      const f = Math.min(1, Math.abs(h - a) / _);
      e.style.opacity = String(l + (u - l) * f);
    },
    o
  );
  ce.set(e, m);
}
function mt(e, n) {
  const [c, r] = O(() => ({ items: e, entries: e.map((l) => ({ key: n(l), item: l, exiting: !1 })) }));
  let o = c.entries;
  c.items !== e && (o = pt(c.entries, e, n), r({ items: e, entries: o }));
  const a = Y(
    (l) => r((d) => ({ ...d, entries: d.entries.filter((u) => !(u.key === l && u.exiting)) })),
    []
  );
  return [o, a];
}
function pt(e, n, c) {
  const r = n.map((a) => ({ key: c(a), item: a, exiting: !1 })), o = new Set(r.map((a) => a.key));
  return e.forEach((a, l) => {
    if (o.has(a.key)) return;
    let d = 0;
    for (let u = l - 1; u >= 0; u--) {
      const _ = r.findIndex((m) => m.key === e[u].key);
      if (_ >= 0) {
        d = _ + 1;
        break;
      }
    }
    r.splice(d, 0, { ...a, exiting: !0 });
  }), r;
}
const ft = "_srOnly_238mm_4", _t = "_copy_238mm_16", gt = "_thumb_238mm_21", kt = "_settingsAnchor_238mm_31", yt = "_badgeDot_238mm_37", bt = "_layer_238mm_50", xt = "_settings_238mm_31", vt = "_settingsTitle_238mm_82", Nt = "_settingsGroup_238mm_89", wt = "_slider_238mm_96", Mt = "_sliderHeader_238mm_103", St = "_sliderLabel_238mm_109", Tt = "_readout_238mm_113", Ct = "_number_238mm_121", It = "_column_238mm_127", $t = "_sizer_238mm_132", Lt = "_glyph_238mm_136", Rt = "_suffix_238mm_153", Et = "_control_238mm_157", Dt = "_track_238mm_164", Ft = "_fill_238mm_175", zt = "_thumbs_238mm_182", Ot = "_bubble_238mm_215", Ht = "_toggles_238mm_246", At = "_toggleRow_238mm_252", qt = "_toggleText_238mm_261", Bt = "_toggleHint_238mm_268", Pt = "_field_238mm_274", Kt = "_collapse_238mm_280", Vt = "_reindex_238mm_284", Gt = "_swap_238mm_301", Wt = "_swapItem_238mm_308", Ut = "_shimmer_238mm_339", jt = "_copyGlyph_238mm_376", Xt = "_copyLayer_238mm_387", Yt = "_copyLabel_238mm_405", Qt = "_copySizer_238mm_409", Jt = "_copyWord_238mm_410", g = {
  srOnly: ft,
  copy: _t,
  thumb: gt,
  settingsAnchor: kt,
  badgeDot: yt,
  layer: bt,
  settings: xt,
  settingsTitle: vt,
  settingsGroup: Nt,
  slider: wt,
  sliderHeader: Mt,
  sliderLabel: St,
  readout: Tt,
  number: Ct,
  column: It,
  sizer: $t,
  glyph: Lt,
  suffix: Rt,
  control: Et,
  track: Dt,
  fill: Ft,
  thumbs: zt,
  bubble: Ot,
  toggles: Ht,
  toggleRow: At,
  toggleText: qt,
  toggleHint: Bt,
  field: Pt,
  collapse: Kt,
  reindex: Vt,
  swap: Gt,
  swapItem: Wt,
  shimmer: Ut,
  copyGlyph: jt,
  copyLayer: Xt,
  copyLabel: Yt,
  copySizer: Qt,
  copyWord: Jt
};
function ne({ swapKey: e, children: n, className: c, itemClassName: r }) {
  return /* @__PURE__ */ t(
    Ue,
    {
      swapKey: e,
      className: c ? `${g.swap} ${c}` : g.swap,
      itemClassName: r ? `${g.swapItem} ${r}` : g.swapItem,
      order: "enter-first",
      children: n
    }
  );
}
function Le({ open: e, className: n, children: c }) {
  const r = pe(), o = b(null), [a, l] = O(e), d = b(!1);
  return e && !a && (d.current = !0, l(!0)), W(() => {
    const u = o.current;
    if (u)
      if (e) {
        if (!d.current) return;
        d.current = !1, u.style.height = "0px", u.style.opacity = "0", ee(u, !0, { reduced: r });
      } else ee(u, !1, { reduced: r, onDone: () => l(!1) });
  }, [e, a, r]), a ? /* @__PURE__ */ t("div", { ref: o, className: n, inert: !e || void 0, children: c }) : null;
}
function J({ children: e }) {
  return /* @__PURE__ */ t(je, { className: g.shimmer, display: "inline-block", sweep: 1500, pause: 500, delay: 0, ramp: 300, children: e });
}
function Zt({ value: e, className: n }) {
  const c = b(null), r = b(e), o = b(null), a = pe();
  return W(() => {
    const l = c.current;
    if (!(!l || r.current === e)) {
      if (o.current?.(), a) {
        r.current = e, l.textContent = String(e);
        return;
      }
      o.current = oe(r.current, e, $e, (d) => {
        r.current = d, l.textContent = String(Math.round(d));
      }, () => {
        r.current = e, l.textContent = String(e);
      });
    }
  }, [e, a]), A(() => () => o.current?.(), []), /* @__PURE__ */ t("span", { ref: c, className: n, children: Math.round(r.current) });
}
const se = { idle: "Copy chunk", copied: "Copied", failed: "Failed" };
function en({ text: e }) {
  const [n, c] = O("idle"), r = b(0);
  A(() => () => clearTimeout(r.current), []);
  const o = async () => {
    let a = "copied";
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      a = "failed";
    }
    c(a), clearTimeout(r.current), r.current = window.setTimeout(() => c("idle"), 2e3);
  };
  return /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ i("button", { type: "button", className: g.copy, "aria-label": "Copy chunk", "data-copy-state": n, onClick: o, children: [
      /* @__PURE__ */ t("span", { className: g.copyGlyph, "data-state": n, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: g.copyLayer, children: n === "copied" ? /* @__PURE__ */ t(fe, {}) : /* @__PURE__ */ t(lt, {}) }, n === "copied" ? "check" : "copy") }),
      /* @__PURE__ */ i("span", { className: g.copyLabel, "aria-hidden": "true", children: [
        Object.keys(se).map((a) => /* @__PURE__ */ t("span", { className: g.copySizer, children: se[a] }, a)),
        /* @__PURE__ */ t("span", { className: g.copyWord, children: se[n] }, n)
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: g.srOnly, role: "status", "aria-live": "polite", children: n === "idle" ? "" : `Copy chunk: ${se[n]}` })
  ] });
}
function ve({ value: e, suffix: n }) {
  const c = String(e).split("");
  return /* @__PURE__ */ i("span", { className: g.number, children: [
    c.map((r, o) => {
      const a = Number(r);
      return /* @__PURE__ */ i("span", { className: g.column, children: [
        /* @__PURE__ */ t("span", { className: g.sizer, children: "0" }),
        Array.from({ length: 10 }, (l, d) => {
          const u = (d - a + 15) % 10 - 5;
          return /* @__PURE__ */ t("span", { className: g.glyph, "data-on": d === a || void 0, style: { transform: u ? `translateY(${(u * 1.05).toFixed(2)}em)` : "none" }, children: d }, d);
        })
      ] }, c.length - o);
    }),
    n && /* @__PURE__ */ t("span", { className: g.suffix, children: n })
  ] });
}
function le({ label: e, value: n, min: c, max: r, step: o, bigStep: a, unit: l = "", onValueChange: d }) {
  const u = me(), _ = b(null), m = b(null), [h, f] = O(!1), x = b(0), S = b(!1), $ = r > c ? (Math.min(r, Math.max(c, n)) - c) / (r - c) * 100 : 0, I = `${n}${l ? ` ${l}` : ""}`;
  A(() => () => clearTimeout(x.current), []);
  const k = () => {
    f(!0), clearTimeout(x.current), x.current = window.setTimeout(() => !S.current && f(!1), 1100);
  }, L = (w) => {
    const C = Math.min(r, Math.max(c, Math.round((w - c) / o) * o + c));
    C !== n && d(C);
  }, y = (w) => {
    const C = w.shiftKey ? a : o, T = {
      ArrowRight: n + C,
      ArrowUp: n + C,
      ArrowLeft: n - C,
      ArrowDown: n - C,
      PageUp: n + a,
      PageDown: n - a,
      Home: c,
      End: r
    };
    w.key in T && (w.preventDefault(), L(T[w.key]), k());
  }, q = (w) => {
    const C = _.current.getBoundingClientRect(), T = C.width - 22, K = Math.min(1, Math.max(0, (w - C.left - 11) / T));
    L(c + K * (r - c));
  }, M = (w) => {
    w.button === 0 && (w.preventDefault(), S.current = !0, w.currentTarget.setPointerCapture(w.pointerId), m.current?.focus({ preventScroll: !0 }), f(!0), q(w.clientX));
  }, R = () => {
    S.current = !1, k();
  };
  return /* @__PURE__ */ i("div", { className: g.slider, children: [
    /* @__PURE__ */ i("div", { className: g.sliderHeader, children: [
      /* @__PURE__ */ t("span", { id: u, className: g.sliderLabel, children: e }),
      /* @__PURE__ */ t("span", { className: g.readout, "aria-hidden": "true", children: /* @__PURE__ */ t(ve, { value: n, suffix: l ? ` ${l}` : void 0 }) })
    ] }),
    /* @__PURE__ */ i(
      "div",
      {
        ref: _,
        className: g.control,
        onPointerDown: M,
        onPointerMove: (w) => S.current && q(w.clientX),
        onPointerUp: R,
        onPointerCancel: R,
        children: [
          /* @__PURE__ */ t("div", { className: g.track, children: /* @__PURE__ */ t("div", { className: g.fill, style: { clipPath: `inset(0px ${(100 - $).toFixed(3)}% 0px 0% round 999px)` } }) }),
          /* @__PURE__ */ i("div", { className: g.thumbs, children: [
            /* @__PURE__ */ t(
              "div",
              {
                ref: m,
                role: "slider",
                className: g.thumb,
                tabIndex: 0,
                "aria-labelledby": u,
                "aria-valuemin": c,
                "aria-valuemax": r,
                "aria-valuenow": n,
                "aria-valuetext": I,
                "aria-orientation": "horizontal",
                style: { left: `${$}%` },
                onKeyDown: y,
                onBlur: () => f(!1)
              }
            ),
            /* @__PURE__ */ t("span", { className: g.bubble, "data-visible": h || void 0, style: { left: `${$}%` }, "aria-hidden": "true", children: /* @__PURE__ */ t(ve, { value: n, suffix: l ? ` ${l}` : void 0 }) })
          ] })
        ]
      }
    )
  ] });
}
const re = 8;
function tn(e, n, c, r = 6) {
  const o = n.getBoundingClientRect(), a = e.offsetWidth, l = e.offsetHeight, d = o.bottom + r, u = o.top - r - l, _ = d + l <= innerHeight - re || u < re ? d : u, m = o.right - a;
  e.style.left = `${Math.max(re, Math.min(m, innerWidth - a - re))}px`, e.style.top = `${_}px`, e.dataset.side = _ === d ? "bottom" : "top", e.style.setProperty("--kb-origin", `100% ${_ === d ? "0%" : "100%"}`);
}
function nn(e, n, c, r, o = 6) {
  W(() => {
    const a = n.current, l = c.current;
    if (!e || !a || !l) return;
    const d = () => tn(a, l, r, o);
    d();
    const u = new ResizeObserver(d);
    return u.observe(a), addEventListener("resize", d), addEventListener("scroll", d, !0), () => {
      u.disconnect(), removeEventListener("resize", d), removeEventListener("scroll", d, !0);
    };
  }, [e, n, c, r, o]);
}
function sn(e, n, c) {
  A(() => {
    if (!e) return;
    const r = (o) => {
      const a = o.target;
      n.some((l) => l.current?.contains(a)) || a instanceof Element && a.closest("[data-radix-popper-content-wrapper]") || c();
    };
    return document.addEventListener("pointerdown", r), () => document.removeEventListener("pointerdown", r);
  });
}
const X = ["parse", "chunk", "embed", "index"], rn = { chunkSize: 512, overlap: 64, topK: 4, hybrid: !0, rerank: !1 }, an = ".pdf,.doc,.docx,.md,.markdown,.txt,.html", on = {
  pdf: "PDF",
  notion: "Notion page",
  drive: "Google Drive doc",
  web: "Website crawl",
  file: "File"
}, cn = [
  { kind: "pdf", label: "PDF document" },
  { kind: "notion", label: "Notion page" },
  { kind: "drive", label: "Google Drive doc" },
  { kind: "web", label: "Website crawl" }
], ln = (e) => e.status !== "indexed" && e.status !== "failed", dn = (e) => e.searchable ?? e.status === "indexed";
function Re(e) {
  return e.status === "indexed" ? X.length : e.status === "failed" ? X.indexOf(e.failedStep ?? "parse") : e.status === "queued" ? 0 : X.indexOf(e.status);
}
function un(e, n = e.progress ?? 0) {
  return e.status === "indexed" ? 1 : e.status === "queued" ? 0 : (Re(e) + Math.min(1, Math.max(0, n))) / X.length;
}
const hn = "_tokens_1duwc_3", Ee = {
  tokens: hn
};
function mn(e, n, c) {
  A(() => {
    const r = n.current;
    if (!e || !r) return;
    const o = (a) => {
      a.key !== "Escape" || a.defaultPrevented || (a.preventDefault(), c());
    };
    return r.addEventListener("keydown", o), () => r.removeEventListener("keydown", o);
  });
}
function pn({ settings: e, onChange: n, models: c, reindexCount: r, needsReindex: o, onReindex: a }) {
  const l = me(), [d, u] = O(!1), _ = b(null), m = b(null), h = o && r > 0;
  nn(d, m, _, "end", 6);
  const f = (x) => {
    u(!1), x && _.current?.focus();
  };
  return sn(d, [m, _], () => f(!1)), mn(d, m, () => f(!0)), A(() => {
    d && m.current?.focus();
  }, [d]), /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ i("span", { className: g.settingsAnchor, children: [
      /* @__PURE__ */ t(
        Ye,
        {
          ref: _,
          variant: "secondary",
          "aria-label": o ? "Retrieval settings, re-index needed" : "Retrieval settings",
          "aria-haspopup": "dialog",
          "aria-expanded": d,
          "data-state": d ? "open" : "closed",
          onClick: () => d ? f(!1) : u(!0),
          children: /* @__PURE__ */ t(et, { width: 16, height: 16 })
        }
      ),
      o && /* @__PURE__ */ t("span", { className: g.badgeDot, "aria-hidden": "true" })
    ] }),
    d && Xe(
      /* @__PURE__ */ t("div", { className: `${Ee.tokens} ${g.layer}`, children: /* @__PURE__ */ i("div", { ref: m, role: "dialog", "aria-labelledby": l, tabIndex: -1, "data-state": "open", className: g.settings, children: [
        /* @__PURE__ */ t("p", { id: l, className: g.settingsTitle, children: "Retrieval settings" }),
        /* @__PURE__ */ i("div", { className: g.settingsGroup, children: [
          /* @__PURE__ */ t(
            le,
            {
              label: "Chunk size",
              value: e.chunkSize,
              min: 128,
              max: 2048,
              step: 64,
              bigStep: 192,
              unit: "tokens",
              onValueChange: (x) => n({ chunkSize: x })
            }
          ),
          /* @__PURE__ */ t(
            le,
            {
              label: "Overlap",
              value: e.overlap,
              min: 0,
              max: Math.floor(e.chunkSize / 2),
              step: 16,
              bigStep: 32,
              unit: "tokens",
              onValueChange: (x) => n({ overlap: x })
            }
          ),
          /* @__PURE__ */ t(le, { label: "Top k", value: e.topK, min: 1, max: 10, step: 1, bigStep: 1, onValueChange: (x) => n({ topK: x }) })
        ] }),
        /* @__PURE__ */ i("div", { className: g.toggles, children: [
          /* @__PURE__ */ i("label", { className: g.toggleRow, children: [
            /* @__PURE__ */ i("span", { className: g.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Hybrid search" }),
              /* @__PURE__ */ t("span", { className: g.toggleHint, children: "Blend keyword matches with vectors" })
            ] }),
            /* @__PURE__ */ t(he, { "aria-label": "Hybrid search", checked: e.hybrid, onCheckedChange: (x) => n({ hybrid: x }) })
          ] }),
          /* @__PURE__ */ i("label", { className: g.toggleRow, children: [
            /* @__PURE__ */ i("span", { className: g.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Reranking" }),
              /* @__PURE__ */ t("span", { className: g.toggleHint, children: "Re-score the top 20 with a cross-encoder" })
            ] }),
            /* @__PURE__ */ t(he, { "aria-label": "Reranking", checked: e.rerank, onCheckedChange: (x) => n({ rerank: x }) })
          ] })
        ] }),
        /* @__PURE__ */ t(Je, { rootClassName: g.field, label: "Embedding model", size: "sm", value: e.embeddingModel, options: c, onValueChange: (x) => n({ embeddingModel: x }) }),
        /* @__PURE__ */ t(Le, { open: h, className: g.collapse, children: /* @__PURE__ */ i("div", { className: g.reindex, children: [
          /* @__PURE__ */ i("p", { children: [
            "Chunking or the model changed. Re-index ",
            r,
            " ",
            r === 1 ? "source" : "sources",
            " to apply it."
          ] }),
          /* @__PURE__ */ t(te, { size: "xs", variant: "primary", onClick: a, children: "Re-index" })
        ] }) })
      ] }) }),
      document.body
    )
  ] });
}
function fn({ accept: e, onAdd: n, onFiles: c, fileInput: r }) {
  return /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ t(
      Qe,
      {
        label: "Add source",
        icon: /* @__PURE__ */ t(tt, { width: 16, height: 16 }),
        align: "end",
        items: [
          ...cn.map((o) => ({ label: o.label, icon: /* @__PURE__ */ t(ae, { kind: o.kind, width: 16, height: 16 }), onSelect: () => n(o.kind) })),
          { label: "Upload from computer", icon: /* @__PURE__ */ t(Ie, { width: 16, height: 16 }), separatorBefore: !0, onSelect: () => r.current?.click() }
        ]
      }
    ),
    /* @__PURE__ */ t(
      "input",
      {
        ref: r,
        type: "file",
        multiple: !0,
        hidden: !0,
        accept: e,
        onChange: (o) => {
          const a = [...o.currentTarget.files ?? []];
          o.currentTarget.value = "", a.length && c(a);
        }
      }
    )
  ] });
}
const _n = new Set(
  "a about after all also am an and any are as at be been before but by can could did do does for from get got had has have how i if in into is it its me my no not of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your".split(
    " "
  )
), gn = ["ations", "ation", "ions", "ion", "ings", "ing", "ables", "able", "ed", "es", "s"];
function De(e) {
  let n = e.toLowerCase();
  for (const c of gn)
    if (n.length - c.length >= 3 && n.endsWith(c)) {
      n = n.slice(0, -c.length);
      break;
    }
  return n.length > 3 && n.endsWith("e") ? n.slice(0, -1) : n;
}
const Fe = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;
function kn(e) {
  const n = /* @__PURE__ */ new Set();
  for (const [c] of e.matchAll(Fe)) {
    const r = c.toLowerCase();
    r.length < 2 || _n.has(r) || n.add(De(r));
  }
  return n;
}
function yn(e, n) {
  const c = [];
  let r = 0, o = null;
  const a = (l) => {
    o && (o.start > r && c.push({ text: e.slice(r, o.start), hit: !1 }), c.push({ text: e.slice(o.start, o.end), hit: !0 }), r = o.end, o = null), l > r && (c.push({ text: e.slice(r, l), hit: !1 }), r = l);
  };
  for (const l of e.matchAll(Fe)) {
    const d = l.index ?? 0, u = d + l[0].length;
    if (n.has(De(l[0]))) {
      if (o && /^\s+$/.test(e.slice(o.end, d))) {
        o.end = u;
        continue;
      }
      o && a(o.end), o = { start: d, end: u };
    }
  }
  return o && a(o.end), a(e.length), c;
}
const bn = "_root_1dl0k_1", xn = "_srOnly_1dl0k_19", vn = "_tabular_1dl0k_31", Nn = "_dot_1dl0k_35", wn = "_link_1dl0k_47", Mn = "_suggestion_1dl0k_47", Sn = "_resultHead_1dl0k_47", Tn = "_header_1dl0k_57", Cn = "_titleBlock_1dl0k_65", In = "_title_1dl0k_65", $n = "_summary_1dl0k_81", Ln = "_summaryModel_1dl0k_92", Rn = "_actions_1dl0k_98", En = "_tabs_1dl0k_106", Dn = "_tabCount_1dl0k_115", Fn = "_tabStatus_1dl0k_121", zn = "_statusItem_1dl0k_130", On = "_failIcon_1dl0k_136", Hn = "_okIcon_1dl0k_137", An = "_spinner_1dl0k_146", qn = "_body_1dl0k_164", Bn = "_panel_1dl0k_169", Pn = "_collapse_1dl0k_180", Kn = "_columns_1dl0k_185", Vn = "_stepLabels_1dl0k_199", Gn = "_notice_1dl0k_205", Wn = "_sourceList_1dl0k_219", Un = "_sourceItem_1dl0k_225", jn = "_sourceRow_1dl0k_229", Xn = "_sourceMark_1dl0k_251", Yn = "_sourceMain_1dl0k_260", Qn = "_sourceName_1dl0k_267", Jn = "_sourceMeta_1dl0k_276", Zn = "_metaItem_1dl0k_282", es = "_note_1dl0k_293", ts = "_count_1dl0k_297", ns = "_failText_1dl0k_301", ss = "_pipeline_1dl0k_315", rs = "_segment_1dl0k_323", as = "_segmentFill_1dl0k_330", os = "_sourceEnd_1dl0k_351", is = "_percent_1dl0k_363", cs = "_drop_1dl0k_370", ls = "_dropIcon_1dl0k_391", ds = "_dropText_1dl0k_402", us = "_dropHint_1dl0k_408", hs = "_query_1dl0k_436", ms = "_queryField_1dl0k_443", ps = "_resultsBar_1dl0k_448", fs = "_resultsStatus_1dl0k_460", _s = "_barItem_1dl0k_465", gs = "_rerank_1dl0k_471", ks = "_idle_1dl0k_482", ys = "_idleText_1dl0k_486", bs = "_suggestions_1dl0k_493", xs = "_suggestionMark_1dl0k_521", vs = "_suggestionText_1dl0k_527", Ns = "_suggestionGo_1dl0k_533", ws = "_skeletons_1dl0k_555", Ms = "_skeleton_1dl0k_555", Ss = "_results_1dl0k_448", Ts = "_result_1dl0k_47", Cs = "_rank_1dl0k_670", Is = "_where_1dl0k_678", $s = "_resultMark_1dl0k_687", Ls = "_whereName_1dl0k_693", Rs = "_whereLoc_1dl0k_701", Es = "_deltaSlot_1dl0k_711", Ds = "_delta_1dl0k_711", Fs = "_score_1dl0k_740", zs = "_scoreTrack_1dl0k_746", Os = "_scoreFill_1dl0k_755", Hs = "_scoreValue_1dl0k_768", As = "_resultBody_1dl0k_776", qs = "_neighbour_1dl0k_780", Bs = "_ctxLabel_1dl0k_790", Ps = "_neighbourText_1dl0k_797", Ks = "_focus_1dl0k_808", Vs = "_excerptClip_1dl0k_817", Gs = "_excerpt_1dl0k_817", Ws = "_hit_1dl0k_844", Us = "_ctxFoot_1dl0k_854", js = "_ctxMeta_1dl0k_867", Xs = "_empty_1dl0k_873", Ys = "_emptyTitle_1dl0k_883", Qs = "_emptyText_1dl0k_888", s = {
  root: bn,
  srOnly: xn,
  tabular: vn,
  dot: Nn,
  link: wn,
  suggestion: Mn,
  resultHead: Sn,
  header: Tn,
  titleBlock: Cn,
  title: In,
  summary: $n,
  summaryModel: Ln,
  actions: Rn,
  tabs: En,
  tabCount: Dn,
  tabStatus: Fn,
  statusItem: zn,
  failIcon: On,
  okIcon: Hn,
  spinner: An,
  body: qn,
  panel: Bn,
  collapse: Pn,
  columns: Kn,
  stepLabels: Vn,
  notice: Gn,
  sourceList: Wn,
  sourceItem: Un,
  sourceRow: jn,
  sourceMark: Xn,
  sourceMain: Yn,
  sourceName: Qn,
  sourceMeta: Jn,
  metaItem: Zn,
  note: es,
  count: ts,
  failText: ns,
  pipeline: ss,
  segment: rs,
  segmentFill: as,
  sourceEnd: os,
  percent: is,
  drop: cs,
  dropIcon: ls,
  dropText: ds,
  dropHint: us,
  query: hs,
  queryField: ms,
  resultsBar: ps,
  resultsStatus: fs,
  barItem: _s,
  rerank: gs,
  idle: ks,
  idleText: ys,
  suggestions: bs,
  suggestionMark: xs,
  suggestionText: vs,
  suggestionGo: Ns,
  skeletons: ws,
  skeleton: Ms,
  results: Ss,
  result: Ts,
  rank: Cs,
  where: Is,
  resultMark: $s,
  whereName: Ls,
  whereLoc: Rs,
  deltaSlot: Es,
  delta: Ds,
  score: Fs,
  scoreTrack: zs,
  scoreFill: Os,
  scoreValue: Hs,
  resultBody: As,
  neighbour: qs,
  ctxLabel: Bs,
  neighbourText: Ps,
  focus: Ks,
  excerptClip: Vs,
  excerpt: Gs,
  hit: Ws,
  ctxFoot: Us,
  ctxMeta: js,
  empty: Xs,
  emptyTitle: Ys,
  emptyText: Qs
}, Js = 440;
function Zs({ settings: e, run: n, indexVersion: c, announce: r, reduced: o }) {
  const [a, l] = O(""), [d, u] = O({ kind: "idle" }), [_, m] = O(e.rerank), [h, f] = O(!1), [x, S] = O(() => /* @__PURE__ */ new Set()), $ = b(0), I = b({ settings: e, run: n, indexVersion: c });
  I.current = { settings: e, run: n, indexVersion: c };
  const k = Y(
    async (R) => {
      const w = R.trim();
      if (!w) return;
      const C = ++$.current, { settings: T, run: K, indexVersion: z } = I.current;
      u({ kind: "searching", query: w }), S(/* @__PURE__ */ new Set()), f(!1);
      const D = performance.now();
      try {
        const H = await K(w, T);
        if (C !== $.current) return;
        const E = Math.round(performance.now() - D);
        m(I.current.settings.rerank), u({ kind: "done", query: w, candidates: H, ms: E, version: z });
        const p = Math.min(H.length, I.current.settings.topK);
        r(p ? `${p} ${p === 1 ? "chunk" : "chunks"} retrieved in ${E} milliseconds.` : "No chunks matched.");
      } catch (H) {
        if (C !== $.current) return;
        const E = H instanceof Error ? H.message : "The retriever did not respond";
        u({ kind: "error", query: w, message: E }), r(`Search failed: ${E}.`);
      }
    },
    [r]
  ), L = Y(() => {
    $.current++, l(""), u({ kind: "idle" }), f(!1), S(/* @__PURE__ */ new Set());
  }, []), y = d.kind === "done" ? d : null;
  A(() => {
    if (!y || !y.candidates.length) {
      m(e.rerank);
      return;
    }
    if (!e.rerank) {
      f(!1), m(!1);
      return;
    }
    if (_) return;
    if (o) {
      m(!0), r("Results reordered by the reranker.");
      return;
    }
    f(!0);
    const R = setTimeout(() => {
      f(!1), m(!0), r("Results reordered by the reranker.");
    }, Js);
    return () => clearTimeout(R);
  }, [e.rerank]);
  const q = b(e.hybrid);
  A(() => {
    q.current !== e.hybrid && (q.current = e.hybrid, (d.kind === "done" || d.kind === "error") && k(d.query));
  }, [e.hybrid]);
  const M = Y((R) => {
    S((w) => {
      const C = new Set(w);
      return C.has(R) ? C.delete(R) : C.add(R), C;
    });
  }, []);
  return { query: a, setQuery: l, status: d, reranked: _, reranking: h, open: x, toggle: M, search: k, reset: L, stale: !!y && y.version !== c };
}
function er({ value: e, kind: n, reduced: c }) {
  const r = b(null), o = b(null), a = b(e), l = b(null), d = (u) => {
    a.current = u, r.current && (r.current.style.transform = `scaleX(${Math.max(0, Math.min(1, u))})`), o.current && (o.current.textContent = u.toFixed(2));
  };
  return W(() => {
    Math.abs(a.current - e) < 1e-6 || (l.current?.(), c ? d(e) : l.current = oe(a.current, e, ht, d, () => d(e)));
  }, [e, c]), A(() => () => l.current?.(), []), /* @__PURE__ */ i("span", { className: s.score, "data-kind": n, children: [
    /* @__PURE__ */ t("span", { className: s.scoreTrack, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: r, className: s.scoreFill, style: { transform: `scaleX(${a.current})` } }) }),
    /* @__PURE__ */ t("span", { className: s.scoreValue, children: /* @__PURE__ */ t("span", { ref: o, className: s.tabular, children: a.current.toFixed(2) }) })
  ] });
}
const tr = 2;
function nr({ chunk: e, rank: n, wasRank: c, reranked: r, source: o, terms: a, open: l, onToggle: d, overlap: u, reduced: _ }) {
  const m = me(), h = b(null), f = b(null), x = b(null), [S, $] = O(null), I = b(l), k = b(null), L = r ? e.relevance ?? 0 : e.similarity, y = r ? c - n : 0, q = Z(() => yn(e.text, a), [e.text, a]);
  W(() => {
    const z = h.current, D = z?.firstElementChild;
    if (!z || !D) return;
    let H = -1;
    const E = () => {
      if (D.offsetWidth === H) return;
      H = D.offsetWidth;
      const V = parseFloat(getComputedStyle(D).lineHeight), U = Math.ceil(D.getBoundingClientRect().height), F = Math.min(U, Math.round(V * tr));
      $({ full: U, short: F });
    };
    E();
    const p = new ResizeObserver(E);
    return p.observe(D), () => p.disconnect();
  }, [e.text]);
  const [M, R] = O(l);
  l && !M && R(!0), W(() => {
    const z = h.current;
    if (!z || !S) return;
    const D = l ? S.full : S.short, H = [f.current, x.current].filter((E) => !!E);
    if (k.current?.(), I.current === l || _) {
      I.current = l, z.style.height = `${D}px`;
      for (const E of H) ee(E, l, { reduced: !0 });
      l || R(!1);
      return;
    }
    I.current = l, k.current = oe(z.getBoundingClientRect().height, D, 16, (E) => z.style.height = `${E}px`), H.forEach((E, p) => ee(E, l, { reduced: _, onDone: !l && p === H.length - 1 ? () => R(!1) : void 0 }));
  }, [l, S, _, M]), A(() => () => k.current?.(), []);
  const w = o?.name ?? e.sourceId, C = e.beforeLocation, T = e.afterLocation, K = y > 0 ? `Up ${y}` : `Down ${-y}`;
  return /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ i("button", { type: "button", className: s.resultHead, "aria-expanded": l, "aria-controls": m, onClick: d, children: [
      /* @__PURE__ */ t(ne, { swapKey: String(n), className: s.rank, children: n }),
      /* @__PURE__ */ i("span", { className: s.where, children: [
        o && /* @__PURE__ */ t(ae, { kind: o.kind, className: s.resultMark }),
        /* @__PURE__ */ t("span", { className: s.whereName, children: w }),
        e.location && /* @__PURE__ */ t("span", { className: s.whereLoc, children: e.location })
      ] }),
      /* @__PURE__ */ t("span", { className: s.deltaSlot, children: y !== 0 && /* @__PURE__ */ i("span", { className: s.delta, "data-dir": y > 0 ? "up" : "down", children: [
        y > 0 ? /* @__PURE__ */ t(it, {}) : /* @__PURE__ */ t(ct, {}),
        /* @__PURE__ */ t("span", { className: s.tabular, children: Math.abs(y) }),
        /* @__PURE__ */ i("span", { className: s.srOnly, children: [
          K,
          " after reranking, was ",
          c
        ] })
      ] }, `${y}`) }),
      /* @__PURE__ */ t(er, { value: L, kind: r ? "relevance" : "similarity", reduced: _ }),
      /* @__PURE__ */ i("span", { className: s.srOnly, children: [
        r ? "Reranker score" : "Similarity",
        " ",
        L.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ i("div", { id: m, className: s.resultBody, children: [
      M && e.before !== void 0 && /* @__PURE__ */ t("div", { ref: f, className: s.collapse, style: _ ? void 0 : { height: 0, opacity: 0 }, children: /* @__PURE__ */ i("div", { className: s.neighbour, "data-pos": "before", children: [
        /* @__PURE__ */ i("span", { className: s.ctxLabel, children: [
          "Previous chunk",
          C && `, ${C}`
        ] }),
        /* @__PURE__ */ t("p", { className: s.neighbourText, children: e.before })
      ] }) }),
      /* @__PURE__ */ t("div", { className: s.focus, children: /* @__PURE__ */ t("div", { ref: h, className: s.excerptClip, "data-clipped": S && !l && S.full > S.short || void 0, children: /* @__PURE__ */ t("p", { className: s.excerpt, children: q.map((z, D) => z.hit ? /* @__PURE__ */ t("mark", { className: s.hit, children: z.text }, D) : /* @__PURE__ */ t("span", { children: z.text }, D)) }) }) }),
      M && /* @__PURE__ */ i("div", { ref: x, className: s.collapse, style: _ ? void 0 : { height: 0, opacity: 0 }, children: [
        e.after !== void 0 && /* @__PURE__ */ i("div", { className: s.neighbour, "data-pos": "after", children: [
          /* @__PURE__ */ i("span", { className: s.ctxLabel, children: [
            "Next chunk",
            T && `, ${T}`
          ] }),
          /* @__PURE__ */ t("p", { className: s.neighbourText, children: e.after })
        ] }),
        /* @__PURE__ */ i("div", { className: s.ctxFoot, children: [
          /* @__PURE__ */ i("span", { className: s.ctxMeta, children: [
            /* @__PURE__ */ i("span", { children: [
              "Similarity ",
              /* @__PURE__ */ t("span", { className: s.tabular, children: e.similarity.toFixed(2) })
            ] }),
            e.relevance !== void 0 && /* @__PURE__ */ i(N, { children: [
              /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ i("span", { children: [
                "Reranker ",
                /* @__PURE__ */ t("span", { className: s.tabular, children: e.relevance.toFixed(2) })
              ] })
            ] }),
            /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
            /* @__PURE__ */ i("span", { children: [
              u,
              " token overlap"
            ] })
          ] }),
          /* @__PURE__ */ t(en, { text: e.text })
        ] })
      ] })
    ] })
  ] });
}
const sr = 120, rr = 17;
function ar({ rows: e, busy: n, render: c, reduced: r }) {
  const o = b(null), a = b(/* @__PURE__ */ new Map()), l = b(/* @__PURE__ */ new Map()), d = b(/* @__PURE__ */ new Map()), u = b(/* @__PURE__ */ new Set()), _ = a.current;
  return W(() => {
    const m = o.current;
    if (!m) return;
    const h = /* @__PURE__ */ new Map();
    for (const f of [...m.children]) {
      const x = f.dataset.id;
      if (f.dataset.leaving) {
        const L = a.current.get(x);
        L !== void 0 && h.set(x, L);
        continue;
      }
      const S = f.offsetTop;
      h.set(x, S);
      const $ = a.current.get(x);
      if ($ === void 0 || $ === S || r) continue;
      let I = l.current.get(x);
      if (!I) {
        const L = new Me(0, { omega: rr, eps: 0.3 }), y = new Se((q) => {
          L.step(q);
          const M = m.querySelector(`:scope > [data-id="${CSS.escape(x)}"]`);
          return M && (M.style.transform = L.resting ? "" : `translateY(${L.x}px)`), !L.resting;
        });
        I = { spring: L, ticker: y, timer: 0 }, l.current.set(x, I);
      }
      const k = I;
      k.ticker.stop(), clearTimeout(k.timer), k.spring.snap(k.spring.x + $ - S), k.spring.target = 0, f.style.transform = `translateY(${k.spring.x}px)`, k.timer = window.setTimeout(() => k.ticker.kick(), sr);
    }
    for (const [f, x] of a.current) h.has(f) || d.current.set(f, x);
    if (a.current.size)
      for (const f of h.keys())
        a.current.has(f) || d.current.has(f) || u.current.has(f) || (u.current.add(f), window.setTimeout(() => u.current.delete(f), 400));
    a.current = h;
  }), A(
    () => () => l.current.forEach((m) => {
      m.ticker.stop(), clearTimeout(m.timer);
    }),
    []
  ), /* @__PURE__ */ t("ul", { ref: o, className: s.results, "data-busy": n || void 0, children: e.map((m) => /* @__PURE__ */ t(
    "li",
    {
      "data-id": m.chunk.id,
      "data-leaving": m.leaving || void 0,
      "data-entering": !m.leaving && (_.size > 0 && !_.has(m.chunk.id) || u.current.has(m.chunk.id)) || void 0,
      className: s.result,
      style: m.leaving ? { top: d.current.get(m.chunk.id) ?? _.get(m.chunk.id) ?? 0 } : void 0,
      inert: m.leaving || void 0,
      children: c(m)
    },
    m.chunk.id
  )) });
}
function or({ retrieval: e, settings: n, onRerankChange: c, suggestions: r, sourceInfo: o, searchableChunks: a, searchableSources: l, placeholder: d, reduced: u }) {
  const { query: _, setQuery: m, status: h, reranked: f, reranking: x, open: S, toggle: $, search: I, reset: k, stale: L } = e, y = h.kind === "done" ? h : null, q = Z(() => kn(y?.query ?? ""), [y?.query]), M = Z(() => {
    if (!y) return [];
    const p = [...y.candidates].sort((F, G) => G.similarity - F.similarity), V = new Map(p.map((F, G) => [F.id, G + 1]));
    return (f ? [...y.candidates].sort((F, G) => (G.relevance ?? 0) - (F.relevance ?? 0)) : p).slice(0, n.topK).map((F, G) => ({ chunk: F, rank: G + 1, wasRank: V.get(F.id) ?? G + 1, leaving: !1 }));
  }, [y, f, n.topK]), [R, w] = O([]), C = b(M), T = b(y);
  W(() => {
    if (T.current === y && !u) {
      const V = new Set(M.map((F) => F.chunk.id)), U = C.current.filter((F) => !V.has(F.chunk.id)).map((F) => ({ ...F, leaving: !0 }));
      U.length && w(U);
    } else w([]);
    C.current = M, T.current = y;
  }, [M]), A(() => {
    if (!R.length) return;
    const p = setTimeout(() => w([]), 200);
    return () => clearTimeout(p);
  }, [R]);
  const K = (p) => {
    p.preventDefault(), I(_);
  }, z = (p) => {
    m(p), I(p);
  }, D = /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }), [H, E] = h.kind === "searching" ? ["searching", /* @__PURE__ */ t(J, { children: `Searching ${a} chunks` })] : y && x ? ["reranking", /* @__PURE__ */ t(J, { children: `Reranking ${y.candidates.length} candidates` })] : y && L ? [
    "stale",
    /* @__PURE__ */ i(N, { children: [
      "Index updated",
      D,
      /* @__PURE__ */ t("button", { type: "button", className: s.link, onClick: () => I(y.query), children: "Run again" })
    ] })
  ] : y ? [
    `done-${f}`,
    /* @__PURE__ */ i(N, { children: [
      M.length ? `Top ${M.length} of ${y.candidates.length}` : "No matches",
      D,
      /* @__PURE__ */ i("span", { className: s.tabular, children: [
        y.ms,
        " ms"
      ] }),
      D,
      f && M.length ? "by reranker" : "by similarity"
    ] })
  ] : h.kind === "error" ? ["error", "Search failed"] : [
    "idle",
    /* @__PURE__ */ i(N, { children: [
      a,
      " chunks from ",
      l,
      " ",
      l === 1 ? "source" : "sources"
    ] })
  ];
  return /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ i("form", { className: s.query, role: "search", onSubmit: K, children: [
      /* @__PURE__ */ t(
        Ze,
        {
          rootClassName: s.queryField,
          label: "Test query",
          hideLabel: !0,
          size: "sm",
          placeholder: d,
          enterKeyHint: "search",
          autoComplete: "off",
          spellCheck: !1,
          value: _,
          onValueChange: (p) => p ? m(p) : k(),
          onKeyDown: (p) => {
            p.key === "Escape" && (_ || h.kind !== "idle") && (p.preventDefault(), k());
          }
        }
      ),
      /* @__PURE__ */ t(te, { type: "submit", size: "sm", variant: "primary", disabled: !_.trim(), children: "Search" })
    ] }),
    /* @__PURE__ */ i("div", { className: s.resultsBar, children: [
      /* @__PURE__ */ t("span", { className: s.resultsStatus, "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { swapKey: H, itemClassName: s.barItem, children: E }) }),
      /* @__PURE__ */ i("label", { className: s.rerank, children: [
        /* @__PURE__ */ t("span", { children: "Rerank" }),
        /* @__PURE__ */ t(he, { "aria-label": "Rerank results", checked: n.rerank, onCheckedChange: c })
      ] })
    ] }),
    h.kind === "idle" && /* @__PURE__ */ i("div", { className: s.idle, children: [
      /* @__PURE__ */ t("p", { className: s.idleText, children: "See which chunks a question pulls back, and how reranking changes the order." }),
      /* @__PURE__ */ t("ul", { className: s.suggestions, children: r.map((p) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ i("button", { type: "button", className: s.suggestion, onClick: () => z(p.question), children: [
        p.kind ? /* @__PURE__ */ t(ae, { kind: p.kind, className: s.suggestionMark }) : /* @__PURE__ */ t(at, { className: s.suggestionMark }),
        /* @__PURE__ */ t("span", { className: s.suggestionText, children: p.question }),
        /* @__PURE__ */ t(ot, { className: s.suggestionGo })
      ] }) }, p.question)) })
    ] }),
    h.kind === "searching" && /* @__PURE__ */ t("ul", { className: s.skeletons, "aria-hidden": "true", children: [0, 1, 2].map((p) => /* @__PURE__ */ i("li", { className: s.skeleton, style: { animationDelay: `${p * 90}ms` }, children: [
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {})
    ] }, p)) }),
    y && M.length > 0 && /* @__PURE__ */ t(
      ar,
      {
        rows: [...M, ...R.filter((p) => !M.some((V) => V.chunk.id === p.chunk.id))],
        busy: x,
        reduced: u,
        render: (p) => /* @__PURE__ */ t(
          nr,
          {
            chunk: p.chunk,
            rank: p.rank,
            wasRank: p.wasRank,
            reranked: f,
            source: o(p.chunk.sourceId),
            terms: q,
            open: S.has(p.chunk.id),
            onToggle: () => $(p.chunk.id),
            overlap: n.overlap,
            reduced: u
          }
        )
      }
    ),
    y && !M.length && /* @__PURE__ */ i("div", { className: s.empty, children: [
      /* @__PURE__ */ t("p", { className: s.emptyTitle, children: "No chunks matched" }),
      /* @__PURE__ */ t("p", { className: s.emptyText, children: n.hybrid ? "Try other words, or add a source that covers this." : "Try other words, or turn on hybrid search to match exact terms." })
    ] }),
    h.kind === "error" && /* @__PURE__ */ i("div", { className: s.empty, children: [
      /* @__PURE__ */ t("p", { className: s.emptyTitle, children: "The search did not finish" }),
      /* @__PURE__ */ t("p", { className: s.emptyText, children: h.message })
    ] })
  ] });
}
const ir = (e) => e >= 1e5 ? `${Math.round(e / 1e3)}K` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}K` : String(e), Q = (e, n, c = `${n}s`) => `${e} ${e === 1 ? n : c}`, ze = { parse: "Parse", chunk: "Chunk", embed: "Embed", index: "Index" }, j = () => /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" });
function de(e, n) {
  return e.status === "parse" ? Math.floor(n * e.pages) : e.status === "chunk" || e.status === "embed" ? Math.floor(n * e.chunks) : 0;
}
function cr(e, n) {
  switch (e.status) {
    case "indexed":
      return [
        "indexed",
        /* @__PURE__ */ i(N, { children: [
          Q(e.pages, "page"),
          /* @__PURE__ */ t(j, {}),
          Q(e.chunks, "chunk"),
          /* @__PURE__ */ t(j, {}),
          ir(e.tokens),
          " tokens",
          e.note && /* @__PURE__ */ i("span", { className: s.note, children: [
            /* @__PURE__ */ t(j, {}),
            e.note
          ] })
        ] })
      ];
    case "failed":
      return [
        "failed",
        /* @__PURE__ */ i("span", { className: s.failText, children: [
          /* @__PURE__ */ t(Ce, {}),
          e.error ?? "Ingestion failed"
        ] })
      ];
    case "queued":
      return [
        "queued",
        /* @__PURE__ */ i(N, { children: [
          "Queued",
          /* @__PURE__ */ t(j, {}),
          Q(e.pages, "page")
        ] })
      ];
    case "parse":
      return [
        "parse",
        /* @__PURE__ */ i(N, { children: [
          /* @__PURE__ */ t(J, { children: "Parsing" }),
          /* @__PURE__ */ t(j, {}),
          /* @__PURE__ */ t("span", { className: s.count, children: de(e, n) }),
          ` of ${Q(e.pages, "page")}`
        ] })
      ];
    case "chunk":
      return [
        "chunk",
        /* @__PURE__ */ i(N, { children: [
          /* @__PURE__ */ t(J, { children: "Chunking" }),
          /* @__PURE__ */ t(j, {}),
          /* @__PURE__ */ t("span", { className: s.count, children: de(e, n) }),
          " chunks"
        ] })
      ];
    case "embed":
      return [
        "embed",
        /* @__PURE__ */ i(N, { children: [
          /* @__PURE__ */ t(J, { children: "Embedding" }),
          /* @__PURE__ */ t(j, {}),
          /* @__PURE__ */ t("span", { className: s.count, children: de(e, n) }),
          ` of ${Q(e.chunks, "chunk")}`
        ] })
      ];
    case "index":
      return [
        "index",
        /* @__PURE__ */ i(N, { children: [
          /* @__PURE__ */ t(J, { children: "Writing to the index" }),
          /* @__PURE__ */ t(j, {}),
          Q(e.chunks, "chunk")
        ] })
      ];
  }
}
function lr(e) {
  return e.status === "indexed" ? "Indexed" : e.status === "queued" ? "Queued" : e.status === "failed" ? `Failed at ${e.failedStep ?? "parse"}` : `${ze[e.status]}, step ${X.indexOf(e.status) + 1} of ${X.length}`;
}
function dr({ source: e, onRetry: n, onRemove: c }) {
  const r = e.progress ?? 0, o = Re(e), [a, l] = cr(e, r), d = Math.round(un(e) * 100), u = e.status === "indexed" ? ["indexed", /* @__PURE__ */ t(fe, { className: s.okIcon, "aria-hidden": void 0, "aria-label": "Indexed" })] : e.status === "failed" ? e.retryable !== !1 ? [
    "retry",
    /* @__PURE__ */ t(te, { size: "xs", variant: "secondary", "aria-label": `Retry ${e.name}`, onClick: () => n(e.id), children: "Retry" })
  ] : [
    "remove",
    /* @__PURE__ */ t(te, { size: "xs", variant: "secondary", "aria-label": `Remove ${e.name}`, onClick: () => c(e.id), children: "Remove" })
  ] : ["working", /* @__PURE__ */ i("span", { className: s.percent, children: [
    d,
    "%"
  ] })];
  return /* @__PURE__ */ i("div", { className: s.sourceRow, "data-status": e.status, children: [
    /* @__PURE__ */ t(ae, { kind: e.kind, className: s.sourceMark }),
    /* @__PURE__ */ i("div", { className: s.sourceMain, children: [
      /* @__PURE__ */ i("span", { className: s.sourceName, title: e.name, children: [
        e.name,
        /* @__PURE__ */ i("span", { className: s.srOnly, children: [
          ", ",
          on[e.kind]
        ] })
      ] }),
      /* @__PURE__ */ t(ne, { swapKey: a, className: s.sourceMeta, itemClassName: s.metaItem, children: l })
    ] }),
    /* @__PURE__ */ t(
      "span",
      {
        className: s.pipeline,
        role: "progressbar",
        "aria-label": `${e.name} ingestion`,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": d,
        "aria-valuetext": lr(e),
        children: X.map((_, m) => {
          const h = e.status === "indexed" || m < o ? "done" : m === o ? e.status === "failed" ? "failed" : e.status === "queued" ? "pending" : "active" : "pending", f = h === "done" ? 1 : h === "pending" ? 0 : r;
          return /* @__PURE__ */ t("span", { className: s.segment, "data-state": h, "data-complete": e.status === "indexed" || void 0, children: /* @__PURE__ */ t("span", { className: s.segmentFill, style: { transform: `scaleX(${f})` } }) }, _);
        })
      }
    ),
    /* @__PURE__ */ t("span", { className: s.sourceEnd, children: /* @__PURE__ */ t(ne, { swapKey: u[0], children: u[1] }) })
  ] });
}
function ur({ exiting: e, appear: n, onGone: c, reduced: r, children: o }) {
  const a = b(null), l = b(!1);
  return W(() => {
    const d = a.current;
    if (d) {
      if (!l.current) {
        l.current = !0, n && !r && (d.style.height = "0px", d.style.opacity = "0", ee(d, !0, { reduced: r }));
        return;
      }
      e && ee(d, !1, { reduced: r, onDone: c });
    }
  }, [e]), /* @__PURE__ */ t("li", { ref: a, className: s.sourceItem, inert: e || void 0, children: o });
}
function hr({ sources: e, reduced: n, reindexCount: c, showNotice: r, uploadHint: o, onReindex: a, onRetry: l, onRemove: d, onFiles: u, onBrowse: _ }) {
  const [m, h] = mt(e, (k) => k.id), f = b(!0);
  W(() => {
    f.current = !1;
  }, []);
  const [x, S] = O(!1), $ = b(0), I = (k) => {
    k.dataTransfer?.types.includes("Files") && (k.preventDefault(), k.type === "dragenter" && $.current++, k.type === "dragleave" && ($.current = Math.max(0, $.current - 1)), S($.current > 0));
  };
  return /* @__PURE__ */ i(N, { children: [
    /* @__PURE__ */ i("div", { className: s.columns, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { children: "Source" }),
      /* @__PURE__ */ t("span", { className: s.stepLabels, children: X.map((k) => /* @__PURE__ */ t("span", { children: ze[k] }, k)) }),
      /* @__PURE__ */ t("span", {})
    ] }),
    /* @__PURE__ */ t(Le, { open: r, className: s.collapse, children: /* @__PURE__ */ i("div", { className: s.notice, children: [
      /* @__PURE__ */ t("span", { children: "Settings changed since the last index. Search uses the old chunks until you re-index." }),
      /* @__PURE__ */ i(te, { size: "xs", variant: "primary", onClick: a, children: [
        "Re-index ",
        c
      ] })
    ] }) }),
    /* @__PURE__ */ t("ul", { className: s.sourceList, children: m.map((k) => /* @__PURE__ */ t(ur, { exiting: k.exiting, appear: !f.current, reduced: n, onGone: () => h(k.key), children: /* @__PURE__ */ t(dr, { source: k.item, onRetry: l, onRemove: d }) }, k.key)) }),
    /* @__PURE__ */ i(
      "div",
      {
        className: s.drop,
        "data-dragging": x || void 0,
        onDragEnter: I,
        onDragOver: I,
        onDragLeave: I,
        onDrop: (k) => {
          k.preventDefault(), $.current = 0, S(!1);
          const L = [...k.dataTransfer?.files ?? []];
          L.length && u(L);
        },
        children: [
          /* @__PURE__ */ t(Ie, { className: s.dropIcon }),
          /* @__PURE__ */ i("span", { className: s.dropText, children: [
            /* @__PURE__ */ i("span", { children: [
              "Drop files here, or",
              " ",
              /* @__PURE__ */ t("button", { type: "button", className: s.link, onClick: _, children: "browse" })
            ] }),
            /* @__PURE__ */ t("span", { className: s.dropHint, children: o })
          ] })
        ]
      }
    )
  ] });
}
const Ne = (e) => ({ ...e, overlap: Math.min(e.overlap, Math.floor(e.chunkSize / 2)) }), we = (e) => `${e.chunkSize}/${e.overlap}/${e.embeddingModel}`, ue = (e) => e.map((n) => n.name).join(", ");
function mr() {
  const e = b(null), n = b(0), c = Y((r) => {
    const o = e.current;
    o && (cancelAnimationFrame(n.current), o.textContent === r ? (o.textContent = "", n.current = requestAnimationFrame(() => o.textContent = r)) : o.textContent = r);
  }, []);
  return A(() => () => cancelAnimationFrame(n.current), []), { region: e, announce: c };
}
function pr(e, n) {
  const c = b(e), [r, o] = O(0);
  return A(() => {
    const a = new Map(c.current.map((h) => [h.id, h])), l = new Set(e.map((h) => h.id));
    c.current = e;
    const d = e.filter((h) => !a.has(h.id)), u = e.filter((h) => h.status === "indexed" && a.has(h.id) && a.get(h.id).status !== "indexed"), _ = e.filter((h) => h.status === "failed" && a.get(h.id)?.status !== "failed"), m = [...a.values()].filter((h) => !l.has(h.id));
    d.length && n(`${ue(d)} added.`), u.length && (o((h) => h + 1), n(`${ue(u)} indexed and searchable.`));
    for (const h of _) n(`${h.name} failed: ${h.error ?? "ingestion failed"}.`);
    m.length && n(`${ue(m)} removed.`);
  }, [e, n]), r;
}
function Ir({
  title: e,
  sources: n,
  embeddingModels: c,
  onQuery: r,
  onAddSource: o,
  onRetrySource: a,
  onRemoveSource: l,
  onReindex: d,
  suggestions: u = fr,
  settings: _,
  defaultSettings: m,
  onSettingsChange: h,
  view: f,
  defaultView: x = "sources",
  onViewChange: S,
  accept: $ = an,
  uploadHint: I = "PDF, DOCX, Markdown or TXT",
  queryPlaceholder: k = "Ask what a customer would ask",
  className: L
}) {
  const y = pe(), { region: q, announce: M } = mr(), R = pr(n, M), [w, C] = O(
    () => Ne({ ...rn, embeddingModel: c[0]?.value ?? "", ...m })
  ), T = _ ?? w, K = b(T);
  K.current = T;
  const z = Y(
    (v) => {
      const B = Ne({ ...K.current, ...v });
      _ || C(B), h?.(B);
    },
    [_, h]
  ), [D, H] = O(() => ({ chunkSize: T.chunkSize, overlap: T.overlap, embeddingModel: T.embeddingModel })), E = we(T) !== we(D), p = Z(() => new Set(n.filter(dn).map((v) => v.id)), [n]), V = n.filter((v) => p.has(v.id)).reduce((v, B) => v + B.chunks, 0), U = Z(() => `${[...p].join(",")}#${R}`, [p, R]), F = n.filter((v) => v.status === "indexed").length, G = Zs({ settings: T, run: r, indexVersion: U, announce: M, reduced: y }), [Oe, He] = O(x), ie = f ?? Oe, Ae = (v) => {
    f === void 0 && He(v), S?.(v);
  }, _e = b(null), ge = (v) => {
    for (const B of v) o({ kind: "file", file: B });
  }, qe = (v) => {
    a(v);
    const B = n.find((Ge) => Ge.id === v);
    B && M(`Retrying ${B.name}.`);
  }, ke = () => {
    H({ chunkSize: T.chunkSize, overlap: T.overlap, embeddingModel: T.embeddingModel }), d(T), M("Re-indexing with the new settings. Search keeps using the current index until each source finishes.");
  }, Be = Y((v) => n.find((B) => B.id === v), [n]), Pe = Z(
    () => u.filter((v) => !v.sourceId || p.has(v.sourceId)).map((v) => ({ question: v.question, kind: n.find((B) => B.id === v.sourceId)?.kind })),
    [u, p, n]
  ), ye = c.find((v) => v.value === T.embeddingModel) ?? c[0], be = n.filter(ln).length, xe = n.filter((v) => v.status === "failed").length, [Ke, Ve] = n.length ? be ? [
    "working",
    /* @__PURE__ */ i(N, { children: [
      /* @__PURE__ */ t("span", { className: s.spinner, "aria-hidden": "true" }),
      be,
      " indexing"
    ] })
  ] : xe ? [
    "failed",
    /* @__PURE__ */ i(N, { children: [
      /* @__PURE__ */ t(Ce, { className: s.failIcon }),
      xe,
      " failed"
    ] })
  ] : [
    "ok",
    /* @__PURE__ */ i(N, { children: [
      /* @__PURE__ */ t(fe, { className: s.okIcon }),
      "All indexed"
    ] })
  ] : ["empty", /* @__PURE__ */ t(N, { children: "No sources yet" })];
  return /* @__PURE__ */ i("section", { className: [Ee.tokens, s.root, L].filter(Boolean).join(" "), "aria-label": e, "data-knowledge-base": "", children: [
    /* @__PURE__ */ i("header", { className: s.header, children: [
      /* @__PURE__ */ i("div", { className: s.titleBlock, children: [
        /* @__PURE__ */ t("h2", { className: s.title, children: e }),
        /* @__PURE__ */ i("p", { className: s.summary, children: [
          /* @__PURE__ */ i("span", { children: [
            n.length,
            " ",
            n.length === 1 ? "source" : "sources"
          ] }),
          /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
          /* @__PURE__ */ i("span", { children: [
            /* @__PURE__ */ t(Zt, { value: V, className: s.tabular }),
            " chunks"
          ] }),
          ye && /* @__PURE__ */ i(N, { children: [
            /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: s.summaryModel, children: ye.label.split(",")[0] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i("div", { className: s.actions, children: [
        /* @__PURE__ */ t(
          pn,
          {
            settings: T,
            onChange: z,
            models: c,
            reindexCount: F,
            needsReindex: E,
            onReindex: ke
          }
        ),
        /* @__PURE__ */ t(fn, { accept: $, onAdd: (v) => o({ kind: v }), onFiles: ge, fileInput: _e })
      ] })
    ] }),
    /* @__PURE__ */ i("div", { className: s.tabs, children: [
      /* @__PURE__ */ t(
        We,
        {
          label: "View",
          size: "sm",
          value: ie,
          onValueChange: Ae,
          options: [
            { value: "sources", label: "Sources", accessory: /* @__PURE__ */ t("span", { className: s.tabCount, children: n.length }) },
            { value: "retrieval", label: "Test retrieval" }
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: s.tabStatus, children: /* @__PURE__ */ t(ne, { swapKey: Ke, itemClassName: s.statusItem, children: Ve }) })
    ] }),
    /* @__PURE__ */ t("div", { className: s.body, children: /* @__PURE__ */ t("div", { className: s.panel, children: ie === "sources" ? /* @__PURE__ */ t(
      hr,
      {
        sources: n,
        reduced: y,
        reindexCount: F,
        showNotice: E && F > 0,
        uploadHint: I,
        onReindex: ke,
        onRetry: qe,
        onRemove: l,
        onFiles: ge,
        onBrowse: () => _e.current?.click()
      }
    ) : /* @__PURE__ */ t(
      or,
      {
        retrieval: G,
        settings: T,
        onRerankChange: (v) => z({ rerank: v }),
        suggestions: Pe,
        sourceInfo: Be,
        searchableChunks: V,
        searchableSources: p.size,
        placeholder: k,
        reduced: y
      }
    ) }, ie) }),
    /* @__PURE__ */ t("p", { ref: q, className: s.srOnly, role: "status", "aria-live": "polite" })
  ] });
}
const fr = [];
export {
  rn as DEFAULT_SETTINGS,
  Ir as KnowledgeBase,
  X as STEPS,
  ln as isWorking
};
