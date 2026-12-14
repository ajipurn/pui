import "./provider-keys.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as p, Fragment as xe } from "react/jsx-runtime";
/* empty css                               */
import { useState as z, useRef as N, useLayoutEffect as _e, useEffect as we, useId as ke } from "react";
import { Button as J, IconButton as ae } from "./button.js";
import { Tooltip as Y } from "./tooltip.js";
import { IconEyeOff as Pe, IconEye as Ee, IconCheck as Ue, IconCopy as Ve, IconRefresh as He, IconTrash as De, IconCircleCheck as je, IconAlertCircle as Ge, IconCircleDashed as Ke, IconPlus as We } from "@tabler/icons-react";
import { isComposing as Ze } from "@ui-sdk/core";
import { Input as qe } from "./input.js";
import { S as Je } from "./chunks/swap-HkFMuNJ0.js";
const O = (n) => ({ className: o }) => /* @__PURE__ */ e(n, { className: o, "aria-hidden": "true" }), $e = O(We), Ce = O(je), Ne = O(Ge), Qe = O(Ke), Xe = O(Ee), Ye = O(Pe), et = O(Ve), ve = O(Ue), tt = O(He), nt = O(De), at = "_root_wuo1e_1", st = "_header_wuo1e_28", ot = "_heading_wuo1e_38", rt = "_title_wuo1e_45", it = "_description_wuo1e_53", lt = "_headerButton_wuo1e_61", ct = "_list_wuo1e_72", dt = "_row_wuo1e_80", ut = "_mark_wuo1e_92", mt = "_name_wuo1e_109", ht = "_key_wuo1e_121", pt = "_status_wuo1e_132", ft = "_meta_wuo1e_140", vt = "_actions_wuo1e_153", _t = "_formWrap_wuo1e_161", wt = "_iconRow_wuo1e_215", kt = "_statusChip_wuo1e_217", yt = "_mono_wuo1e_221", gt = "_prefix_wuo1e_232", bt = "_dots_wuo1e_233", xt = "_revealed_wuo1e_241", $t = "_hint_wuo1e_245", Ct = "_metaText_wuo1e_246", Nt = "_statusButton_wuo1e_278", It = "_statusInner_wuo1e_289", At = "_spinner_wuo1e_303", Mt = "_ok_wuo1e_307", zt = "_bad_wuo1e_311", Tt = "_idle_wuo1e_315", Rt = "_swap_wuo1e_320", Ft = "_swapItem_wuo1e_326", St = "_actionSwap_wuo1e_363", Ot = "_copied_wuo1e_387", Bt = "_revealCell_wuo1e_393", Lt = "_countdown_wuo1e_399", Pt = "_pill_wuo1e_424", Et = "_danger_wuo1e_437", Ut = "_footer_wuo1e_448", Vt = "_srOnly_wuo1e_467", Ht = "_collapse_wuo1e_500", Dt = "_form_wuo1e_161", jt = "_inputCell_wuo1e_533", Gt = "_cancel_wuo1e_548", Kt = "_save_wuo1e_552", Wt = "_sample_wuo1e_557", Zt = "_help_wuo1e_568", qt = "_helpInner_wuo1e_587", Jt = "_helpOk_wuo1e_601", Qt = "_helpText_wuo1e_605", Xt = "_shimmer_wuo1e_617", Yt = "_skeleton_wuo1e_639", a = {
  root: at,
  header: st,
  heading: ot,
  title: rt,
  description: it,
  headerButton: lt,
  list: ct,
  row: dt,
  mark: ut,
  name: mt,
  key: ht,
  status: pt,
  meta: ft,
  actions: vt,
  formWrap: _t,
  iconRow: wt,
  statusChip: kt,
  mono: yt,
  prefix: gt,
  dots: bt,
  revealed: xt,
  hint: $t,
  metaText: Ct,
  statusButton: Nt,
  statusInner: It,
  spinner: At,
  ok: Mt,
  bad: zt,
  idle: Tt,
  swap: Rt,
  swapItem: Ft,
  actionSwap: St,
  copied: Ot,
  revealCell: Bt,
  countdown: Lt,
  pill: Pt,
  danger: Et,
  footer: Ut,
  srOnly: Vt,
  collapse: Ht,
  form: Dt,
  inputCell: jt,
  cancel: Gt,
  save: Kt,
  sample: Wt,
  help: Zt,
  helpInner: qt,
  helpOk: Jt,
  helpText: Qt,
  shimmer: Xt,
  skeleton: Yt
}, Ie = (...n) => n.filter(Boolean).join(" ");
function q({ id: n, children: o, className: h }) {
  return /* @__PURE__ */ e(Je, { swapKey: n, reduced: !1, className: Ie(a.swap, h), itemClassName: a.swapItem, children: o });
}
const pe = 18;
function en({ open: n, children: o, className: h }) {
  const [d, g] = z(n), b = N(null), T = N({ x: 0, v: 0, raf: 0 });
  return n && !d && g(!0), _e(() => {
    const f = b.current;
    if (!f) return;
    const i = T.current, v = n ? f.scrollHeight : 0;
    n && !i.raf && i.x === 0 && (f.style.height = "0px"), f.dataset.state = n ? "open" : "closed";
    let w = performance.now();
    cancelAnimationFrame(i.raf);
    const y = (k) => {
      const l = Math.min(0.064, (k - w) / 1e3);
      w = k;
      const u = i.x - v, I = Math.exp(-pe * l), A = i.v + pe * u;
      if (i.x = v + (u + A * l) * I, i.v = (A - pe * (u + A * l)) * I, Math.abs(i.x - v) < 0.3 && Math.abs(i.v) < 3) {
        i.x = v, i.v = 0, i.raf = 0, f.style.height = n ? "auto" : "0px", n || g(!1);
        return;
      }
      f.style.height = `${i.x}px`, i.raf = requestAnimationFrame(y);
    };
    return n || (i.x = f.getBoundingClientRect().height), i.raf = requestAnimationFrame(y), () => {
      cancelAnimationFrame(i.raf), i.raf = 0;
    };
  }, [n, d]), we(() => () => cancelAnimationFrame(T.current.raf), []), d ? /* @__PURE__ */ e("div", { ref: b, className: Ie(a.collapse, h), "data-state": n ? "open" : "closed", inert: !n, children: o }) : null;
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
    displayPrefix: (n) => n === void 0 || n.startsWith("sk-proj-") ? "sk-proj-" : "sk-",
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
    Mark: tn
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
    Mark: () => /* @__PURE__ */ p("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Mistral AI", "aria-hidden": "true", children: [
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
function tn() {
  const n = ke();
  return /* @__PURE__ */ p("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("path", { d: se, fill: "#3186FF" }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${n}0)` }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${n}1)` }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${n}2)` }),
    /* @__PURE__ */ p("defs", { children: [
      /* @__PURE__ */ p("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${n}0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ p("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${n}1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ p("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${n}2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ e("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const nn = ["anthropic", "openai", "google", "mistral", "xai"];
function an(n, o) {
  const h = R[n], d = o.trim();
  return d ? h.pattern.test(d) ? "ok" : h.prefix && !d.startsWith(h.prefix) && !h.prefix.startsWith(d) || h.maxLength !== void 0 && d.length > h.maxLength || h.forbidden?.test(d) ? "bad" : "incomplete" : "empty";
}
function Ae(n) {
  return n.value ? n.value.slice(-4) : n.last4 ?? "";
}
function sn(n) {
  return `${R[n.provider].displayPrefix(n.value)}••••${Ae(n)}`;
}
const on = (n) => n instanceof Date ? n.getTime() : typeof n == "string" ? Date.parse(n) : n;
function fe(n, o) {
  const h = Math.max(0, o - on(n)), d = Math.floor(h / 6e4);
  if (d < 1) return "just now";
  if (d < 60) return `${d} min ago`;
  const g = Math.floor(d / 60);
  if (g < 24) return `${g} h ago`;
  const b = Math.floor(g / 24);
  return b === 1 ? "yesterday" : `${b} days ago`;
}
const rn = 750, ln = (n, o) => n instanceof Error && n.message ? n.message : o;
function cn({ provider: n, mode: o, stored: h, onTest: d, onSave: g, onCancel: b, onSaved: T, sampleKey: f }) {
  const i = R[n], v = ke(), w = N(null), [y, k] = z(""), [l, u] = z({ name: "edit", submitted: !1 }), I = N(null), A = N(0), [D] = z(() => o === "rotate" && h ? sn(h) : null);
  _e(() => {
    w.current?.focus({ preventScroll: !0 });
  }, []), we(
    () => () => {
      I.current?.abort(), clearTimeout(A.current);
    },
    []
  );
  const B = an(n, y), $ = l.name !== "edit", E = async (_) => {
    if (_?.preventDefault(), $) return;
    if (B !== "ok") {
      u({ name: "edit", submitted: !0 });
      return;
    }
    const U = y.trim();
    u({ name: "testing" });
    const V = new AbortController();
    I.current = V;
    const Q = (G) => {
      u({ name: "edit", submitted: !0, error: G }), requestAnimationFrame(() => w.current?.focus());
    };
    let P;
    try {
      P = await d({ provider: n, key: U, signal: V.signal });
    } catch {
      if (V.signal.aborted) return;
      P = { ok: !1, error: "The test could not reach the provider" };
    }
    if (!V.signal.aborted) {
      if (!P.ok) return Q(P.error);
      u({ name: "saving", detail: P.detail });
      try {
        await g(U);
      } catch (G) {
        V.signal.aborted || Q(ln(G, "The key could not be saved"));
        return;
      }
      V.signal.aborted || (u({ name: "connected", detail: P.detail }), A.current = window.setTimeout(() => T(U), rn));
    }
  }, F = (_) => {
    Ze(_) || _.key === "Escape" && (_.preventDefault(), _.stopPropagation(), I.current?.abort(), b());
  }, j = D !== null ? { id: "idle", tone: "muted", text: /* @__PURE__ */ p(xe, { children: [
    "Replaces ",
    /* @__PURE__ */ e("span", { className: a.mono, children: D }),
    " once the new key connects"
  ] }) } : { id: "idle", tone: "muted", text: `Create one at ${i.console}` }, M = (_) => ({ id: `bad:${_}`, tone: "bad", icon: "bad", text: _ });
  let m;
  l.name === "testing" ? m = { id: "testing", tone: "muted", icon: "spin", text: "Testing connection", shimmer: !0 } : l.name === "saving" ? m = { id: "saving", tone: "muted", icon: "spin", text: "Saving key", shimmer: !0 } : l.name === "connected" ? m = { id: "connected", tone: "ok", icon: "connected", text: `Connected${l.detail ? ` · ${l.detail}` : ""}` } : l.error && B !== "empty" ? m = M(l.error) : B === "ok" ? m = { id: "ok", tone: "ok", icon: "check", text: "Format looks right" } : B === "bad" ? m = M(i.rule) : l.submitted ? B === "empty" ? m = M(`Paste ${i.article} ${i.name} key first`) : m = M(`That ${i.name} key looks incomplete`) : m = j;
  const L = o === "add" ? "Save key" : "Rotate";
  return /* @__PURE__ */ p("form", { className: a.form, noValidate: !0, "data-phase": l.name, onSubmit: E, onKeyDown: F, children: [
    /* @__PURE__ */ e("div", { className: a.inputCell, children: /* @__PURE__ */ e(
      qe,
      {
        ref: w,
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
        readOnly: $,
        value: y,
        onChange: (_) => {
          k(_.target.value), l.name === "edit" && l.error && u({ name: "edit", submitted: l.submitted });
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
          I.current?.abort(), b();
        },
        children: "Cancel"
      }
    ),
    /* @__PURE__ */ e(J, { type: "submit", size: "sm", className: a.save, loading: l.name === "testing" || l.name === "saving", children: l.name === "connected" ? /* @__PURE__ */ p(xe, { children: [
      /* @__PURE__ */ e(ve, {}),
      o === "add" ? "Saved" : "Rotated"
    ] }) : L }),
    /* @__PURE__ */ e("p", { id: v, className: a.help, "data-tone": m.tone, "aria-live": "polite", children: /* @__PURE__ */ e(q, { id: m.id, children: /* @__PURE__ */ p("span", { className: a.helpInner, children: [
      m.icon === "spin" ? /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }) : m.icon === "check" ? /* @__PURE__ */ e(ve, { className: a.helpOk }) : m.icon === "connected" ? /* @__PURE__ */ e(Ce, { className: a.helpOk }) : m.icon === "bad" ? /* @__PURE__ */ e(Ne, {}) : null,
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
          k(f()), u({ name: "edit", submitted: !1 }), w.current?.focus();
        },
        children: "Use sample key"
      }
    ) : null
  ] });
}
const dn = 1450, un = 3e4, ee = (...n) => n.filter(Boolean).join(" ");
function xn({
  keys: n,
  defaultKeys: o,
  onKeysChange: h,
  providers: d = nn,
  onTest: g,
  onSave: b,
  onRemove: T,
  onCopy: f,
  sampleKey: i,
  revealDuration: v = 5e3,
  undoDuration: w = 5e3,
  loading: y = !1,
  title: k = "Provider keys",
  description: l,
  footer: u,
  className: I
}) {
  const A = ke(), D = N(null), [B, $] = z(() => o ?? []), E = n ?? B, F = N(E);
  F.current = E;
  const [j, M] = z(() => Date.now()), [m, L] = z(""), [_, U] = z({}), [V, Q] = z(null), [P, G] = z({}), [oe, re] = z({}), [H, te] = z(null), K = N(/* @__PURE__ */ new Map()), ie = N(/* @__PURE__ */ new Set()), le = N(null), Me = N(0), ne = N(/* @__PURE__ */ new Map()), S = L, ce = (t, s, r) => {
    clearTimeout(K.current.get(t)), K.current.set(t, window.setTimeout(() => {
      K.current.delete(t), r();
    }, s));
  }, de = (t) => {
    F.current = t, n === void 0 && $(t), h?.(t);
  }, ue = (t) => {
    const s = F.current, r = s.findIndex((c) => c.provider === t.provider);
    de(r < 0 ? [...s, t] : s.map((c, x) => x === r ? t : c));
  }, X = (t) => le.current = t;
  we(() => {
    const t = setInterval(() => M(Date.now()), un), s = K.current, r = ie.current, c = ne.current;
    return () => {
      clearInterval(t);
      for (const x of s.values()) clearTimeout(x);
      for (const x of r) x.abort();
      for (const x of [...c.values()]) x(!0);
    };
  }, []), _e(() => {
    const t = le.current;
    t && (le.current = null, D.current?.querySelector(`${t}:not([inert] *)`)?.focus());
  });
  const me = new Map(E.map((t) => [t.provider, t])), ze = (t) => {
    const s = me.get(t);
    return !!s && s.status !== "unset";
  }, Te = (t) => {
    const s = R[t].name;
    if (_[t]) {
      U(({ [t]: r, ...c }) => c), clearTimeout(K.current.get(`reveal:${t}`)), S(`${s} key hidden.`);
      return;
    }
    U((r) => ({ ...r, [t]: !0 })), S(`${s} key shown for ${Math.round(v / 1e3)} seconds.`), ce(`reveal:${t}`, v, () => U(({ [t]: r, ...c }) => c));
  }, Re = (t) => {
    const s = me.get(t)?.value;
    s && (navigator.clipboard?.writeText(s).catch(() => {
    }), Q(t), S(`${R[t].name} key copied to the clipboard`), f?.(t), ce("copied", dn, () => Q(null)));
  }, Fe = async (t) => {
    if (P[t]) return;
    const s = R[t].name;
    G((C) => ({ ...C, [t]: !0 })), S(`Testing the ${s} key.`);
    const r = new AbortController();
    ie.current.add(r);
    let c;
    try {
      c = await g({ provider: t, signal: r.signal });
    } catch {
      if (r.signal.aborted) return;
      c = { ok: !1, error: "The test could not reach the provider" };
    } finally {
      ie.current.delete(r);
    }
    const x = Date.now();
    M(x), G(({ [t]: C, ...Z }) => Z);
    const W = F.current.find((C) => C.provider === t);
    W && (c.ok ? (ue({ ...W, status: "connected", lastUsedAt: x, checkedAt: x, error: void 0 }), S(`${s} connected.${c.detail ? ` ${c.detail}.` : ""}`)) : (ue({ ...W, status: "invalid", checkedAt: x, error: c.error }), S(`${s} rejected the key: ${c.error}.`)));
  }, Se = (t) => {
    const s = F.current, r = s.findIndex((C) => C.provider === t);
    if (r < 0) return;
    const c = Date.now();
    M(c), re((C) => ({ ...C, [t]: { previous: s[r], index: r, at: c } })), U(({ [t]: C, ...Z }) => Z), H?.provider === t && te(null), de(s.filter((C, Z) => Z !== r)), S(`${R[t].name} key removed. Undo is available for ${Math.round(w / 1e3)} seconds.`), X(`[data-undo="${t}"]`);
    const x = { previous: s[r], index: r }, W = (C) => {
      ne.current.delete(t), C || (re(({ [t]: Z, ...Le }) => Le), document.activeElement?.matches(`[data-undo="${t}"]`) && X(`[data-add="${t}"]`)), Promise.resolve().then(() => T(t)).catch(() => {
        C || (ye(t, x), S(`The ${R[t].name} key could not be removed. It is back in the list.`));
      });
    };
    ne.current.set(t, W), ce(`undo:${t}`, w, () => W(!1));
  }, ye = (t, s) => {
    const r = F.current.filter((c) => c.provider !== t);
    de([...r.slice(0, s.index), s.previous, ...r.slice(s.index)]), M(Date.now());
  }, Oe = (t) => {
    const s = oe[t];
    s && (clearTimeout(K.current.get(`undo:${t}`)), ne.current.delete(t), re(({ [t]: r, ...c }) => c), ye(t, s), S(`${R[t].name} key restored.`), X(`[data-remove="${t}"]`));
  }, ge = (t, s, r) => {
    if (H?.provider === t && H.from === r) return be();
    te({ provider: t, mode: s, from: r, session: ++Me.current });
  }, be = (t) => {
    if (!H) return;
    const { provider: s, mode: r, from: c } = H;
    te(null), X(c === "header" ? "header button" : r === "add" ? `[data-add="${s}"]` : `[data-rotate="${s}"]`);
  }, Be = (t, s, r) => {
    const c = Date.now();
    M(c), ue({ provider: t, status: "connected", value: s, lastUsedAt: void 0, checkedAt: c }), S(`${R[t].name} key ${r === "add" ? "added" : "rotated"} and connected.`), te(null), X(`[data-rotate="${t}"]`);
  }, he = d.find((t) => !ze(t) && !oe[t]);
  return /* @__PURE__ */ p("section", { ref: D, className: ee(a.root, I), "aria-labelledby": A, children: [
    /* @__PURE__ */ p("header", { className: a.header, children: [
      /* @__PURE__ */ p("div", { className: a.heading, children: [
        /* @__PURE__ */ e("h3", { id: A, className: a.title, children: k }),
        l ? /* @__PURE__ */ e("p", { className: a.description, children: l }) : null
      ] }),
      /* @__PURE__ */ p(
        J,
        {
          type: "button",
          variant: "secondary",
          size: "sm",
          className: a.headerButton,
          disabled: y || !he,
          "aria-expanded": H?.from === "header" ? !0 : void 0,
          onClick: () => he && ge(he, "add", "header"),
          children: [
            /* @__PURE__ */ e($e, {}),
            "Add key"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("ul", { className: a.list, "aria-label": "API keys by provider", "aria-busy": y || void 0, children: d.map(
      (t) => y ? /* @__PURE__ */ e(hn, {}, t) : /* @__PURE__ */ e(
        mn,
        {
          provider: t,
          entry: me.get(t),
          now: j,
          revealed: !!_[t],
          copied: V === t,
          testing: !!P[t],
          removal: oe[t],
          editing: H?.provider === t ? H : null,
          revealDuration: v,
          actions: { reveal: Te, copy: Re, retest: Fe, remove: Se, undo: Oe, openForm: ge },
          form: {
            onTest: g,
            onSave: b,
            sampleKey: i,
            onCancel: () => be(),
            onSaved: Be
          }
        },
        t
      )
    ) }),
    u == null ? null : /* @__PURE__ */ e("div", { className: a.footer, children: u }),
    /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: m })
  ] });
}
function mn({ provider: n, entry: o, now: h, revealed: d, copied: g, testing: b, removal: T, editing: f, revealDuration: i, actions: v, form: w }) {
  const y = R[n], k = o?.status ?? "unset", l = k !== "unset", u = y.name, I = Math.round(i / 1e3), A = N(f);
  f && (A.current = f);
  const D = l ? d && o?.value ? /* @__PURE__ */ e("span", { className: ee(a.mono, a.revealed), children: o.value }) : /* @__PURE__ */ p("span", { className: a.mono, children: [
    /* @__PURE__ */ e("span", { className: a.prefix, children: y.displayPrefix(o?.value) }),
    /* @__PURE__ */ e("span", { className: a.dots, children: "••••" }),
    /* @__PURE__ */ e("span", { children: o ? Ae(o) : "" })
  ] }) : /* @__PURE__ */ p("span", { className: a.hint, children: [
    "Get one at ",
    y.console
  ] }), B = l ? d ? "revealed" : `masked:${o?.value ?? o?.last4}` : "hint", $ = b ? "testing" : k, E = /* @__PURE__ */ p("span", { className: a.statusInner, children: [
    $ === "testing" ? /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }) : $ === "connected" ? /* @__PURE__ */ e(Ce, { className: a.ok }) : $ === "invalid" ? /* @__PURE__ */ e(Ne, { className: a.bad }) : /* @__PURE__ */ e(Qe, { className: a.idle }),
    /* @__PURE__ */ e("span", { children: { testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[$] })
  ] }), F = `${u}: ${{ testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[$]}. ${k === "invalid" ? `${o?.error ?? "The key was rejected"}. Test again` : "Test connection"}`, j = T ? `Removed ${fe(T.at, h)}` : k === "connected" ? o?.lastUsedAt !== void 0 ? `Used ${fe(o.lastUsedAt, h)}` : "Not used yet" : k === "invalid" && o?.checkedAt !== void 0 ? `Rejected ${fe(o.checkedAt, h)}` : "", M = l ? "icons" : T ? "undo" : "add", m = l ? /* @__PURE__ */ p("span", { className: a.iconRow, children: [
    /* @__PURE__ */ p("span", { className: a.revealCell, children: [
      /* @__PURE__ */ e(Y, { content: d ? "Hide key" : `Reveal for ${I} seconds`, children: /* @__PURE__ */ e(
        ae,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          "data-reveal": n,
          "aria-pressed": d,
          "aria-label": d ? `Hide the ${u} key` : `Reveal the ${u} key for ${I} seconds`,
          disabled: !o?.value,
          onClick: () => v.reveal(n),
          children: d ? /* @__PURE__ */ e(Ye, {}) : /* @__PURE__ */ e(Xe, {})
        }
      ) }),
      d && /* @__PURE__ */ e("svg", { className: a.countdown, viewBox: "0 0 32 32", "aria-hidden": "true", style: { "--reveal-ms": `${i}ms` }, children: /* @__PURE__ */ e("circle", { cx: "16", cy: "16", r: "15", pathLength: "100" }) })
    ] }),
    /* @__PURE__ */ e(Y, { content: g ? "Copied" : "Copy key", closeOnClick: !1, children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: ee(g && a.copied),
        "aria-label": `Copy the ${u} key`,
        disabled: !o?.value,
        onClick: () => v.copy(n),
        children: g ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(et, {})
      }
    ) }),
    /* @__PURE__ */ e(Y, { content: k === "invalid" ? "Replace key" : "Rotate key", children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        "data-rotate": n,
        "aria-expanded": !!f,
        "aria-label": `${k === "invalid" ? "Replace" : "Rotate"} the ${u} key`,
        onClick: () => v.openForm(n, "rotate", "row"),
        children: /* @__PURE__ */ e(tt, {})
      }
    ) }),
    /* @__PURE__ */ e(Y, { content: "Remove key", children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: a.danger,
        "data-remove": n,
        "aria-label": `Remove the ${u} key`,
        onClick: () => v.remove(n),
        children: /* @__PURE__ */ e(nt, {})
      }
    ) })
  ] }) : T ? /* @__PURE__ */ e(J, { type: "button", variant: "secondary", size: "sm", className: a.pill, "data-undo": n, "aria-label": `Undo removing the ${u} key`, onClick: () => v.undo(n), children: "Undo" }) : /* @__PURE__ */ p(
    J,
    {
      type: "button",
      variant: "secondary",
      size: "sm",
      className: a.pill,
      "data-add": n,
      "aria-expanded": !!f,
      "aria-label": `Add ${y.article} ${u} key`,
      onClick: () => v.openForm(n, "add", "row"),
      children: [
        /* @__PURE__ */ e($e, {}),
        "Add key"
      ]
    }
  ), L = A.current;
  return /* @__PURE__ */ p("li", { className: a.row, "data-state": b ? "testing" : k, "data-editing": f ? "" : void 0, children: [
    /* @__PURE__ */ e("span", { className: a.mark, children: /* @__PURE__ */ e(y.Mark, {}) }),
    /* @__PURE__ */ e("span", { className: a.name, children: u }),
    /* @__PURE__ */ e("span", { className: a.key, children: /* @__PURE__ */ e(q, { id: B, children: D }) }),
    /* @__PURE__ */ e("span", { className: a.status, children: l ? /* @__PURE__ */ e(Y, { content: k === "invalid" ? `${o?.error ?? "The key was rejected"}. Test again` : "Test connection", children: /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ee(a.statusChip, a.statusButton),
        "data-status": n,
        "data-testing": b || void 0,
        "aria-label": F,
        onClick: () => v.retest(n),
        children: /* @__PURE__ */ e(q, { id: $, children: E })
      }
    ) }) : /* @__PURE__ */ e("span", { className: a.statusChip, children: /* @__PURE__ */ e(q, { id: $, children: E }) }) }),
    /* @__PURE__ */ e("span", { className: a.meta, children: /* @__PURE__ */ e(q, { id: j, children: /* @__PURE__ */ e("span", { className: a.metaText, children: j }) }) }),
    /* @__PURE__ */ e("span", { className: a.actions, children: /* @__PURE__ */ e(q, { id: M, className: a.actionSwap, children: m }) }),
    /* @__PURE__ */ e(en, { open: !!f, className: a.formWrap, children: L && /* @__PURE__ */ e(
      cn,
      {
        provider: n,
        mode: L.mode,
        stored: o,
        onTest: w.onTest,
        onSave: (_) => w.onSave(n, _, L.mode),
        sampleKey: w.sampleKey && (() => w.sampleKey(n)),
        onCancel: w.onCancel,
        onSaved: (_) => w.onSaved(n, _, L.mode)
      },
      L.session
    ) })
  ] });
}
function hn() {
  return /* @__PURE__ */ p("li", { className: a.row, "data-state": "loading", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("span", { className: ee(a.mark, a.skeleton) }),
    /* @__PURE__ */ e("span", { className: a.name, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 84, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: a.key, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 120, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: a.status, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 72, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: a.meta, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 64, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: a.actions, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 126, height: "var(--pui-control-height-sm)", borderRadius: "var(--pui-radius-control)" } }) })
  ] });
}
export {
  xn as ProviderKeys
};
