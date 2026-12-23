import "./provider-keys.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as p, Fragment as we } from "react/jsx-runtime";
/* empty css                               */
import { useState as M, useRef as N, useLayoutEffect as _e, useEffect as ke, useId as ye } from "react";
import { Button as J, IconButton as ae } from "./button.js";
import { Tooltip as Y } from "./tooltip.js";
import { IconEyeOff as Le, IconEye as Pe, IconCheck as Ee, IconCopy as Ue, IconRefresh as Ve, IconTrash as He, IconCircleCheck as De, IconAlertCircle as je, IconCircleDashed as Ge, IconPlus as Ke } from "@tabler/icons-react";
import { isComposing as We } from "@ui-sdk/core";
import { Input as Ze } from "./input.js";
import { S as Je } from "./chunks/swap-BgkkopKK.js";
const S = (n) => ({ className: r }) => /* @__PURE__ */ e(n, { className: r, "aria-hidden": "true" }), $e = S(Ke), Ce = S(De), Ne = S(je), Qe = S(Ge), Xe = S(Pe), Ye = S(Le), et = S(Ue), ve = S(Ee), tt = S(Ve), nt = S(He), at = "_root_cr50q_1", st = "_header_cr50q_28", rt = "_heading_cr50q_38", ot = "_title_cr50q_45", ct = "_description_cr50q_53", it = "_headerButton_cr50q_61", lt = "_list_cr50q_72", dt = "_row_cr50q_80", ut = "_mark_cr50q_92", mt = "_name_cr50q_109", ht = "_key_cr50q_121", pt = "_status_cr50q_132", ft = "_meta_cr50q_140", vt = "_actions_cr50q_153", _t = "_formWrap_cr50q_161", kt = "_iconRow_cr50q_223", yt = "_statusChip_cr50q_225", gt = "_mono_cr50q_229", bt = "_prefix_cr50q_240", xt = "_dots_cr50q_241", wt = "_revealed_cr50q_249", $t = "_hint_cr50q_253", Ct = "_metaText_cr50q_254", Nt = "_statusButton_cr50q_286", It = "_statusInner_cr50q_297", qt = "_spinner_cr50q_311", At = "_ok_cr50q_315", Mt = "_bad_cr50q_319", zt = "_idle_cr50q_323", Tt = "_swap_cr50q_328", Rt = "_swapItem_cr50q_334", Ft = "_actionSwap_cr50q_371", St = "_copied_cr50q_395", Ot = "_revealCell_cr50q_401", Bt = "_countdown_cr50q_407", Lt = "_pill_cr50q_432", Pt = "_danger_cr50q_445", Et = "_footer_cr50q_456", Ut = "_srOnly_cr50q_475", Vt = "_collapse_cr50q_508", Ht = "_form_cr50q_161", Dt = "_inputCell_cr50q_541", jt = "_cancel_cr50q_556", Gt = "_save_cr50q_560", Kt = "_sample_cr50q_565", Wt = "_help_cr50q_576", Zt = "_helpInner_cr50q_595", Jt = "_helpOk_cr50q_609", Qt = "_helpText_cr50q_613", Xt = "_shimmer_cr50q_625", Yt = "_skeleton_cr50q_647", a = {
  root: at,
  header: st,
  heading: rt,
  title: ot,
  description: ct,
  headerButton: it,
  list: lt,
  row: dt,
  mark: ut,
  name: mt,
  key: ht,
  status: pt,
  meta: ft,
  actions: vt,
  formWrap: _t,
  iconRow: kt,
  statusChip: yt,
  mono: gt,
  prefix: bt,
  dots: xt,
  revealed: wt,
  hint: $t,
  metaText: Ct,
  statusButton: Nt,
  statusInner: It,
  spinner: qt,
  ok: At,
  bad: Mt,
  idle: zt,
  swap: Tt,
  swapItem: Rt,
  actionSwap: Ft,
  copied: St,
  revealCell: Ot,
  countdown: Bt,
  pill: Lt,
  danger: Pt,
  footer: Et,
  srOnly: Ut,
  collapse: Vt,
  form: Ht,
  inputCell: Dt,
  cancel: jt,
  save: Gt,
  sample: Kt,
  help: Wt,
  helpInner: Zt,
  helpOk: Jt,
  helpText: Qt,
  shimmer: Xt,
  skeleton: Yt
}, Ie = (...n) => n.filter(Boolean).join(" ");
function Z({ id: n, children: r, className: h }) {
  return /* @__PURE__ */ e(Je, { swapKey: n, reduced: !1, className: Ie(a.swap, h), itemClassName: a.swapItem, children: r });
}
const pe = 18;
function en({ open: n, children: r, className: h }) {
  const [d, b] = M(n), x = N(null), z = N({ x: 0, v: 0, raf: 0 });
  return n && !d && b(!0), _e(() => {
    const f = x.current;
    if (!f) return;
    const c = z.current, v = n ? f.scrollHeight : 0;
    n && !c.raf && c.x === 0 && (f.style.height = "0px"), f.dataset.state = n ? "open" : "closed";
    let k = performance.now();
    cancelAnimationFrame(c.raf);
    const g = (y) => {
      const i = Math.min(0.064, (y - k) / 1e3);
      k = y;
      const u = c.x - v, I = Math.exp(-pe * i), q = c.v + pe * u;
      if (c.x = v + (u + q * i) * I, c.v = (q - pe * (u + q * i)) * I, Math.abs(c.x - v) < 0.3 && Math.abs(c.v) < 3) {
        c.x = v, c.v = 0, c.raf = 0, f.style.height = n ? "auto" : "0px", n || b(!1);
        return;
      }
      f.style.height = `${c.x}px`, c.raf = requestAnimationFrame(g);
    };
    return n || (c.x = f.getBoundingClientRect().height), c.raf = requestAnimationFrame(g), () => {
      cancelAnimationFrame(c.raf), c.raf = 0;
    };
  }, [n, d]), ke(() => () => cancelAnimationFrame(z.current.raf), []), d ? /* @__PURE__ */ e("div", { ref: x, className: Ie(a.collapse, h), "data-state": n ? "open" : "closed", inert: !n, children: r }) : null;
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
  const n = ye();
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
function an(n, r) {
  const h = T[n], d = r.trim();
  return d ? h.pattern.test(d) ? "ok" : h.prefix && !d.startsWith(h.prefix) && !h.prefix.startsWith(d) || h.maxLength !== void 0 && d.length > h.maxLength || h.forbidden?.test(d) ? "bad" : "incomplete" : "empty";
}
function qe(n) {
  return n.value ? n.value.slice(-4) : n.last4 ?? "";
}
function sn(n) {
  return `${T[n.provider].displayPrefix(n.value)}••••${qe(n)}`;
}
const rn = (n) => n instanceof Date ? n.getTime() : typeof n == "string" ? Date.parse(n) : n;
function fe(n, r) {
  const h = Math.max(0, r - rn(n)), d = Math.floor(h / 6e4);
  if (d < 1) return "just now";
  if (d < 60) return `${d} min ago`;
  const b = Math.floor(d / 60);
  if (b < 24) return `${b} h ago`;
  const x = Math.floor(b / 24);
  return x === 1 ? "yesterday" : `${x} days ago`;
}
const on = 750, cn = (n, r) => n instanceof Error && n.message ? n.message : r;
function ln({ provider: n, mode: r, stored: h, onTest: d, onSave: b, onCancel: x, onSaved: z, sampleKey: f }) {
  const c = T[n], v = ye(), k = N(null), [g, y] = M(""), [i, u] = M({ name: "edit", submitted: !1 }), I = N(null), q = N(0), [H] = M(() => r === "rotate" && h ? sn(h) : null);
  _e(() => {
    k.current?.focus({ preventScroll: !0 });
  }, []), ke(
    () => () => {
      I.current?.abort(), clearTimeout(q.current);
    },
    []
  );
  const O = an(n, g), $ = i.name !== "edit", P = async (_) => {
    if (_?.preventDefault(), $) return;
    if (O !== "ok") {
      u({ name: "edit", submitted: !0 });
      return;
    }
    const E = g.trim();
    u({ name: "testing" });
    const U = new AbortController();
    I.current = U;
    const Q = (j) => {
      u({ name: "edit", submitted: !0, error: j }), requestAnimationFrame(() => k.current?.focus());
    };
    let L;
    try {
      L = await d({ provider: n, key: E, signal: U.signal });
    } catch {
      if (U.signal.aborted) return;
      L = { ok: !1, error: "The test could not reach the provider" };
    }
    if (!U.signal.aborted) {
      if (!L.ok) return Q(L.error);
      u({ name: "saving", detail: L.detail });
      try {
        await b(E);
      } catch (j) {
        U.signal.aborted || Q(cn(j, "The key could not be saved"));
        return;
      }
      U.signal.aborted || (u({ name: "connected", detail: L.detail }), q.current = window.setTimeout(() => z(E), on));
    }
  }, R = (_) => {
    We(_) || _.key === "Escape" && (_.preventDefault(), _.stopPropagation(), I.current?.abort(), x());
  }, D = H !== null ? { id: "idle", tone: "muted", text: /* @__PURE__ */ p(we, { children: [
    "Replaces ",
    /* @__PURE__ */ e("span", { className: a.mono, children: H }),
    " once the new key connects"
  ] }) } : { id: "idle", tone: "muted", text: `Create one at ${c.console}` }, A = (_) => ({ id: `bad:${_}`, tone: "bad", icon: "bad", text: _ });
  let m;
  i.name === "testing" ? m = { id: "testing", tone: "muted", icon: "spin", text: "Testing connection", shimmer: !0 } : i.name === "saving" ? m = { id: "saving", tone: "muted", icon: "spin", text: "Saving key", shimmer: !0 } : i.name === "connected" ? m = { id: "connected", tone: "ok", icon: "connected", text: `Connected${i.detail ? ` · ${i.detail}` : ""}` } : i.error && O !== "empty" ? m = A(i.error) : O === "ok" ? m = { id: "ok", tone: "ok", icon: "check", text: "Format looks right" } : O === "bad" ? m = A(c.rule) : i.submitted ? O === "empty" ? m = A(`Paste ${c.article} ${c.name} key first`) : m = A(`That ${c.name} key looks incomplete`) : m = D;
  const B = r === "add" ? "Save key" : "Rotate";
  return /* @__PURE__ */ p("form", { className: a.form, noValidate: !0, "data-phase": i.name, onSubmit: P, onKeyDown: R, children: [
    /* @__PURE__ */ e("div", { className: a.inputCell, children: /* @__PURE__ */ e(
      Ze,
      {
        ref: k,
        label: r === "add" ? `${c.name} API key` : `New ${c.name} key`,
        hideLabel: !0,
        size: "sm",
        placeholder: c.placeholder,
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "off",
        spellCheck: !1,
        "aria-describedby": v,
        "aria-invalid": m.tone === "bad" || void 0,
        readOnly: $,
        value: g,
        onChange: (_) => {
          y(_.target.value), i.name === "edit" && i.error && u({ name: "edit", submitted: i.submitted });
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
          I.current?.abort(), x();
        },
        children: "Cancel"
      }
    ),
    /* @__PURE__ */ e(J, { type: "submit", size: "sm", className: a.save, loading: i.name === "testing" || i.name === "saving", children: i.name === "connected" ? /* @__PURE__ */ p(we, { children: [
      /* @__PURE__ */ e(ve, {}),
      r === "add" ? "Saved" : "Rotated"
    ] }) : B }),
    /* @__PURE__ */ e("p", { id: v, className: a.help, "data-tone": m.tone, "aria-live": "polite", children: /* @__PURE__ */ e(Z, { id: m.id, children: /* @__PURE__ */ p("span", { className: a.helpInner, children: [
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
          y(f()), u({ name: "edit", submitted: !1 }), k.current?.focus();
        },
        children: "Use sample key"
      }
    ) : null
  ] });
}
const dn = 1450, un = 3e4, ee = (...n) => n.filter(Boolean).join(" ");
function wn({
  keys: n,
  defaultKeys: r,
  onKeysChange: h,
  providers: d = nn,
  onTest: b,
  onSave: x,
  onRemove: z,
  onCopy: f,
  sampleKey: c,
  revealDuration: v = 5e3,
  undoDuration: k = 5e3,
  loading: g = !1,
  title: y = "Provider keys",
  description: i,
  footer: u,
  className: I
}) {
  const q = ye(), H = N(null), [O, $] = M(() => r ?? []), P = n ?? O, R = N(P);
  R.current = P;
  const [D, A] = M(() => Date.now()), [m, B] = M(""), [_, E] = M({}), [U, Q] = M(null), [L, j] = M({}), [re, oe] = M({}), [V, te] = M(null), G = N(/* @__PURE__ */ new Map()), ce = N(/* @__PURE__ */ new Set()), ie = N(null), Ae = N(0), ne = N(/* @__PURE__ */ new Map()), F = B, le = (t, s, o) => {
    clearTimeout(G.current.get(t)), G.current.set(t, window.setTimeout(() => {
      G.current.delete(t), o();
    }, s));
  }, de = (t) => {
    R.current = t, n === void 0 && $(t), h?.(t);
  }, ue = (t) => {
    const s = R.current, o = s.findIndex((l) => l.provider === t.provider);
    de(o < 0 ? [...s, t] : s.map((l, w) => w === o ? t : l));
  }, X = (t) => ie.current = t;
  ke(() => {
    const t = setInterval(() => A(Date.now()), un), s = G.current, o = ce.current, l = ne.current;
    return () => {
      clearInterval(t);
      for (const w of s.values()) clearTimeout(w);
      for (const w of o) w.abort();
      for (const w of [...l.values()]) w(!0);
    };
  }, []), _e(() => {
    const t = ie.current;
    t && (ie.current = null, H.current?.querySelector(`${t}:not([inert] *)`)?.focus());
  });
  const me = new Map(P.map((t) => [t.provider, t])), Me = (t) => {
    const s = me.get(t);
    return !!s && s.status !== "unset";
  }, ze = (t) => {
    const s = T[t].name;
    if (_[t]) {
      E(({ [t]: o, ...l }) => l), clearTimeout(G.current.get(`reveal:${t}`)), F(`${s} key hidden.`);
      return;
    }
    E((o) => ({ ...o, [t]: !0 })), F(`${s} key shown for ${Math.round(v / 1e3)} seconds.`), le(`reveal:${t}`, v, () => E(({ [t]: o, ...l }) => l));
  }, Te = (t) => {
    const s = me.get(t)?.value;
    s && (navigator.clipboard?.writeText(s).catch(() => {
    }), Q(t), F(`${T[t].name} key copied to the clipboard`), f?.(t), le("copied", dn, () => Q(null)));
  }, Re = async (t) => {
    if (L[t]) return;
    const s = T[t].name;
    j((C) => ({ ...C, [t]: !0 })), F(`Testing the ${s} key.`);
    const o = new AbortController();
    ce.current.add(o);
    let l;
    try {
      l = await b({ provider: t, signal: o.signal });
    } catch {
      if (o.signal.aborted) return;
      l = { ok: !1, error: "The test could not reach the provider" };
    } finally {
      ce.current.delete(o);
    }
    const w = Date.now();
    A(w), j(({ [t]: C, ...W }) => W);
    const K = R.current.find((C) => C.provider === t);
    K && (l.ok ? (ue({ ...K, status: "connected", lastUsedAt: w, checkedAt: w, error: void 0 }), F(`${s} connected.${l.detail ? ` ${l.detail}.` : ""}`)) : (ue({ ...K, status: "invalid", checkedAt: w, error: l.error }), F(`${s} rejected the key: ${l.error}.`)));
  }, Fe = (t) => {
    const s = R.current, o = s.findIndex((C) => C.provider === t);
    if (o < 0) return;
    const l = Date.now();
    A(l), oe((C) => ({ ...C, [t]: { previous: s[o], index: o, at: l } })), E(({ [t]: C, ...W }) => W), V?.provider === t && te(null), de(s.filter((C, W) => W !== o)), F(`${T[t].name} key removed. Undo is available for ${Math.round(k / 1e3)} seconds.`), X(`[data-undo="${t}"]`);
    const w = { previous: s[o], index: o }, K = (C) => {
      ne.current.delete(t), C || (oe(({ [t]: W, ...Be }) => Be), document.activeElement?.matches(`[data-undo="${t}"]`) && X(`[data-add="${t}"]`)), Promise.resolve().then(() => z(t)).catch(() => {
        C || (ge(t, w), F(`The ${T[t].name} key could not be removed. It is back in the list.`));
      });
    };
    ne.current.set(t, K), le(`undo:${t}`, k, () => K(!1));
  }, ge = (t, s) => {
    const o = R.current.filter((l) => l.provider !== t);
    de([...o.slice(0, s.index), s.previous, ...o.slice(s.index)]), A(Date.now());
  }, Se = (t) => {
    const s = re[t];
    s && (clearTimeout(G.current.get(`undo:${t}`)), ne.current.delete(t), oe(({ [t]: o, ...l }) => l), ge(t, s), F(`${T[t].name} key restored.`), X(`[data-remove="${t}"]`));
  }, be = (t, s, o) => {
    if (V?.provider === t && V.from === o) return xe();
    te({ provider: t, mode: s, from: o, session: ++Ae.current });
  }, xe = (t) => {
    if (!V) return;
    const { provider: s, mode: o, from: l } = V;
    te(null), X(l === "header" ? "header button" : o === "add" ? `[data-add="${s}"]` : `[data-rotate="${s}"]`);
  }, Oe = (t, s, o) => {
    const l = Date.now();
    A(l), ue({ provider: t, status: "connected", value: s, lastUsedAt: void 0, checkedAt: l }), F(`${T[t].name} key ${o === "add" ? "added" : "rotated"} and connected.`), te(null), X(`[data-rotate="${t}"]`);
  }, he = d.find((t) => !Me(t) && !re[t]);
  return /* @__PURE__ */ p("section", { ref: H, className: ee(a.root, I), "aria-labelledby": q, children: [
    /* @__PURE__ */ p("header", { className: a.header, children: [
      /* @__PURE__ */ p("div", { className: a.heading, children: [
        /* @__PURE__ */ e("h3", { id: q, className: a.title, children: y }),
        i ? /* @__PURE__ */ e("p", { className: a.description, children: i }) : null
      ] }),
      /* @__PURE__ */ p(
        J,
        {
          type: "button",
          variant: "secondary",
          size: "sm",
          className: a.headerButton,
          disabled: g || !he,
          "aria-expanded": V?.from === "header" ? !0 : void 0,
          onClick: () => he && be(he, "add", "header"),
          children: [
            /* @__PURE__ */ e($e, {}),
            "Add key"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("ul", { className: a.list, "aria-label": "API keys by provider", "aria-busy": g || void 0, children: d.map(
      (t) => g ? /* @__PURE__ */ e(hn, {}, t) : /* @__PURE__ */ e(
        mn,
        {
          provider: t,
          entry: me.get(t),
          now: D,
          revealed: !!_[t],
          copied: U === t,
          testing: !!L[t],
          removal: re[t],
          editing: V?.provider === t ? V : null,
          revealDuration: v,
          actions: { reveal: ze, copy: Te, retest: Re, remove: Fe, undo: Se, openForm: be },
          form: {
            onTest: b,
            onSave: x,
            sampleKey: c,
            onCancel: () => xe(),
            onSaved: Oe
          }
        },
        t
      )
    ) }),
    u == null ? null : /* @__PURE__ */ e("div", { className: a.footer, children: u }),
    /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: m })
  ] });
}
function mn({ provider: n, entry: r, now: h, revealed: d, copied: b, testing: x, removal: z, editing: f, revealDuration: c, actions: v, form: k }) {
  const g = T[n], y = r?.status ?? "unset", i = y !== "unset", u = g.name, I = Math.round(c / 1e3), q = N(f);
  f && (q.current = f);
  const H = i ? d && r?.value ? /* @__PURE__ */ e("span", { className: ee(a.mono, a.revealed), children: r.value }) : /* @__PURE__ */ p("span", { className: a.mono, children: [
    /* @__PURE__ */ e("span", { className: a.prefix, children: g.displayPrefix(r?.value) }),
    /* @__PURE__ */ e("span", { className: a.dots, children: "••••" }),
    /* @__PURE__ */ e("span", { children: r ? qe(r) : "" })
  ] }) : /* @__PURE__ */ p("span", { className: a.hint, children: [
    "Get one at ",
    g.console
  ] }), O = i ? d ? "revealed" : `masked:${r?.value ?? r?.last4}` : "hint", $ = x ? "testing" : y, P = /* @__PURE__ */ p("span", { className: a.statusInner, children: [
    $ === "testing" ? /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }) : $ === "connected" ? /* @__PURE__ */ e(Ce, { className: a.ok }) : $ === "invalid" ? /* @__PURE__ */ e(Ne, { className: a.bad }) : /* @__PURE__ */ e(Qe, { className: a.idle }),
    /* @__PURE__ */ e("span", { children: { testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[$] })
  ] }), R = `${u}: ${{ testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[$]}. ${y === "invalid" ? `${r?.error ?? "The key was rejected"}. Test again` : "Test connection"}`, D = z ? `Removed ${fe(z.at, h)}` : y === "connected" ? r?.lastUsedAt !== void 0 ? `Used ${fe(r.lastUsedAt, h)}` : "Not used yet" : y === "invalid" && r?.checkedAt !== void 0 ? `Rejected ${fe(r.checkedAt, h)}` : "", A = i ? "icons" : z ? "undo" : "add", m = i ? /* @__PURE__ */ p("span", { className: a.iconRow, children: [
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
          disabled: !r?.value,
          onClick: () => v.reveal(n),
          children: d ? /* @__PURE__ */ e(Ye, {}) : /* @__PURE__ */ e(Xe, {})
        }
      ) }),
      d && /* @__PURE__ */ e("svg", { className: a.countdown, viewBox: "0 0 32 32", "aria-hidden": "true", style: { "--reveal-ms": `${c}ms` }, children: /* @__PURE__ */ e("circle", { cx: "16", cy: "16", r: "15", pathLength: "100" }) })
    ] }),
    /* @__PURE__ */ e(Y, { content: b ? "Copied" : "Copy key", closeOnClick: !1, children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: ee(b && a.copied),
        "aria-label": `Copy the ${u} key`,
        disabled: !r?.value,
        onClick: () => v.copy(n),
        children: b ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(et, {})
      }
    ) }),
    /* @__PURE__ */ e(Y, { content: y === "invalid" ? "Replace key" : "Rotate key", children: /* @__PURE__ */ e(
      ae,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        "data-rotate": n,
        "aria-expanded": !!f,
        "aria-label": `${y === "invalid" ? "Replace" : "Rotate"} the ${u} key`,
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
  ] }) : z ? /* @__PURE__ */ e(J, { type: "button", variant: "secondary", size: "sm", className: a.pill, "data-undo": n, "aria-label": `Undo removing the ${u} key`, onClick: () => v.undo(n), children: "Undo" }) : /* @__PURE__ */ p(
    J,
    {
      type: "button",
      variant: "secondary",
      size: "sm",
      className: a.pill,
      "data-add": n,
      "aria-expanded": !!f,
      "aria-label": `Add ${g.article} ${u} key`,
      onClick: () => v.openForm(n, "add", "row"),
      children: [
        /* @__PURE__ */ e($e, {}),
        "Add key"
      ]
    }
  ), B = q.current;
  return /* @__PURE__ */ p("li", { className: a.row, "data-state": x ? "testing" : y, "data-editing": f ? "" : void 0, children: [
    /* @__PURE__ */ e("span", { className: a.mark, children: /* @__PURE__ */ e(g.Mark, {}) }),
    /* @__PURE__ */ e("span", { className: a.name, children: u }),
    /* @__PURE__ */ e("span", { className: a.key, children: /* @__PURE__ */ e(Z, { id: O, children: H }) }),
    /* @__PURE__ */ e("span", { className: a.status, children: i ? /* @__PURE__ */ e(Y, { content: y === "invalid" ? `${r?.error ?? "The key was rejected"}. Test again` : "Test connection", children: /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ee(a.statusChip, a.statusButton),
        "data-status": n,
        "data-testing": x || void 0,
        "aria-label": R,
        onClick: () => v.retest(n),
        children: /* @__PURE__ */ e(Z, { id: $, children: P })
      }
    ) }) : /* @__PURE__ */ e("span", { className: a.statusChip, children: /* @__PURE__ */ e(Z, { id: $, children: P }) }) }),
    /* @__PURE__ */ e("span", { className: a.meta, children: /* @__PURE__ */ e(Z, { id: D, children: /* @__PURE__ */ e("span", { className: a.metaText, children: D }) }) }),
    /* @__PURE__ */ e("span", { className: a.actions, children: /* @__PURE__ */ e(Z, { id: A, className: a.actionSwap, children: m }) }),
    /* @__PURE__ */ e(en, { open: !!f, className: a.formWrap, children: B && /* @__PURE__ */ e(
      ln,
      {
        provider: n,
        mode: B.mode,
        stored: r,
        onTest: k.onTest,
        onSave: (_) => k.onSave(n, _, B.mode),
        sampleKey: k.sampleKey && (() => k.sampleKey(n)),
        onCancel: k.onCancel,
        onSaved: (_) => k.onSaved(n, _, B.mode)
      },
      B.session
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
  wn as ProviderKeys
};
