import "./knowledge-base.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as a, Fragment as N } from "react/jsx-runtime";
/* empty css                               */
import { useState as E, useCallback as Y, useRef as b, useLayoutEffect as W, useEffect as V, useId as pe, useMemo as ee } from "react";
import { u as me } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as We } from "./segmented-control.js";
import { Button as Q, IconButton as je } from "./button.js";
import { S as Ue } from "./chunks/swap-HkFMuNJ0.js";
import { T as Xe } from "./chunks/text-shimmer-2YCom34d.js";
import { S as Me, T as qe } from "./chunks/spring-D7E6BJgv.js";
import { u as Ye } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as Qe } from "react-dom";
import { DropdownMenu as Je } from "./dropdown-menu.js";
import { Select as Ze } from "./select.js";
import { Switch as he } from "./switch.js";
import { r as et } from "./chunks/keyboard-CWo-RCLL.js";
import { u as tt } from "./chunks/use-drag-DxpD1QCo.js";
import { isComposing as nt, inputHints as rt } from "@ui-sdk/core";
import { SearchField as st } from "./search-field.js";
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
const Se = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", at = H(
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
), ot = H(/* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }), 1.8), ct = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: Se }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ t("path", { d: "M10 9H8" }),
    /* @__PURE__ */ t("path", { d: "M16 13H8" }),
    /* @__PURE__ */ t("path", { d: "M16 17H8" })
  ] }),
  1.75
), lt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: Se }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
  ] }),
  1.75
), dt = H(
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
), ut = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ t("circle", { cx: "11", cy: "11", r: "8" })
  ] })
), ht = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "M20 4v7a4 4 0 0 1-4 4H4" }),
    /* @__PURE__ */ t("path", { d: "m9 10-5 5 5 5" })
  ] })
), pt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
    /* @__PURE__ */ t("path", { d: "M12 19V5" })
  ] })
), mt = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("path", { d: "M12 5v14" }),
    /* @__PURE__ */ t("path", { d: "m19 12-7 7-7-7" })
  ] })
), ft = H(
  /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  1.75
);
function gt(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
}
function _t(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z" }) });
}
function ae({ kind: e, ...n }) {
  switch (e) {
    case "pdf":
      return /* @__PURE__ */ t(ct, { ...n });
    case "notion":
      return /* @__PURE__ */ t(gt, { ...n });
    case "drive":
      return /* @__PURE__ */ t(_t, { ...n });
    case "web":
      return /* @__PURE__ */ t(dt, { ...n });
    case "file":
      return /* @__PURE__ */ t(lt, { ...n });
  }
}
const Ie = 16, kt = 25;
function ie(e, n, c, s, i) {
  const o = new Me(e, { omega: c, eps: Math.max(0.01, Math.abs(n - e) * 5e-4) });
  o.target = n;
  const l = new qe((d) => (o.step(d), s(o.x), o.resting ? (i?.(), !1) : !0));
  return s(e), l.kick(), () => l.stop();
}
const ce = /* @__PURE__ */ new WeakMap();
function te(e, n, { reduced: c, onDone: s }) {
  ce.get(e)?.();
  const i = () => {
    e.style.height = n ? "" : "0px", e.style.opacity = n ? "" : "0", ce.delete(e), s?.();
  };
  if (c) {
    i();
    return;
  }
  const o = e.getBoundingClientRect().height, l = Number(getComputedStyle(e).opacity), d = n ? e.scrollHeight : 0, u = n ? 1 : 0, f = Math.abs(d - o) || 1, p = ie(
    o,
    d,
    Ie,
    (h) => {
      e.style.height = `${Math.max(0, h)}px`;
      const g = Math.min(1, Math.abs(h - o) / f);
      e.style.opacity = String(l + (u - l) * g);
    },
    i
  );
  ce.set(e, p);
}
function yt(e, n) {
  const [c, s] = E(() => ({ items: e, entries: e.map((l) => ({ key: n(l), item: l, exiting: !1 })) }));
  let i = c.entries;
  c.items !== e && (i = bt(c.entries, e, n), s({ items: e, entries: i }));
  const o = Y(
    (l) => s((d) => ({ ...d, entries: d.entries.filter((u) => !(u.key === l && u.exiting)) })),
    []
  );
  return [i, o];
}
function bt(e, n, c) {
  const s = n.map((o) => ({ key: c(o), item: o, exiting: !1 })), i = new Set(s.map((o) => o.key));
  return e.forEach((o, l) => {
    if (i.has(o.key)) return;
    let d = 0;
    for (let u = l - 1; u >= 0; u--) {
      const f = s.findIndex((p) => p.key === e[u].key);
      if (f >= 0) {
        d = f + 1;
        break;
      }
    }
    s.splice(d, 0, { ...o, exiting: !0 });
  }), s;
}
const xt = "_srOnly_13xgk_4", vt = "_thumb_13xgk_16", Nt = "_copyGlyph_13xgk_20", wt = "_settingsAnchor_13xgk_26", Mt = "_badgeDot_13xgk_32", qt = "_layer_13xgk_45", St = "_settings_13xgk_26", Tt = "_settingsTitle_13xgk_77", Ct = "_settingsGroup_13xgk_84", It = "_slider_13xgk_91", $t = "_sliderHeader_13xgk_98", Lt = "_sliderLabel_13xgk_104", Rt = "_readout_13xgk_108", Dt = "_number_13xgk_116", Ft = "_column_13xgk_122", zt = "_sizer_13xgk_127", Et = "_glyph_13xgk_131", Ot = "_suffix_13xgk_148", Ht = "_control_13xgk_152", Bt = "_track_13xgk_159", At = "_fill_13xgk_170", Vt = "_thumbs_13xgk_177", Kt = "_bubble_13xgk_210", Pt = "_toggles_13xgk_239", Gt = "_toggleRow_13xgk_245", Wt = "_toggleText_13xgk_254", jt = "_toggleHint_13xgk_261", Ut = "_field_13xgk_267", Xt = "_collapse_13xgk_273", Yt = "_reindex_13xgk_277", Qt = "_swap_13xgk_294", Jt = "_swapItem_13xgk_301", Zt = "_shimmer_13xgk_332", en = "_copyLayer_13xgk_350", tn = "_copyLabel_13xgk_368", nn = "_copySizer_13xgk_372", rn = "_copyWord_13xgk_373", _ = {
  srOnly: xt,
  thumb: vt,
  copyGlyph: Nt,
  settingsAnchor: wt,
  badgeDot: Mt,
  layer: qt,
  settings: St,
  settingsTitle: Tt,
  settingsGroup: Ct,
  slider: It,
  sliderHeader: $t,
  sliderLabel: Lt,
  readout: Rt,
  number: Dt,
  column: Ft,
  sizer: zt,
  glyph: Et,
  suffix: Ot,
  control: Ht,
  track: Bt,
  fill: At,
  thumbs: Vt,
  bubble: Kt,
  toggles: Pt,
  toggleRow: Gt,
  toggleText: Wt,
  toggleHint: jt,
  field: Ut,
  collapse: Xt,
  reindex: Yt,
  swap: Qt,
  swapItem: Jt,
  shimmer: Zt,
  copyLayer: en,
  copyLabel: tn,
  copySizer: nn,
  copyWord: rn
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
  const s = me(), i = b(null), [o, l] = E(e), d = b(!1);
  return e && !o && (d.current = !0, l(!0)), W(() => {
    const u = i.current;
    if (u)
      if (e) {
        if (!d.current) return;
        d.current = !1, u.style.height = "0px", u.style.opacity = "0", te(u, !0, { reduced: s });
      } else te(u, !1, { reduced: s, onDone: () => l(!1) });
  }, [e, o, s]), o ? /* @__PURE__ */ t("div", { ref: i, className: n, inert: !e || void 0, children: c }) : null;
}
function Z({ children: e }) {
  return /* @__PURE__ */ t(Xe, { className: _.shimmer, display: "inline-block", sweep: 1500, pause: 500, delay: 0, ramp: 300, children: e });
}
function sn({ value: e, className: n }) {
  const c = b(null), s = b(e), i = b(null), o = me();
  return W(() => {
    const l = c.current;
    if (!(!l || s.current === e)) {
      if (i.current?.(), o) {
        s.current = e, l.textContent = String(e);
        return;
      }
      i.current = ie(s.current, e, Ie, (d) => {
        s.current = d, l.textContent = String(Math.round(d));
      }, () => {
        s.current = e, l.textContent = String(e);
      });
    }
  }, [e, o]), V(() => () => i.current?.(), []), /* @__PURE__ */ t("span", { ref: c, className: n, children: Math.round(s.current) });
}
const re = { idle: "Copy chunk", copied: "Copied", failed: "Failed" };
function an({ text: e }) {
  const [n, c] = E("idle"), s = b(0);
  return V(() => () => clearTimeout(s.current), []), /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a(Q, { variant: "ghost", size: "sm", "aria-label": "Copy chunk", "data-copy-state": n, onClick: async () => {
      let o = "copied";
      try {
        await navigator.clipboard.writeText(e);
      } catch {
        o = "failed";
      }
      c(o), clearTimeout(s.current), s.current = window.setTimeout(() => c("idle"), 2e3);
    }, children: [
      /* @__PURE__ */ t("span", { className: _.copyGlyph, "data-state": n, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: _.copyLayer, children: n === "copied" ? /* @__PURE__ */ t(fe, {}) : /* @__PURE__ */ t(ft, {}) }, n === "copied" ? "check" : "copy") }),
      /* @__PURE__ */ a("span", { className: _.copyLabel, "aria-hidden": "true", children: [
        Object.keys(re).map((o) => /* @__PURE__ */ t("span", { className: _.copySizer, children: re[o] }, o)),
        /* @__PURE__ */ t("span", { className: _.copyWord, children: re[n] }, n)
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: _.srOnly, role: "status", "aria-live": "polite", children: n === "idle" ? "" : `Copy chunk: ${re[n]}` })
  ] });
}
function ve({ value: e, suffix: n }) {
  const c = String(e).split("");
  return /* @__PURE__ */ a("span", { className: _.number, children: [
    c.map((s, i) => {
      const o = Number(s);
      return /* @__PURE__ */ a("span", { className: _.column, children: [
        /* @__PURE__ */ t("span", { className: _.sizer, children: "0" }),
        Array.from({ length: 10 }, (l, d) => {
          const u = (d - o + 15) % 10 - 5;
          return /* @__PURE__ */ t("span", { className: _.glyph, "data-on": d === o || void 0, style: { transform: u ? `translateY(${(u * 1.05).toFixed(2)}em)` : "none" }, children: d }, d);
        })
      ] }, c.length - i);
    }),
    n && /* @__PURE__ */ t("span", { className: _.suffix, children: n })
  ] });
}
function le({ label: e, value: n, min: c, max: s, step: i, bigStep: o, unit: l = "", onValueChange: d }) {
  const u = pe(), f = b(null), p = b(null), [h, g] = E(!1), x = b(0), q = b(!1), C = s > c ? (Math.min(s, Math.max(c, n)) - c) / (s - c) * 100 : 0, T = `${n}${l ? ` ${l}` : ""}`;
  V(() => () => clearTimeout(x.current), []);
  const k = () => {
    g(!0), clearTimeout(x.current), x.current = window.setTimeout(() => !q.current && g(!1), 1100);
  }, $ = (M) => {
    const S = Math.min(s, Math.max(c, Math.round((M - c) / i) * i + c));
    S !== n && d(S);
  }, y = (M) => {
    const S = et(M, n, c, s, i, o);
    S !== void 0 && (M.preventDefault(), $(S), k());
  }, B = (M) => {
    const S = f.current.getBoundingClientRect(), I = S.width - 22, K = Math.min(1, Math.max(0, (M - S.left - 11) / I));
    $(c + K * (s - c));
  }, w = tt(), R = (M) => {
    M.button !== 0 || !M.isPrimary || (M.preventDefault(), q.current = !0, w(M, {
      onMove: ({ x: S }) => B(S),
      onEnd: () => {
        q.current = !1, k();
      }
    }), p.current?.focus({ preventScroll: !0 }), g(!0), B(M.clientX));
  };
  return /* @__PURE__ */ a("div", { className: _.slider, children: [
    /* @__PURE__ */ a("div", { className: _.sliderHeader, children: [
      /* @__PURE__ */ t("span", { id: u, className: _.sliderLabel, children: e }),
      /* @__PURE__ */ t("span", { className: _.readout, "aria-hidden": "true", children: /* @__PURE__ */ t(ve, { value: n, suffix: l ? ` ${l}` : void 0 }) })
    ] }),
    /* @__PURE__ */ a(
      "div",
      {
        ref: f,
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
                onKeyDown: y,
                onBlur: () => g(!1)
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
function on(e, n, c, s = 6) {
  const i = n.getBoundingClientRect(), o = e.offsetWidth, l = e.offsetHeight, d = i.bottom + s, u = i.top - s - l, f = d + l <= innerHeight - se || u < se ? d : u, p = i.right - o;
  e.style.left = `${Math.max(se, Math.min(p, innerWidth - o - se))}px`, e.style.top = `${f}px`, e.dataset.side = f === d ? "bottom" : "top", e.style.setProperty("--kb-origin", `100% ${f === d ? "0%" : "100%"}`);
}
function cn(e, n, c, s, i = 6) {
  W(() => {
    const o = n.current, l = c.current;
    if (!e || !o || !l) return;
    const d = () => on(o, l, s, i);
    d();
    const u = new ResizeObserver(d);
    return u.observe(o), addEventListener("resize", d), addEventListener("scroll", d, !0), () => {
      u.disconnect(), removeEventListener("resize", d), removeEventListener("scroll", d, !0);
    };
  }, [e, n, c, s, i]);
}
const X = ["parse", "chunk", "embed", "index"], ln = { chunkSize: 512, overlap: 64, topK: 4, hybrid: !0, rerank: !1 }, dn = ".pdf,.doc,.docx,.md,.markdown,.txt,.html", un = {
  pdf: "PDF",
  notion: "Notion page",
  drive: "Google Drive doc",
  web: "Website crawl",
  file: "File"
}, hn = [
  { kind: "pdf", label: "PDF document" },
  { kind: "notion", label: "Notion page" },
  { kind: "drive", label: "Google Drive doc" },
  { kind: "web", label: "Website crawl" }
], pn = (e) => e.status !== "indexed" && e.status !== "failed", mn = (e) => e.searchable ?? e.status === "indexed";
function Le(e) {
  return e.status === "indexed" ? X.length : e.status === "failed" ? X.indexOf(e.failedStep ?? "parse") : e.status === "queued" ? 0 : X.indexOf(e.status);
}
function fn(e, n = e.progress ?? 0) {
  return e.status === "indexed" ? 1 : e.status === "queued" ? 0 : (Le(e) + Math.min(1, Math.max(0, n))) / X.length;
}
const gn = "_tokens_sdliv_3", Re = {
  tokens: gn
};
function _n({ settings: e, onChange: n, models: c, reindexCount: s, needsReindex: i, onReindex: o }) {
  const l = pe(), [d, u] = E(!1), f = b(null), p = b(null), h = i && s > 0;
  cn(d, p, f, "end", 6);
  const g = (x) => {
    u(!1), x && f.current?.focus();
  };
  return Ye(d, p, g, f, "[data-radix-popper-content-wrapper]"), V(() => {
    d && p.current?.focus();
  }, [d]), /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("span", { className: _.settingsAnchor, children: [
      /* @__PURE__ */ t(
        je,
        {
          ref: f,
          variant: "secondary",
          size: "sm",
          "aria-label": i ? "Retrieval settings, re-index needed" : "Retrieval settings",
          "aria-haspopup": "dialog",
          "aria-expanded": d,
          "data-state": d ? "open" : "closed",
          onClick: () => d ? g(!1) : u(!0),
          children: /* @__PURE__ */ t(at, { width: 16, height: 16 })
        }
      ),
      i && /* @__PURE__ */ t("span", { className: _.badgeDot, "aria-hidden": "true" })
    ] }),
    d && Qe(
      /* @__PURE__ */ t("div", { className: `${Re.tokens} ${_.layer}`, children: /* @__PURE__ */ a("div", { ref: p, role: "dialog", "aria-labelledby": l, tabIndex: -1, "data-state": "open", className: _.settings, children: [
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
        /* @__PURE__ */ a("div", { className: _.toggles, children: [
          /* @__PURE__ */ a("label", { className: _.toggleRow, children: [
            /* @__PURE__ */ a("span", { className: _.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Hybrid search" }),
              /* @__PURE__ */ t("span", { className: _.toggleHint, children: "Blend keyword matches with vectors" })
            ] }),
            /* @__PURE__ */ t(he, { "aria-label": "Hybrid search", checked: e.hybrid, onCheckedChange: (x) => n({ hybrid: x }) })
          ] }),
          /* @__PURE__ */ a("label", { className: _.toggleRow, children: [
            /* @__PURE__ */ a("span", { className: _.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Reranking" }),
              /* @__PURE__ */ t("span", { className: _.toggleHint, children: "Re-score the top 20 with a cross-encoder" })
            ] }),
            /* @__PURE__ */ t(he, { "aria-label": "Reranking", checked: e.rerank, onCheckedChange: (x) => n({ rerank: x }) })
          ] })
        ] }),
        /* @__PURE__ */ t(Ze, { rootClassName: _.field, label: "Embedding model", size: "sm", value: e.embeddingModel, options: c, onValueChange: (x) => n({ embeddingModel: x }) }),
        /* @__PURE__ */ t($e, { open: h, className: _.collapse, children: /* @__PURE__ */ a("div", { className: _.reindex, children: [
          /* @__PURE__ */ a("p", { children: [
            "Chunking or the model changed. Re-index ",
            s,
            " ",
            s === 1 ? "source" : "sources",
            " to apply it."
          ] }),
          /* @__PURE__ */ t(Q, { size: "xs", variant: "primary", onClick: o, children: "Re-index" })
        ] }) })
      ] }) }),
      document.body
    )
  ] });
}
function kn({ accept: e, onAdd: n, onFiles: c, fileInput: s }) {
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ t(
      Je,
      {
        trigger: /* @__PURE__ */ a(Q, { variant: "secondary", size: "sm", children: [
          /* @__PURE__ */ t(it, { width: 16, height: 16 }),
          "Add source",
          /* @__PURE__ */ t(ot, { width: 16, height: 16 })
        ] }),
        align: "end",
        items: [
          ...hn.map((i) => ({ label: i.label, icon: /* @__PURE__ */ t(ae, { kind: i.kind, width: 16, height: 16 }), onSelect: () => n(i.kind) })),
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
        onChange: (i) => {
          const o = [...i.currentTarget.files ?? []];
          i.currentTarget.value = "", o.length && c(o);
        }
      }
    )
  ] });
}
const yn = new Set(
  "a about after all also am an and any are as at be been before but by can could did do does for from get got had has have how i if in into is it its me my no not of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your".split(
    " "
  )
), bn = ["ations", "ation", "ions", "ion", "ings", "ing", "ables", "able", "ed", "es", "s"];
function De(e) {
  let n = e.toLowerCase();
  for (const c of bn)
    if (n.length - c.length >= 3 && n.endsWith(c)) {
      n = n.slice(0, -c.length);
      break;
    }
  return n.length > 3 && n.endsWith("e") ? n.slice(0, -1) : n;
}
const Fe = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;
function xn(e) {
  const n = /* @__PURE__ */ new Set();
  for (const [c] of e.matchAll(Fe)) {
    const s = c.toLowerCase();
    s.length < 2 || yn.has(s) || n.add(De(s));
  }
  return n;
}
function vn(e, n) {
  const c = [];
  let s = 0, i = null;
  const o = (l) => {
    i && (i.start > s && c.push({ text: e.slice(s, i.start), hit: !1 }), c.push({ text: e.slice(i.start, i.end), hit: !0 }), s = i.end, i = null), l > s && (c.push({ text: e.slice(s, l), hit: !1 }), s = l);
  };
  for (const l of e.matchAll(Fe)) {
    const d = l.index ?? 0, u = d + l[0].length;
    if (n.has(De(l[0]))) {
      if (i && /^\s+$/.test(e.slice(i.end, d))) {
        i.end = u;
        continue;
      }
      i && o(i.end), i = { start: d, end: u };
    }
  }
  return i && o(i.end), o(e.length), c;
}
const Nn = "_root_5r3ql_1", wn = "_srOnly_5r3ql_20", Mn = "_tabular_5r3ql_32", qn = "_dot_5r3ql_36", Sn = "_link_5r3ql_48", Tn = "_suggestion_5r3ql_48", Cn = "_resultHead_5r3ql_48", In = "_header_5r3ql_58", $n = "_titleBlock_5r3ql_66", Ln = "_title_5r3ql_66", Rn = "_summary_5r3ql_80", Dn = "_summaryModel_5r3ql_91", Fn = "_actions_5r3ql_97", zn = "_tabs_5r3ql_105", En = "_tabCount_5r3ql_114", On = "_tabStatus_5r3ql_120", Hn = "_statusItem_5r3ql_129", Bn = "_failIcon_5r3ql_135", An = "_okIcon_5r3ql_136", Vn = "_spinner_5r3ql_145", Kn = "_body_5r3ql_163", Pn = "_panel_5r3ql_168", Gn = "_collapse_5r3ql_179", Wn = "_columns_5r3ql_184", jn = "_stepLabels_5r3ql_198", Un = "_notice_5r3ql_204", Xn = "_sourceList_5r3ql_218", Yn = "_sourceItem_5r3ql_224", Qn = "_sourceRow_5r3ql_228", Jn = "_sourceMark_5r3ql_250", Zn = "_sourceMain_5r3ql_259", er = "_sourceName_5r3ql_266", tr = "_sourceMeta_5r3ql_275", nr = "_metaItem_5r3ql_281", rr = "_note_5r3ql_292", sr = "_count_5r3ql_296", ar = "_failText_5r3ql_300", ir = "_pipeline_5r3ql_314", or = "_segment_5r3ql_322", cr = "_segmentFill_5r3ql_329", lr = "_sourceEnd_5r3ql_353", dr = "_percent_5r3ql_365", ur = "_drop_5r3ql_372", hr = "_dropIcon_5r3ql_394", pr = "_dropText_5r3ql_405", mr = "_dropHint_5r3ql_411", fr = "_query_5r3ql_439", gr = "_queryField_5r3ql_446", _r = "_resultsBar_5r3ql_451", kr = "_resultsStatus_5r3ql_463", yr = "_barItem_5r3ql_468", br = "_rerank_5r3ql_474", xr = "_idle_5r3ql_485", vr = "_idleText_5r3ql_489", Nr = "_suggestions_5r3ql_496", wr = "_suggestionMark_5r3ql_524", Mr = "_suggestionText_5r3ql_530", qr = "_suggestionGo_5r3ql_536", Sr = "_skeletons_5r3ql_558", Tr = "_skeleton_5r3ql_558", Cr = "_results_5r3ql_451", Ir = "_result_5r3ql_48", $r = "_rank_5r3ql_673", Lr = "_where_5r3ql_681", Rr = "_resultMark_5r3ql_690", Dr = "_whereName_5r3ql_696", Fr = "_whereLoc_5r3ql_704", zr = "_deltaSlot_5r3ql_714", Er = "_delta_5r3ql_714", Or = "_score_5r3ql_743", Hr = "_scoreTrack_5r3ql_749", Br = "_scoreFill_5r3ql_758", Ar = "_scoreValue_5r3ql_771", Vr = "_resultBody_5r3ql_779", Kr = "_neighbour_5r3ql_783", Pr = "_focus_5r3ql_790", Gr = "_ctxLabel_5r3ql_805", Wr = "_neighbourText_5r3ql_812", jr = "_excerptClip_5r3ql_842", Ur = "_excerpt_5r3ql_842", Xr = "_hit_5r3ql_871", Yr = "_ctxFoot_5r3ql_881", Qr = "_ctxMeta_5r3ql_894", Jr = "_empty_5r3ql_900", Zr = "_emptyTitle_5r3ql_910", es = "_emptyText_5r3ql_915", r = {
  root: Nn,
  srOnly: wn,
  tabular: Mn,
  dot: qn,
  link: Sn,
  suggestion: Tn,
  resultHead: Cn,
  header: In,
  titleBlock: $n,
  title: Ln,
  summary: Rn,
  summaryModel: Dn,
  actions: Fn,
  tabs: zn,
  tabCount: En,
  tabStatus: On,
  statusItem: Hn,
  failIcon: Bn,
  okIcon: An,
  spinner: Vn,
  body: Kn,
  panel: Pn,
  collapse: Gn,
  columns: Wn,
  stepLabels: jn,
  notice: Un,
  sourceList: Xn,
  sourceItem: Yn,
  sourceRow: Qn,
  sourceMark: Jn,
  sourceMain: Zn,
  sourceName: er,
  sourceMeta: tr,
  metaItem: nr,
  note: rr,
  count: sr,
  failText: ar,
  pipeline: ir,
  segment: or,
  segmentFill: cr,
  sourceEnd: lr,
  percent: dr,
  drop: ur,
  dropIcon: hr,
  dropText: pr,
  dropHint: mr,
  query: fr,
  queryField: gr,
  resultsBar: _r,
  resultsStatus: kr,
  barItem: yr,
  rerank: br,
  idle: xr,
  idleText: vr,
  suggestions: Nr,
  suggestionMark: wr,
  suggestionText: Mr,
  suggestionGo: qr,
  skeletons: Sr,
  skeleton: Tr,
  results: Cr,
  result: Ir,
  rank: $r,
  where: Lr,
  resultMark: Rr,
  whereName: Dr,
  whereLoc: Fr,
  deltaSlot: zr,
  delta: Er,
  score: Or,
  scoreTrack: Hr,
  scoreFill: Br,
  scoreValue: Ar,
  resultBody: Vr,
  neighbour: Kr,
  focus: Pr,
  ctxLabel: Gr,
  neighbourText: Wr,
  excerptClip: jr,
  excerpt: Ur,
  hit: Xr,
  ctxFoot: Yr,
  ctxMeta: Qr,
  empty: Jr,
  emptyTitle: Zr,
  emptyText: es
}, ts = 440;
function ns({ settings: e, run: n, indexVersion: c, announce: s, reduced: i }) {
  const [o, l] = E(""), [d, u] = E({ kind: "idle" }), [f, p] = E(e.rerank), [h, g] = E(!1), [x, q] = E(() => /* @__PURE__ */ new Set()), C = b(0), T = b({ settings: e, run: n, indexVersion: c });
  T.current = { settings: e, run: n, indexVersion: c };
  const k = Y(
    async (R) => {
      const M = R.trim();
      if (!M) return;
      const S = ++C.current, { settings: I, run: K, indexVersion: z } = T.current;
      u({ kind: "searching", query: M }), q(/* @__PURE__ */ new Set()), g(!1);
      const D = performance.now();
      try {
        const O = await K(M, I);
        if (S !== C.current) return;
        const L = Math.round(performance.now() - D);
        p(T.current.settings.rerank), u({ kind: "done", query: M, candidates: O, ms: L, version: z });
        const m = Math.min(O.length, T.current.settings.topK);
        s(m ? `${m} ${m === 1 ? "chunk" : "chunks"} retrieved in ${L} milliseconds.` : "No chunks matched.");
      } catch (O) {
        if (S !== C.current) return;
        const L = O instanceof Error ? O.message : "The retriever did not respond";
        u({ kind: "error", query: M, message: L }), s(`Search failed: ${L}.`);
      }
    },
    [s]
  ), $ = Y(() => {
    C.current++, l(""), u({ kind: "idle" }), g(!1), q(/* @__PURE__ */ new Set());
  }, []), y = d.kind === "done" ? d : null;
  V(() => {
    if (!y || !y.candidates.length) {
      p(e.rerank);
      return;
    }
    if (!e.rerank) {
      g(!1), p(!1);
      return;
    }
    if (f) return;
    if (i) {
      p(!0), s("Results reordered by the reranker.");
      return;
    }
    g(!0);
    const R = setTimeout(() => {
      g(!1), p(!0), s("Results reordered by the reranker.");
    }, ts);
    return () => clearTimeout(R);
  }, [e.rerank]);
  const B = b(e.hybrid);
  V(() => {
    B.current !== e.hybrid && (B.current = e.hybrid, (d.kind === "done" || d.kind === "error") && k(d.query));
  }, [e.hybrid]);
  const w = Y((R) => {
    q((M) => {
      const S = new Set(M);
      return S.has(R) ? S.delete(R) : S.add(R), S;
    });
  }, []);
  return { query: o, setQuery: l, status: d, reranked: f, reranking: h, open: x, toggle: w, search: k, reset: $, stale: !!y && y.version !== c };
}
function rs({ value: e, kind: n, reduced: c }) {
  const s = b(null), i = b(null), o = b(e), l = b(null), d = (u) => {
    o.current = u, s.current && (s.current.style.transform = `scaleX(${Math.max(0, Math.min(1, u))})`), i.current && (i.current.textContent = u.toFixed(2));
  };
  return W(() => {
    Math.abs(o.current - e) < 1e-6 || (l.current?.(), c ? d(e) : l.current = ie(o.current, e, kt, d, () => d(e)));
  }, [e, c]), V(() => () => l.current?.(), []), /* @__PURE__ */ a("span", { className: r.score, "data-kind": n, children: [
    /* @__PURE__ */ t("span", { className: r.scoreTrack, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: s, className: r.scoreFill, style: { transform: `scaleX(${o.current})` } }) }),
    /* @__PURE__ */ t("span", { className: r.scoreValue, children: /* @__PURE__ */ t("span", { ref: i, className: r.tabular, children: o.current.toFixed(2) }) })
  ] });
}
const ss = 2;
function as({ chunk: e, rank: n, wasRank: c, reranked: s, source: i, terms: o, open: l, onToggle: d, overlap: u, reduced: f }) {
  const p = pe(), h = b(null), g = b(null), x = b(null), [q, C] = E(null), T = b(l), k = b(null), $ = s ? e.relevance ?? 0 : e.similarity, y = s ? c - n : 0, B = ee(() => vn(e.text, o), [e.text, o]);
  W(() => {
    const z = h.current, D = z?.firstElementChild;
    if (!z || !D) return;
    let O = -1;
    const L = () => {
      if (D.offsetWidth === O) return;
      O = D.offsetWidth;
      const P = parseFloat(getComputedStyle(D).lineHeight), j = Math.ceil(D.getBoundingClientRect().height), F = Math.min(j, Math.round(P * ss));
      C({ full: j, short: F });
    };
    L();
    const m = new ResizeObserver(L);
    return m.observe(D), () => m.disconnect();
  }, [e.text]);
  const [w, R] = E(l);
  l && !w && R(!0), W(() => {
    const z = h.current;
    if (!z || !q) return;
    const D = l ? q.full : q.short, O = [g.current, x.current].filter((L) => !!L);
    if (k.current?.(), T.current === l || f) {
      T.current = l, z.style.height = `${D}px`;
      for (const L of O) te(L, l, { reduced: !0 });
      l || R(!1);
      return;
    }
    T.current = l, k.current = ie(z.getBoundingClientRect().height, D, 16, (L) => z.style.height = `${L}px`), O.forEach((L, m) => te(L, l, { reduced: f, onDone: !l && m === O.length - 1 ? () => R(!1) : void 0 }));
  }, [l, q, f, w]), V(() => () => k.current?.(), []);
  const M = i?.name ?? e.sourceId, S = e.beforeLocation, I = e.afterLocation, K = y > 0 ? `Up ${y}` : `Down ${-y}`;
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("button", { type: "button", className: r.resultHead, "aria-expanded": l, "aria-controls": p, onClick: d, children: [
      /* @__PURE__ */ t(ne, { swapKey: String(n), className: r.rank, children: n }),
      /* @__PURE__ */ a("span", { className: r.where, children: [
        i && /* @__PURE__ */ t(ae, { kind: i.kind, className: r.resultMark }),
        /* @__PURE__ */ t("span", { className: r.whereName, children: M }),
        e.location && /* @__PURE__ */ t("span", { className: r.whereLoc, children: e.location })
      ] }),
      /* @__PURE__ */ t("span", { className: r.deltaSlot, children: y !== 0 && /* @__PURE__ */ a("span", { className: r.delta, "data-dir": y > 0 ? "up" : "down", children: [
        y > 0 ? /* @__PURE__ */ t(pt, {}) : /* @__PURE__ */ t(mt, {}),
        /* @__PURE__ */ t("span", { className: r.tabular, children: Math.abs(y) }),
        /* @__PURE__ */ a("span", { className: r.srOnly, children: [
          K,
          " after reranking, was ",
          c
        ] })
      ] }, `${y}`) }),
      /* @__PURE__ */ t(rs, { value: $, kind: s ? "relevance" : "similarity", reduced: f }),
      /* @__PURE__ */ a("span", { className: r.srOnly, children: [
        s ? "Reranker score" : "Similarity",
        " ",
        $.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ a("div", { id: p, className: r.resultBody, children: [
      w && e.before !== void 0 && /* @__PURE__ */ t("div", { ref: g, className: r.collapse, style: f ? void 0 : { height: 0, opacity: 0 }, children: /* @__PURE__ */ a("div", { className: r.neighbour, "data-pos": "before", children: [
        /* @__PURE__ */ a("span", { className: r.ctxLabel, children: [
          "Previous chunk",
          S && `, ${S}`
        ] }),
        /* @__PURE__ */ t("p", { className: r.neighbourText, children: e.before })
      ] }) }),
      /* @__PURE__ */ t("div", { className: r.focus, children: /* @__PURE__ */ t("div", { ref: h, className: r.excerptClip, "data-clipped": q && !l && q.full > q.short || void 0, children: /* @__PURE__ */ t("p", { className: r.excerpt, children: B.map((z, D) => z.hit ? /* @__PURE__ */ t("mark", { className: r.hit, children: z.text }, D) : /* @__PURE__ */ t("span", { children: z.text }, D)) }) }) }),
      w && /* @__PURE__ */ a("div", { ref: x, className: r.collapse, style: f ? void 0 : { height: 0, opacity: 0 }, children: [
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
          /* @__PURE__ */ t(an, { text: e.text })
        ] })
      ] })
    ] })
  ] });
}
const is = 120, os = 17;
function cs({ rows: e, busy: n, render: c, reduced: s }) {
  const i = b(null), o = b(/* @__PURE__ */ new Map()), l = b(/* @__PURE__ */ new Map()), d = b(/* @__PURE__ */ new Map()), u = b(/* @__PURE__ */ new Set()), f = o.current;
  return W(() => {
    const p = i.current;
    if (!p) return;
    const h = /* @__PURE__ */ new Map();
    for (const g of [...p.children]) {
      const x = g.dataset.id;
      if (g.dataset.leaving) {
        const $ = o.current.get(x);
        $ !== void 0 && h.set(x, $);
        continue;
      }
      const q = g.offsetTop;
      h.set(x, q);
      const C = o.current.get(x);
      if (C === void 0 || C === q || s) continue;
      let T = l.current.get(x);
      if (!T) {
        const $ = new Me(0, { omega: os, eps: 0.3 }), y = new qe((B) => {
          $.step(B);
          const w = p.querySelector(`:scope > [data-id="${CSS.escape(x)}"]`);
          return w && (w.style.transform = $.resting ? "" : `translateY(${$.x}px)`), !$.resting;
        });
        T = { spring: $, ticker: y, timer: 0 }, l.current.set(x, T);
      }
      const k = T;
      k.ticker.stop(), clearTimeout(k.timer), k.spring.snap(k.spring.x + C - q), k.spring.target = 0, g.style.transform = `translateY(${k.spring.x}px)`, k.timer = window.setTimeout(() => k.ticker.kick(), is);
    }
    for (const [g, x] of o.current) h.has(g) || d.current.set(g, x);
    if (o.current.size)
      for (const g of h.keys())
        o.current.has(g) || d.current.has(g) || u.current.has(g) || (u.current.add(g), window.setTimeout(() => u.current.delete(g), 400));
    o.current = h;
  }), V(
    () => () => l.current.forEach((p) => {
      p.ticker.stop(), clearTimeout(p.timer);
    }),
    []
  ), /* @__PURE__ */ t("ul", { ref: i, className: r.results, "data-busy": n || void 0, children: e.map((p) => /* @__PURE__ */ t(
    "li",
    {
      "data-id": p.chunk.id,
      "data-leaving": p.leaving || void 0,
      "data-entering": !p.leaving && (f.size > 0 && !f.has(p.chunk.id) || u.current.has(p.chunk.id)) || void 0,
      className: r.result,
      style: p.leaving ? { top: d.current.get(p.chunk.id) ?? f.get(p.chunk.id) ?? 0 } : void 0,
      inert: p.leaving || void 0,
      children: c(p)
    },
    p.chunk.id
  )) });
}
function ls({ retrieval: e, settings: n, onRerankChange: c, suggestions: s, sourceInfo: i, searchableChunks: o, searchableSources: l, placeholder: d, reduced: u }) {
  const { query: f, setQuery: p, status: h, reranked: g, reranking: x, open: q, toggle: C, search: T, reset: k, stale: $ } = e, y = h.kind === "done" ? h : null, B = ee(() => xn(y?.query ?? ""), [y?.query]), w = ee(() => {
    if (!y) return [];
    const m = [...y.candidates].sort((F, G) => G.similarity - F.similarity), P = new Map(m.map((F, G) => [F.id, G + 1]));
    return (g ? [...y.candidates].sort((F, G) => (G.relevance ?? 0) - (F.relevance ?? 0)) : m).slice(0, n.topK).map((F, G) => ({ chunk: F, rank: G + 1, wasRank: P.get(F.id) ?? G + 1, leaving: !1 }));
  }, [y, g, n.topK]), [R, M] = E([]), S = b(w), I = b(y);
  W(() => {
    if (I.current === y && !u) {
      const P = new Set(w.map((F) => F.chunk.id)), j = S.current.filter((F) => !P.has(F.chunk.id)).map((F) => ({ ...F, leaving: !0 }));
      j.length && M(j);
    } else M([]);
    S.current = w, I.current = y;
  }, [w]), V(() => {
    if (!R.length) return;
    const m = setTimeout(() => M([]), 200);
    return () => clearTimeout(m);
  }, [R]);
  const K = (m) => {
    m.preventDefault(), T(f);
  }, z = (m) => {
    p(m), T(m);
  }, D = /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" }), [O, L] = h.kind === "searching" ? ["searching", /* @__PURE__ */ t(Z, { children: `Searching ${o} chunks` })] : y && x ? ["reranking", /* @__PURE__ */ t(Z, { children: `Reranking ${y.candidates.length} candidates` })] : y && $ ? [
    "stale",
    /* @__PURE__ */ a(N, { children: [
      "Index updated",
      D,
      /* @__PURE__ */ t("button", { type: "button", className: r.link, onClick: () => T(y.query), children: "Run again" })
    ] })
  ] : y ? [
    `done-${g}`,
    /* @__PURE__ */ a(N, { children: [
      w.length ? `Top ${w.length} of ${y.candidates.length}` : "No matches",
      D,
      /* @__PURE__ */ a("span", { className: r.tabular, children: [
        y.ms,
        " ms"
      ] }),
      D,
      g && w.length ? "by reranker" : "by similarity"
    ] })
  ] : h.kind === "error" ? ["error", "Search failed"] : [
    "idle",
    /* @__PURE__ */ a(N, { children: [
      o,
      " chunks from ",
      l,
      " ",
      l === 1 ? "source" : "sources"
    ] })
  ];
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("form", { className: r.query, role: "search", onSubmit: K, children: [
      /* @__PURE__ */ t(
        st,
        {
          rootClassName: r.queryField,
          label: "Test query",
          hideLabel: !0,
          size: "sm",
          placeholder: d,
          enterKeyHint: "search",
          ...rt("search"),
          spellCheck: !1,
          value: f,
          onValueChange: (m) => m ? p(m) : k(),
          onKeyDown: (m) => {
            nt(m) || m.key === "Escape" && (f || h.kind !== "idle") && (m.preventDefault(), k());
          }
        }
      ),
      /* @__PURE__ */ t(Q, { type: "submit", size: "sm", variant: "primary", disabled: !f.trim(), children: "Search" })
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
      /* @__PURE__ */ t("ul", { className: r.suggestions, children: s.map((m) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ a("button", { type: "button", className: r.suggestion, onClick: () => z(m.question), children: [
        m.kind ? /* @__PURE__ */ t(ae, { kind: m.kind, className: r.suggestionMark }) : /* @__PURE__ */ t(ut, { className: r.suggestionMark }),
        /* @__PURE__ */ t("span", { className: r.suggestionText, children: m.question }),
        /* @__PURE__ */ t(ht, { className: r.suggestionGo })
      ] }) }, m.question)) })
    ] }),
    h.kind === "searching" && /* @__PURE__ */ t("ul", { className: r.skeletons, "aria-hidden": "true", children: [0, 1, 2].map((m) => /* @__PURE__ */ a("li", { className: r.skeleton, style: { animationDelay: `${m * 90}ms` }, children: [
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {})
    ] }, m)) }),
    y && w.length > 0 && /* @__PURE__ */ t(
      cs,
      {
        rows: [...w, ...R.filter((m) => !w.some((P) => P.chunk.id === m.chunk.id))],
        busy: x,
        reduced: u,
        render: (m) => /* @__PURE__ */ t(
          as,
          {
            chunk: m.chunk,
            rank: m.rank,
            wasRank: m.wasRank,
            reranked: g,
            source: i(m.chunk.sourceId),
            terms: B,
            open: q.has(m.chunk.id),
            onToggle: () => C(m.chunk.id),
            overlap: n.overlap,
            reduced: u
          }
        )
      }
    ),
    y && !w.length && /* @__PURE__ */ a("div", { className: r.empty, children: [
      /* @__PURE__ */ t("p", { className: r.emptyTitle, children: "No chunks matched" }),
      /* @__PURE__ */ t("p", { className: r.emptyText, children: n.hybrid ? "Try other words, or add a source that covers this." : "Try other words, or turn on hybrid search to match exact terms." })
    ] }),
    h.kind === "error" && /* @__PURE__ */ a("div", { className: r.empty, children: [
      /* @__PURE__ */ t("p", { className: r.emptyTitle, children: "The search did not finish" }),
      /* @__PURE__ */ t("p", { className: r.emptyText, children: h.message })
    ] })
  ] });
}
const ds = (e) => e >= 1e5 ? `${Math.round(e / 1e3)}K` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}K` : String(e), J = (e, n, c = `${n}s`) => `${e} ${e === 1 ? n : c}`, ze = { parse: "Parse", chunk: "Chunk", embed: "Embed", index: "Index" }, U = () => /* @__PURE__ */ t("span", { className: r.dot, "aria-hidden": "true" });
function de(e, n) {
  return e.status === "parse" ? Math.floor(n * e.pages) : e.status === "chunk" || e.status === "embed" ? Math.floor(n * e.chunks) : 0;
}
function us(e, n) {
  switch (e.status) {
    case "indexed":
      return [
        "indexed",
        /* @__PURE__ */ a(N, { children: [
          J(e.pages, "page"),
          /* @__PURE__ */ t(U, {}),
          J(e.chunks, "chunk"),
          /* @__PURE__ */ t(U, {}),
          ds(e.tokens),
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
function hs(e) {
  return e.status === "indexed" ? "Indexed" : e.status === "queued" ? "Queued" : e.status === "failed" ? `Failed at ${e.failedStep ?? "parse"}` : `${ze[e.status]}, step ${X.indexOf(e.status) + 1} of ${X.length}`;
}
function ps({ source: e, onRetry: n, onRemove: c }) {
  const s = e.progress ?? 0, i = Le(e), [o, l] = us(e, s), d = Math.round(fn(e) * 100), u = e.status === "indexed" ? ["indexed", /* @__PURE__ */ t(fe, { className: r.okIcon, "aria-hidden": void 0, "aria-label": "Indexed" })] : e.status === "failed" ? e.retryable !== !1 ? [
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
          un[e.kind]
        ] })
      ] }),
      /* @__PURE__ */ t(ne, { swapKey: o, className: r.sourceMeta, itemClassName: r.metaItem, children: l })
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
        "aria-valuetext": hs(e),
        children: X.map((f, p) => {
          const h = e.status === "indexed" || p < i ? "done" : p === i ? e.status === "failed" ? "failed" : e.status === "queued" ? "pending" : "active" : "pending", g = h === "done" ? 1 : h === "pending" ? 0 : s;
          return /* @__PURE__ */ t("span", { className: r.segment, "data-state": h, "data-complete": e.status === "indexed" || void 0, children: /* @__PURE__ */ t("span", { className: r.segmentFill, style: { transform: `scaleX(${g})` } }) }, f);
        })
      }
    ),
    /* @__PURE__ */ t("span", { className: r.sourceEnd, children: /* @__PURE__ */ t(ne, { swapKey: u[0], children: u[1] }) })
  ] });
}
function ms({ exiting: e, appear: n, onGone: c, reduced: s, children: i }) {
  const o = b(null), l = b(!1);
  return W(() => {
    const d = o.current;
    if (d) {
      if (!l.current) {
        l.current = !0, n && !s && (d.style.height = "0px", d.style.opacity = "0", te(d, !0, { reduced: s }));
        return;
      }
      e && te(d, !1, { reduced: s, onDone: c });
    }
  }, [e]), /* @__PURE__ */ t("li", { ref: o, className: r.sourceItem, inert: e || void 0, children: i });
}
function fs({ sources: e, reduced: n, reindexCount: c, showNotice: s, uploadHint: i, onReindex: o, onRetry: l, onRemove: d, onFiles: u, onBrowse: f }) {
  const [p, h] = yt(e, (k) => k.id), g = b(!0);
  W(() => {
    g.current = !1;
  }, []);
  const [x, q] = E(!1), C = b(0), T = (k) => {
    k.dataTransfer?.types.includes("Files") && (k.preventDefault(), k.type === "dragenter" && C.current++, k.type === "dragleave" && (C.current = Math.max(0, C.current - 1)), q(C.current > 0));
  };
  return /* @__PURE__ */ a(N, { children: [
    /* @__PURE__ */ a("div", { className: r.columns, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { children: "Source" }),
      /* @__PURE__ */ t("span", { className: r.stepLabels, children: X.map((k) => /* @__PURE__ */ t("span", { children: ze[k] }, k)) }),
      /* @__PURE__ */ t("span", {})
    ] }),
    /* @__PURE__ */ t($e, { open: s, className: r.collapse, children: /* @__PURE__ */ a("div", { className: r.notice, children: [
      /* @__PURE__ */ t("span", { children: "Settings changed since the last index. Search uses the old chunks until you re-index." }),
      /* @__PURE__ */ a(Q, { size: "xs", variant: "primary", onClick: o, children: [
        "Re-index ",
        c
      ] })
    ] }) }),
    /* @__PURE__ */ t("ul", { className: r.sourceList, children: p.map((k) => /* @__PURE__ */ t(ms, { exiting: k.exiting, appear: !g.current, reduced: n, onGone: () => h(k.key), children: /* @__PURE__ */ t(ps, { source: k.item, onRetry: l, onRemove: d }) }, k.key)) }),
    /* @__PURE__ */ a(
      "div",
      {
        className: r.drop,
        "data-dragging": x || void 0,
        onDragEnter: T,
        onDragOver: T,
        onDragLeave: T,
        onDrop: (k) => {
          k.preventDefault(), C.current = 0, q(!1);
          const $ = [...k.dataTransfer?.files ?? []];
          $.length && u($);
        },
        children: [
          /* @__PURE__ */ t(Ce, { className: r.dropIcon }),
          /* @__PURE__ */ a("span", { className: r.dropText, children: [
            /* @__PURE__ */ a("span", { children: [
              "Drop files here, or",
              " ",
              /* @__PURE__ */ t("button", { type: "button", className: r.link, onClick: f, children: "browse" })
            ] }),
            /* @__PURE__ */ t("span", { className: r.dropHint, children: i })
          ] })
        ]
      }
    )
  ] });
}
const Ne = (e) => ({ ...e, overlap: Math.min(e.overlap, Math.floor(e.chunkSize / 2)) }), we = (e) => `${e.chunkSize}/${e.overlap}/${e.embeddingModel}`, ue = (e) => e.map((n) => n.name).join(", ");
function gs() {
  const e = b(null), n = b(0), c = Y((s) => {
    const i = e.current;
    i && (cancelAnimationFrame(n.current), i.textContent === s ? (i.textContent = "", n.current = requestAnimationFrame(() => i.textContent = s)) : i.textContent = s);
  }, []);
  return V(() => () => cancelAnimationFrame(n.current), []), { region: e, announce: c };
}
function _s(e, n) {
  const c = b(e), [s, i] = E(0);
  return V(() => {
    const o = new Map(c.current.map((h) => [h.id, h])), l = new Set(e.map((h) => h.id));
    c.current = e;
    const d = e.filter((h) => !o.has(h.id)), u = e.filter((h) => h.status === "indexed" && o.has(h.id) && o.get(h.id).status !== "indexed"), f = e.filter((h) => h.status === "failed" && o.get(h.id)?.status !== "failed"), p = [...o.values()].filter((h) => !l.has(h.id));
    d.length && n(`${ue(d)} added.`), u.length && (i((h) => h + 1), n(`${ue(u)} indexed and searchable.`));
    for (const h of f) n(`${h.name} failed: ${h.error ?? "ingestion failed"}.`);
    p.length && n(`${ue(p)} removed.`);
  }, [e, n]), s;
}
function Es({
  title: e,
  sources: n,
  embeddingModels: c,
  onQuery: s,
  onAddSource: i,
  onRetrySource: o,
  onRemoveSource: l,
  onReindex: d,
  suggestions: u = ks,
  settings: f,
  defaultSettings: p,
  onSettingsChange: h,
  view: g,
  defaultView: x = "sources",
  onViewChange: q,
  accept: C = dn,
  uploadHint: T = "PDF, DOCX, Markdown or TXT",
  queryPlaceholder: k = "Ask what a customer would ask",
  className: $
}) {
  const y = me(), { region: B, announce: w } = gs(), R = _s(n, w), [M, S] = E(
    () => Ne({ ...ln, embeddingModel: c[0]?.value ?? "", ...p })
  ), I = f ?? M, K = b(I);
  K.current = I;
  const z = Y(
    (v) => {
      const A = Ne({ ...K.current, ...v });
      f || S(A), h?.(A);
    },
    [f, h]
  ), [D, O] = E(() => ({ chunkSize: I.chunkSize, overlap: I.overlap, embeddingModel: I.embeddingModel })), L = we(I) !== we(D), m = ee(() => new Set(n.filter(mn).map((v) => v.id)), [n]), P = n.filter((v) => m.has(v.id)).reduce((v, A) => v + A.chunks, 0), j = ee(() => `${[...m].join(",")}#${R}`, [m, R]), F = n.filter((v) => v.status === "indexed").length, G = ns({ settings: I, run: s, indexVersion: j, announce: w, reduced: y }), [Ee, Oe] = E(x), oe = g ?? Ee, He = (v) => {
    g === void 0 && Oe(v), q?.(v);
  }, ge = b(null), _e = (v) => {
    for (const A of v) i({ kind: "file", file: A });
  }, Be = (v) => {
    o(v);
    const A = n.find((Ge) => Ge.id === v);
    A && w(`Retrying ${A.name}.`);
  }, ke = () => {
    O({ chunkSize: I.chunkSize, overlap: I.overlap, embeddingModel: I.embeddingModel }), d(I), w("Re-indexing with the new settings. Search keeps using the current index until each source finishes.");
  }, Ae = Y((v) => n.find((A) => A.id === v), [n]), Ve = ee(
    () => u.filter((v) => !v.sourceId || m.has(v.sourceId)).map((v) => ({ question: v.question, kind: n.find((A) => A.id === v.sourceId)?.kind })),
    [u, m, n]
  ), ye = c.find((v) => v.value === I.embeddingModel) ?? c[0], be = n.filter(pn).length, xe = n.filter((v) => v.status === "failed").length, [Ke, Pe] = n.length ? be ? [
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
            /* @__PURE__ */ t(sn, { value: P, className: r.tabular }),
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
          _n,
          {
            settings: I,
            onChange: z,
            models: c,
            reindexCount: F,
            needsReindex: L,
            onReindex: ke
          }
        ),
        /* @__PURE__ */ t(kn, { accept: C, onAdd: (v) => i({ kind: v }), onFiles: _e, fileInput: ge })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: r.tabs, children: [
      /* @__PURE__ */ t(
        We,
        {
          label: "View",
          size: "sm",
          value: oe,
          onValueChange: He,
          options: [
            { value: "sources", label: "Sources", accessory: /* @__PURE__ */ t("span", { className: r.tabCount, children: n.length }) },
            { value: "retrieval", label: "Test retrieval" }
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: r.tabStatus, children: /* @__PURE__ */ t(ne, { swapKey: Ke, itemClassName: r.statusItem, children: Pe }) })
    ] }),
    /* @__PURE__ */ t("div", { className: r.body, children: /* @__PURE__ */ t("div", { className: r.panel, children: oe === "sources" ? /* @__PURE__ */ t(
      fs,
      {
        sources: n,
        reduced: y,
        reindexCount: F,
        showNotice: L && F > 0,
        uploadHint: T,
        onReindex: ke,
        onRetry: Be,
        onRemove: l,
        onFiles: _e,
        onBrowse: () => ge.current?.click()
      }
    ) : /* @__PURE__ */ t(
      ls,
      {
        retrieval: G,
        settings: I,
        onRerankChange: (v) => z({ rerank: v }),
        suggestions: Ve,
        sourceInfo: Ae,
        searchableChunks: P,
        searchableSources: m.size,
        placeholder: k,
        reduced: y
      }
    ) }, oe) }),
    /* @__PURE__ */ t("p", { ref: B, className: r.srOnly, role: "status", "aria-live": "polite" })
  ] });
}
const ks = [];
export {
  ln as DEFAULT_SETTINGS,
  Es as KnowledgeBase,
  X as STEPS,
  pn as isWorking
};
