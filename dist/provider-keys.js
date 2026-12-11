import "./provider-keys.css";
import { jsxs as l, jsx as e, Fragment as we } from "react/jsx-runtime";
import { useState as I, useRef as M, useLayoutEffect as _e, useEffect as ke, useId as ye } from "react";
import { Button as J, IconButton as ae } from "./button.js";
import { Tooltip as Y } from "./tooltip.js";
import { Input as Be } from "./input.js";
import { S as Pe } from "./chunks/swap-BqmEHyVP.js";
function S({ children: t, className: r }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: r,
      "aria-hidden": "true",
      children: t
    }
  );
}
const $e = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M5 12h14" }),
  /* @__PURE__ */ e("path", { d: "M12 5v14" })
] }), Ne = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Me = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Ve = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10.1 2.182a10 10 0 0 1 3.8 0" }),
  /* @__PURE__ */ e("path", { d: "M13.9 21.818a10 10 0 0 1-3.8 0" }),
  /* @__PURE__ */ e("path", { d: "M17.609 3.721a10 10 0 0 1 2.69 2.7" }),
  /* @__PURE__ */ e("path", { d: "M2.182 13.9a10 10 0 0 1 0-3.8" }),
  /* @__PURE__ */ e("path", { d: "M20.279 17.609a10 10 0 0 1-2.7 2.69" }),
  /* @__PURE__ */ e("path", { d: "M21.818 10.1a10 10 0 0 1 0 3.8" }),
  /* @__PURE__ */ e("path", { d: "M3.721 6.391a10 10 0 0 1 2.7-2.69" }),
  /* @__PURE__ */ e("path", { d: "M6.391 20.279a10 10 0 0 1-2.69-2.7" })
] }), Ue = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
] }), He = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }),
  /* @__PURE__ */ e("path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }),
  /* @__PURE__ */ e("path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }),
  /* @__PURE__ */ e("path", { d: "m2 2 20 20" })
] }), Ee = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
] }), ve = ({ className: t }) => /* @__PURE__ */ e(S, { className: t, children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), je = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }),
  /* @__PURE__ */ e("path", { d: "M21 3v5h-5" }),
  /* @__PURE__ */ e("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }),
  /* @__PURE__ */ e("path", { d: "M8 16H3v5" })
] }), De = ({ className: t }) => /* @__PURE__ */ l(S, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10 11v6" }),
  /* @__PURE__ */ e("path", { d: "M14 11v6" }),
  /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
  /* @__PURE__ */ e("path", { d: "M3 6h18" }),
  /* @__PURE__ */ e("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), Ge = "_root_frnqu_1", Ke = "_header_frnqu_48", We = "_heading_frnqu_56", Ze = "_title_frnqu_61", Je = "_description_frnqu_70", Qe = "_headerButton_frnqu_78", Xe = "_list_frnqu_89", Ye = "_row_frnqu_97", et = "_mark_frnqu_109", tt = "_name_frnqu_123", nt = "_key_frnqu_135", at = "_status_frnqu_146", st = "_meta_frnqu_154", rt = "_actions_frnqu_167", ot = "_formWrap_frnqu_175", it = "_mono_frnqu_223", lt = "_prefix_frnqu_234", ct = "_dots_frnqu_235", dt = "_revealed_frnqu_243", ut = "_hint_frnqu_247", ht = "_metaText_frnqu_248", mt = "_statusChip_frnqu_260", pt = "_statusButton_frnqu_280", ft = "_statusInner_frnqu_291", vt = "_spinner_frnqu_305", _t = "_ok_frnqu_309", kt = "_bad_frnqu_313", yt = "_idle_frnqu_317", gt = "_swap_frnqu_322", xt = "_swapItem_frnqu_328", bt = "_actionSwap_frnqu_365", wt = "_iconRow_frnqu_370", $t = "_copied_frnqu_389", Nt = "_revealCell_frnqu_395", Mt = "_countdown_frnqu_401", Ct = "_pill_frnqu_426", qt = "_danger_frnqu_439", At = "_footer_frnqu_450", It = "_srOnly_frnqu_469", zt = "_collapse_frnqu_502", Tt = "_form_frnqu_175", Rt = "_inputCell_frnqu_535", Ft = "_cancel_frnqu_550", St = "_save_frnqu_554", Lt = "_sample_frnqu_559", Ot = "_help_frnqu_571", Bt = "_helpInner_frnqu_590", Pt = "_helpOk_frnqu_604", Vt = "_helpText_frnqu_608", Ut = "_shimmer_frnqu_620", Ht = "_skeleton_frnqu_642", a = {
  root: Ge,
  header: Ke,
  heading: We,
  title: Ze,
  description: Je,
  headerButton: Qe,
  list: Xe,
  row: Ye,
  mark: et,
  name: tt,
  key: nt,
  status: at,
  meta: st,
  actions: rt,
  formWrap: ot,
  mono: it,
  prefix: lt,
  dots: ct,
  revealed: dt,
  hint: ut,
  metaText: ht,
  statusChip: mt,
  statusButton: pt,
  statusInner: ft,
  spinner: vt,
  ok: _t,
  bad: kt,
  idle: yt,
  swap: gt,
  swapItem: xt,
  actionSwap: bt,
  iconRow: wt,
  copied: $t,
  revealCell: Nt,
  countdown: Mt,
  pill: Ct,
  danger: qt,
  footer: At,
  srOnly: It,
  collapse: zt,
  form: Tt,
  inputCell: Rt,
  cancel: Ft,
  save: St,
  sample: Lt,
  help: Ot,
  helpInner: Bt,
  helpOk: Pt,
  helpText: Vt,
  shimmer: Ut,
  skeleton: Ht
}, Ce = (...t) => t.filter(Boolean).join(" ");
function Z({ id: t, children: r, className: p }) {
  return /* @__PURE__ */ e(Pe, { swapKey: t, reduced: !1, className: Ce(a.swap, p), itemClassName: a.swapItem, children: r });
}
const pe = 18;
function Et({ open: t, children: r, className: p }) {
  const [u, x] = I(t), b = M(null), z = M({ x: 0, v: 0, raf: 0 });
  return t && !u && x(!0), _e(() => {
    const f = b.current;
    if (!f) return;
    const i = z.current, v = t ? f.scrollHeight : 0;
    t && !i.raf && i.x === 0 && (f.style.height = "0px"), f.dataset.state = t ? "open" : "closed";
    let _ = performance.now();
    cancelAnimationFrame(i.raf);
    const g = (k) => {
      const c = Math.min(0.064, (k - _) / 1e3);
      _ = k;
      const h = i.x - v, C = Math.exp(-pe * c), q = i.v + pe * h;
      if (i.x = v + (h + q * c) * C, i.v = (q - pe * (h + q * c)) * C, Math.abs(i.x - v) < 0.3 && Math.abs(i.v) < 3) {
        i.x = v, i.v = 0, i.raf = 0, f.style.height = t ? "auto" : "0px", t || x(!1);
        return;
      }
      f.style.height = `${i.x}px`, i.raf = requestAnimationFrame(g);
    };
    return t || (i.x = f.getBoundingClientRect().height), i.raf = requestAnimationFrame(g), () => {
      cancelAnimationFrame(i.raf), i.raf = 0;
    };
  }, [t, u]), ke(() => () => cancelAnimationFrame(z.current.raf), []), u ? /* @__PURE__ */ e("div", { ref: b, className: Ce(a.collapse, p), "data-state": t ? "open" : "closed", inert: !t, children: r }) : null;
}
const T = {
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
    Mark: jt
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
function jt() {
  const t = ye();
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
const Dt = ["anthropic", "openai", "google", "mistral", "xai"];
function Gt(t, r) {
  const p = T[t], u = r.trim();
  return u ? p.pattern.test(u) ? "ok" : p.prefix && !u.startsWith(p.prefix) && !p.prefix.startsWith(u) || p.maxLength !== void 0 && u.length > p.maxLength || p.forbidden?.test(u) ? "bad" : "incomplete" : "empty";
}
function qe(t) {
  return t.value ? t.value.slice(-4) : t.last4 ?? "";
}
function Kt(t) {
  return `${T[t.provider].displayPrefix(t.value)}••••${qe(t)}`;
}
const Wt = (t) => t instanceof Date ? t.getTime() : typeof t == "string" ? Date.parse(t) : t;
function fe(t, r) {
  const p = Math.max(0, r - Wt(t)), u = Math.floor(p / 6e4);
  if (u < 1) return "just now";
  if (u < 60) return `${u} min ago`;
  const x = Math.floor(u / 60);
  if (x < 24) return `${x} h ago`;
  const b = Math.floor(x / 24);
  return b === 1 ? "yesterday" : `${b} days ago`;
}
const Zt = 750, Jt = (t, r) => t instanceof Error && t.message ? t.message : r;
function Qt({ provider: t, mode: r, stored: p, onTest: u, onSave: x, onCancel: b, onSaved: z, sampleKey: f }) {
  const i = T[t], v = ye(), _ = M(null), [g, k] = I(""), [c, h] = I({ name: "edit", submitted: !1 }), C = M(null), q = M(0), [E] = I(() => r === "rotate" && p ? Kt(p) : null);
  _e(() => {
    _.current?.focus({ preventScroll: !0 });
  }, []), ke(
    () => () => {
      C.current?.abort(), clearTimeout(q.current);
    },
    []
  );
  const L = Gt(t, g), $ = c.name !== "edit", P = async (y) => {
    if (y?.preventDefault(), $) return;
    if (L !== "ok") {
      h({ name: "edit", submitted: !0 });
      return;
    }
    const V = g.trim();
    h({ name: "testing" });
    const U = new AbortController();
    C.current = U;
    const Q = (D) => {
      h({ name: "edit", submitted: !0, error: D }), requestAnimationFrame(() => _.current?.focus());
    };
    let B;
    try {
      B = await u({ provider: t, key: V, signal: U.signal });
    } catch {
      if (U.signal.aborted) return;
      B = { ok: !1, error: "The test could not reach the provider" };
    }
    if (!U.signal.aborted) {
      if (!B.ok) return Q(B.error);
      h({ name: "saving", detail: B.detail });
      try {
        await x(V);
      } catch (D) {
        U.signal.aborted || Q(Jt(D, "The key could not be saved"));
        return;
      }
      U.signal.aborted || (h({ name: "connected", detail: B.detail }), q.current = window.setTimeout(() => z(V), Zt));
    }
  }, R = (y) => {
    y.key === "Escape" && (y.preventDefault(), y.stopPropagation(), C.current?.abort(), b());
  }, j = E !== null ? { id: "idle", tone: "muted", text: /* @__PURE__ */ l(we, { children: [
    "Replaces ",
    /* @__PURE__ */ e("span", { className: a.mono, children: E }),
    " once the new key connects"
  ] }) } : { id: "idle", tone: "muted", text: `Create one at ${i.console}` }, A = (y) => ({ id: `bad:${y}`, tone: "bad", icon: "bad", text: y });
  let m;
  c.name === "testing" ? m = { id: "testing", tone: "muted", icon: "spin", text: "Testing connection", shimmer: !0 } : c.name === "saving" ? m = { id: "saving", tone: "muted", icon: "spin", text: "Saving key", shimmer: !0 } : c.name === "connected" ? m = { id: "connected", tone: "ok", icon: "connected", text: `Connected${c.detail ? ` · ${c.detail}` : ""}` } : c.error && L !== "empty" ? m = A(c.error) : L === "ok" ? m = { id: "ok", tone: "ok", icon: "check", text: "Format looks right" } : L === "bad" ? m = A(i.rule) : c.submitted ? L === "empty" ? m = A(`Paste ${i.article} ${i.name} key first`) : m = A(`That ${i.name} key looks incomplete`) : m = j;
  const O = r === "add" ? "Save key" : "Rotate";
  return /* @__PURE__ */ l("form", { className: a.form, noValidate: !0, "data-phase": c.name, onSubmit: P, onKeyDown: R, children: [
    /* @__PURE__ */ e("div", { className: a.inputCell, children: /* @__PURE__ */ e(
      Be,
      {
        ref: _,
        label: r === "add" ? `${i.name} API key` : `New ${i.name} key`,
        hideLabel: !0,
        size: "sm",
        placeholder: i.placeholder,
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "off",
        spellCheck: !1,
        "aria-describedby": v,
        "aria-invalid": m.tone === "bad" || void 0,
        readOnly: $,
        value: g,
        onChange: (y) => {
          k(y.target.value), c.name === "edit" && c.error && h({ name: "edit", submitted: c.submitted });
        }
      }
    ) }),
    /* @__PURE__ */ e(
      J,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: a.cancel,
        onClick: () => {
          C.current?.abort(), b();
        },
        children: "Cancel"
      }
    ),
    /* @__PURE__ */ e(J, { type: "submit", size: "sm", className: a.save, loading: c.name === "testing" || c.name === "saving", children: c.name === "connected" ? /* @__PURE__ */ l(we, { children: [
      /* @__PURE__ */ e(ve, {}),
      r === "add" ? "Saved" : "Rotated"
    ] }) : O }),
    /* @__PURE__ */ e("p", { id: v, className: a.help, "data-tone": m.tone, "aria-live": "polite", children: /* @__PURE__ */ e(Z, { id: m.id, children: /* @__PURE__ */ l("span", { className: a.helpInner, children: [
      m.icon === "spin" ? /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }) : m.icon === "check" ? /* @__PURE__ */ e(ve, { className: a.helpOk }) : m.icon === "connected" ? /* @__PURE__ */ e(Ne, { className: a.helpOk }) : m.icon === "bad" ? /* @__PURE__ */ e(Me, {}) : null,
      /* @__PURE__ */ e("span", { className: a.helpText, children: m.shimmer ? /* @__PURE__ */ e("span", { className: a.shimmer, children: m.text }) : m.text })
    ] }) }) }),
    f ? /* @__PURE__ */ e(
      J,
      {
        type: "button",
        variant: "ghost",
        size: "xs",
        className: a.sample,
        disabled: $,
        onClick: () => {
          k(f()), h({ name: "edit", submitted: !1 }), _.current?.focus();
        },
        children: "Use sample key"
      }
    ) : null
  ] });
}
const Xt = 1450, Yt = 3e4, ee = (...t) => t.filter(Boolean).join(" ");
function cn({
  keys: t,
  defaultKeys: r,
  onKeysChange: p,
  providers: u = Dt,
  onTest: x,
  onSave: b,
  onRemove: z,
  onCopy: f,
  sampleKey: i,
  revealDuration: v = 5e3,
  undoDuration: _ = 5e3,
  loading: g = !1,
  title: k = "Provider keys",
  description: c,
  footer: h,
  className: C
}) {
  const q = ye(), E = M(null), [L, $] = I(() => r ?? []), P = t ?? L, R = M(P);
  R.current = P;
  const [j, A] = I(() => Date.now()), [m, O] = I(""), [y, V] = I({}), [U, Q] = I(null), [B, D] = I({}), [re, oe] = I({}), [H, te] = I(null), G = M(/* @__PURE__ */ new Map()), ie = M(/* @__PURE__ */ new Set()), le = M(null), Ae = M(0), ne = M(/* @__PURE__ */ new Map()), F = O, ce = (n, s, o) => {
    clearTimeout(G.current.get(n)), G.current.set(n, window.setTimeout(() => {
      G.current.delete(n), o();
    }, s));
  }, de = (n) => {
    R.current = n, t === void 0 && $(n), p?.(n);
  }, ue = (n) => {
    const s = R.current, o = s.findIndex((d) => d.provider === n.provider);
    de(o < 0 ? [...s, n] : s.map((d, w) => w === o ? n : d));
  }, X = (n) => le.current = n;
  ke(() => {
    const n = setInterval(() => A(Date.now()), Yt), s = G.current, o = ie.current, d = ne.current;
    return () => {
      clearInterval(n);
      for (const w of s.values()) clearTimeout(w);
      for (const w of o) w.abort();
      for (const w of [...d.values()]) w(!0);
    };
  }, []), _e(() => {
    const n = le.current;
    n && (le.current = null, E.current?.querySelector(`${n}:not([inert] *)`)?.focus());
  });
  const he = new Map(P.map((n) => [n.provider, n])), Ie = (n) => {
    const s = he.get(n);
    return !!s && s.status !== "unset";
  }, ze = (n) => {
    const s = T[n].name;
    if (y[n]) {
      V(({ [n]: o, ...d }) => d), clearTimeout(G.current.get(`reveal:${n}`)), F(`${s} key hidden.`);
      return;
    }
    V((o) => ({ ...o, [n]: !0 })), F(`${s} key shown for ${Math.round(v / 1e3)} seconds.`), ce(`reveal:${n}`, v, () => V(({ [n]: o, ...d }) => d));
  }, Te = (n) => {
    const s = he.get(n)?.value;
    s && (navigator.clipboard?.writeText(s).catch(() => {
    }), Q(n), F(`${T[n].name} key copied to the clipboard`), f?.(n), ce("copied", Xt, () => Q(null)));
  }, Re = async (n) => {
    if (B[n]) return;
    const s = T[n].name;
    D((N) => ({ ...N, [n]: !0 })), F(`Testing the ${s} key.`);
    const o = new AbortController();
    ie.current.add(o);
    let d;
    try {
      d = await x({ provider: n, signal: o.signal });
    } catch {
      if (o.signal.aborted) return;
      d = { ok: !1, error: "The test could not reach the provider" };
    } finally {
      ie.current.delete(o);
    }
    const w = Date.now();
    A(w), D(({ [n]: N, ...W }) => W);
    const K = R.current.find((N) => N.provider === n);
    K && (d.ok ? (ue({ ...K, status: "connected", lastUsedAt: w, checkedAt: w, error: void 0 }), F(`${s} connected.${d.detail ? ` ${d.detail}.` : ""}`)) : (ue({ ...K, status: "invalid", checkedAt: w, error: d.error }), F(`${s} rejected the key: ${d.error}.`)));
  }, Fe = (n) => {
    const s = R.current, o = s.findIndex((N) => N.provider === n);
    if (o < 0) return;
    const d = Date.now();
    A(d), oe((N) => ({ ...N, [n]: { previous: s[o], index: o, at: d } })), V(({ [n]: N, ...W }) => W), H?.provider === n && te(null), de(s.filter((N, W) => W !== o)), F(`${T[n].name} key removed. Undo is available for ${Math.round(_ / 1e3)} seconds.`), X(`[data-undo="${n}"]`);
    const w = { previous: s[o], index: o }, K = (N) => {
      ne.current.delete(n), N || (oe(({ [n]: W, ...Oe }) => Oe), document.activeElement?.matches(`[data-undo="${n}"]`) && X(`[data-add="${n}"]`)), Promise.resolve().then(() => z(n)).catch(() => {
        N || (ge(n, w), F(`The ${T[n].name} key could not be removed. It is back in the list.`));
      });
    };
    ne.current.set(n, K), ce(`undo:${n}`, _, () => K(!1));
  }, ge = (n, s) => {
    const o = R.current.filter((d) => d.provider !== n);
    de([...o.slice(0, s.index), s.previous, ...o.slice(s.index)]), A(Date.now());
  }, Se = (n) => {
    const s = re[n];
    s && (clearTimeout(G.current.get(`undo:${n}`)), ne.current.delete(n), oe(({ [n]: o, ...d }) => d), ge(n, s), F(`${T[n].name} key restored.`), X(`[data-remove="${n}"]`));
  }, xe = (n, s, o) => {
    if (H?.provider === n && H.from === o) return be();
    te({ provider: n, mode: s, from: o, session: ++Ae.current });
  }, be = (n) => {
    if (!H) return;
    const { provider: s, mode: o, from: d } = H;
    te(null), X(d === "header" ? "header button" : o === "add" ? `[data-add="${s}"]` : `[data-rotate="${s}"]`);
  }, Le = (n, s, o) => {
    const d = Date.now();
    A(d), ue({ provider: n, status: "connected", value: s, lastUsedAt: void 0, checkedAt: d }), F(`${T[n].name} key ${o === "add" ? "added" : "rotated"} and connected.`), te(null), X(`[data-rotate="${n}"]`);
  }, me = u.find((n) => !Ie(n) && !re[n]);
  return /* @__PURE__ */ l("section", { ref: E, className: ee(a.root, C), "aria-labelledby": q, children: [
    /* @__PURE__ */ l("header", { className: a.header, children: [
      /* @__PURE__ */ l("div", { className: a.heading, children: [
        /* @__PURE__ */ e("h3", { id: q, className: a.title, children: k }),
        c ? /* @__PURE__ */ e("p", { className: a.description, children: c }) : null
      ] }),
      /* @__PURE__ */ l(
        J,
        {
          type: "button",
          variant: "secondary",
          size: "sm",
          className: a.headerButton,
          disabled: g || !me,
          "aria-expanded": H?.from === "header" ? !0 : void 0,
          onClick: () => me && xe(me, "add", "header"),
          children: [
            /* @__PURE__ */ e($e, {}),
            "Add key"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("ul", { className: a.list, "aria-label": "API keys by provider", "aria-busy": g || void 0, children: u.map(
      (n) => g ? /* @__PURE__ */ e(tn, {}, n) : /* @__PURE__ */ e(
        en,
        {
          provider: n,
          entry: he.get(n),
          now: j,
          revealed: !!y[n],
          copied: U === n,
          testing: !!B[n],
          removal: re[n],
          editing: H?.provider === n ? H : null,
          revealDuration: v,
          actions: { reveal: ze, copy: Te, retest: Re, remove: Fe, undo: Se, openForm: xe },
          form: {
            onTest: x,
            onSave: b,
            sampleKey: i,
            onCancel: () => be(),
            onSaved: Le
          }
        },
        n
      )
    ) }),
    h == null ? null : /* @__PURE__ */ e("div", { className: a.footer, children: h }),
    /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: m })
  ] });
}
function en({ provider: t, entry: r, now: p, revealed: u, copied: x, testing: b, removal: z, editing: f, revealDuration: i, actions: v, form: _ }) {
  const g = T[t], k = r?.status ?? "unset", c = k !== "unset", h = g.name, C = Math.round(i / 1e3), q = M(f);
  f && (q.current = f);
  const E = c ? u && r?.value ? /* @__PURE__ */ e("span", { className: ee(a.mono, a.revealed), children: r.value }) : /* @__PURE__ */ l("span", { className: a.mono, children: [
    /* @__PURE__ */ e("span", { className: a.prefix, children: g.displayPrefix(r?.value) }),
    /* @__PURE__ */ e("span", { className: a.dots, children: "••••" }),
    /* @__PURE__ */ e("span", { children: r ? qe(r) : "" })
  ] }) : /* @__PURE__ */ l("span", { className: a.hint, children: [
    "Get one at ",
    g.console
  ] }), L = c ? u ? "revealed" : `masked:${r?.value ?? r?.last4}` : "hint", $ = b ? "testing" : k, P = /* @__PURE__ */ l("span", { className: a.statusInner, children: [
    $ === "testing" ? /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }) : $ === "connected" ? /* @__PURE__ */ e(Ne, { className: a.ok }) : $ === "invalid" ? /* @__PURE__ */ e(Me, { className: a.bad }) : /* @__PURE__ */ e(Ve, { className: a.idle }),
    /* @__PURE__ */ e("span", { children: { testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[$] })
  ] }), R = `${h}: ${{ testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[$]}. ${k === "invalid" ? `${r?.error ?? "The key was rejected"}. Test again` : "Test connection"}`, j = z ? `Removed ${fe(z.at, p)}` : k === "connected" ? r?.lastUsedAt !== void 0 ? `Used ${fe(r.lastUsedAt, p)}` : "Not used yet" : k === "invalid" && r?.checkedAt !== void 0 ? `Rejected ${fe(r.checkedAt, p)}` : "", A = c ? "icons" : z ? "undo" : "add", m = c ? /* @__PURE__ */ l("span", { className: a.iconRow, children: [
    /* @__PURE__ */ l("span", { className: a.revealCell, children: [
      /* @__PURE__ */ e(Y, { content: u ? "Hide key" : `Reveal for ${C} seconds`, children: /* @__PURE__ */ e(
        ae,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          "data-reveal": t,
          "aria-pressed": u,
          "aria-label": u ? `Hide the ${h} key` : `Reveal the ${h} key for ${C} seconds`,
          disabled: !r?.value,
          onClick: () => v.reveal(t),
          children: u ? /* @__PURE__ */ e(He, {}) : /* @__PURE__ */ e(Ue, {})
        }
      ) }),
      u && /* @__PURE__ */ e("svg", { className: a.countdown, viewBox: "0 0 32 32", "aria-hidden": "true", style: { "--reveal-ms": `${i}ms` }, children: /* @__PURE__ */ e("circle", { cx: "16", cy: "16", r: "15", pathLength: "100" }) })
    ] }),
    /* @__PURE__ */ e(Y, { content: x ? "Copied" : "Copy key", closeOnClick: !1, children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: ee(x && a.copied),
        "aria-label": `Copy the ${h} key`,
        disabled: !r?.value,
        onClick: () => v.copy(t),
        children: x ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(Ee, {})
      }
    ) }),
    /* @__PURE__ */ e(Y, { content: k === "invalid" ? "Replace key" : "Rotate key", children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        "data-rotate": t,
        "aria-expanded": !!f,
        "aria-label": `${k === "invalid" ? "Replace" : "Rotate"} the ${h} key`,
        onClick: () => v.openForm(t, "rotate", "row"),
        children: /* @__PURE__ */ e(je, {})
      }
    ) }),
    /* @__PURE__ */ e(Y, { content: "Remove key", children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: a.danger,
        "data-remove": t,
        "aria-label": `Remove the ${h} key`,
        onClick: () => v.remove(t),
        children: /* @__PURE__ */ e(De, {})
      }
    ) })
  ] }) : z ? /* @__PURE__ */ e(J, { type: "button", variant: "secondary", size: "sm", className: a.pill, "data-undo": t, "aria-label": `Undo removing the ${h} key`, onClick: () => v.undo(t), children: "Undo" }) : /* @__PURE__ */ l(
    J,
    {
      type: "button",
      variant: "secondary",
      size: "sm",
      className: a.pill,
      "data-add": t,
      "aria-expanded": !!f,
      "aria-label": `Add ${g.article} ${h} key`,
      onClick: () => v.openForm(t, "add", "row"),
      children: [
        /* @__PURE__ */ e($e, {}),
        "Add key"
      ]
    }
  ), O = q.current;
  return /* @__PURE__ */ l("li", { className: a.row, "data-state": b ? "testing" : k, "data-editing": f ? "" : void 0, children: [
    /* @__PURE__ */ e("span", { className: a.mark, children: /* @__PURE__ */ e(g.Mark, {}) }),
    /* @__PURE__ */ e("span", { className: a.name, children: h }),
    /* @__PURE__ */ e("span", { className: a.key, children: /* @__PURE__ */ e(Z, { id: L, children: E }) }),
    /* @__PURE__ */ e("span", { className: a.status, children: c ? /* @__PURE__ */ e(Y, { content: k === "invalid" ? `${r?.error ?? "The key was rejected"}. Test again` : "Test connection", children: /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ee(a.statusChip, a.statusButton),
        "data-status": t,
        "data-testing": b || void 0,
        "aria-label": R,
        onClick: () => v.retest(t),
        children: /* @__PURE__ */ e(Z, { id: $, children: P })
      }
    ) }) : /* @__PURE__ */ e("span", { className: a.statusChip, children: /* @__PURE__ */ e(Z, { id: $, children: P }) }) }),
    /* @__PURE__ */ e("span", { className: a.meta, children: /* @__PURE__ */ e(Z, { id: j, children: /* @__PURE__ */ e("span", { className: a.metaText, children: j }) }) }),
    /* @__PURE__ */ e("span", { className: a.actions, children: /* @__PURE__ */ e(Z, { id: A, className: a.actionSwap, children: m }) }),
    /* @__PURE__ */ e(Et, { open: !!f, className: a.formWrap, children: O && /* @__PURE__ */ e(
      Qt,
      {
        provider: t,
        mode: O.mode,
        stored: r,
        onTest: _.onTest,
        onSave: (y) => _.onSave(t, y, O.mode),
        sampleKey: _.sampleKey && (() => _.sampleKey(t)),
        onCancel: _.onCancel,
        onSaved: (y) => _.onSaved(t, y, O.mode)
      },
      O.session
    ) })
  ] });
}
function tn() {
  return /* @__PURE__ */ l("li", { className: a.row, "data-state": "loading", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("span", { className: ee(a.mark, a.skeleton) }),
    /* @__PURE__ */ e("span", { className: a.name, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 84, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: a.key, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 120, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: a.status, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 72, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: a.meta, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 64, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: a.actions, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 126, height: "var(--pui-control-height-sm)", borderRadius: "var(--pui-radius-control)" } }) })
  ] });
}
export {
  cn as ProviderKeys
};
