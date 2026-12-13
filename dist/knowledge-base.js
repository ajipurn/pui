import "./knowledge-base.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as a, Fragment as N } from "react/jsx-runtime";
/* empty css                               */
import { useState as E, useCallback as Y, useRef as x, useLayoutEffect as W, useEffect as P, useId as pe, useMemo as ee } from "react";
import { u as me } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as We } from "./segmented-control.js";
import { Button as Q, IconButton as je } from "./button.js";
import { S as Ue } from "./chunks/swap-HkFMuNJ0.js";
import { T as Xe } from "./chunks/text-shimmer-2YCom34d.js";
import { S as Me, T as qe } from "./chunks/spring-D7E6BJgv.js";
import { u as Ye } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { usePuiPortalProps as Qe } from "./theme.js";
import { createPortal as Je } from "react-dom";
import { DropdownMenu as Ze } from "./dropdown-menu.js";
import { Select as et } from "./select.js";
import { Switch as he } from "./switch.js";
import { r as tt } from "./chunks/keyboard-CWo-RCLL.js";
import { u as nt } from "./chunks/use-drag-DxpD1QCo.js";
import { isComposing as rt, inputHints as st } from "@ui-sdk/core";
import { SearchField as at } from "./search-field.js";
function H(e, n = 2) {
  return function(s) {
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
        ...s,
        children: e
      }
    );
  };
}
const Se = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", ot = H(
  /* @__PURE__ */ a(N, { children: [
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
), it = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "M5 12h14" }),
    /* @__PURE__ */ t("path", { d: "M12 5v14" })
  ] }),
  1.75
), ct = H(/* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }), 1.8), lt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: Se }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ t("path", { d: "M10 9H8" }),
    /* @__PURE__ */ t("path", { d: "M16 13H8" }),
    /* @__PURE__ */ t("path", { d: "M16 17H8" })
  ] }),
  1.75
), dt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: Se }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
  ] }),
  1.75
), ut = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ t("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ t("path", { d: "M2 12h20" })
  ] }),
  1.75
), fe = H(/* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" })), Te = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
    /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
  ] })
), Ce = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "M12 3v12" }),
    /* @__PURE__ */ t("path", { d: "m17 8-5-5-5 5" }),
    /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" })
  ] })
), ht = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ t("circle", { cx: "11", cy: "11", r: "8" })
  ] })
), pt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "M20 4v7a4 4 0 0 1-4 4H4" }),
    /* @__PURE__ */ t("path", { d: "m9 10-5 5 5 5" })
  ] })
), mt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
    /* @__PURE__ */ t("path", { d: "M12 19V5" })
  ] })
), ft = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "M12 5v14" }),
    /* @__PURE__ */ t("path", { d: "m19 12-7 7-7-7" })
  ] })
), gt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  1.75
);
function _t(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
}
function kt(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z" }) });
}
function ae({ kind: e, ...n }) {
  switch (e) {
    case "pdf":
      return /* @__PURE__ */ t(lt, { ...n });
    case "notion":
      return /* @__PURE__ */ t(_t, { ...n });
    case "drive":
      return /* @__PURE__ */ t(kt, { ...n });
    case "web":
      return /* @__PURE__ */ t(ut, { ...n });
    case "file":
      return /* @__PURE__ */ t(dt, { ...n });
  }
}
const Ie = 16, yt = 25;
function oe(e, n, c, s, o) {
  const i = new Me(e, { omega: c, eps: Math.max(0.01, Math.abs(n - e) * 5e-4) });
  i.target = n;
  const l = new qe((d) => (i.step(d), s(i.x), i.resting ? (o?.(), !1) : !0));
  return s(e), l.kick(), () => l.stop();
}
const ce = /* @__PURE__ */ new WeakMap();
function te(e, n, { reduced: c, onDone: s }) {
  ce.get(e)?.();
  const o = () => {
    e.style.height = n ? "" : "0px", e.style.opacity = n ? "" : "0", ce.delete(e), s?.();
  };
  if (c) {
    o();
    return;
  }
  const i = e.getBoundingClientRect().height, l = Number(getComputedStyle(e).opacity), d = n ? e.scrollHeight : 0, u = n ? 1 : 0, g = Math.abs(d - i) || 1, p = oe(
    i,
    d,
    Ie,
    (h) => {
      e.style.height = `${Math.max(0, h)}px`;
      const f = Math.min(1, Math.abs(h - i) / g);
      e.style.opacity = String(l + (u - l) * f);
    },
    o
  );
  ce.set(e, p);
}
function bt(e, n) {
  const [c, s] = E(() => ({ items: e, entries: e.map((l) => ({ key: n(l), item: l, exiting: !1 })) }));
  let o = c.entries;
  c.items !== e && (o = xt(c.entries, e, n), s({ items: e, entries: o }));
  const i = Y(
    (l) => s((d) => ({ ...d, entries: d.entries.filter((u) => !(u.key === l && u.exiting)) })),
    []
  );
  return [o, i];
}
function xt(e, n, c) {
  const s = n.map((i) => ({ key: c(i), item: i, exiting: !1 })), o = new Set(s.map((i) => i.key));
  return e.forEach((i, l) => {
    if (o.has(i.key)) return;
    let d = 0;
    for (let u = l - 1; u >= 0; u--) {
      const g = s.findIndex((p) => p.key === e[u].key);
      if (g >= 0) {
        d = g + 1;
        break;
      }
    }
    s.splice(d, 0, { ...i, exiting: !0 });
  }), s;
}
const vt = "_srOnly_13xgk_4", Nt = "_thumb_13xgk_16", wt = "_copyGlyph_13xgk_20", Mt = "_settingsAnchor_13xgk_26", qt = "_badgeDot_13xgk_32", St = "_layer_13xgk_45", Tt = "_settings_13xgk_26", Ct = "_settingsTitle_13xgk_77", It = "_settingsGroup_13xgk_84", $t = "_slider_13xgk_91", Lt = "_sliderHeader_13xgk_98", Rt = "_sliderLabel_13xgk_104", Dt = "_readout_13xgk_108", zt = "_number_13xgk_116", Ft = "_column_13xgk_122", Et = "_sizer_13xgk_127", Ot = "_glyph_13xgk_131", Ht = "_suffix_13xgk_148", Bt = "_control_13xgk_152", At = "_track_13xgk_159", Pt = "_fill_13xgk_170", Vt = "_thumbs_13xgk_177", Kt = "_bubble_13xgk_210", Gt = "_toggles_13xgk_239", Wt = "_toggleRow_13xgk_245", jt = "_toggleText_13xgk_254", Ut = "_toggleHint_13xgk_261", Xt = "_field_13xgk_267", Yt = "_collapse_13xgk_273", Qt = "_reindex_13xgk_277", Jt = "_swap_13xgk_294", Zt = "_swapItem_13xgk_301", en = "_shimmer_13xgk_332", tn = "_copyLayer_13xgk_350", nn = "_copyLabel_13xgk_368", rn = "_copySizer_13xgk_372", sn = "_copyWord_13xgk_373", _ = {
  srOnly: vt,
  thumb: Nt,
  copyGlyph: wt,
  settingsAnchor: Mt,
  badgeDot: qt,
  layer: St,
  settings: Tt,
  settingsTitle: Ct,
  settingsGroup: It,
  slider: $t,
  sliderHeader: Lt,
  sliderLabel: Rt,
  readout: Dt,
  number: zt,
  column: Ft,
  sizer: Et,
  glyph: Ot,
  suffix: Ht,
  control: Bt,
  track: At,
  fill: Pt,
  thumbs: Vt,
  bubble: Kt,
  toggles: Gt,
  toggleRow: Wt,
  toggleText: jt,
  toggleHint: Ut,
  field: Xt,
  collapse: Yt,
  reindex: Qt,
  swap: Jt,
  swapItem: Zt,
  shimmer: en,
  copyLayer: tn,
  copyLabel: nn,
  copySizer: rn,
  copyWord: sn
};
function ne({ swapKey: e, children: n, className: c, itemClassName: s }) {
  return /* @__PURE__ */ t(
    Ue,
    {
      swapKey: e,
      className: c ? `${_.swap} ${c}` : _.swap,
      itemClassName: s ? `${_.swapItem} ${s}` : _.swapItem,
      order: "enter-first",
      children: n
    }
  );
}
function $e({ open: e, className: n, children: c }) {
  const s = me(), o = x(null), [i, l] = E(e), d = x(!1);
  return e && !i && (d.current = !0, l(!0)), W(() => {
    const u = o.current;
    if (u)
      if (e) {
        if (!d.current) return;
        d.current = !1, u.style.height = "0px", u.style.opacity = "0", te(u, !0, { reduced: s });
      } else te(u, !1, { reduced: s, onDone: () => l(!1) });
  }, [e, i, s]), i ? /* @__PURE__ */ t("div", { ref: o, className: n, inert: !e || void 0, children: c }) : null;
}
function Z({ children: e }) {
  return /* @__PURE__ */ t(Xe, { className: _.shimmer, display: "inline-block", sweep: 1500, pause: 500, delay: 0, ramp: 300, children: e });
}
function an({ value: e, className: n }) {
  const c = x(null), s = x(e), o = x(null), i = me();
  return W(() => {
    const l = c.current;
    if (!(!l || s.current === e)) {
      if (o.current?.(), i) {
        s.current = e, l.textContent = String(e);
        return;
      }
      o.current = oe(s.current, e, Ie, (d) => {
        s.current = d, l.textContent = String(Math.round(d));
      }, () => {
        s.current = e, l.textContent = String(e);
      });
    }
  }, [e, i]), P(() => () => o.current?.(), []), /* @__PURE__ */ t("span", { ref: c, className: n, children: Math.round(s.current) });
}
const re = { idle: "Copy chunk", copied: "Copied", failed: "Failed" };
function on({ text: e }) {
  const [n, c] = E("idle"), s = x(0);
  return P(() => () => clearTimeout(s.current), []), /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a(Q, { variant: "ghost", size: "sm", "aria-label": "Copy chunk", "data-copy-state": n, onClick: async () => {
      let i = "copied";
      try {
        await navigator.clipboard.writeText(e);
      } catch {
        i = "failed";
      }
      c(i), clearTimeout(s.current), s.current = window.setTimeout(() => c("idle"), 2e3);
    }, children: [
      /* @__PURE__ */ t("span", { className: _.copyGlyph, "data-state": n, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: _.copyLayer, children: n === "copied" ? /* @__PURE__ */ t(fe, {}) : /* @__PURE__ */ t(gt, {}) }, n === "copied" ? "check" : "copy") }),
      /* @__PURE__ */ a("span", { className: _.copyLabel, "aria-hidden": "true", children: [
        Object.keys(re).map((i) => /* @__PURE__ */ t("span", { className: _.copySizer, children: re[i] }, i)),
        /* @__PURE__ */ t("span", { className: _.copyWord, children: re[n] }, n)
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: _.srOnly, role: "status", "aria-live": "polite", children: n === "idle" ? "" : `Copy chunk: ${re[n]}` })
  ] });
}
function ve({ value: e, suffix: n }) {
  const c = String(e).split("");
  return /* @__PURE__ */ a("span", { className: _.number, children: [
    c.map((s, o) => {
      const i = Number(s);
      return /* @__PURE__ */ a("span", { className: _.column, children: [
        /* @__PURE__ */ t("span", { className: _.sizer, children: "0" }),
        Array.from({ length: 10 }, (l, d) => {
          const u = (d - i + 15) % 10 - 5;
          return /* @__PURE__ */ t("span", { className: _.glyph, "data-on": d === i || void 0, style: { transform: u ? `translateY(${(u * 1.05).toFixed(2)}em)` : "none" }, children: d }, d);
        })
      ] }, c.length - o);
    }),
    n && /* @__PURE__ */ t("span", { className: _.suffix, children: n })
  ] });
}
function le({ label: e, value: n, min: c, max: s, step: o, bigStep: i, unit: l = "", onValueChange: d }) {
  const u = pe(), g = x(null), p = x(null), [h, f] = E(!1), w = x(0), y = x(!1), C = s > c ? (Math.min(s, Math.max(c, n)) - c) / (s - c) * 100 : 0, T = `${n}${l ? ` ${l}` : ""}`;
  P(() => () => clearTimeout(w.current), []);
  const k = () => {
    f(!0), clearTimeout(w.current), w.current = window.setTimeout(() => !y.current && f(!1), 1100);
  }, $ = (q) => {
    const S = Math.min(s, Math.max(c, Math.round((q - c) / o) * o + c));
    S !== n && d(S);
  }, b = (q) => {
    const S = tt(q, n, c, s, o, i);
    S !== void 0 && (q.preventDefault(), $(S), k());
  }, B = (q) => {
    const S = g.current.getBoundingClientRect(), I = S.width - 22, V = Math.min(1, Math.max(0, (q - S.left - 11) / I));
    $(c + V * (s - c));
  }, M = nt(), R = (q) => {
    q.button !== 0 || !q.isPrimary || (q.preventDefault(), y.current = !0, M(q, {
      onMove: ({ x: S }) => B(S),
      onEnd: () => {
        y.current = !1, k();
      }
    }), p.current?.focus({ preventScroll: !0 }), f(!0), B(q.clientX));
  };
  return /* @__PURE__ */ a("div", { className: _.slider, children: [
    /* @__PURE__ */ a("div", { className: _.sliderHeader, children: [
      /* @__PURE__ */ t("span", { id: u, className: _.sliderLabel, children: e }),
      /* @__PURE__ */ t("span", { className: _.readout, "aria-hidden": "true", children: /* @__PURE__ */ t(ve, { value: n, suffix: l ? ` ${l}` : void 0 }) })
    ] }),
    /* @__PURE__ */ a(
      "div",
      {
        ref: g,
        className: _.control,
        onPointerDown: R,
        children: [
          /* @__PURE__ */ t("div", { className: _.track, children: /* @__PURE__ */ t("div", { className: _.fill, style: { clipPath: `inset(0px ${(100 - C).toFixed(3)}% 0px 0% round 999px)` } }) }),
          /* @__PURE__ */ a("div", { className: _.thumbs, children: [
            /* @__PURE__ */ t(
              "div",
              {
                ref: p,
                role: "slider",
                className: _.thumb,
                tabIndex: 0,
                "aria-labelledby": u,
                "aria-valuemin": c,
                "aria-valuemax": s,
                "aria-valuenow": n,
                "aria-valuetext": T,
                "aria-orientation": "horizontal",
                style: { left: `${C}%` },
                onKeyDown: b,
                onBlur: () => f(!1)
              }
            ),
            /* @__PURE__ */ t("span", { className: _.bubble, "data-visible": h || void 0, style: { left: `${C}%` }, "aria-hidden": "true", children: /* @__PURE__ */ t(ve, { value: n, suffix: l ? ` ${l}` : void 0 }) })
          ] })
        ]
      }
    )
  ] });
}
const se = 8;
function cn(e, n, c, s = 6) {
  const o = n.getBoundingClientRect(), i = e.offsetWidth, l = e.offsetHeight, d = o.bottom + s, u = o.top - s - l, g = d + l <= innerHeight - se || u < se ? d : u, p = o.right - i;
  e.style.left = `${Math.max(se, Math.min(p, innerWidth - i - se))}px`, e.style.top = `${g}px`, e.dataset.side = g === d ? "bottom" : "top", e.style.setProperty("--kb-origin", `100% ${g === d ? "0%" : "100%"}`);
}
function ln(e, n, c, s, o = 6) {
  W(() => {
    const i = n.current, l = c.current;
    if (!e || !i || !l) return;
    const d = () => cn(i, l, s, o);
    d();
    const u = new ResizeObserver(d);
    return u.observe(i), addEventListener("resize", d), addEventListener("scroll", d, !0), () => {
      u.disconnect(), removeEventListener("resize", d), removeEventListener("scroll", d, !0);
    };
  }, [e, n, c, s, o]);
}
const X = ["parse", "chunk", "embed", "index"], dn = { chunkSize: 512, overlap: 64, topK: 4, hybrid: !0, rerank: !1 }, un = ".pdf,.doc,.docx,.md,.markdown,.txt,.html", hn = {
  pdf: "PDF",
  notion: "Notion page",
  drive: "Google Drive doc",
  web: "Website crawl",
  file: "File"
}, pn = [
  { kind: "pdf", label: "PDF document" },
  { kind: "notion", label: "Notion page" },
  { kind: "drive", label: "Google Drive doc" },
  { kind: "web", label: "Website crawl" }
], mn = (e) => e.status !== "indexed" && e.status !== "failed", fn = (e) => e.searchable ?? e.status === "indexed";
function Le(e) {
  return e.status === "indexed" ? X.length : e.status === "failed" ? X.indexOf(e.failedStep ?? "parse") : e.status === "queued" ? 0 : X.indexOf(e.status);
}
function gn(e, n = e.progress ?? 0) {
  return e.status === "indexed" ? 1 : e.status === "queued" ? 0 : (Le(e) + Math.min(1, Math.max(0, n))) / X.length;
}
const _n = "_tokens_fz2k0_3", Re = {
  tokens: _n
};
function kn({ settings: e, onChange: n, models: c, reindexCount: s, needsReindex: o, onReindex: i }) {
  const l = pe(), d = Qe(), [u, g] = E(!1), p = x(null), h = x(null), f = o && s > 0;
  ln(u, h, p, "end", 6);
  const w = (y) => {
    g(!1), y && p.current?.focus();
  };
  return Ye(u, h, w, p, "[data-radix-popper-content-wrapper]"), P(() => {
    u && h.current?.focus();
  }, [u]), /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("span", { className: _.settingsAnchor, children: [
      /* @__PURE__ */ t(
        je,
        {
          ref: p,
          variant: "secondary",
          size: "sm",
          "aria-label": o ? "Retrieval settings, re-index needed" : "Retrieval settings",
          "aria-haspopup": "dialog",
          "aria-expanded": u,
          "data-state": u ? "open" : "closed",
          onClick: () => u ? w(!1) : g(!0),
          children: /* @__PURE__ */ t(ot, { width: 16, height: 16 })
        }
      ),
      o && /* @__PURE__ */ t("span", { className: _.badgeDot, "aria-hidden": "true" })
    ] }),
    u && Je(
      /* @__PURE__ */ t("div", { ...d, className: `${Re.tokens} ${_.layer}`, children: /* @__PURE__ */ a("div", { ref: h, role: "dialog", "aria-labelledby": l, tabIndex: -1, "data-state": "open", className: _.settings, children: [
        /* @__PURE__ */ t("p", { id: l, className: _.settingsTitle, children: "Retrieval settings" }),
        /* @__PURE__ */ a("div", { className: _.settingsGroup, children: [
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
              onValueChange: (y) => n({ chunkSize: y })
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
              onValueChange: (y) => n({ overlap: y })
            }
          ),
          /* @__PURE__ */ t(le, { label: "Top k", value: e.topK, min: 1, max: 10, step: 1, bigStep: 1, onValueChange: (y) => n({ topK: y }) })
        ] }),
        /* @__PURE__ */ a("div", { className: _.toggles, children: [
          /* @__PURE__ */ a("label", { className: _.toggleRow, children: [
            /* @__PURE__ */ a("span", { className: _.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Hybrid search" }),
              /* @__PURE__ */ t("span", { className: _.toggleHint, children: "Blend keyword matches with vectors" })
            ] }),
            /* @__PURE__ */ t(he, { "aria-label": "Hybrid search", checked: e.hybrid, onCheckedChange: (y) => n({ hybrid: y }) })
          ] }),
          /* @__PURE__ */ a("label", { className: _.toggleRow, children: [
            /* @__PURE__ */ a("span", { className: _.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Reranking" }),
              /* @__PURE__ */ t("span", { className: _.toggleHint, children: "Re-score the top 20 with a cross-encoder" })
            ] }),
            /* @__PURE__ */ t(he, { "aria-label": "Reranking", checked: e.rerank, onCheckedChange: (y) => n({ rerank: y }) })
          ] })
        ] }),
        /* @__PURE__ */ t(et, { rootClassName: _.field, label: "Embedding model", size: "sm", value: e.embeddingModel, options: c, onValueChange: (y) => n({ embeddingModel: y }) }),
        /* @__PURE__ */ t($e, { open: f, className: _.collapse, children: /* @__PURE__ */ a("div", { className: _.reindex, children: [
          /* @__PURE__ */ a("p", { children: [
            "Chunking or the model changed. Re-index ",
            s,
            " ",
            s === 1 ? "source" : "sources",
            " to apply it."
          ] }),
          /* @__PURE__ */ t(Q, { size: "xs", variant: "primary", onClick: i, children: "Re-index" })
        ] }) })
      ] }) }),
      document.body
    )
  ] });
}
function yn({ accept: e, onAdd: n, onFiles: c, fileInput: s }) {
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t(
      Ze,
      {
        trigger: /* @__PURE__ */ a(Q, { variant: "secondary", size: "sm", children: [
          /* @__PURE__ */ t(it, { width: 16, height: 16 }),
          "Add source",
          /* @__PURE__ */ t(ct, { width: 16, height: 16 })
        ] }),
        align: "end",
        items: [
          ...pn.map((o) => ({ label: o.label, icon: /* @__PURE__ */ t(ae, { kind: o.kind, width: 16, height: 16 }), onSelect: () => n(o.kind) })),
          { label: "Upload from computer", icon: /* @__PURE__ */ t(Ce, { width: 16, height: 16 }), separatorBefore: !0, onSelect: () => s.current?.click() }
        ]
      }
    ),
    /* @__PURE__ */ t(
      "input",
      {
        ref: s,
        type: "file",
        multiple: !0,
        hidden: !0,
        accept: e,
        onChange: (o) => {
          const i = [...o.currentTarget.files ?? []];
          o.currentTarget.value = "", i.length && c(i);
        }
      }
    )
  ] });
}
const bn = new Set(
  "a about after all also am an and any are as at be been before but by can could did do does for from get got had has have how i if in into is it its me my no not of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your".split(
    " "
  )
), xn = ["ations", "ation", "ions", "ion", "ings", "ing", "ables", "able", "ed", "es", "s"];
function De(e) {
  let n = e.toLowerCase();
  for (const c of xn)
    if (n.length - c.length >= 3 && n.endsWith(c)) {
      n = n.slice(0, -c.length);
      break;
    }
  return n.length > 3 && n.endsWith("e") ? n.slice(0, -1) : n;
}
const ze = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;
function vn(e) {
  const n = /* @__PURE__ */ new Set();
  for (const [c] of e.matchAll(ze)) {
    const s = c.toLowerCase();
    s.length < 2 || bn.has(s) || n.add(De(s));
  }
  return n;
}
function Nn(e, n) {
  const c = [];
  let s = 0, o = null;
  const i = (l) => {
    o && (o.start > s && c.push({ text: e.slice(s, o.start), hit: !1 }), c.push({ text: e.slice(o.start, o.end), hit: !0 }), s = o.end, o = null), l > s && (c.push({ text: e.slice(s, l), hit: !1 }), s = l);
  };
  for (const l of e.matchAll(ze)) {
    const d = l.index ?? 0, u = d + l[0].length;
    if (n.has(De(l[0]))) {
      if (o && /^\s+$/.test(e.slice(o.end, d))) {
        o.end = u;
        continue;
      }
      o && i(o.end), o = { start: d, end: u };
    }
  }
  return o && i(o.end), i(e.length), c;
}
const wn = "_root_5r3ql_1", Mn = "_srOnly_5r3ql_20", qn = "_tabular_5r3ql_32", Sn = "_dot_5r3ql_36", Tn = "_link_5r3ql_48", Cn = "_suggestion_5r3ql_48", In = "_resultHead_5r3ql_48", $n = "_header_5r3ql_58", Ln = "_titleBlock_5r3ql_66", Rn = "_title_5r3ql_66", Dn = "_summary_5r3ql_80", zn = "_summaryModel_5r3ql_91", Fn = "_actions_5r3ql_97", En = "_tabs_5r3ql_105", On = "_tabCount_5r3ql_114", Hn = "_tabStatus_5r3ql_120", Bn = "_statusItem_5r3ql_129", An = "_failIcon_5r3ql_135", Pn = "_okIcon_5r3ql_136", Vn = "_spinner_5r3ql_145", Kn = "_body_5r3ql_163", Gn = "_panel_5r3ql_168", Wn = "_collapse_5r3ql_179", jn = "_columns_5r3ql_184", Un = "_stepLabels_5r3ql_198", Xn = "_notice_5r3ql_204", Yn = "_sourceList_5r3ql_218", Qn = "_sourceItem_5r3ql_224", Jn = "_sourceRow_5r3ql_228", Zn = "_sourceMark_5r3ql_250", er = "_sourceMain_5r3ql_259", tr = "_sourceName_5r3ql_266", nr = "_sourceMeta_5r3ql_275", rr = "_metaItem_5r3ql_281", sr = "_note_5r3ql_292", ar = "_count_5r3ql_296", or = "_failText_5r3ql_300", ir = "_pipeline_5r3ql_314", cr = "_segment_5r3ql_322", lr = "_segmentFill_5r3ql_329", dr = "_sourceEnd_5r3ql_353", ur = "_percent_5r3ql_365", hr = "_drop_5r3ql_372", pr = "_dropIcon_5r3ql_394", mr = "_dropText_5r3ql_405", fr = "_dropHint_5r3ql_411", gr = "_query_5r3ql_439", _r = "_queryField_5r3ql_446", kr = "_resultsBar_5r3ql_451", yr = "_resultsStatus_5r3ql_463", br = "_barItem_5r3ql_468", xr = "_rerank_5r3ql_474", vr = "_idle_5r3ql_485", Nr = "_idleText_5r3ql_489", wr = "_suggestions_5r3ql_496", Mr = "_suggestionMark_5r3ql_524", qr = "_suggestionText_5r3ql_530", Sr = "_suggestionGo_5r3ql_536", Tr = "_skeletons_5r3ql_558", Cr = "_skeleton_5r3ql_558", Ir = "_results_5r3ql_451", $r = "_result_5r3ql_48", Lr = "_rank_5r3ql_673", Rr = "_where_5r3ql_681", Dr = "_resultMark_5r3ql_690", zr = "_whereName_5r3ql_696", Fr = "_whereLoc_5r3ql_704", Er = "_deltaSlot_5r3ql_714", Or = "_delta_5r3ql_714", Hr = "_score_5r3ql_743", Br = "_scoreTrack_5r3ql_749", Ar = "_scoreFill_5r3ql_758", Pr = "_scoreValue_5r3ql_771", Vr = "_resultBody_5r3ql_779", Kr = "_neighbour_5r3ql_783", Gr = "_focus_5r3ql_790", Wr = "_ctxLabel_5r3ql_805", jr = "_neighbourText_5r3ql_812", Ur = "_excerptClip_5r3ql_842", Xr = "_excerpt_5r3ql_842", Yr = "_hit_5r3ql_871", Qr = "_ctxFoot_5r3ql_881", Jr = "_ctxMeta_5r3ql_894", Zr = "_empty_5r3ql_900", es = "_emptyTitle_5r3ql_910", ts = "_emptyText_5r3ql_915", r = {
  root: wn,
  srOnly: Mn,
  tabular: qn,
  dot: Sn,
  link: Tn,
  suggestion: Cn,
  resultHead: In,
  header: $n,
  titleBlock: Ln,
  title: Rn,
  summary: Dn,
  summaryModel: zn,
  actions: Fn,
  tabs: En,
  tabCount: On,
  tabStatus: Hn,
  statusItem: Bn,
  failIcon: An,
  okIcon: Pn,
  spinner: Vn,
  body: Kn,
  panel: Gn,
  collapse: Wn,
  columns: jn,
  stepLabels: Un,
  notice: Xn,
  sourceList: Yn,
  sourceItem: Qn,
  sourceRow: Jn,
  sourceMark: Zn,
  sourceMain: er,
  sourceName: tr,
  sourceMeta: nr,
  metaItem: rr,
  note: sr,
  count: ar,
  failText: or,
  pipeline: ir,
  segment: cr,
  segmentFill: lr,
  sourceEnd: dr,
  percent: ur,
  drop: hr,
  dropIcon: pr,
  dropText: mr,
  dropHint: fr,
  query: gr,
  queryField: _r,
  resultsBar: kr,
  resultsStatus: yr,
  barItem: br,
  rerank: xr,
  idle: vr,
  idleText: Nr,
  suggestions: wr,
  suggestionMark: Mr,
  suggestionText: qr,
  suggestionGo: Sr,
  skeletons: Tr,
  skeleton: Cr,
  results: Ir,
  result: $r,
  rank: Lr,
  where: Rr,
  resultMark: Dr,
  whereName: zr,
  whereLoc: Fr,
  deltaSlot: Er,
  delta: Or,
  score: Hr,
  scoreTrack: Br,
  scoreFill: Ar,
  scoreValue: Pr,
  resultBody: Vr,
  neighbour: Kr,
  focus: Gr,
  ctxLabel: Wr,
  neighbourText: jr,
  excerptClip: Ur,
  excerpt: Xr,
  hit: Yr,
  ctxFoot: Qr,
  ctxMeta: Jr,
  empty: Zr,
  emptyTitle: es,
  emptyText: ts
}, ns = 440;
function rs({ settings: e, run: n, indexVersion: c, announce: s, reduced: o }) {
  const [i, l] = E(""), [d, u] = E({ kind: "idle" }), [g, p] = E(e.rerank), [h, f] = E(!1), [w, y] = E(() => /* @__PURE__ */ new Set()), C = x(0), T = x({ settings: e, run: n, indexVersion: c });
  T.current = { settings: e, run: n, indexVersion: c };
  const k = Y(
    async (R) => {
      const q = R.trim();
      if (!q) return;
      const S = ++C.current, { settings: I, run: V, indexVersion: F } = T.current;
      u({ kind: "searching", query: q }), y(/* @__PURE__ */ new Set()), f(!1);
      const D = performance.now();
      try {
        const O = await V(q, I);
        if (S !== C.current) return;
        const L = Math.round(performance.now() - D);
        p(T.current.settings.rerank), u({ kind: "done", query: q, candidates: O, ms: L, version: F });
        const m = Math.min(O.length, T.current.settings.topK);
        s(m ? `${m} ${m === 1 ? "chunk" : "chunks"} retrieved in ${L} milliseconds.` : "No chunks matched.");
      } catch (O) {
        if (S !== C.current) return;
        const L = O instanceof Error ? O.message : "The retriever did not respond";
        u({ kind: "error", query: q, message: L }), s(`Search failed: ${L}.`);
      }
    },
    [s]
  ), $ = Y(() => {
    C.current++, l(""), u({ kind: "idle" }), f(!1), y(/* @__PURE__ */ new Set());
  }, []), b = d.kind === "done" ? d : null;
  P(() => {
    if (!b || !b.candidates.length) {
      p(e.rerank);
      return;
    }
    if (!e.rerank) {
      f(!1), p(!1);
      return;
    }
    if (g) return;
    if (o) {
      p(!0), s("Results reordered by the reranker.");
      return;
    }
    f(!0);
    const R = setTimeout(() => {
      f(!1), p(!0), s("Results reordered by the reranker.");
    }, ns);
    return () => clearTimeout(R);
  }, [e.rerank]);
  const B = x(e.hybrid);
  P(() => {
    B.current !== e.hybrid && (B.current = e.hybrid, (d.kind === "done" || d.kind === "error") && k(d.query));
  }, [e.hybrid]);
  const M = Y((R) => {
    y((q) => {
      const S = new Set(q);
      return S.has(R) ? S.delete(R) : S.add(R), S;
    });
  }, []);
  return { query: i, setQuery: l, status: d, reranked: g, reranking: h, open: w, toggle: M, search: k, reset: $, stale: !!b && b.version !== c };
}
function ss({ value: e, kind: n, reduced: c }) {
  const s = x(null), o = x(null), i = x(e), l = x(null), d = (u) => {
    i.current = u, s.current && (s.current.style.transform = `scaleX(${Math.max(0, Math.min(1, u))})`), o.current && (o.current.textContent = u.toFixed(2));
  };
  return W(() => {
    Math.abs(i.current - e) < 1e-6 || (l.current?.(), c ? d(e) : l.current = oe(i.current, e, yt, d, () => d(e)));
  }, [e, c]), P(() => () => l.current?.(), []), /* @__PURE__ */ a("span", { className: r.score, "data-kind": n, children: [
    /* @__PURE__ */ t("span", { className: r.scoreTrack, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: s, className: r.scoreFill, style: { transform: `scaleX(${i.current})` } }) }),
    /* @__PURE__ */ t("span", { className: r.scoreValue, children: /* @__PURE__ */ t("span", { ref: o, className: r.tabular, children: i.current.toFixed(2) }) })
  ] });
}
const as = 2;
function os({ chunk: e, rank: n, wasRank: c, reranked: s, source: o, terms: i, open: l, onToggle: d, overlap: u, reduced: g }) {
  const p = pe(), h = x(null), f = x(null), w = x(null), [y, C] = E(null), T = x(l), k = x(null), $ = s ? e.relevance ?? 0 : e.similarity, b = s ? c - n : 0, B = ee(() => Nn(e.text, i), [e.text, i]);
  W(() => {
    const F = h.current, D = F?.firstElementChild;
    if (!F || !D) return;
    let O = -1;
    const L = () => {
      if (D.offsetWidth === O) return;
      O = D.offsetWidth;
      const K = parseFloat(getComputedStyle(D).lineHeight), j = Math.ceil(D.getBoundingClientRect().height), z = Math.min(j, Math.round(K * as));
      C({ full: j, short: z });
    };
    L();
    const m = new ResizeObserver(L);
    return m.observe(D), () => m.disconnect();
  }, [e.text]);
  const [M, R] = E(l);
  l && !M && R(!0), W(() => {
    const F = h.current;
    if (!F || !y) return;
    const D = l ? y.full : y.short, O = [f.current, w.current].filter((L) => !!L);
    if (k.current?.(), T.current === l || g) {
      T.current = l, F.style.height = `${D}px`;
      for (const L of O) te(L, l, { reduced: !0 });
      l || R(!1);
      return;
    }
    T.current = l, k.current = oe(F.getBoundingClientRect().height, D, 16, (L) => F.style.height = `${L}px`), O.forEach((L, m) => te(L, l, { reduced: g, onDone: !l && m === O.length - 1 ? () => R(!1) : void 0 }));
  }, [l, y, g, M]), P(() => () => k.current?.(), []);
  const q = o?.name ?? e.sourceId, S = e.beforeLocation, I = e.afterLocation, V = b > 0 ? `Up ${b}` : `Down ${-b}`;
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("button", { type: "button", className: r.resultHead, "aria-expanded": l, "aria-controls": p, onClick: d, children: [
      /* @__PURE__ */ t(ne, { swapKey: String(n), className: r.rank, children: n }),
      /* @__PURE__ */ a("span", { className: r.where, children: [
        o && /* @__PURE__ */ t(ae, { kind: o.kind, className: r.resultMark }),
        /* @__PURE__ */ t("span", { className: r.whereName, children: q }),
        e.location && /* @__PURE__ */ t("span", { className: r.whereLoc, children: e.location })
      ] }),
      /* @__PURE__ */ t("span", { className: r.deltaSlot, children: b !== 0 && /* @__PURE__ */ a("span", { className: r.delta, "data-dir": b > 0 ? "up" : "down", children: [
        b > 0 ? /* @__PURE__ */ t(mt, {}) : /* @__PURE__ */ t(ft, {}),
        /* @__PURE__ */ t("span", { className: r.tabular, children: Math.abs(b) }),
        /* @__PURE__ */ a("span", { className: r.srOnly, children: [
          V,
          " after reranking, was ",
          c
        ] })
      ] }, `${b}`) }),
      /* @__PURE__ */ t(ss, { value: $, kind: s ? "relevance" : "similarity", reduced: g }),
      /* @__PURE__ */ a("span", { className: r.srOnly, children: [
        s ? "Reranker score" : "Similarity",
        " ",
        $.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ a("div", { id: p, className: r.resultBody, children: [
      M && e.before !== void 0 && /* @__PURE__ */ t("div", { ref: f, className: r.collapse, style: g ? void 0 : { height: 0, opacity: 0 }, children: /* @__PURE__ */ a("div", { className: r.neighbour, "data-pos": "before", children: [
        /* @__PURE__ */ a("span", { className: r.ctxLabel, children: [
          "Previous chunk",
          S && `, ${S}`
        ] }),
        /* @__PURE__ */ t("p", { className: r.neighbourText, children: e.before })
      ] }) }),
      /* @__PURE__ */ t("div", { className: r.focus, children: /* @__PURE__ */ t("div", { ref: h, className: r.excerptClip, "data-clipped": y && !l && y.full > y.short || void 0, children: /* @__PURE__ */ t("p", { className: r.excerpt, children: B.map((F, D) => F.hit ? /* @__PURE__ */ t("mark", { className: r.hit, children: F.text }, D) : /* @__PURE__ */ t("span", { children: F.text }, D)) }) }) }),
      M && /* @__PURE__ */ a("div", { ref: w, className: r.collapse, style: g ? void 0 : { height: 0, opacity: 0 }, children: [
        e.after !== void 0 && /* @__PURE__ */ a("div", { className: r.neighbour, "data-pos": "after", children: [
          /* @__PURE__ */ a("span", { className: r.ctxLabel, children: [
            "Next chunk",
            I && `, ${I}`
          ] }),
          /* @__PURE__ */ t("p", { className: r.neighbourText, children: e.after })
        ] }),
        /* @__PURE__ */ a("div", { className: r.ctxFoot, children: [
          /* @__PURE__ */ a("span", { className: r.ctxMeta, children: [
            /* @__PURE__ */ a("span", { children: [
              "Similarity ",
              /* @__PURE__ */ t("span", { className: r.tabular, children: e.similarity.toFixed(2) })
            ] }),
            e.relevance !== void 0 && /* @__PURE__ */ a(N, { children: [
              /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ a("span", { children: [
                "Reranker ",
                /* @__PURE__ */ t("span", { className: r.tabular, children: e.relevance.toFixed(2) })
              ] })
            ] }),
            /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" }),
            /* @__PURE__ */ a("span", { children: [
              u,
              " token overlap"
            ] })
          ] }),
          /* @__PURE__ */ t(on, { text: e.text })
        ] })
      ] })
    ] })
  ] });
}
const is = 120, cs = 17;
function ls({ rows: e, busy: n, render: c, reduced: s }) {
  const o = x(null), i = x(/* @__PURE__ */ new Map()), l = x(/* @__PURE__ */ new Map()), d = x(/* @__PURE__ */ new Map()), u = x(/* @__PURE__ */ new Set()), g = i.current;
  return W(() => {
    const p = o.current;
    if (!p) return;
    const h = /* @__PURE__ */ new Map();
    for (const f of [...p.children]) {
      const w = f.dataset.id;
      if (f.dataset.leaving) {
        const $ = i.current.get(w);
        $ !== void 0 && h.set(w, $);
        continue;
      }
      const y = f.offsetTop;
      h.set(w, y);
      const C = i.current.get(w);
      if (C === void 0 || C === y || s) continue;
      let T = l.current.get(w);
      if (!T) {
        const $ = new Me(0, { omega: cs, eps: 0.3 }), b = new qe((B) => {
          $.step(B);
          const M = p.querySelector(`:scope > [data-id="${CSS.escape(w)}"]`);
          return M && (M.style.transform = $.resting ? "" : `translateY(${$.x}px)`), !$.resting;
        });
        T = { spring: $, ticker: b, timer: 0 }, l.current.set(w, T);
      }
      const k = T;
      k.ticker.stop(), clearTimeout(k.timer), k.spring.snap(k.spring.x + C - y), k.spring.target = 0, f.style.transform = `translateY(${k.spring.x}px)`, k.timer = window.setTimeout(() => k.ticker.kick(), is);
    }
    for (const [f, w] of i.current) h.has(f) || d.current.set(f, w);
    if (i.current.size)
      for (const f of h.keys())
        i.current.has(f) || d.current.has(f) || u.current.has(f) || (u.current.add(f), window.setTimeout(() => u.current.delete(f), 400));
    i.current = h;
  }), P(
    () => () => l.current.forEach((p) => {
      p.ticker.stop(), clearTimeout(p.timer);
    }),
    []
  ), /* @__PURE__ */ t("ul", { ref: o, className: r.results, "data-busy": n || void 0, children: e.map((p) => /* @__PURE__ */ t(
    "li",
    {
      "data-id": p.chunk.id,
      "data-leaving": p.leaving || void 0,
      "data-entering": !p.leaving && (g.size > 0 && !g.has(p.chunk.id) || u.current.has(p.chunk.id)) || void 0,
      className: r.result,
      style: p.leaving ? { top: d.current.get(p.chunk.id) ?? g.get(p.chunk.id) ?? 0 } : void 0,
      inert: p.leaving || void 0,
      children: c(p)
    },
    p.chunk.id
  )) });
}
function ds({ retrieval: e, settings: n, onRerankChange: c, suggestions: s, sourceInfo: o, searchableChunks: i, searchableSources: l, placeholder: d, reduced: u }) {
  const { query: g, setQuery: p, status: h, reranked: f, reranking: w, open: y, toggle: C, search: T, reset: k, stale: $ } = e, b = h.kind === "done" ? h : null, B = ee(() => vn(b?.query ?? ""), [b?.query]), M = ee(() => {
    if (!b) return [];
    const m = [...b.candidates].sort((z, G) => G.similarity - z.similarity), K = new Map(m.map((z, G) => [z.id, G + 1]));
    return (f ? [...b.candidates].sort((z, G) => (G.relevance ?? 0) - (z.relevance ?? 0)) : m).slice(0, n.topK).map((z, G) => ({ chunk: z, rank: G + 1, wasRank: K.get(z.id) ?? G + 1, leaving: !1 }));
  }, [b, f, n.topK]), [R, q] = E([]), S = x(M), I = x(b);
  W(() => {
    if (I.current === b && !u) {
      const K = new Set(M.map((z) => z.chunk.id)), j = S.current.filter((z) => !K.has(z.chunk.id)).map((z) => ({ ...z, leaving: !0 }));
      j.length && q(j);
    } else q([]);
    S.current = M, I.current = b;
  }, [M]), P(() => {
    if (!R.length) return;
    const m = setTimeout(() => q([]), 200);
    return () => clearTimeout(m);
  }, [R]);
  const V = (m) => {
    m.preventDefault(), T(g);
  }, F = (m) => {
    p(m), T(m);
  }, D = /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" }), [O, L] = h.kind === "searching" ? ["searching", /* @__PURE__ */ t(Z, { children: `Searching ${i} chunks` })] : b && w ? ["reranking", /* @__PURE__ */ t(Z, { children: `Reranking ${b.candidates.length} candidates` })] : b && $ ? [
    "stale",
    /* @__PURE__ */ a(N, { children: [
      "Index updated",
      D,
      /* @__PURE__ */ t("button", { type: "button", className: r.link, onClick: () => T(b.query), children: "Run again" })
    ] })
  ] : b ? [
    `done-${f}`,
    /* @__PURE__ */ a(N, { children: [
      M.length ? `Top ${M.length} of ${b.candidates.length}` : "No matches",
      D,
      /* @__PURE__ */ a("span", { className: r.tabular, children: [
        b.ms,
        " ms"
      ] }),
      D,
      f && M.length ? "by reranker" : "by similarity"
    ] })
  ] : h.kind === "error" ? ["error", "Search failed"] : [
    "idle",
    /* @__PURE__ */ a(N, { children: [
      i,
      " chunks from ",
      l,
      " ",
      l === 1 ? "source" : "sources"
    ] })
  ];
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("form", { className: r.query, role: "search", onSubmit: V, children: [
      /* @__PURE__ */ t(
        at,
        {
          rootClassName: r.queryField,
          label: "Test query",
          hideLabel: !0,
          size: "sm",
          placeholder: d,
          enterKeyHint: "search",
          ...st("search"),
          spellCheck: !1,
          value: g,
          onValueChange: (m) => m ? p(m) : k(),
          onKeyDown: (m) => {
            rt(m) || m.key === "Escape" && (g || h.kind !== "idle") && (m.preventDefault(), k());
          }
        }
      ),
      /* @__PURE__ */ t(Q, { type: "submit", size: "sm", variant: "primary", disabled: !g.trim(), children: "Search" })
    ] }),
    /* @__PURE__ */ a("div", { className: r.resultsBar, children: [
      /* @__PURE__ */ t("span", { className: r.resultsStatus, "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { swapKey: O, itemClassName: r.barItem, children: L }) }),
      /* @__PURE__ */ a("label", { className: r.rerank, children: [
        /* @__PURE__ */ t("span", { children: "Rerank" }),
        /* @__PURE__ */ t(he, { "aria-label": "Rerank results", checked: n.rerank, onCheckedChange: c })
      ] })
    ] }),
    h.kind === "idle" && /* @__PURE__ */ a("div", { className: r.idle, children: [
      /* @__PURE__ */ t("p", { className: r.idleText, children: "See which chunks a question pulls back, and how reranking changes the order." }),
      /* @__PURE__ */ t("ul", { className: r.suggestions, children: s.map((m) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ a("button", { type: "button", className: r.suggestion, onClick: () => F(m.question), children: [
        m.kind ? /* @__PURE__ */ t(ae, { kind: m.kind, className: r.suggestionMark }) : /* @__PURE__ */ t(ht, { className: r.suggestionMark }),
        /* @__PURE__ */ t("span", { className: r.suggestionText, children: m.question }),
        /* @__PURE__ */ t(pt, { className: r.suggestionGo })
      ] }) }, m.question)) })
    ] }),
    h.kind === "searching" && /* @__PURE__ */ t("ul", { className: r.skeletons, "aria-hidden": "true", children: [0, 1, 2].map((m) => /* @__PURE__ */ a("li", { className: r.skeleton, style: { animationDelay: `${m * 90}ms` }, children: [
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {})
    ] }, m)) }),
    b && M.length > 0 && /* @__PURE__ */ t(
      ls,
      {
        rows: [...M, ...R.filter((m) => !M.some((K) => K.chunk.id === m.chunk.id))],
        busy: w,
        reduced: u,
        render: (m) => /* @__PURE__ */ t(
          os,
          {
            chunk: m.chunk,
            rank: m.rank,
            wasRank: m.wasRank,
            reranked: f,
            source: o(m.chunk.sourceId),
            terms: B,
            open: y.has(m.chunk.id),
            onToggle: () => C(m.chunk.id),
            overlap: n.overlap,
            reduced: u
          }
        )
      }
    ),
    b && !M.length && /* @__PURE__ */ a("div", { className: r.empty, children: [
      /* @__PURE__ */ t("p", { className: r.emptyTitle, children: "No chunks matched" }),
      /* @__PURE__ */ t("p", { className: r.emptyText, children: n.hybrid ? "Try other words, or add a source that covers this." : "Try other words, or turn on hybrid search to match exact terms." })
    ] }),
    h.kind === "error" && /* @__PURE__ */ a("div", { className: r.empty, children: [
      /* @__PURE__ */ t("p", { className: r.emptyTitle, children: "The search did not finish" }),
      /* @__PURE__ */ t("p", { className: r.emptyText, children: h.message })
    ] })
  ] });
}
const us = (e) => e >= 1e5 ? `${Math.round(e / 1e3)}K` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}K` : String(e), J = (e, n, c = `${n}s`) => `${e} ${e === 1 ? n : c}`, Fe = { parse: "Parse", chunk: "Chunk", embed: "Embed", index: "Index" }, U = () => /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" });
function de(e, n) {
  return e.status === "parse" ? Math.floor(n * e.pages) : e.status === "chunk" || e.status === "embed" ? Math.floor(n * e.chunks) : 0;
}
function hs(e, n) {
  switch (e.status) {
    case "indexed":
      return [
        "indexed",
        /* @__PURE__ */ a(N, { children: [
          J(e.pages, "page"),
          /* @__PURE__ */ t(U, {}),
          J(e.chunks, "chunk"),
          /* @__PURE__ */ t(U, {}),
          us(e.tokens),
          " tokens",
          e.note && /* @__PURE__ */ a("span", { className: r.note, children: [
            /* @__PURE__ */ t(U, {}),
            e.note
          ] })
        ] })
      ];
    case "failed":
      return [
        "failed",
        /* @__PURE__ */ a("span", { className: r.failText, children: [
          /* @__PURE__ */ t(Te, {}),
          e.error ?? "Ingestion failed"
        ] })
      ];
    case "queued":
      return [
        "queued",
        /* @__PURE__ */ a(N, { children: [
          "Queued",
          /* @__PURE__ */ t(U, {}),
          J(e.pages, "page")
        ] })
      ];
    case "parse":
      return [
        "parse",
        /* @__PURE__ */ a(N, { children: [
          /* @__PURE__ */ t(Z, { children: "Parsing" }),
          /* @__PURE__ */ t(U, {}),
          /* @__PURE__ */ t("span", { className: r.count, children: de(e, n) }),
          ` of ${J(e.pages, "page")}`
        ] })
      ];
    case "chunk":
      return [
        "chunk",
        /* @__PURE__ */ a(N, { children: [
          /* @__PURE__ */ t(Z, { children: "Chunking" }),
          /* @__PURE__ */ t(U, {}),
          /* @__PURE__ */ t("span", { className: r.count, children: de(e, n) }),
          " chunks"
        ] })
      ];
    case "embed":
      return [
        "embed",
        /* @__PURE__ */ a(N, { children: [
          /* @__PURE__ */ t(Z, { children: "Embedding" }),
          /* @__PURE__ */ t(U, {}),
          /* @__PURE__ */ t("span", { className: r.count, children: de(e, n) }),
          ` of ${J(e.chunks, "chunk")}`
        ] })
      ];
    case "index":
      return [
        "index",
        /* @__PURE__ */ a(N, { children: [
          /* @__PURE__ */ t(Z, { children: "Writing to the index" }),
          /* @__PURE__ */ t(U, {}),
          J(e.chunks, "chunk")
        ] })
      ];
  }
}
function ps(e) {
  return e.status === "indexed" ? "Indexed" : e.status === "queued" ? "Queued" : e.status === "failed" ? `Failed at ${e.failedStep ?? "parse"}` : `${Fe[e.status]}, step ${X.indexOf(e.status) + 1} of ${X.length}`;
}
function ms({ source: e, onRetry: n, onRemove: c }) {
  const s = e.progress ?? 0, o = Le(e), [i, l] = hs(e, s), d = Math.round(gn(e) * 100), u = e.status === "indexed" ? ["indexed", /* @__PURE__ */ t(fe, { className: r.okIcon, "aria-hidden": void 0, "aria-label": "Indexed" })] : e.status === "failed" ? e.retryable !== !1 ? [
    "retry",
    /* @__PURE__ */ t(Q, { size: "xs", variant: "secondary", "aria-label": `Retry ${e.name}`, onClick: () => n(e.id), children: "Retry" })
  ] : [
    "remove",
    /* @__PURE__ */ t(Q, { size: "xs", variant: "secondary", "aria-label": `Remove ${e.name}`, onClick: () => c(e.id), children: "Remove" })
  ] : ["working", /* @__PURE__ */ a("span", { className: r.percent, children: [
    d,
    "%"
  ] })];
  return /* @__PURE__ */ a("div", { className: r.sourceRow, "data-status": e.status, children: [
    /* @__PURE__ */ t(ae, { kind: e.kind, className: r.sourceMark }),
    /* @__PURE__ */ a("div", { className: r.sourceMain, children: [
      /* @__PURE__ */ a("span", { className: r.sourceName, title: e.name, children: [
        e.name,
        /* @__PURE__ */ a("span", { className: r.srOnly, children: [
          ", ",
          hn[e.kind]
        ] })
      ] }),
      /* @__PURE__ */ t(ne, { swapKey: i, className: r.sourceMeta, itemClassName: r.metaItem, children: l })
    ] }),
    /* @__PURE__ */ t(
      "span",
      {
        className: r.pipeline,
        role: "progressbar",
        "aria-label": `${e.name} ingestion`,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": d,
        "aria-valuetext": ps(e),
        children: X.map((g, p) => {
          const h = e.status === "indexed" || p < o ? "done" : p === o ? e.status === "failed" ? "failed" : e.status === "queued" ? "pending" : "active" : "pending", f = h === "done" ? 1 : h === "pending" ? 0 : s;
          return /* @__PURE__ */ t("span", { className: r.segment, "data-state": h, "data-complete": e.status === "indexed" || void 0, children: /* @__PURE__ */ t("span", { className: r.segmentFill, style: { transform: `scaleX(${f})` } }) }, g);
        })
      }
    ),
    /* @__PURE__ */ t("span", { className: r.sourceEnd, children: /* @__PURE__ */ t(ne, { swapKey: u[0], children: u[1] }) })
  ] });
}
function fs({ exiting: e, appear: n, onGone: c, reduced: s, children: o }) {
  const i = x(null), l = x(!1);
  return W(() => {
    const d = i.current;
    if (d) {
      if (!l.current) {
        l.current = !0, n && !s && (d.style.height = "0px", d.style.opacity = "0", te(d, !0, { reduced: s }));
        return;
      }
      e && te(d, !1, { reduced: s, onDone: c });
    }
  }, [e]), /* @__PURE__ */ t("li", { ref: i, className: r.sourceItem, inert: e || void 0, children: o });
}
function gs({ sources: e, reduced: n, reindexCount: c, showNotice: s, uploadHint: o, onReindex: i, onRetry: l, onRemove: d, onFiles: u, onBrowse: g }) {
  const [p, h] = bt(e, (k) => k.id), f = x(!0);
  W(() => {
    f.current = !1;
  }, []);
  const [w, y] = E(!1), C = x(0), T = (k) => {
    k.dataTransfer?.types.includes("Files") && (k.preventDefault(), k.type === "dragenter" && C.current++, k.type === "dragleave" && (C.current = Math.max(0, C.current - 1)), y(C.current > 0));
  };
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("div", { className: r.columns, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { children: "Source" }),
      /* @__PURE__ */ t("span", { className: r.stepLabels, children: X.map((k) => /* @__PURE__ */ t("span", { children: Fe[k] }, k)) }),
      /* @__PURE__ */ t("span", {})
    ] }),
    /* @__PURE__ */ t($e, { open: s, className: r.collapse, children: /* @__PURE__ */ a("div", { className: r.notice, children: [
      /* @__PURE__ */ t("span", { children: "Settings changed since the last index. Search uses the old chunks until you re-index." }),
      /* @__PURE__ */ a(Q, { size: "xs", variant: "primary", onClick: i, children: [
        "Re-index ",
        c
      ] })
    ] }) }),
    /* @__PURE__ */ t("ul", { className: r.sourceList, children: p.map((k) => /* @__PURE__ */ t(fs, { exiting: k.exiting, appear: !f.current, reduced: n, onGone: () => h(k.key), children: /* @__PURE__ */ t(ms, { source: k.item, onRetry: l, onRemove: d }) }, k.key)) }),
    /* @__PURE__ */ a(
      "div",
      {
        className: r.drop,
        "data-dragging": w || void 0,
        onDragEnter: T,
        onDragOver: T,
        onDragLeave: T,
        onDrop: (k) => {
          k.preventDefault(), C.current = 0, y(!1);
          const $ = [...k.dataTransfer?.files ?? []];
          $.length && u($);
        },
        children: [
          /* @__PURE__ */ t(Ce, { className: r.dropIcon }),
          /* @__PURE__ */ a("span", { className: r.dropText, children: [
            /* @__PURE__ */ a("span", { children: [
              "Drop files here, or",
              " ",
              /* @__PURE__ */ t("button", { type: "button", className: r.link, onClick: g, children: "browse" })
            ] }),
            /* @__PURE__ */ t("span", { className: r.dropHint, children: o })
          ] })
        ]
      }
    )
  ] });
}
const Ne = (e) => ({ ...e, overlap: Math.min(e.overlap, Math.floor(e.chunkSize / 2)) }), we = (e) => `${e.chunkSize}/${e.overlap}/${e.embeddingModel}`, ue = (e) => e.map((n) => n.name).join(", ");
function _s() {
  const e = x(null), n = x(0), c = Y((s) => {
    const o = e.current;
    o && (cancelAnimationFrame(n.current), o.textContent === s ? (o.textContent = "", n.current = requestAnimationFrame(() => o.textContent = s)) : o.textContent = s);
  }, []);
  return P(() => () => cancelAnimationFrame(n.current), []), { region: e, announce: c };
}
function ks(e, n) {
  const c = x(e), [s, o] = E(0);
  return P(() => {
    const i = new Map(c.current.map((h) => [h.id, h])), l = new Set(e.map((h) => h.id));
    c.current = e;
    const d = e.filter((h) => !i.has(h.id)), u = e.filter((h) => h.status === "indexed" && i.has(h.id) && i.get(h.id).status !== "indexed"), g = e.filter((h) => h.status === "failed" && i.get(h.id)?.status !== "failed"), p = [...i.values()].filter((h) => !l.has(h.id));
    d.length && n(`${ue(d)} added.`), u.length && (o((h) => h + 1), n(`${ue(u)} indexed and searchable.`));
    for (const h of g) n(`${h.name} failed: ${h.error ?? "ingestion failed"}.`);
    p.length && n(`${ue(p)} removed.`);
  }, [e, n]), s;
}
function Hs({
  title: e,
  sources: n,
  embeddingModels: c,
  onQuery: s,
  onAddSource: o,
  onRetrySource: i,
  onRemoveSource: l,
  onReindex: d,
  suggestions: u = ys,
  settings: g,
  defaultSettings: p,
  onSettingsChange: h,
  view: f,
  defaultView: w = "sources",
  onViewChange: y,
  accept: C = un,
  uploadHint: T = "PDF, DOCX, Markdown or TXT",
  queryPlaceholder: k = "Ask what a customer would ask",
  className: $
}) {
  const b = me(), { region: B, announce: M } = _s(), R = ks(n, M), [q, S] = E(
    () => Ne({ ...dn, embeddingModel: c[0]?.value ?? "", ...p })
  ), I = g ?? q, V = x(I);
  V.current = I;
  const F = Y(
    (v) => {
      const A = Ne({ ...V.current, ...v });
      g || S(A), h?.(A);
    },
    [g, h]
  ), [D, O] = E(() => ({ chunkSize: I.chunkSize, overlap: I.overlap, embeddingModel: I.embeddingModel })), L = we(I) !== we(D), m = ee(() => new Set(n.filter(fn).map((v) => v.id)), [n]), K = n.filter((v) => m.has(v.id)).reduce((v, A) => v + A.chunks, 0), j = ee(() => `${[...m].join(",")}#${R}`, [m, R]), z = n.filter((v) => v.status === "indexed").length, G = rs({ settings: I, run: s, indexVersion: j, announce: M, reduced: b }), [Ee, Oe] = E(w), ie = f ?? Ee, He = (v) => {
    f === void 0 && Oe(v), y?.(v);
  }, ge = x(null), _e = (v) => {
    for (const A of v) o({ kind: "file", file: A });
  }, Be = (v) => {
    i(v);
    const A = n.find((Ge) => Ge.id === v);
    A && M(`Retrying ${A.name}.`);
  }, ke = () => {
    O({ chunkSize: I.chunkSize, overlap: I.overlap, embeddingModel: I.embeddingModel }), d(I), M("Re-indexing with the new settings. Search keeps using the current index until each source finishes.");
  }, Ae = Y((v) => n.find((A) => A.id === v), [n]), Pe = ee(
    () => u.filter((v) => !v.sourceId || m.has(v.sourceId)).map((v) => ({ question: v.question, kind: n.find((A) => A.id === v.sourceId)?.kind })),
    [u, m, n]
  ), ye = c.find((v) => v.value === I.embeddingModel) ?? c[0], be = n.filter(mn).length, xe = n.filter((v) => v.status === "failed").length, [Ve, Ke] = n.length ? be ? [
    "working",
    /* @__PURE__ */ a(N, { children: [
      /* @__PURE__ */ t("span", { className: r.spinner, "aria-hidden": "true" }),
      be,
      " indexing"
    ] })
  ] : xe ? [
    "failed",
    /* @__PURE__ */ a(N, { children: [
      /* @__PURE__ */ t(Te, { className: r.failIcon }),
      xe,
      " failed"
    ] })
  ] : [
    "ok",
    /* @__PURE__ */ a(N, { children: [
      /* @__PURE__ */ t(fe, { className: r.okIcon }),
      "All indexed"
    ] })
  ] : ["empty", /* @__PURE__ */ t(N, { children: "No sources yet" })];
  return /* @__PURE__ */ a("section", { className: [Re.tokens, r.root, $].filter(Boolean).join(" "), "aria-label": e, "data-knowledge-base": "", children: [
    /* @__PURE__ */ a("header", { className: r.header, children: [
      /* @__PURE__ */ a("div", { className: r.titleBlock, children: [
        /* @__PURE__ */ t("h2", { className: r.title, children: e }),
        /* @__PURE__ */ a("p", { className: r.summary, children: [
          /* @__PURE__ */ a("span", { children: [
            n.length,
            " ",
            n.length === 1 ? "source" : "sources"
          ] }),
          /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" }),
          /* @__PURE__ */ a("span", { children: [
            /* @__PURE__ */ t(an, { value: K, className: r.tabular }),
            " chunks"
          ] }),
          ye && /* @__PURE__ */ a(N, { children: [
            /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: r.summaryModel, children: ye.label.split(",")[0] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: r.actions, children: [
        /* @__PURE__ */ t(
          kn,
          {
            settings: I,
            onChange: F,
            models: c,
            reindexCount: z,
            needsReindex: L,
            onReindex: ke
          }
        ),
        /* @__PURE__ */ t(yn, { accept: C, onAdd: (v) => o({ kind: v }), onFiles: _e, fileInput: ge })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: r.tabs, children: [
      /* @__PURE__ */ t(
        We,
        {
          label: "View",
          size: "sm",
          value: ie,
          onValueChange: He,
          options: [
            { value: "sources", label: "Sources", accessory: /* @__PURE__ */ t("span", { className: r.tabCount, children: n.length }) },
            { value: "retrieval", label: "Test retrieval" }
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: r.tabStatus, children: /* @__PURE__ */ t(ne, { swapKey: Ve, itemClassName: r.statusItem, children: Ke }) })
    ] }),
    /* @__PURE__ */ t("div", { className: r.body, children: /* @__PURE__ */ t("div", { className: r.panel, children: ie === "sources" ? /* @__PURE__ */ t(
      gs,
      {
        sources: n,
        reduced: b,
        reindexCount: z,
        showNotice: L && z > 0,
        uploadHint: T,
        onReindex: ke,
        onRetry: Be,
        onRemove: l,
        onFiles: _e,
        onBrowse: () => ge.current?.click()
      }
    ) : /* @__PURE__ */ t(
      ds,
      {
        retrieval: G,
        settings: I,
        onRerankChange: (v) => F({ rerank: v }),
        suggestions: Pe,
        sourceInfo: Ae,
        searchableChunks: K,
        searchableSources: m.size,
        placeholder: k,
        reduced: b
      }
    ) }, ie) }),
    /* @__PURE__ */ t("p", { ref: B, className: r.srOnly, role: "status", "aria-live": "polite" })
  ] });
}
const ys = [];
export {
  dn as DEFAULT_SETTINGS,
  Hs as KnowledgeBase,
  X as STEPS,
  mn as isWorking
};
