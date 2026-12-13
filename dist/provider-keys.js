import "./provider-keys.css";
import "./pui-foundation.css";
import { jsxs as l, jsx as e, Fragment as be } from "react/jsx-runtime";
/* empty css                               */
import { useState as I, useRef as N, useLayoutEffect as _e, useEffect as ge, useId as xe } from "react";
import { Button as J, IconButton as ne } from "./button.js";
import { Tooltip as Y } from "./tooltip.js";
import { isComposing as Pe } from "@ui-sdk/core";
import { Input as Ve } from "./input.js";
import { S as Ue } from "./chunks/swap-HkFMuNJ0.js";
function L({ children: t, className: o }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: o,
      "aria-hidden": "true",
      children: t
    }
  );
}
const we = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M5 12h14" }),
  /* @__PURE__ */ e("path", { d: "M12 5v14" })
] }), $e = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Ne = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), He = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10.1 2.182a10 10 0 0 1 3.8 0" }),
  /* @__PURE__ */ e("path", { d: "M13.9 21.818a10 10 0 0 1-3.8 0" }),
  /* @__PURE__ */ e("path", { d: "M17.609 3.721a10 10 0 0 1 2.69 2.7" }),
  /* @__PURE__ */ e("path", { d: "M2.182 13.9a10 10 0 0 1 0-3.8" }),
  /* @__PURE__ */ e("path", { d: "M20.279 17.609a10 10 0 0 1-2.7 2.69" }),
  /* @__PURE__ */ e("path", { d: "M21.818 10.1a10 10 0 0 1 0 3.8" }),
  /* @__PURE__ */ e("path", { d: "M3.721 6.391a10 10 0 0 1 2.7-2.69" }),
  /* @__PURE__ */ e("path", { d: "M6.391 20.279a10 10 0 0 1-2.69-2.7" })
] }), Ee = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
] }), je = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }),
  /* @__PURE__ */ e("path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }),
  /* @__PURE__ */ e("path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }),
  /* @__PURE__ */ e("path", { d: "m2 2 20 20" })
] }), De = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
] }), ve = ({ className: t }) => /* @__PURE__ */ e(L, { className: t, children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), Ge = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }),
  /* @__PURE__ */ e("path", { d: "M21 3v5h-5" }),
  /* @__PURE__ */ e("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }),
  /* @__PURE__ */ e("path", { d: "M8 16H3v5" })
] }), Ke = ({ className: t }) => /* @__PURE__ */ l(L, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10 11v6" }),
  /* @__PURE__ */ e("path", { d: "M14 11v6" }),
  /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
  /* @__PURE__ */ e("path", { d: "M3 6h18" }),
  /* @__PURE__ */ e("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), We = "_root_gzalx_1", Ze = "_header_gzalx_28", qe = "_heading_gzalx_38", Je = "_title_gzalx_45", Qe = "_description_gzalx_53", Xe = "_headerButton_gzalx_61", Ye = "_list_gzalx_72", et = "_row_gzalx_80", tt = "_mark_gzalx_92", at = "_name_gzalx_109", nt = "_key_gzalx_121", st = "_status_gzalx_132", ot = "_meta_gzalx_140", rt = "_actions_gzalx_153", it = "_formWrap_gzalx_161", lt = "_mono_gzalx_205", ct = "_prefix_gzalx_216", dt = "_dots_gzalx_217", ht = "_revealed_gzalx_225", ut = "_hint_gzalx_229", mt = "_metaText_gzalx_230", pt = "_statusChip_gzalx_242", ft = "_statusButton_gzalx_262", vt = "_statusInner_gzalx_273", _t = "_spinner_gzalx_287", gt = "_ok_gzalx_291", xt = "_bad_gzalx_295", kt = "_idle_gzalx_299", yt = "_swap_gzalx_304", zt = "_swapItem_gzalx_310", bt = "_actionSwap_gzalx_347", wt = "_iconRow_gzalx_352", $t = "_copied_gzalx_371", Nt = "_revealCell_gzalx_377", Mt = "_countdown_gzalx_383", Ct = "_pill_gzalx_408", At = "_danger_gzalx_421", It = "_footer_gzalx_432", Tt = "_srOnly_gzalx_451", Rt = "_collapse_gzalx_484", Ft = "_form_gzalx_161", St = "_inputCell_gzalx_517", Lt = "_cancel_gzalx_532", Ot = "_save_gzalx_536", Bt = "_sample_gzalx_541", Pt = "_help_gzalx_552", Vt = "_helpInner_gzalx_571", Ut = "_helpOk_gzalx_585", Ht = "_helpText_gzalx_589", Et = "_shimmer_gzalx_601", jt = "_skeleton_gzalx_623", n = {
  root: We,
  header: Ze,
  heading: qe,
  title: Je,
  description: Qe,
  headerButton: Xe,
  list: Ye,
  row: et,
  mark: tt,
  name: at,
  key: nt,
  status: st,
  meta: ot,
  actions: rt,
  formWrap: it,
  mono: lt,
  prefix: ct,
  dots: dt,
  revealed: ht,
  hint: ut,
  metaText: mt,
  statusChip: pt,
  statusButton: ft,
  statusInner: vt,
  spinner: _t,
  ok: gt,
  bad: xt,
  idle: kt,
  swap: yt,
  swapItem: zt,
  actionSwap: bt,
  iconRow: wt,
  copied: $t,
  revealCell: Nt,
  countdown: Mt,
  pill: Ct,
  danger: At,
  footer: It,
  srOnly: Tt,
  collapse: Rt,
  form: Ft,
  inputCell: St,
  cancel: Lt,
  save: Ot,
  sample: Bt,
  help: Pt,
  helpInner: Vt,
  helpOk: Ut,
  helpText: Ht,
  shimmer: Et,
  skeleton: jt
}, Me = (...t) => t.filter(Boolean).join(" ");
function q({ id: t, children: o, className: p }) {
  return /* @__PURE__ */ e(Ue, { swapKey: t, reduced: !1, className: Me(n.swap, p), itemClassName: n.swapItem, children: o });
}
const pe = 18;
function Dt({ open: t, children: o, className: p }) {
  const [h, y] = I(t), z = N(null), T = N({ x: 0, v: 0, raf: 0 });
  return t && !h && y(!0), _e(() => {
    const f = z.current;
    if (!f) return;
    const i = T.current, v = t ? f.scrollHeight : 0;
    t && !i.raf && i.x === 0 && (f.style.height = "0px"), f.dataset.state = t ? "open" : "closed";
    let g = performance.now();
    cancelAnimationFrame(i.raf);
    const k = (x) => {
      const c = Math.min(0.064, (x - g) / 1e3);
      g = x;
      const u = i.x - v, M = Math.exp(-pe * c), C = i.v + pe * u;
      if (i.x = v + (u + C * c) * M, i.v = (C - pe * (u + C * c)) * M, Math.abs(i.x - v) < 0.3 && Math.abs(i.v) < 3) {
        i.x = v, i.v = 0, i.raf = 0, f.style.height = t ? "auto" : "0px", t || y(!1);
        return;
      }
      f.style.height = `${i.x}px`, i.raf = requestAnimationFrame(k);
    };
    return t || (i.x = f.getBoundingClientRect().height), i.raf = requestAnimationFrame(k), () => {
      cancelAnimationFrame(i.raf), i.raf = 0;
    };
  }, [t, h]), ge(() => () => cancelAnimationFrame(T.current.raf), []), h ? /* @__PURE__ */ e("div", { ref: z, className: Me(n.collapse, p), "data-state": t ? "open" : "closed", inert: !t, children: o }) : null;
}
const R = {
  anthropic: {
    name: "Anthropic",
    article: "an",
    console: "console.anthropic.com",
    placeholder: "sk-ant-api03-…",
    prefix: "sk-ant-",
    pattern: /^sk-ant-[a-z]+\d{2}-[\w-]{40,}$/,
    rule: "Anthropic keys start with sk-ant-",
    displayPrefix: () => "sk-ant-",
    Mark: () => /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Anthropic", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" }) })
  },
  openai: {
    name: "OpenAI",
    article: "an",
    console: "platform.openai.com",
    placeholder: "sk-proj-…",
    prefix: "sk-",
    pattern: /^sk-[\w-]{40,}$/,
    rule: "OpenAI keys start with sk-",
    displayPrefix: (t) => t === void 0 || t.startsWith("sk-proj-") ? "sk-proj-" : "sk-",
    Mark: () => /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) })
  },
  google: {
    name: "Google AI",
    article: "a",
    console: "aistudio.google.com",
    placeholder: "AIza…",
    prefix: "AIza",
    pattern: /^AIza[\w-]{35}$/,
    maxLength: 39,
    rule: "Google AI keys start with AIza",
    displayPrefix: () => "AIza",
    Mark: Gt
  },
  mistral: {
    name: "Mistral",
    article: "a",
    console: "console.mistral.ai",
    placeholder: "32 letters and numbers",
    prefix: "",
    pattern: /^[A-Za-z0-9]{32}$/,
    maxLength: 32,
    forbidden: /[^A-Za-z0-9]/,
    rule: "Mistral keys are 32 letters and numbers",
    displayPrefix: () => "",
    Mark: () => /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Mistral AI", "aria-hidden": "true", children: [
      /* @__PURE__ */ e("path", { d: "M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z", fill: "gold" }),
      /* @__PURE__ */ e("path", { d: "M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z", fill: "#FFAF00" }),
      /* @__PURE__ */ e("path", { d: "M3.428 10.258h17.144v3.428H3.428v-3.428z", fill: "#FF8205" }),
      /* @__PURE__ */ e("path", { d: "M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z", fill: "#FA500F" }),
      /* @__PURE__ */ e("path", { d: "M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z", fill: "#E10500" })
    ] })
  },
  xai: {
    name: "xAI",
    article: "an",
    console: "console.x.ai",
    placeholder: "xai-…",
    prefix: "xai-",
    pattern: /^xai-[A-Za-z0-9]{40,}$/,
    rule: "xAI keys start with xai-",
    displayPrefix: () => "xai-",
    Mark: () => /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", fillRule: "evenodd", role: "img", "aria-label": "xAI", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M6.469 8.776L16.512 23h-4.464L2.005 8.776H6.47zm-.004 7.9l2.233 3.164L6.467 23H2l4.465-6.324zM22 2.582V23h-3.659V7.764L22 2.582zM22 1l-9.952 14.095-2.233-3.163L17.533 1H22z" }) })
  }
}, se = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function Gt() {
  const t = xe();
  return /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("path", { d: se, fill: "#3186FF" }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${t}0)` }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${t}1)` }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${t}2)` }),
    /* @__PURE__ */ l("defs", { children: [
      /* @__PURE__ */ l("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${t}0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ l("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${t}1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ l("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${t}2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ e("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const Kt = ["anthropic", "openai", "google", "mistral", "xai"];
function Wt(t, o) {
  const p = R[t], h = o.trim();
  return h ? p.pattern.test(h) ? "ok" : p.prefix && !h.startsWith(p.prefix) && !p.prefix.startsWith(h) || p.maxLength !== void 0 && h.length > p.maxLength || p.forbidden?.test(h) ? "bad" : "incomplete" : "empty";
}
function Ce(t) {
  return t.value ? t.value.slice(-4) : t.last4 ?? "";
}
function Zt(t) {
  return `${R[t.provider].displayPrefix(t.value)}••••${Ce(t)}`;
}
const qt = (t) => t instanceof Date ? t.getTime() : typeof t == "string" ? Date.parse(t) : t;
function fe(t, o) {
  const p = Math.max(0, o - qt(t)), h = Math.floor(p / 6e4);
  if (h < 1) return "just now";
  if (h < 60) return `${h} min ago`;
  const y = Math.floor(h / 60);
  if (y < 24) return `${y} h ago`;
  const z = Math.floor(y / 24);
  return z === 1 ? "yesterday" : `${z} days ago`;
}
const Jt = 750, Qt = (t, o) => t instanceof Error && t.message ? t.message : o;
function Xt({ provider: t, mode: o, stored: p, onTest: h, onSave: y, onCancel: z, onSaved: T, sampleKey: f }) {
  const i = R[t], v = xe(), g = N(null), [k, x] = I(""), [c, u] = I({ name: "edit", submitted: !1 }), M = N(null), C = N(0), [j] = I(() => o === "rotate" && p ? Zt(p) : null);
  _e(() => {
    g.current?.focus({ preventScroll: !0 });
  }, []), ge(
    () => () => {
      M.current?.abort(), clearTimeout(C.current);
    },
    []
  );
  const O = Wt(t, k), w = c.name !== "edit", V = async (_) => {
    if (_?.preventDefault(), w) return;
    if (O !== "ok") {
      u({ name: "edit", submitted: !0 });
      return;
    }
    const U = k.trim();
    u({ name: "testing" });
    const H = new AbortController();
    M.current = H;
    const Q = (G) => {
      u({ name: "edit", submitted: !0, error: G }), requestAnimationFrame(() => g.current?.focus());
    };
    let P;
    try {
      P = await h({ provider: t, key: U, signal: H.signal });
    } catch {
      if (H.signal.aborted) return;
      P = { ok: !1, error: "The test could not reach the provider" };
    }
    if (!H.signal.aborted) {
      if (!P.ok) return Q(P.error);
      u({ name: "saving", detail: P.detail });
      try {
        await y(U);
      } catch (G) {
        H.signal.aborted || Q(Qt(G, "The key could not be saved"));
        return;
      }
      H.signal.aborted || (u({ name: "connected", detail: P.detail }), C.current = window.setTimeout(() => T(U), Jt));
    }
  }, F = (_) => {
    Pe(_) || _.key === "Escape" && (_.preventDefault(), _.stopPropagation(), M.current?.abort(), z());
  }, D = j !== null ? { id: "idle", tone: "muted", text: /* @__PURE__ */ l(be, { children: [
    "Replaces ",
    /* @__PURE__ */ e("span", { className: n.mono, children: j }),
    " once the new key connects"
  ] }) } : { id: "idle", tone: "muted", text: `Create one at ${i.console}` }, A = (_) => ({ id: `bad:${_}`, tone: "bad", icon: "bad", text: _ });
  let m;
  c.name === "testing" ? m = { id: "testing", tone: "muted", icon: "spin", text: "Testing connection", shimmer: !0 } : c.name === "saving" ? m = { id: "saving", tone: "muted", icon: "spin", text: "Saving key", shimmer: !0 } : c.name === "connected" ? m = { id: "connected", tone: "ok", icon: "connected", text: `Connected${c.detail ? ` · ${c.detail}` : ""}` } : c.error && O !== "empty" ? m = A(c.error) : O === "ok" ? m = { id: "ok", tone: "ok", icon: "check", text: "Format looks right" } : O === "bad" ? m = A(i.rule) : c.submitted ? O === "empty" ? m = A(`Paste ${i.article} ${i.name} key first`) : m = A(`That ${i.name} key looks incomplete`) : m = D;
  const B = o === "add" ? "Save key" : "Rotate";
  return /* @__PURE__ */ l("form", { className: n.form, noValidate: !0, "data-phase": c.name, onSubmit: V, onKeyDown: F, children: [
    /* @__PURE__ */ e("div", { className: n.inputCell, children: /* @__PURE__ */ e(
      Ve,
      {
        ref: g,
        label: o === "add" ? `${i.name} API key` : `New ${i.name} key`,
        hideLabel: !0,
        size: "sm",
        placeholder: i.placeholder,
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "off",
        spellCheck: !1,
        "aria-describedby": v,
        "aria-invalid": m.tone === "bad" || void 0,
        readOnly: w,
        value: k,
        onChange: (_) => {
          x(_.target.value), c.name === "edit" && c.error && u({ name: "edit", submitted: c.submitted });
        }
      }
    ) }),
    /* @__PURE__ */ e(
      J,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: n.cancel,
        onClick: () => {
          M.current?.abort(), z();
        },
        children: "Cancel"
      }
    ),
    /* @__PURE__ */ e(J, { type: "submit", size: "sm", className: n.save, loading: c.name === "testing" || c.name === "saving", children: c.name === "connected" ? /* @__PURE__ */ l(be, { children: [
      /* @__PURE__ */ e(ve, {}),
      o === "add" ? "Saved" : "Rotated"
    ] }) : B }),
    /* @__PURE__ */ e("p", { id: v, className: n.help, "data-tone": m.tone, "aria-live": "polite", children: /* @__PURE__ */ e(q, { id: m.id, children: /* @__PURE__ */ l("span", { className: n.helpInner, children: [
      m.icon === "spin" ? /* @__PURE__ */ e("span", { className: n.spinner, "aria-hidden": "true" }) : m.icon === "check" ? /* @__PURE__ */ e(ve, { className: n.helpOk }) : m.icon === "connected" ? /* @__PURE__ */ e($e, { className: n.helpOk }) : m.icon === "bad" ? /* @__PURE__ */ e(Ne, {}) : null,
      /* @__PURE__ */ e("span", { className: n.helpText, children: m.shimmer ? /* @__PURE__ */ e("span", { className: n.shimmer, children: m.text }) : m.text })
    ] }) }) }),
    f ? /* @__PURE__ */ e(
      J,
      {
        type: "button",
        variant: "ghost",
        size: "xs",
        className: n.sample,
        disabled: w,
        onClick: () => {
          x(f()), u({ name: "edit", submitted: !1 }), g.current?.focus();
        },
        children: "Use sample key"
      }
    ) : null
  ] });
}
const Yt = 1450, ea = 3e4, ee = (...t) => t.filter(Boolean).join(" ");
function ha({
  keys: t,
  defaultKeys: o,
  onKeysChange: p,
  providers: h = Kt,
  onTest: y,
  onSave: z,
  onRemove: T,
  onCopy: f,
  sampleKey: i,
  revealDuration: v = 5e3,
  undoDuration: g = 5e3,
  loading: k = !1,
  title: x = "Provider keys",
  description: c,
  footer: u,
  className: M
}) {
  const C = xe(), j = N(null), [O, w] = I(() => o ?? []), V = t ?? O, F = N(V);
  F.current = V;
  const [D, A] = I(() => Date.now()), [m, B] = I(""), [_, U] = I({}), [H, Q] = I(null), [P, G] = I({}), [oe, re] = I({}), [E, te] = I(null), K = N(/* @__PURE__ */ new Map()), ie = N(/* @__PURE__ */ new Set()), le = N(null), Ae = N(0), ae = N(/* @__PURE__ */ new Map()), S = B, ce = (a, s, r) => {
    clearTimeout(K.current.get(a)), K.current.set(a, window.setTimeout(() => {
      K.current.delete(a), r();
    }, s));
  }, de = (a) => {
    F.current = a, t === void 0 && w(a), p?.(a);
  }, he = (a) => {
    const s = F.current, r = s.findIndex((d) => d.provider === a.provider);
    de(r < 0 ? [...s, a] : s.map((d, b) => b === r ? a : d));
  }, X = (a) => le.current = a;
  ge(() => {
    const a = setInterval(() => A(Date.now()), ea), s = K.current, r = ie.current, d = ae.current;
    return () => {
      clearInterval(a);
      for (const b of s.values()) clearTimeout(b);
      for (const b of r) b.abort();
      for (const b of [...d.values()]) b(!0);
    };
  }, []), _e(() => {
    const a = le.current;
    a && (le.current = null, j.current?.querySelector(`${a}:not([inert] *)`)?.focus());
  });
  const ue = new Map(V.map((a) => [a.provider, a])), Ie = (a) => {
    const s = ue.get(a);
    return !!s && s.status !== "unset";
  }, Te = (a) => {
    const s = R[a].name;
    if (_[a]) {
      U(({ [a]: r, ...d }) => d), clearTimeout(K.current.get(`reveal:${a}`)), S(`${s} key hidden.`);
      return;
    }
    U((r) => ({ ...r, [a]: !0 })), S(`${s} key shown for ${Math.round(v / 1e3)} seconds.`), ce(`reveal:${a}`, v, () => U(({ [a]: r, ...d }) => d));
  }, Re = (a) => {
    const s = ue.get(a)?.value;
    s && (navigator.clipboard?.writeText(s).catch(() => {
    }), Q(a), S(`${R[a].name} key copied to the clipboard`), f?.(a), ce("copied", Yt, () => Q(null)));
  }, Fe = async (a) => {
    if (P[a]) return;
    const s = R[a].name;
    G(($) => ({ ...$, [a]: !0 })), S(`Testing the ${s} key.`);
    const r = new AbortController();
    ie.current.add(r);
    let d;
    try {
      d = await y({ provider: a, signal: r.signal });
    } catch {
      if (r.signal.aborted) return;
      d = { ok: !1, error: "The test could not reach the provider" };
    } finally {
      ie.current.delete(r);
    }
    const b = Date.now();
    A(b), G(({ [a]: $, ...Z }) => Z);
    const W = F.current.find(($) => $.provider === a);
    W && (d.ok ? (he({ ...W, status: "connected", lastUsedAt: b, checkedAt: b, error: void 0 }), S(`${s} connected.${d.detail ? ` ${d.detail}.` : ""}`)) : (he({ ...W, status: "invalid", checkedAt: b, error: d.error }), S(`${s} rejected the key: ${d.error}.`)));
  }, Se = (a) => {
    const s = F.current, r = s.findIndex(($) => $.provider === a);
    if (r < 0) return;
    const d = Date.now();
    A(d), re(($) => ({ ...$, [a]: { previous: s[r], index: r, at: d } })), U(({ [a]: $, ...Z }) => Z), E?.provider === a && te(null), de(s.filter(($, Z) => Z !== r)), S(`${R[a].name} key removed. Undo is available for ${Math.round(g / 1e3)} seconds.`), X(`[data-undo="${a}"]`);
    const b = { previous: s[r], index: r }, W = ($) => {
      ae.current.delete(a), $ || (re(({ [a]: Z, ...Be }) => Be), document.activeElement?.matches(`[data-undo="${a}"]`) && X(`[data-add="${a}"]`)), Promise.resolve().then(() => T(a)).catch(() => {
        $ || (ke(a, b), S(`The ${R[a].name} key could not be removed. It is back in the list.`));
      });
    };
    ae.current.set(a, W), ce(`undo:${a}`, g, () => W(!1));
  }, ke = (a, s) => {
    const r = F.current.filter((d) => d.provider !== a);
    de([...r.slice(0, s.index), s.previous, ...r.slice(s.index)]), A(Date.now());
  }, Le = (a) => {
    const s = oe[a];
    s && (clearTimeout(K.current.get(`undo:${a}`)), ae.current.delete(a), re(({ [a]: r, ...d }) => d), ke(a, s), S(`${R[a].name} key restored.`), X(`[data-remove="${a}"]`));
  }, ye = (a, s, r) => {
    if (E?.provider === a && E.from === r) return ze();
    te({ provider: a, mode: s, from: r, session: ++Ae.current });
  }, ze = (a) => {
    if (!E) return;
    const { provider: s, mode: r, from: d } = E;
    te(null), X(d === "header" ? "header button" : r === "add" ? `[data-add="${s}"]` : `[data-rotate="${s}"]`);
  }, Oe = (a, s, r) => {
    const d = Date.now();
    A(d), he({ provider: a, status: "connected", value: s, lastUsedAt: void 0, checkedAt: d }), S(`${R[a].name} key ${r === "add" ? "added" : "rotated"} and connected.`), te(null), X(`[data-rotate="${a}"]`);
  }, me = h.find((a) => !Ie(a) && !oe[a]);
  return /* @__PURE__ */ l("section", { ref: j, className: ee(n.root, M), "aria-labelledby": C, children: [
    /* @__PURE__ */ l("header", { className: n.header, children: [
      /* @__PURE__ */ l("div", { className: n.heading, children: [
        /* @__PURE__ */ e("h3", { id: C, className: n.title, children: x }),
        c ? /* @__PURE__ */ e("p", { className: n.description, children: c }) : null
      ] }),
      /* @__PURE__ */ l(
        J,
        {
          type: "button",
          variant: "secondary",
          size: "sm",
          className: n.headerButton,
          disabled: k || !me,
          "aria-expanded": E?.from === "header" ? !0 : void 0,
          onClick: () => me && ye(me, "add", "header"),
          children: [
            /* @__PURE__ */ e(we, {}),
            "Add key"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("ul", { className: n.list, "aria-label": "API keys by provider", "aria-busy": k || void 0, children: h.map(
      (a) => k ? /* @__PURE__ */ e(aa, {}, a) : /* @__PURE__ */ e(
        ta,
        {
          provider: a,
          entry: ue.get(a),
          now: D,
          revealed: !!_[a],
          copied: H === a,
          testing: !!P[a],
          removal: oe[a],
          editing: E?.provider === a ? E : null,
          revealDuration: v,
          actions: { reveal: Te, copy: Re, retest: Fe, remove: Se, undo: Le, openForm: ye },
          form: {
            onTest: y,
            onSave: z,
            sampleKey: i,
            onCancel: () => ze(),
            onSaved: Oe
          }
        },
        a
      )
    ) }),
    u == null ? null : /* @__PURE__ */ e("div", { className: n.footer, children: u }),
    /* @__PURE__ */ e("span", { className: n.srOnly, role: "status", "aria-live": "polite", children: m })
  ] });
}
function ta({ provider: t, entry: o, now: p, revealed: h, copied: y, testing: z, removal: T, editing: f, revealDuration: i, actions: v, form: g }) {
  const k = R[t], x = o?.status ?? "unset", c = x !== "unset", u = k.name, M = Math.round(i / 1e3), C = N(f);
  f && (C.current = f);
  const j = c ? h && o?.value ? /* @__PURE__ */ e("span", { className: ee(n.mono, n.revealed), children: o.value }) : /* @__PURE__ */ l("span", { className: n.mono, children: [
    /* @__PURE__ */ e("span", { className: n.prefix, children: k.displayPrefix(o?.value) }),
    /* @__PURE__ */ e("span", { className: n.dots, children: "••••" }),
    /* @__PURE__ */ e("span", { children: o ? Ce(o) : "" })
  ] }) : /* @__PURE__ */ l("span", { className: n.hint, children: [
    "Get one at ",
    k.console
  ] }), O = c ? h ? "revealed" : `masked:${o?.value ?? o?.last4}` : "hint", w = z ? "testing" : x, V = /* @__PURE__ */ l("span", { className: n.statusInner, children: [
    w === "testing" ? /* @__PURE__ */ e("span", { className: n.spinner, "aria-hidden": "true" }) : w === "connected" ? /* @__PURE__ */ e($e, { className: n.ok }) : w === "invalid" ? /* @__PURE__ */ e(Ne, { className: n.bad }) : /* @__PURE__ */ e(He, { className: n.idle }),
    /* @__PURE__ */ e("span", { children: { testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[w] })
  ] }), F = `${u}: ${{ testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[w]}. ${x === "invalid" ? `${o?.error ?? "The key was rejected"}. Test again` : "Test connection"}`, D = T ? `Removed ${fe(T.at, p)}` : x === "connected" ? o?.lastUsedAt !== void 0 ? `Used ${fe(o.lastUsedAt, p)}` : "Not used yet" : x === "invalid" && o?.checkedAt !== void 0 ? `Rejected ${fe(o.checkedAt, p)}` : "", A = c ? "icons" : T ? "undo" : "add", m = c ? /* @__PURE__ */ l("span", { className: n.iconRow, children: [
    /* @__PURE__ */ l("span", { className: n.revealCell, children: [
      /* @__PURE__ */ e(Y, { content: h ? "Hide key" : `Reveal for ${M} seconds`, children: /* @__PURE__ */ e(
        ne,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          "data-reveal": t,
          "aria-pressed": h,
          "aria-label": h ? `Hide the ${u} key` : `Reveal the ${u} key for ${M} seconds`,
          disabled: !o?.value,
          onClick: () => v.reveal(t),
          children: h ? /* @__PURE__ */ e(je, {}) : /* @__PURE__ */ e(Ee, {})
        }
      ) }),
      h && /* @__PURE__ */ e("svg", { className: n.countdown, viewBox: "0 0 32 32", "aria-hidden": "true", style: { "--reveal-ms": `${i}ms` }, children: /* @__PURE__ */ e("circle", { cx: "16", cy: "16", r: "15", pathLength: "100" }) })
    ] }),
    /* @__PURE__ */ e(Y, { content: y ? "Copied" : "Copy key", closeOnClick: !1, children: /* @__PURE__ */ e(
      ne,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: ee(y && n.copied),
        "aria-label": `Copy the ${u} key`,
        disabled: !o?.value,
        onClick: () => v.copy(t),
        children: y ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(De, {})
      }
    ) }),
    /* @__PURE__ */ e(Y, { content: x === "invalid" ? "Replace key" : "Rotate key", children: /* @__PURE__ */ e(
      ne,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        "data-rotate": t,
        "aria-expanded": !!f,
        "aria-label": `${x === "invalid" ? "Replace" : "Rotate"} the ${u} key`,
        onClick: () => v.openForm(t, "rotate", "row"),
        children: /* @__PURE__ */ e(Ge, {})
      }
    ) }),
    /* @__PURE__ */ e(Y, { content: "Remove key", children: /* @__PURE__ */ e(
      ne,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: n.danger,
        "data-remove": t,
        "aria-label": `Remove the ${u} key`,
        onClick: () => v.remove(t),
        children: /* @__PURE__ */ e(Ke, {})
      }
    ) })
  ] }) : T ? /* @__PURE__ */ e(J, { type: "button", variant: "secondary", size: "sm", className: n.pill, "data-undo": t, "aria-label": `Undo removing the ${u} key`, onClick: () => v.undo(t), children: "Undo" }) : /* @__PURE__ */ l(
    J,
    {
      type: "button",
      variant: "secondary",
      size: "sm",
      className: n.pill,
      "data-add": t,
      "aria-expanded": !!f,
      "aria-label": `Add ${k.article} ${u} key`,
      onClick: () => v.openForm(t, "add", "row"),
      children: [
        /* @__PURE__ */ e(we, {}),
        "Add key"
      ]
    }
  ), B = C.current;
  return /* @__PURE__ */ l("li", { className: n.row, "data-state": z ? "testing" : x, "data-editing": f ? "" : void 0, children: [
    /* @__PURE__ */ e("span", { className: n.mark, children: /* @__PURE__ */ e(k.Mark, {}) }),
    /* @__PURE__ */ e("span", { className: n.name, children: u }),
    /* @__PURE__ */ e("span", { className: n.key, children: /* @__PURE__ */ e(q, { id: O, children: j }) }),
    /* @__PURE__ */ e("span", { className: n.status, children: c ? /* @__PURE__ */ e(Y, { content: x === "invalid" ? `${o?.error ?? "The key was rejected"}. Test again` : "Test connection", children: /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ee(n.statusChip, n.statusButton),
        "data-status": t,
        "data-testing": z || void 0,
        "aria-label": F,
        onClick: () => v.retest(t),
        children: /* @__PURE__ */ e(q, { id: w, children: V })
      }
    ) }) : /* @__PURE__ */ e("span", { className: n.statusChip, children: /* @__PURE__ */ e(q, { id: w, children: V }) }) }),
    /* @__PURE__ */ e("span", { className: n.meta, children: /* @__PURE__ */ e(q, { id: D, children: /* @__PURE__ */ e("span", { className: n.metaText, children: D }) }) }),
    /* @__PURE__ */ e("span", { className: n.actions, children: /* @__PURE__ */ e(q, { id: A, className: n.actionSwap, children: m }) }),
    /* @__PURE__ */ e(Dt, { open: !!f, className: n.formWrap, children: B && /* @__PURE__ */ e(
      Xt,
      {
        provider: t,
        mode: B.mode,
        stored: o,
        onTest: g.onTest,
        onSave: (_) => g.onSave(t, _, B.mode),
        sampleKey: g.sampleKey && (() => g.sampleKey(t)),
        onCancel: g.onCancel,
        onSaved: (_) => g.onSaved(t, _, B.mode)
      },
      B.session
    ) })
  ] });
}
function aa() {
  return /* @__PURE__ */ l("li", { className: n.row, "data-state": "loading", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("span", { className: ee(n.mark, n.skeleton) }),
    /* @__PURE__ */ e("span", { className: n.name, children: /* @__PURE__ */ e("span", { className: n.skeleton, style: { width: 84, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: n.key, children: /* @__PURE__ */ e("span", { className: n.skeleton, style: { width: 120, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: n.status, children: /* @__PURE__ */ e("span", { className: n.skeleton, style: { width: 72, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: n.meta, children: /* @__PURE__ */ e("span", { className: n.skeleton, style: { width: 64, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: n.actions, children: /* @__PURE__ */ e("span", { className: n.skeleton, style: { width: 126, height: "var(--pui-control-height-sm)", borderRadius: "var(--pui-radius-control)" } }) })
  ] });
}
export {
  ha as ProviderKeys
};
