import "./knowledge-base.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as c, Fragment as R } from "react/jsx-runtime";
/* empty css                               */
import { useState as O, useCallback as X, useRef as N, useLayoutEffect as G, useEffect as H, useId as he, useMemo as Z } from "react";
import { u as me } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Ke } from "./segmented-control.js";
import { Button as Q, IconButton as Ge } from "./button.js";
import { S as Ve } from "./chunks/swap-HkFMuNJ0.js";
import { T as Ue } from "./chunks/text-shimmer-2YCom34d.js";
import { IconAlertCircle as je, IconCheck as Xe, IconAdjustmentsHorizontal as Qe, IconUpload as Ye, IconPlus as Je, IconChevronDown as Ze, IconSearch as et, IconCornerDownLeft as tt, IconFile as nt, IconWorld as st, IconFileText as rt, IconArrowUp as at, IconArrowDown as ot, IconCopy as it } from "@tabler/icons-react";
import { S as we, T as ze } from "./chunks/spring-D7E6BJgv.js";
import { u as ct } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { usePuiPortalProps as lt } from "./theme.js";
import { createPortal as dt } from "react-dom";
import { DropdownMenu as ut } from "./dropdown-menu.js";
import { Select as ht } from "./select.js";
import { Switch as ue } from "./switch.js";
import { r as mt } from "./chunks/keyboard-CWo-RCLL.js";
import { u as ft } from "./chunks/use-drag-DxpD1QCo.js";
import { isComposing as pt, inputHints as _t } from "@ui-sdk/core";
import { SearchField as yt } from "./search-field.js";
const gt = (e) => /* @__PURE__ */ t(Qe, { "aria-hidden": "true", ...e }), kt = (e) => /* @__PURE__ */ t(Je, { strokeWidth: 1.75, "aria-hidden": "true", ...e }), bt = (e) => /* @__PURE__ */ t(Ze, { strokeWidth: 1.8, "aria-hidden": "true", ...e }), Nt = (e) => /* @__PURE__ */ t(rt, { strokeWidth: 1.75, "aria-hidden": "true", ...e }), xt = (e) => /* @__PURE__ */ t(nt, { strokeWidth: 1.75, "aria-hidden": "true", ...e }), vt = (e) => /* @__PURE__ */ t(st, { strokeWidth: 1.75, "aria-hidden": "true", ...e }), fe = (e) => /* @__PURE__ */ t(Xe, { "aria-hidden": "true", ...e }), Se = (e) => /* @__PURE__ */ t(je, { "aria-hidden": "true", ...e }), Me = (e) => /* @__PURE__ */ t(Ye, { "aria-hidden": "true", ...e }), wt = (e) => /* @__PURE__ */ t(et, { "aria-hidden": "true", ...e }), zt = (e) => /* @__PURE__ */ t(tt, { "aria-hidden": "true", ...e }), St = (e) => /* @__PURE__ */ t(at, { "aria-hidden": "true", ...e }), Mt = (e) => /* @__PURE__ */ t(ot, { "aria-hidden": "true", ...e }), Tt = (e) => /* @__PURE__ */ t(it, { strokeWidth: 1.75, "aria-hidden": "true", ...e });
function It(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
}
function Ct(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z" }) });
}
function re({ kind: e, ...n }) {
  switch (e) {
    case "pdf":
      return /* @__PURE__ */ t(Nt, { ...n });
    case "notion":
      return /* @__PURE__ */ t(It, { ...n });
    case "drive":
      return /* @__PURE__ */ t(Ct, { ...n });
    case "web":
      return /* @__PURE__ */ t(vt, { ...n });
    case "file":
      return /* @__PURE__ */ t(xt, { ...n });
  }
}
const Te = 16, $t = 25;
function ae(e, n, i, r, a) {
  const o = new we(e, { omega: i, eps: Math.max(0.01, Math.abs(n - e) * 5e-4) });
  o.target = n;
  const l = new ze((d) => (o.step(d), r(o.x), o.resting ? (a?.(), !1) : !0));
  return r(e), l.kick(), () => l.stop();
}
const ie = /* @__PURE__ */ new WeakMap();
function ee(e, n, { reduced: i, onDone: r }) {
  ie.get(e)?.();
  const a = () => {
    e.style.height = n ? "" : "0px", e.style.opacity = n ? "" : "0", ie.delete(e), r?.();
  };
  if (i) {
    a();
    return;
  }
  const o = e.getBoundingClientRect().height, l = Number(getComputedStyle(e).opacity), d = n ? e.scrollHeight : 0, u = n ? 1 : 0, _ = Math.abs(d - o) || 1, m = ae(
    o,
    d,
    Te,
    (h) => {
      e.style.height = `${Math.max(0, h)}px`;
      const p = Math.min(1, Math.abs(h - o) / _);
      e.style.opacity = String(l + (u - l) * p);
    },
    a
  );
  ie.set(e, m);
}
function Rt(e, n) {
  const [i, r] = O(() => ({ items: e, entries: e.map((l) => ({ key: n(l), item: l, exiting: !1 })) }));
  let a = i.entries;
  i.items !== e && (a = Lt(i.entries, e, n), r({ items: e, entries: a }));
  const o = X(
    (l) => r((d) => ({ ...d, entries: d.entries.filter((u) => !(u.key === l && u.exiting)) })),
    []
  );
  return [a, o];
}
function Lt(e, n, i) {
  const r = n.map((o) => ({ key: i(o), item: o, exiting: !1 })), a = new Set(r.map((o) => o.key));
  return e.forEach((o, l) => {
    if (a.has(o.key)) return;
    let d = 0;
    for (let u = l - 1; u >= 0; u--) {
      const _ = r.findIndex((m) => m.key === e[u].key);
      if (_ >= 0) {
        d = _ + 1;
        break;
      }
    }
    r.splice(d, 0, { ...o, exiting: !0 });
  }), r;
}
const Dt = "_srOnly_19hys_4", Ft = "_thumb_19hys_16", Et = "_copyGlyph_19hys_20", Ot = "_settingsAnchor_19hys_26", qt = "_badgeDot_19hys_32", At = "_layer_19hys_45", Bt = "_settings_19hys_26", Ht = "_settingsTitle_19hys_77", Wt = "_settingsGroup_19hys_84", Pt = "_slider_19hys_91", Kt = "_sliderHeader_19hys_98", Gt = "_sliderLabel_19hys_104", Vt = "_readout_19hys_108", Ut = "_number_19hys_116", jt = "_column_19hys_122", Xt = "_sizer_19hys_127", Qt = "_glyph_19hys_131", Yt = "_suffix_19hys_148", Jt = "_control_19hys_152", Zt = "_track_19hys_159", en = "_fill_19hys_170", tn = "_thumbs_19hys_177", nn = "_bubble_19hys_210", sn = "_toggles_19hys_239", rn = "_toggleRow_19hys_245", an = "_toggleText_19hys_254", on = "_toggleHint_19hys_261", cn = "_field_19hys_267", ln = "_collapse_19hys_273", dn = "_reindex_19hys_277", un = "_swap_19hys_294", hn = "_swapItem_19hys_301", mn = "_shimmer_19hys_332", fn = "_copyLayer_19hys_350", pn = "_copyLabel_19hys_368", _n = "_copySizer_19hys_372", yn = "_copyWord_19hys_373", y = {
  srOnly: Dt,
  thumb: Ft,
  copyGlyph: Et,
  settingsAnchor: Ot,
  badgeDot: qt,
  layer: At,
  settings: Bt,
  settingsTitle: Ht,
  settingsGroup: Wt,
  slider: Pt,
  sliderHeader: Kt,
  sliderLabel: Gt,
  readout: Vt,
  number: Ut,
  column: jt,
  sizer: Xt,
  glyph: Qt,
  suffix: Yt,
  control: Jt,
  track: Zt,
  fill: en,
  thumbs: tn,
  bubble: nn,
  toggles: sn,
  toggleRow: rn,
  toggleText: an,
  toggleHint: on,
  field: cn,
  collapse: ln,
  reindex: dn,
  swap: un,
  swapItem: hn,
  shimmer: mn,
  copyLayer: fn,
  copyLabel: pn,
  copySizer: _n,
  copyWord: yn
};
function te({ swapKey: e, children: n, className: i, itemClassName: r }) {
  return /* @__PURE__ */ t(
    Ve,
    {
      swapKey: e,
      className: i ? `${y.swap} ${i}` : y.swap,
      itemClassName: r ? `${y.swapItem} ${r}` : y.swapItem,
      order: "enter-first",
      children: n
    }
  );
}
function Ie({ open: e, className: n, children: i }) {
  const r = me(), a = N(null), [o, l] = O(e), d = N(!1);
  return e && !o && (d.current = !0, l(!0)), G(() => {
    const u = a.current;
    if (u)
      if (e) {
        if (!d.current) return;
        d.current = !1, u.style.height = "0px", u.style.opacity = "0", ee(u, !0, { reduced: r });
      } else ee(u, !1, { reduced: r, onDone: () => l(!1) });
  }, [e, o, r]), o ? /* @__PURE__ */ t("div", { ref: a, className: n, inert: !e || void 0, children: i }) : null;
}
function J({ children: e }) {
  return /* @__PURE__ */ t(Ue, { className: y.shimmer, display: "inline-block", sweep: 1500, pause: 500, delay: 0, ramp: 300, children: e });
}
function gn({ value: e, className: n }) {
  const i = N(null), r = N(e), a = N(null), o = me();
  return G(() => {
    const l = i.current;
    if (!(!l || r.current === e)) {
      if (a.current?.(), o) {
        r.current = e, l.textContent = String(e);
        return;
      }
      a.current = ae(r.current, e, Te, (d) => {
        r.current = d, l.textContent = String(Math.round(d));
      }, () => {
        r.current = e, l.textContent = String(e);
      });
    }
  }, [e, o]), H(() => () => a.current?.(), []), /* @__PURE__ */ t("span", { ref: i, className: n, children: Math.round(r.current) });
}
const ne = { idle: "Copy chunk", copied: "Copied", failed: "Failed" };
function kn({ text: e }) {
  const [n, i] = O("idle"), r = N(0);
  return H(() => () => clearTimeout(r.current), []), /* @__PURE__ */ c(R, { children: [
    /* @__PURE__ */ c(Q, { variant: "ghost", size: "sm", "aria-label": "Copy chunk", "data-copy-state": n, onClick: async () => {
      let o = "copied";
      try {
        await navigator.clipboard.writeText(e);
      } catch {
        o = "failed";
      }
      i(o), clearTimeout(r.current), r.current = window.setTimeout(() => i("idle"), 2e3);
    }, children: [
      /* @__PURE__ */ t("span", { className: y.copyGlyph, "data-state": n, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: y.copyLayer, children: n === "copied" ? /* @__PURE__ */ t(fe, {}) : /* @__PURE__ */ t(Tt, {}) }, n === "copied" ? "check" : "copy") }),
      /* @__PURE__ */ c("span", { className: y.copyLabel, "aria-hidden": "true", children: [
        Object.keys(ne).map((o) => /* @__PURE__ */ t("span", { className: y.copySizer, children: ne[o] }, o)),
        /* @__PURE__ */ t("span", { className: y.copyWord, children: ne[n] }, n)
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: y.srOnly, role: "status", "aria-live": "polite", children: n === "idle" ? "" : `Copy chunk: ${ne[n]}` })
  ] });
}
function Ne({ value: e, suffix: n }) {
  const i = String(e).split("");
  return /* @__PURE__ */ c("span", { className: y.number, children: [
    i.map((r, a) => {
      const o = Number(r);
      return /* @__PURE__ */ c("span", { className: y.column, children: [
        /* @__PURE__ */ t("span", { className: y.sizer, children: "0" }),
        Array.from({ length: 10 }, (l, d) => {
          const u = (d - o + 15) % 10 - 5;
          return /* @__PURE__ */ t("span", { className: y.glyph, "data-on": d === o || void 0, style: { transform: u ? `translateY(${(u * 1.05).toFixed(2)}em)` : "none" }, children: d }, d);
        })
      ] }, i.length - a);
    }),
    n && /* @__PURE__ */ t("span", { className: y.suffix, children: n })
  ] });
}
function ce({ label: e, value: n, min: i, max: r, step: a, bigStep: o, unit: l = "", onValueChange: d }) {
  const u = he(), _ = N(null), m = N(null), [h, p] = O(!1), v = N(0), k = N(!1), T = r > i ? (Math.min(r, Math.max(i, n)) - i) / (r - i) * 100 : 0, M = `${n}${l ? ` ${l}` : ""}`;
  H(() => () => clearTimeout(v.current), []);
  const g = () => {
    p(!0), clearTimeout(v.current), v.current = window.setTimeout(() => !k.current && p(!1), 1100);
  }, C = (z) => {
    const S = Math.min(r, Math.max(i, Math.round((z - i) / a) * a + i));
    S !== n && d(S);
  }, b = (z) => {
    const S = mt(z, n, i, r, a, o);
    S !== void 0 && (z.preventDefault(), C(S), g());
  }, A = (z) => {
    const S = _.current.getBoundingClientRect(), I = S.width - 22, W = Math.min(1, Math.max(0, (z - S.left - 11) / I));
    C(i + W * (r - i));
  }, w = ft(), L = (z) => {
    z.button !== 0 || !z.isPrimary || (z.preventDefault(), k.current = !0, w(z, {
      onMove: ({ x: S }) => A(S),
      onEnd: () => {
        k.current = !1, g();
      }
    }), m.current?.focus({ preventScroll: !0 }), p(!0), A(z.clientX));
  };
  return /* @__PURE__ */ c("div", { className: y.slider, children: [
    /* @__PURE__ */ c("div", { className: y.sliderHeader, children: [
      /* @__PURE__ */ t("span", { id: u, className: y.sliderLabel, children: e }),
      /* @__PURE__ */ t("span", { className: y.readout, "aria-hidden": "true", children: /* @__PURE__ */ t(Ne, { value: n, suffix: l ? ` ${l}` : void 0 }) })
    ] }),
    /* @__PURE__ */ c(
      "div",
      {
        ref: _,
        className: y.control,
        onPointerDown: L,
        children: [
          /* @__PURE__ */ t("div", { className: y.track, children: /* @__PURE__ */ t("div", { className: y.fill, style: { clipPath: `inset(0px ${(100 - T).toFixed(3)}% 0px 0% round 999px)` } }) }),
          /* @__PURE__ */ c("div", { className: y.thumbs, children: [
            /* @__PURE__ */ t(
              "div",
              {
                ref: m,
                role: "slider",
                className: y.thumb,
                tabIndex: 0,
                "aria-labelledby": u,
                "aria-valuemin": i,
                "aria-valuemax": r,
                "aria-valuenow": n,
                "aria-valuetext": M,
                "aria-orientation": "horizontal",
                style: { left: `${T}%` },
                onKeyDown: b,
                onBlur: () => p(!1)
              }
            ),
            /* @__PURE__ */ t("span", { className: y.bubble, "data-visible": h || void 0, style: { left: `${T}%` }, "aria-hidden": "true", children: /* @__PURE__ */ t(Ne, { value: n, suffix: l ? ` ${l}` : void 0 }) })
          ] })
        ]
      }
    )
  ] });
}
const se = 8;
function bn(e, n, i, r = 6) {
  const a = n.getBoundingClientRect(), o = e.offsetWidth, l = e.offsetHeight, d = a.bottom + r, u = a.top - r - l, _ = d + l <= innerHeight - se || u < se ? d : u, m = a.right - o;
  e.style.left = `${Math.max(se, Math.min(m, innerWidth - o - se))}px`, e.style.top = `${_}px`, e.dataset.side = _ === d ? "bottom" : "top", e.style.setProperty("--kb-origin", `100% ${_ === d ? "0%" : "100%"}`);
}
function Nn(e, n, i, r, a = 6) {
  G(() => {
    const o = n.current, l = i.current;
    if (!e || !o || !l) return;
    const d = () => bn(o, l, r, a);
    d();
    const u = new ResizeObserver(d);
    return u.observe(o), addEventListener("resize", d), addEventListener("scroll", d, !0), () => {
      u.disconnect(), removeEventListener("resize", d), removeEventListener("scroll", d, !0);
    };
  }, [e, n, i, r, a]);
}
const j = ["parse", "chunk", "embed", "index"], xn = { chunkSize: 512, overlap: 64, topK: 4, hybrid: !0, rerank: !1 }, vn = ".pdf,.doc,.docx,.md,.markdown,.txt,.html", wn = {
  pdf: "PDF",
  notion: "Notion page",
  drive: "Google Drive doc",
  web: "Website crawl",
  file: "File"
}, zn = [
  { kind: "pdf", label: "PDF document" },
  { kind: "notion", label: "Notion page" },
  { kind: "drive", label: "Google Drive doc" },
  { kind: "web", label: "Website crawl" }
], Sn = (e) => e.status !== "indexed" && e.status !== "failed", Mn = (e) => e.searchable ?? e.status === "indexed";
function Ce(e) {
  return e.status === "indexed" ? j.length : e.status === "failed" ? j.indexOf(e.failedStep ?? "parse") : e.status === "queued" ? 0 : j.indexOf(e.status);
}
function Tn(e, n = e.progress ?? 0) {
  return e.status === "indexed" ? 1 : e.status === "queued" ? 0 : (Ce(e) + Math.min(1, Math.max(0, n))) / j.length;
}
const In = "_tokens_18piz_3", $e = {
  tokens: In
};
function Cn({ settings: e, onChange: n, models: i, reindexCount: r, needsReindex: a, onReindex: o }) {
  const l = he(), d = lt(), [u, _] = O(!1), m = N(null), h = N(null), p = a && r > 0;
  Nn(u, h, m, "end", 6);
  const v = (k) => {
    _(!1), k && m.current?.focus();
  };
  return ct(u, h, v, m, "[data-radix-popper-content-wrapper]"), H(() => {
    u && h.current?.focus();
  }, [u]), /* @__PURE__ */ c(R, { children: [
    /* @__PURE__ */ c("span", { className: y.settingsAnchor, children: [
      /* @__PURE__ */ t(
        Ge,
        {
          ref: m,
          variant: "secondary",
          size: "sm",
          "aria-label": a ? "Retrieval settings, re-index needed" : "Retrieval settings",
          "aria-haspopup": "dialog",
          "aria-expanded": u,
          "data-state": u ? "open" : "closed",
          onClick: () => u ? v(!1) : _(!0),
          children: /* @__PURE__ */ t(gt, { width: 16, height: 16 })
        }
      ),
      a && /* @__PURE__ */ t("span", { className: y.badgeDot, "aria-hidden": "true" })
    ] }),
    u && dt(
      /* @__PURE__ */ t("div", { ...d, className: `${$e.tokens} ${y.layer}`, children: /* @__PURE__ */ c("div", { ref: h, role: "dialog", "aria-labelledby": l, tabIndex: -1, "data-state": "open", className: y.settings, children: [
        /* @__PURE__ */ t("p", { id: l, className: y.settingsTitle, children: "Retrieval settings" }),
        /* @__PURE__ */ c("div", { className: y.settingsGroup, children: [
          /* @__PURE__ */ t(
            ce,
            {
              label: "Chunk size",
              value: e.chunkSize,
              min: 128,
              max: 2048,
              step: 64,
              bigStep: 192,
              unit: "tokens",
              onValueChange: (k) => n({ chunkSize: k })
            }
          ),
          /* @__PURE__ */ t(
            ce,
            {
              label: "Overlap",
              value: e.overlap,
              min: 0,
              max: Math.floor(e.chunkSize / 2),
              step: 16,
              bigStep: 32,
              unit: "tokens",
              onValueChange: (k) => n({ overlap: k })
            }
          ),
          /* @__PURE__ */ t(ce, { label: "Top k", value: e.topK, min: 1, max: 10, step: 1, bigStep: 1, onValueChange: (k) => n({ topK: k }) })
        ] }),
        /* @__PURE__ */ c("div", { className: y.toggles, children: [
          /* @__PURE__ */ c("label", { className: y.toggleRow, children: [
            /* @__PURE__ */ c("span", { className: y.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Hybrid search" }),
              /* @__PURE__ */ t("span", { className: y.toggleHint, children: "Blend keyword matches with vectors" })
            ] }),
            /* @__PURE__ */ t(ue, { "aria-label": "Hybrid search", checked: e.hybrid, onCheckedChange: (k) => n({ hybrid: k }) })
          ] }),
          /* @__PURE__ */ c("label", { className: y.toggleRow, children: [
            /* @__PURE__ */ c("span", { className: y.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Reranking" }),
              /* @__PURE__ */ t("span", { className: y.toggleHint, children: "Re-score the top 20 with a cross-encoder" })
            ] }),
            /* @__PURE__ */ t(ue, { "aria-label": "Reranking", checked: e.rerank, onCheckedChange: (k) => n({ rerank: k }) })
          ] })
        ] }),
        /* @__PURE__ */ t(ht, { rootClassName: y.field, label: "Embedding model", size: "sm", value: e.embeddingModel, options: i, onValueChange: (k) => n({ embeddingModel: k }) }),
        /* @__PURE__ */ t(Ie, { open: p, className: y.collapse, children: /* @__PURE__ */ c("div", { className: y.reindex, children: [
          /* @__PURE__ */ c("p", { children: [
            "Chunking or the model changed. Re-index ",
            r,
            " ",
            r === 1 ? "source" : "sources",
            " to apply it."
          ] }),
          /* @__PURE__ */ t(Q, { size: "xs", variant: "primary", onClick: o, children: "Re-index" })
        ] }) })
      ] }) }),
      document.body
    )
  ] });
}
function $n({ accept: e, onAdd: n, onFiles: i, fileInput: r }) {
  return /* @__PURE__ */ c(R, { children: [
    /* @__PURE__ */ t(
      ut,
      {
        trigger: /* @__PURE__ */ c(Q, { variant: "secondary", size: "sm", children: [
          /* @__PURE__ */ t(kt, { width: 16, height: 16 }),
          "Add source",
          /* @__PURE__ */ t(bt, { width: 16, height: 16 })
        ] }),
        align: "end",
        items: [
          ...zn.map((a) => ({ label: a.label, icon: /* @__PURE__ */ t(re, { kind: a.kind, width: 16, height: 16 }), onSelect: () => n(a.kind) })),
          { label: "Upload from computer", icon: /* @__PURE__ */ t(Me, { width: 16, height: 16 }), separatorBefore: !0, onSelect: () => r.current?.click() }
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
        onChange: (a) => {
          const o = [...a.currentTarget.files ?? []];
          a.currentTarget.value = "", o.length && i(o);
        }
      }
    )
  ] });
}
const Rn = new Set(
  "a about after all also am an and any are as at be been before but by can could did do does for from get got had has have how i if in into is it its me my no not of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your".split(
    " "
  )
), Ln = ["ations", "ation", "ions", "ion", "ings", "ing", "ables", "able", "ed", "es", "s"];
function Re(e) {
  let n = e.toLowerCase();
  for (const i of Ln)
    if (n.length - i.length >= 3 && n.endsWith(i)) {
      n = n.slice(0, -i.length);
      break;
    }
  return n.length > 3 && n.endsWith("e") ? n.slice(0, -1) : n;
}
const Le = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;
function Dn(e) {
  const n = /* @__PURE__ */ new Set();
  for (const [i] of e.matchAll(Le)) {
    const r = i.toLowerCase();
    r.length < 2 || Rn.has(r) || n.add(Re(r));
  }
  return n;
}
function Fn(e, n) {
  const i = [];
  let r = 0, a = null;
  const o = (l) => {
    a && (a.start > r && i.push({ text: e.slice(r, a.start), hit: !1 }), i.push({ text: e.slice(a.start, a.end), hit: !0 }), r = a.end, a = null), l > r && (i.push({ text: e.slice(r, l), hit: !1 }), r = l);
  };
  for (const l of e.matchAll(Le)) {
    const d = l.index ?? 0, u = d + l[0].length;
    if (n.has(Re(l[0]))) {
      if (a && /^\s+$/.test(e.slice(a.end, d))) {
        a.end = u;
        continue;
      }
      a && o(a.end), a = { start: d, end: u };
    }
  }
  return a && o(a.end), o(e.length), i;
}
const En = "_root_1tfzy_1", On = "_srOnly_1tfzy_20", qn = "_tabular_1tfzy_32", An = "_dot_1tfzy_36", Bn = "_link_1tfzy_48", Hn = "_suggestion_1tfzy_48", Wn = "_resultHead_1tfzy_48", Pn = "_header_1tfzy_58", Kn = "_titleBlock_1tfzy_66", Gn = "_title_1tfzy_66", Vn = "_summary_1tfzy_80", Un = "_summaryModel_1tfzy_91", jn = "_actions_1tfzy_97", Xn = "_tabs_1tfzy_105", Qn = "_tabCount_1tfzy_114", Yn = "_tabStatus_1tfzy_120", Jn = "_statusItem_1tfzy_129", Zn = "_failIcon_1tfzy_135", es = "_okIcon_1tfzy_136", ts = "_spinner_1tfzy_145", ns = "_body_1tfzy_163", ss = "_panel_1tfzy_168", rs = "_collapse_1tfzy_179", as = "_columns_1tfzy_184", os = "_stepLabels_1tfzy_198", is = "_notice_1tfzy_204", cs = "_sourceList_1tfzy_218", ls = "_sourceItem_1tfzy_224", ds = "_sourceRow_1tfzy_228", us = "_sourceMark_1tfzy_250", hs = "_sourceMain_1tfzy_259", ms = "_sourceName_1tfzy_266", fs = "_sourceMeta_1tfzy_275", ps = "_metaItem_1tfzy_281", _s = "_note_1tfzy_292", ys = "_count_1tfzy_296", gs = "_failText_1tfzy_300", ks = "_pipeline_1tfzy_314", bs = "_segment_1tfzy_322", Ns = "_segmentFill_1tfzy_329", xs = "_sourceEnd_1tfzy_353", vs = "_percent_1tfzy_365", ws = "_drop_1tfzy_372", zs = "_dropIcon_1tfzy_394", Ss = "_dropText_1tfzy_405", Ms = "_dropHint_1tfzy_411", Ts = "_query_1tfzy_439", Is = "_queryField_1tfzy_446", Cs = "_resultsBar_1tfzy_451", $s = "_resultsStatus_1tfzy_463", Rs = "_barItem_1tfzy_468", Ls = "_rerank_1tfzy_474", Ds = "_idle_1tfzy_485", Fs = "_idleText_1tfzy_489", Es = "_suggestions_1tfzy_496", Os = "_suggestionMark_1tfzy_524", qs = "_suggestionText_1tfzy_530", As = "_suggestionGo_1tfzy_536", Bs = "_skeletons_1tfzy_558", Hs = "_skeleton_1tfzy_558", Ws = "_results_1tfzy_451", Ps = "_result_1tfzy_48", Ks = "_rank_1tfzy_673", Gs = "_where_1tfzy_681", Vs = "_resultMark_1tfzy_690", Us = "_whereName_1tfzy_696", js = "_whereLoc_1tfzy_704", Xs = "_deltaSlot_1tfzy_714", Qs = "_delta_1tfzy_714", Ys = "_score_1tfzy_743", Js = "_scoreTrack_1tfzy_749", Zs = "_scoreFill_1tfzy_758", er = "_scoreValue_1tfzy_771", tr = "_resultBody_1tfzy_779", nr = "_neighbour_1tfzy_783", sr = "_focus_1tfzy_790", rr = "_ctxLabel_1tfzy_805", ar = "_neighbourText_1tfzy_812", or = "_excerptClip_1tfzy_842", ir = "_excerpt_1tfzy_842", cr = "_hit_1tfzy_871", lr = "_ctxFoot_1tfzy_881", dr = "_ctxMeta_1tfzy_894", ur = "_empty_1tfzy_900", hr = "_emptyTitle_1tfzy_910", mr = "_emptyText_1tfzy_915", s = {
  root: En,
  srOnly: On,
  tabular: qn,
  dot: An,
  link: Bn,
  suggestion: Hn,
  resultHead: Wn,
  header: Pn,
  titleBlock: Kn,
  title: Gn,
  summary: Vn,
  summaryModel: Un,
  actions: jn,
  tabs: Xn,
  tabCount: Qn,
  tabStatus: Yn,
  statusItem: Jn,
  failIcon: Zn,
  okIcon: es,
  spinner: ts,
  body: ns,
  panel: ss,
  collapse: rs,
  columns: as,
  stepLabels: os,
  notice: is,
  sourceList: cs,
  sourceItem: ls,
  sourceRow: ds,
  sourceMark: us,
  sourceMain: hs,
  sourceName: ms,
  sourceMeta: fs,
  metaItem: ps,
  note: _s,
  count: ys,
  failText: gs,
  pipeline: ks,
  segment: bs,
  segmentFill: Ns,
  sourceEnd: xs,
  percent: vs,
  drop: ws,
  dropIcon: zs,
  dropText: Ss,
  dropHint: Ms,
  query: Ts,
  queryField: Is,
  resultsBar: Cs,
  resultsStatus: $s,
  barItem: Rs,
  rerank: Ls,
  idle: Ds,
  idleText: Fs,
  suggestions: Es,
  suggestionMark: Os,
  suggestionText: qs,
  suggestionGo: As,
  skeletons: Bs,
  skeleton: Hs,
  results: Ws,
  result: Ps,
  rank: Ks,
  where: Gs,
  resultMark: Vs,
  whereName: Us,
  whereLoc: js,
  deltaSlot: Xs,
  delta: Qs,
  score: Ys,
  scoreTrack: Js,
  scoreFill: Zs,
  scoreValue: er,
  resultBody: tr,
  neighbour: nr,
  focus: sr,
  ctxLabel: rr,
  neighbourText: ar,
  excerptClip: or,
  excerpt: ir,
  hit: cr,
  ctxFoot: lr,
  ctxMeta: dr,
  empty: ur,
  emptyTitle: hr,
  emptyText: mr
}, fr = 440;
function pr({ settings: e, run: n, indexVersion: i, announce: r, reduced: a }) {
  const [o, l] = O(""), [d, u] = O({ kind: "idle" }), [_, m] = O(e.rerank), [h, p] = O(!1), [v, k] = O(() => /* @__PURE__ */ new Set()), T = N(0), M = N({ settings: e, run: n, indexVersion: i });
  M.current = { settings: e, run: n, indexVersion: i };
  const g = X(
    async (L) => {
      const z = L.trim();
      if (!z) return;
      const S = ++T.current, { settings: I, run: W, indexVersion: E } = M.current;
      u({ kind: "searching", query: z }), k(/* @__PURE__ */ new Set()), p(!1);
      const D = performance.now();
      try {
        const q = await W(z, I);
        if (S !== T.current) return;
        const $ = Math.round(performance.now() - D);
        m(M.current.settings.rerank), u({ kind: "done", query: z, candidates: q, ms: $, version: E });
        const f = Math.min(q.length, M.current.settings.topK);
        r(f ? `${f} ${f === 1 ? "chunk" : "chunks"} retrieved in ${$} milliseconds.` : "No chunks matched.");
      } catch (q) {
        if (S !== T.current) return;
        const $ = q instanceof Error ? q.message : "The retriever did not respond";
        u({ kind: "error", query: z, message: $ }), r(`Search failed: ${$}.`);
      }
    },
    [r]
  ), C = X(() => {
    T.current++, l(""), u({ kind: "idle" }), p(!1), k(/* @__PURE__ */ new Set());
  }, []), b = d.kind === "done" ? d : null;
  H(() => {
    if (!b || !b.candidates.length) {
      m(e.rerank);
      return;
    }
    if (!e.rerank) {
      p(!1), m(!1);
      return;
    }
    if (_) return;
    if (a) {
      m(!0), r("Results reordered by the reranker.");
      return;
    }
    p(!0);
    const L = setTimeout(() => {
      p(!1), m(!0), r("Results reordered by the reranker.");
    }, fr);
    return () => clearTimeout(L);
  }, [e.rerank]);
  const A = N(e.hybrid);
  H(() => {
    A.current !== e.hybrid && (A.current = e.hybrid, (d.kind === "done" || d.kind === "error") && g(d.query));
  }, [e.hybrid]);
  const w = X((L) => {
    k((z) => {
      const S = new Set(z);
      return S.has(L) ? S.delete(L) : S.add(L), S;
    });
  }, []);
  return { query: o, setQuery: l, status: d, reranked: _, reranking: h, open: v, toggle: w, search: g, reset: C, stale: !!b && b.version !== i };
}
function _r({ value: e, kind: n, reduced: i }) {
  const r = N(null), a = N(null), o = N(e), l = N(null), d = (u) => {
    o.current = u, r.current && (r.current.style.transform = `scaleX(${Math.max(0, Math.min(1, u))})`), a.current && (a.current.textContent = u.toFixed(2));
  };
  return G(() => {
    Math.abs(o.current - e) < 1e-6 || (l.current?.(), i ? d(e) : l.current = ae(o.current, e, $t, d, () => d(e)));
  }, [e, i]), H(() => () => l.current?.(), []), /* @__PURE__ */ c("span", { className: s.score, "data-kind": n, children: [
    /* @__PURE__ */ t("span", { className: s.scoreTrack, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: r, className: s.scoreFill, style: { transform: `scaleX(${o.current})` } }) }),
    /* @__PURE__ */ t("span", { className: s.scoreValue, children: /* @__PURE__ */ t("span", { ref: a, className: s.tabular, children: o.current.toFixed(2) }) })
  ] });
}
const yr = 2;
function gr({ chunk: e, rank: n, wasRank: i, reranked: r, source: a, terms: o, open: l, onToggle: d, overlap: u, reduced: _ }) {
  const m = he(), h = N(null), p = N(null), v = N(null), [k, T] = O(null), M = N(l), g = N(null), C = r ? e.relevance ?? 0 : e.similarity, b = r ? i - n : 0, A = Z(() => Fn(e.text, o), [e.text, o]);
  G(() => {
    const E = h.current, D = E?.firstElementChild;
    if (!E || !D) return;
    let q = -1;
    const $ = () => {
      if (D.offsetWidth === q) return;
      q = D.offsetWidth;
      const P = parseFloat(getComputedStyle(D).lineHeight), V = Math.ceil(D.getBoundingClientRect().height), F = Math.min(V, Math.round(P * yr));
      T({ full: V, short: F });
    };
    $();
    const f = new ResizeObserver($);
    return f.observe(D), () => f.disconnect();
  }, [e.text]);
  const [w, L] = O(l);
  l && !w && L(!0), G(() => {
    const E = h.current;
    if (!E || !k) return;
    const D = l ? k.full : k.short, q = [p.current, v.current].filter(($) => !!$);
    if (g.current?.(), M.current === l || _) {
      M.current = l, E.style.height = `${D}px`;
      for (const $ of q) ee($, l, { reduced: !0 });
      l || L(!1);
      return;
    }
    M.current = l, g.current = ae(E.getBoundingClientRect().height, D, 16, ($) => E.style.height = `${$}px`), q.forEach(($, f) => ee($, l, { reduced: _, onDone: !l && f === q.length - 1 ? () => L(!1) : void 0 }));
  }, [l, k, _, w]), H(() => () => g.current?.(), []);
  const z = a?.name ?? e.sourceId, S = e.beforeLocation, I = e.afterLocation, W = b > 0 ? `Up ${b}` : `Down ${-b}`;
  return /* @__PURE__ */ c(R, { children: [
    /* @__PURE__ */ c("button", { type: "button", className: s.resultHead, "aria-expanded": l, "aria-controls": m, onClick: d, children: [
      /* @__PURE__ */ t(te, { swapKey: String(n), className: s.rank, children: n }),
      /* @__PURE__ */ c("span", { className: s.where, children: [
        a && /* @__PURE__ */ t(re, { kind: a.kind, className: s.resultMark }),
        /* @__PURE__ */ t("span", { className: s.whereName, children: z }),
        e.location && /* @__PURE__ */ t("span", { className: s.whereLoc, children: e.location })
      ] }),
      /* @__PURE__ */ t("span", { className: s.deltaSlot, children: b !== 0 && /* @__PURE__ */ c("span", { className: s.delta, "data-dir": b > 0 ? "up" : "down", children: [
        b > 0 ? /* @__PURE__ */ t(St, {}) : /* @__PURE__ */ t(Mt, {}),
        /* @__PURE__ */ t("span", { className: s.tabular, children: Math.abs(b) }),
        /* @__PURE__ */ c("span", { className: s.srOnly, children: [
          W,
          " after reranking, was ",
          i
        ] })
      ] }, `${b}`) }),
      /* @__PURE__ */ t(_r, { value: C, kind: r ? "relevance" : "similarity", reduced: _ }),
      /* @__PURE__ */ c("span", { className: s.srOnly, children: [
        r ? "Reranker score" : "Similarity",
        " ",
        C.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ c("div", { id: m, className: s.resultBody, children: [
      w && e.before !== void 0 && /* @__PURE__ */ t("div", { ref: p, className: s.collapse, style: _ ? void 0 : { height: 0, opacity: 0 }, children: /* @__PURE__ */ c("div", { className: s.neighbour, "data-pos": "before", children: [
        /* @__PURE__ */ c("span", { className: s.ctxLabel, children: [
          "Previous chunk",
          S && `, ${S}`
        ] }),
        /* @__PURE__ */ t("p", { className: s.neighbourText, children: e.before })
      ] }) }),
      /* @__PURE__ */ t("div", { className: s.focus, children: /* @__PURE__ */ t("div", { ref: h, className: s.excerptClip, "data-clipped": k && !l && k.full > k.short || void 0, children: /* @__PURE__ */ t("p", { className: s.excerpt, children: A.map((E, D) => E.hit ? /* @__PURE__ */ t("mark", { className: s.hit, children: E.text }, D) : /* @__PURE__ */ t("span", { children: E.text }, D)) }) }) }),
      w && /* @__PURE__ */ c("div", { ref: v, className: s.collapse, style: _ ? void 0 : { height: 0, opacity: 0 }, children: [
        e.after !== void 0 && /* @__PURE__ */ c("div", { className: s.neighbour, "data-pos": "after", children: [
          /* @__PURE__ */ c("span", { className: s.ctxLabel, children: [
            "Next chunk",
            I && `, ${I}`
          ] }),
          /* @__PURE__ */ t("p", { className: s.neighbourText, children: e.after })
        ] }),
        /* @__PURE__ */ c("div", { className: s.ctxFoot, children: [
          /* @__PURE__ */ c("span", { className: s.ctxMeta, children: [
            /* @__PURE__ */ c("span", { children: [
              "Similarity ",
              /* @__PURE__ */ t("span", { className: s.tabular, children: e.similarity.toFixed(2) })
            ] }),
            e.relevance !== void 0 && /* @__PURE__ */ c(R, { children: [
              /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ c("span", { children: [
                "Reranker ",
                /* @__PURE__ */ t("span", { className: s.tabular, children: e.relevance.toFixed(2) })
              ] })
            ] }),
            /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
            /* @__PURE__ */ c("span", { children: [
              u,
              " token overlap"
            ] })
          ] }),
          /* @__PURE__ */ t(kn, { text: e.text })
        ] })
      ] })
    ] })
  ] });
}
const kr = 120, br = 17;
function Nr({ rows: e, busy: n, render: i, reduced: r }) {
  const a = N(null), o = N(/* @__PURE__ */ new Map()), l = N(/* @__PURE__ */ new Map()), d = N(/* @__PURE__ */ new Map()), u = N(/* @__PURE__ */ new Set()), _ = o.current;
  return G(() => {
    const m = a.current;
    if (!m) return;
    const h = /* @__PURE__ */ new Map();
    for (const p of [...m.children]) {
      const v = p.dataset.id;
      if (p.dataset.leaving) {
        const C = o.current.get(v);
        C !== void 0 && h.set(v, C);
        continue;
      }
      const k = p.offsetTop;
      h.set(v, k);
      const T = o.current.get(v);
      if (T === void 0 || T === k || r) continue;
      let M = l.current.get(v);
      if (!M) {
        const C = new we(0, { omega: br, eps: 0.3 }), b = new ze((A) => {
          C.step(A);
          const w = m.querySelector(`:scope > [data-id="${CSS.escape(v)}"]`);
          return w && (w.style.transform = C.resting ? "" : `translateY(${C.x}px)`), !C.resting;
        });
        M = { spring: C, ticker: b, timer: 0 }, l.current.set(v, M);
      }
      const g = M;
      g.ticker.stop(), clearTimeout(g.timer), g.spring.snap(g.spring.x + T - k), g.spring.target = 0, p.style.transform = `translateY(${g.spring.x}px)`, g.timer = window.setTimeout(() => g.ticker.kick(), kr);
    }
    for (const [p, v] of o.current) h.has(p) || d.current.set(p, v);
    if (o.current.size)
      for (const p of h.keys())
        o.current.has(p) || d.current.has(p) || u.current.has(p) || (u.current.add(p), window.setTimeout(() => u.current.delete(p), 400));
    o.current = h;
  }), H(
    () => () => l.current.forEach((m) => {
      m.ticker.stop(), clearTimeout(m.timer);
    }),
    []
  ), /* @__PURE__ */ t("ul", { ref: a, className: s.results, "data-busy": n || void 0, children: e.map((m) => /* @__PURE__ */ t(
    "li",
    {
      "data-id": m.chunk.id,
      "data-leaving": m.leaving || void 0,
      "data-entering": !m.leaving && (_.size > 0 && !_.has(m.chunk.id) || u.current.has(m.chunk.id)) || void 0,
      className: s.result,
      style: m.leaving ? { top: d.current.get(m.chunk.id) ?? _.get(m.chunk.id) ?? 0 } : void 0,
      inert: m.leaving || void 0,
      children: i(m)
    },
    m.chunk.id
  )) });
}
function xr({ retrieval: e, settings: n, onRerankChange: i, suggestions: r, sourceInfo: a, searchableChunks: o, searchableSources: l, placeholder: d, reduced: u }) {
  const { query: _, setQuery: m, status: h, reranked: p, reranking: v, open: k, toggle: T, search: M, reset: g, stale: C } = e, b = h.kind === "done" ? h : null, A = Z(() => Dn(b?.query ?? ""), [b?.query]), w = Z(() => {
    if (!b) return [];
    const f = [...b.candidates].sort((F, K) => K.similarity - F.similarity), P = new Map(f.map((F, K) => [F.id, K + 1]));
    return (p ? [...b.candidates].sort((F, K) => (K.relevance ?? 0) - (F.relevance ?? 0)) : f).slice(0, n.topK).map((F, K) => ({ chunk: F, rank: K + 1, wasRank: P.get(F.id) ?? K + 1, leaving: !1 }));
  }, [b, p, n.topK]), [L, z] = O([]), S = N(w), I = N(b);
  G(() => {
    if (I.current === b && !u) {
      const P = new Set(w.map((F) => F.chunk.id)), V = S.current.filter((F) => !P.has(F.chunk.id)).map((F) => ({ ...F, leaving: !0 }));
      V.length && z(V);
    } else z([]);
    S.current = w, I.current = b;
  }, [w]), H(() => {
    if (!L.length) return;
    const f = setTimeout(() => z([]), 200);
    return () => clearTimeout(f);
  }, [L]);
  const W = (f) => {
    f.preventDefault(), M(_);
  }, E = (f) => {
    m(f), M(f);
  }, D = /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }), [q, $] = h.kind === "searching" ? ["searching", /* @__PURE__ */ t(J, { children: `Searching ${o} chunks` })] : b && v ? ["reranking", /* @__PURE__ */ t(J, { children: `Reranking ${b.candidates.length} candidates` })] : b && C ? [
    "stale",
    /* @__PURE__ */ c(R, { children: [
      "Index updated",
      D,
      /* @__PURE__ */ t("button", { type: "button", className: s.link, onClick: () => M(b.query), children: "Run again" })
    ] })
  ] : b ? [
    `done-${p}`,
    /* @__PURE__ */ c(R, { children: [
      w.length ? `Top ${w.length} of ${b.candidates.length}` : "No matches",
      D,
      /* @__PURE__ */ c("span", { className: s.tabular, children: [
        b.ms,
        " ms"
      ] }),
      D,
      p && w.length ? "by reranker" : "by similarity"
    ] })
  ] : h.kind === "error" ? ["error", "Search failed"] : [
    "idle",
    /* @__PURE__ */ c(R, { children: [
      o,
      " chunks from ",
      l,
      " ",
      l === 1 ? "source" : "sources"
    ] })
  ];
  return /* @__PURE__ */ c(R, { children: [
    /* @__PURE__ */ c("form", { className: s.query, role: "search", onSubmit: W, children: [
      /* @__PURE__ */ t(
        yt,
        {
          rootClassName: s.queryField,
          label: "Test query",
          hideLabel: !0,
          size: "sm",
          placeholder: d,
          enterKeyHint: "search",
          ..._t("search"),
          spellCheck: !1,
          value: _,
          onValueChange: (f) => f ? m(f) : g(),
          onKeyDown: (f) => {
            pt(f) || f.key === "Escape" && (_ || h.kind !== "idle") && (f.preventDefault(), g());
          }
        }
      ),
      /* @__PURE__ */ t(Q, { type: "submit", size: "sm", variant: "primary", disabled: !_.trim(), children: "Search" })
    ] }),
    /* @__PURE__ */ c("div", { className: s.resultsBar, children: [
      /* @__PURE__ */ t("span", { className: s.resultsStatus, "aria-hidden": "true", children: /* @__PURE__ */ t(te, { swapKey: q, itemClassName: s.barItem, children: $ }) }),
      /* @__PURE__ */ c("label", { className: s.rerank, children: [
        /* @__PURE__ */ t("span", { children: "Rerank" }),
        /* @__PURE__ */ t(ue, { "aria-label": "Rerank results", checked: n.rerank, onCheckedChange: i })
      ] })
    ] }),
    h.kind === "idle" && /* @__PURE__ */ c("div", { className: s.idle, children: [
      /* @__PURE__ */ t("p", { className: s.idleText, children: "See which chunks a question pulls back, and how reranking changes the order." }),
      /* @__PURE__ */ t("ul", { className: s.suggestions, children: r.map((f) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ c("button", { type: "button", className: s.suggestion, onClick: () => E(f.question), children: [
        f.kind ? /* @__PURE__ */ t(re, { kind: f.kind, className: s.suggestionMark }) : /* @__PURE__ */ t(wt, { className: s.suggestionMark }),
        /* @__PURE__ */ t("span", { className: s.suggestionText, children: f.question }),
        /* @__PURE__ */ t(zt, { className: s.suggestionGo })
      ] }) }, f.question)) })
    ] }),
    h.kind === "searching" && /* @__PURE__ */ t("ul", { className: s.skeletons, "aria-hidden": "true", children: [0, 1, 2].map((f) => /* @__PURE__ */ c("li", { className: s.skeleton, style: { animationDelay: `${f * 90}ms` }, children: [
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {})
    ] }, f)) }),
    b && w.length > 0 && /* @__PURE__ */ t(
      Nr,
      {
        rows: [...w, ...L.filter((f) => !w.some((P) => P.chunk.id === f.chunk.id))],
        busy: v,
        reduced: u,
        render: (f) => /* @__PURE__ */ t(
          gr,
          {
            chunk: f.chunk,
            rank: f.rank,
            wasRank: f.wasRank,
            reranked: p,
            source: a(f.chunk.sourceId),
            terms: A,
            open: k.has(f.chunk.id),
            onToggle: () => T(f.chunk.id),
            overlap: n.overlap,
            reduced: u
          }
        )
      }
    ),
    b && !w.length && /* @__PURE__ */ c("div", { className: s.empty, children: [
      /* @__PURE__ */ t("p", { className: s.emptyTitle, children: "No chunks matched" }),
      /* @__PURE__ */ t("p", { className: s.emptyText, children: n.hybrid ? "Try other words, or add a source that covers this." : "Try other words, or turn on hybrid search to match exact terms." })
    ] }),
    h.kind === "error" && /* @__PURE__ */ c("div", { className: s.empty, children: [
      /* @__PURE__ */ t("p", { className: s.emptyTitle, children: "The search did not finish" }),
      /* @__PURE__ */ t("p", { className: s.emptyText, children: h.message })
    ] })
  ] });
}
const vr = (e) => e >= 1e5 ? `${Math.round(e / 1e3)}K` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}K` : String(e), Y = (e, n, i = `${n}s`) => `${e} ${e === 1 ? n : i}`, De = { parse: "Parse", chunk: "Chunk", embed: "Embed", index: "Index" }, U = () => /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" });
function le(e, n) {
  return e.status === "parse" ? Math.floor(n * e.pages) : e.status === "chunk" || e.status === "embed" ? Math.floor(n * e.chunks) : 0;
}
function wr(e, n) {
  switch (e.status) {
    case "indexed":
      return [
        "indexed",
        /* @__PURE__ */ c(R, { children: [
          Y(e.pages, "page"),
          /* @__PURE__ */ t(U, {}),
          Y(e.chunks, "chunk"),
          /* @__PURE__ */ t(U, {}),
          vr(e.tokens),
          " tokens",
          e.note && /* @__PURE__ */ c("span", { className: s.note, children: [
            /* @__PURE__ */ t(U, {}),
            e.note
          ] })
        ] })
      ];
    case "failed":
      return [
        "failed",
        /* @__PURE__ */ c("span", { className: s.failText, children: [
          /* @__PURE__ */ t(Se, {}),
          e.error ?? "Ingestion failed"
        ] })
      ];
    case "queued":
      return [
        "queued",
        /* @__PURE__ */ c(R, { children: [
          "Queued",
          /* @__PURE__ */ t(U, {}),
          Y(e.pages, "page")
        ] })
      ];
    case "parse":
      return [
        "parse",
        /* @__PURE__ */ c(R, { children: [
          /* @__PURE__ */ t(J, { children: "Parsing" }),
          /* @__PURE__ */ t(U, {}),
          /* @__PURE__ */ t("span", { className: s.count, children: le(e, n) }),
          ` of ${Y(e.pages, "page")}`
        ] })
      ];
    case "chunk":
      return [
        "chunk",
        /* @__PURE__ */ c(R, { children: [
          /* @__PURE__ */ t(J, { children: "Chunking" }),
          /* @__PURE__ */ t(U, {}),
          /* @__PURE__ */ t("span", { className: s.count, children: le(e, n) }),
          " chunks"
        ] })
      ];
    case "embed":
      return [
        "embed",
        /* @__PURE__ */ c(R, { children: [
          /* @__PURE__ */ t(J, { children: "Embedding" }),
          /* @__PURE__ */ t(U, {}),
          /* @__PURE__ */ t("span", { className: s.count, children: le(e, n) }),
          ` of ${Y(e.chunks, "chunk")}`
        ] })
      ];
    case "index":
      return [
        "index",
        /* @__PURE__ */ c(R, { children: [
          /* @__PURE__ */ t(J, { children: "Writing to the index" }),
          /* @__PURE__ */ t(U, {}),
          Y(e.chunks, "chunk")
        ] })
      ];
  }
}
function zr(e) {
  return e.status === "indexed" ? "Indexed" : e.status === "queued" ? "Queued" : e.status === "failed" ? `Failed at ${e.failedStep ?? "parse"}` : `${De[e.status]}, step ${j.indexOf(e.status) + 1} of ${j.length}`;
}
function Sr({ source: e, onRetry: n, onRemove: i }) {
  const r = e.progress ?? 0, a = Ce(e), [o, l] = wr(e, r), d = Math.round(Tn(e) * 100), u = e.status === "indexed" ? ["indexed", /* @__PURE__ */ t(fe, { className: s.okIcon, "aria-hidden": void 0, "aria-label": "Indexed" })] : e.status === "failed" ? e.retryable !== !1 ? [
    "retry",
    /* @__PURE__ */ t(Q, { size: "xs", variant: "secondary", "aria-label": `Retry ${e.name}`, onClick: () => n(e.id), children: "Retry" })
  ] : [
    "remove",
    /* @__PURE__ */ t(Q, { size: "xs", variant: "secondary", "aria-label": `Remove ${e.name}`, onClick: () => i(e.id), children: "Remove" })
  ] : ["working", /* @__PURE__ */ c("span", { className: s.percent, children: [
    d,
    "%"
  ] })];
  return /* @__PURE__ */ c("div", { className: s.sourceRow, "data-status": e.status, children: [
    /* @__PURE__ */ t(re, { kind: e.kind, className: s.sourceMark }),
    /* @__PURE__ */ c("div", { className: s.sourceMain, children: [
      /* @__PURE__ */ c("span", { className: s.sourceName, title: e.name, children: [
        e.name,
        /* @__PURE__ */ c("span", { className: s.srOnly, children: [
          ", ",
          wn[e.kind]
        ] })
      ] }),
      /* @__PURE__ */ t(te, { swapKey: o, className: s.sourceMeta, itemClassName: s.metaItem, children: l })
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
        "aria-valuetext": zr(e),
        children: j.map((_, m) => {
          const h = e.status === "indexed" || m < a ? "done" : m === a ? e.status === "failed" ? "failed" : e.status === "queued" ? "pending" : "active" : "pending", p = h === "done" ? 1 : h === "pending" ? 0 : r;
          return /* @__PURE__ */ t("span", { className: s.segment, "data-state": h, "data-complete": e.status === "indexed" || void 0, children: /* @__PURE__ */ t("span", { className: s.segmentFill, style: { transform: `scaleX(${p})` } }) }, _);
        })
      }
    ),
    /* @__PURE__ */ t("span", { className: s.sourceEnd, children: /* @__PURE__ */ t(te, { swapKey: u[0], children: u[1] }) })
  ] });
}
function Mr({ exiting: e, appear: n, onGone: i, reduced: r, children: a }) {
  const o = N(null), l = N(!1);
  return G(() => {
    const d = o.current;
    if (d) {
      if (!l.current) {
        l.current = !0, n && !r && (d.style.height = "0px", d.style.opacity = "0", ee(d, !0, { reduced: r }));
        return;
      }
      e && ee(d, !1, { reduced: r, onDone: i });
    }
  }, [e]), /* @__PURE__ */ t("li", { ref: o, className: s.sourceItem, inert: e || void 0, children: a });
}
function Tr({ sources: e, reduced: n, reindexCount: i, showNotice: r, uploadHint: a, onReindex: o, onRetry: l, onRemove: d, onFiles: u, onBrowse: _ }) {
  const [m, h] = Rt(e, (g) => g.id), p = N(!0);
  G(() => {
    p.current = !1;
  }, []);
  const [v, k] = O(!1), T = N(0), M = (g) => {
    g.dataTransfer?.types.includes("Files") && (g.preventDefault(), g.type === "dragenter" && T.current++, g.type === "dragleave" && (T.current = Math.max(0, T.current - 1)), k(T.current > 0));
  };
  return /* @__PURE__ */ c(R, { children: [
    /* @__PURE__ */ c("div", { className: s.columns, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { children: "Source" }),
      /* @__PURE__ */ t("span", { className: s.stepLabels, children: j.map((g) => /* @__PURE__ */ t("span", { children: De[g] }, g)) }),
      /* @__PURE__ */ t("span", {})
    ] }),
    /* @__PURE__ */ t(Ie, { open: r, className: s.collapse, children: /* @__PURE__ */ c("div", { className: s.notice, children: [
      /* @__PURE__ */ t("span", { children: "Settings changed since the last index. Search uses the old chunks until you re-index." }),
      /* @__PURE__ */ c(Q, { size: "xs", variant: "primary", onClick: o, children: [
        "Re-index ",
        i
      ] })
    ] }) }),
    /* @__PURE__ */ t("ul", { className: s.sourceList, children: m.map((g) => /* @__PURE__ */ t(Mr, { exiting: g.exiting, appear: !p.current, reduced: n, onGone: () => h(g.key), children: /* @__PURE__ */ t(Sr, { source: g.item, onRetry: l, onRemove: d }) }, g.key)) }),
    /* @__PURE__ */ c(
      "div",
      {
        className: s.drop,
        "data-dragging": v || void 0,
        onDragEnter: M,
        onDragOver: M,
        onDragLeave: M,
        onDrop: (g) => {
          g.preventDefault(), T.current = 0, k(!1);
          const C = [...g.dataTransfer?.files ?? []];
          C.length && u(C);
        },
        children: [
          /* @__PURE__ */ t(Me, { className: s.dropIcon }),
          /* @__PURE__ */ c("span", { className: s.dropText, children: [
            /* @__PURE__ */ c("span", { children: [
              "Drop files here, or",
              " ",
              /* @__PURE__ */ t("button", { type: "button", className: s.link, onClick: _, children: "browse" })
            ] }),
            /* @__PURE__ */ t("span", { className: s.dropHint, children: a })
          ] })
        ]
      }
    )
  ] });
}
const xe = (e) => ({ ...e, overlap: Math.min(e.overlap, Math.floor(e.chunkSize / 2)) }), ve = (e) => `${e.chunkSize}/${e.overlap}/${e.embeddingModel}`, de = (e) => e.map((n) => n.name).join(", ");
function Ir() {
  const e = N(null), n = N(0), i = X((r) => {
    const a = e.current;
    a && (cancelAnimationFrame(n.current), a.textContent === r ? (a.textContent = "", n.current = requestAnimationFrame(() => a.textContent = r)) : a.textContent = r);
  }, []);
  return H(() => () => cancelAnimationFrame(n.current), []), { region: e, announce: i };
}
function Cr(e, n) {
  const i = N(e), [r, a] = O(0);
  return H(() => {
    const o = new Map(i.current.map((h) => [h.id, h])), l = new Set(e.map((h) => h.id));
    i.current = e;
    const d = e.filter((h) => !o.has(h.id)), u = e.filter((h) => h.status === "indexed" && o.has(h.id) && o.get(h.id).status !== "indexed"), _ = e.filter((h) => h.status === "failed" && o.get(h.id)?.status !== "failed"), m = [...o.values()].filter((h) => !l.has(h.id));
    d.length && n(`${de(d)} added.`), u.length && (a((h) => h + 1), n(`${de(u)} indexed and searchable.`));
    for (const h of _) n(`${h.name} failed: ${h.error ?? "ingestion failed"}.`);
    m.length && n(`${de(m)} removed.`);
  }, [e, n]), r;
}
function Jr({
  title: e,
  sources: n,
  embeddingModels: i,
  onQuery: r,
  onAddSource: a,
  onRetrySource: o,
  onRemoveSource: l,
  onReindex: d,
  suggestions: u = $r,
  settings: _,
  defaultSettings: m,
  onSettingsChange: h,
  view: p,
  defaultView: v = "sources",
  onViewChange: k,
  accept: T = vn,
  uploadHint: M = "PDF, DOCX, Markdown or TXT",
  queryPlaceholder: g = "Ask what a customer would ask",
  className: C
}) {
  const b = me(), { region: A, announce: w } = Ir(), L = Cr(n, w), [z, S] = O(
    () => xe({ ...xn, embeddingModel: i[0]?.value ?? "", ...m })
  ), I = _ ?? z, W = N(I);
  W.current = I;
  const E = X(
    (x) => {
      const B = xe({ ...W.current, ...x });
      _ || S(B), h?.(B);
    },
    [_, h]
  ), [D, q] = O(() => ({ chunkSize: I.chunkSize, overlap: I.overlap, embeddingModel: I.embeddingModel })), $ = ve(I) !== ve(D), f = Z(() => new Set(n.filter(Mn).map((x) => x.id)), [n]), P = n.filter((x) => f.has(x.id)).reduce((x, B) => x + B.chunks, 0), V = Z(() => `${[...f].join(",")}#${L}`, [f, L]), F = n.filter((x) => x.status === "indexed").length, K = pr({ settings: I, run: r, indexVersion: V, announce: w, reduced: b }), [Fe, Ee] = O(v), oe = p ?? Fe, Oe = (x) => {
    p === void 0 && Ee(x), k?.(x);
  }, pe = N(null), _e = (x) => {
    for (const B of x) a({ kind: "file", file: B });
  }, qe = (x) => {
    o(x);
    const B = n.find((Pe) => Pe.id === x);
    B && w(`Retrying ${B.name}.`);
  }, ye = () => {
    q({ chunkSize: I.chunkSize, overlap: I.overlap, embeddingModel: I.embeddingModel }), d(I), w("Re-indexing with the new settings. Search keeps using the current index until each source finishes.");
  }, Ae = X((x) => n.find((B) => B.id === x), [n]), Be = Z(
    () => u.filter((x) => !x.sourceId || f.has(x.sourceId)).map((x) => ({ question: x.question, kind: n.find((B) => B.id === x.sourceId)?.kind })),
    [u, f, n]
  ), ge = i.find((x) => x.value === I.embeddingModel) ?? i[0], ke = n.filter(Sn).length, be = n.filter((x) => x.status === "failed").length, [He, We] = n.length ? ke ? [
    "working",
    /* @__PURE__ */ c(R, { children: [
      /* @__PURE__ */ t("span", { className: s.spinner, "aria-hidden": "true" }),
      ke,
      " indexing"
    ] })
  ] : be ? [
    "failed",
    /* @__PURE__ */ c(R, { children: [
      /* @__PURE__ */ t(Se, { className: s.failIcon }),
      be,
      " failed"
    ] })
  ] : [
    "ok",
    /* @__PURE__ */ c(R, { children: [
      /* @__PURE__ */ t(fe, { className: s.okIcon }),
      "All indexed"
    ] })
  ] : ["empty", /* @__PURE__ */ t(R, { children: "No sources yet" })];
  return /* @__PURE__ */ c("section", { className: [$e.tokens, s.root, C].filter(Boolean).join(" "), "aria-label": e, "data-knowledge-base": "", children: [
    /* @__PURE__ */ c("header", { className: s.header, children: [
      /* @__PURE__ */ c("div", { className: s.titleBlock, children: [
        /* @__PURE__ */ t("h2", { className: s.title, children: e }),
        /* @__PURE__ */ c("p", { className: s.summary, children: [
          /* @__PURE__ */ c("span", { children: [
            n.length,
            " ",
            n.length === 1 ? "source" : "sources"
          ] }),
          /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
          /* @__PURE__ */ c("span", { children: [
            /* @__PURE__ */ t(gn, { value: P, className: s.tabular }),
            " chunks"
          ] }),
          ge && /* @__PURE__ */ c(R, { children: [
            /* @__PURE__ */ t("span", { className: s.dot, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: s.summaryModel, children: ge.label.split(",")[0] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: s.actions, children: [
        /* @__PURE__ */ t(
          Cn,
          {
            settings: I,
            onChange: E,
            models: i,
            reindexCount: F,
            needsReindex: $,
            onReindex: ye
          }
        ),
        /* @__PURE__ */ t($n, { accept: T, onAdd: (x) => a({ kind: x }), onFiles: _e, fileInput: pe })
      ] })
    ] }),
    /* @__PURE__ */ c("div", { className: s.tabs, children: [
      /* @__PURE__ */ t(
        Ke,
        {
          label: "View",
          size: "sm",
          value: oe,
          onValueChange: Oe,
          options: [
            { value: "sources", label: "Sources", accessory: /* @__PURE__ */ t("span", { className: s.tabCount, children: n.length }) },
            { value: "retrieval", label: "Test retrieval" }
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: s.tabStatus, children: /* @__PURE__ */ t(te, { swapKey: He, itemClassName: s.statusItem, children: We }) })
    ] }),
    /* @__PURE__ */ t("div", { className: s.body, children: /* @__PURE__ */ t("div", { className: s.panel, children: oe === "sources" ? /* @__PURE__ */ t(
      Tr,
      {
        sources: n,
        reduced: b,
        reindexCount: F,
        showNotice: $ && F > 0,
        uploadHint: M,
        onReindex: ye,
        onRetry: qe,
        onRemove: l,
        onFiles: _e,
        onBrowse: () => pe.current?.click()
      }
    ) : /* @__PURE__ */ t(
      xr,
      {
        retrieval: K,
        settings: I,
        onRerankChange: (x) => E({ rerank: x }),
        suggestions: Be,
        sourceInfo: Ae,
        searchableChunks: P,
        searchableSources: f.size,
        placeholder: g,
        reduced: b
      }
    ) }, oe) }),
    /* @__PURE__ */ t("p", { ref: A, className: s.srOnly, role: "status", "aria-live": "polite" })
  ] });
}
const $r = [];
export {
  xn as DEFAULT_SETTINGS,
  Jr as KnowledgeBase,
  j as STEPS,
  Sn as isWorking
};
