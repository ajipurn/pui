import "./provider-keys.css";
import { jsxs as f, jsx as e, Fragment as oe } from "react/jsx-runtime";
import { useRef as M, useState as I, useLayoutEffect as ee, useEffect as W, useId as ie } from "react";
import { createPortal as ze } from "react-dom";
function z({ children: t, className: r }) {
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
const ge = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M5 12h14" }),
  /* @__PURE__ */ e("path", { d: "M12 5v14" })
] }), we = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), xe = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Ee = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10.1 2.182a10 10 0 0 1 3.8 0" }),
  /* @__PURE__ */ e("path", { d: "M13.9 21.818a10 10 0 0 1-3.8 0" }),
  /* @__PURE__ */ e("path", { d: "M17.609 3.721a10 10 0 0 1 2.69 2.7" }),
  /* @__PURE__ */ e("path", { d: "M2.182 13.9a10 10 0 0 1 0-3.8" }),
  /* @__PURE__ */ e("path", { d: "M20.279 17.609a10 10 0 0 1-2.7 2.69" }),
  /* @__PURE__ */ e("path", { d: "M21.818 10.1a10 10 0 0 1 0 3.8" }),
  /* @__PURE__ */ e("path", { d: "M3.721 6.391a10 10 0 0 1 2.7-2.69" }),
  /* @__PURE__ */ e("path", { d: "M6.391 20.279a10 10 0 0 1-2.69-2.7" })
] }), Pe = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
] }), Ue = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }),
  /* @__PURE__ */ e("path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }),
  /* @__PURE__ */ e("path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }),
  /* @__PURE__ */ e("path", { d: "m2 2 20 20" })
] }), Be = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
] }), ve = ({ className: t }) => /* @__PURE__ */ e(z, { className: t, children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), Ve = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }),
  /* @__PURE__ */ e("path", { d: "M21 3v5h-5" }),
  /* @__PURE__ */ e("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }),
  /* @__PURE__ */ e("path", { d: "M8 16H3v5" })
] }), De = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M10 11v6" }),
  /* @__PURE__ */ e("path", { d: "M14 11v6" }),
  /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
  /* @__PURE__ */ e("path", { d: "M3 6h18" }),
  /* @__PURE__ */ e("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), je = ({ className: t }) => /* @__PURE__ */ f(z, { className: t, children: [
  /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ e("path", { d: "m9 12 2 2 4-4" })
] }), We = "_root_36lab_1", He = "_tooltip_36lab_35", Ge = "_header_36lab_52", Ze = "_heading_36lab_60", Ke = "_title_36lab_65", qe = "_description_36lab_74", Ye = "_headerButton_36lab_82", Qe = "_list_36lab_119", Je = "_row_36lab_127", Xe = "_mark_36lab_139", et = "_name_36lab_153", tt = "_key_36lab_165", nt = "_status_36lab_176", at = "_meta_36lab_184", st = "_actions_36lab_197", ot = "_formWrap_36lab_205", rt = "_mono_36lab_253", it = "_prefix_36lab_264", lt = "_dots_36lab_265", ct = "_revealed_36lab_273", dt = "_hint_36lab_277", ut = "_metaText_36lab_278", ht = "_statusChip_36lab_290", pt = "_statusButton_36lab_310", mt = "_statusInner_36lab_321", ft = "_spinner_36lab_335", _t = "_ok_36lab_339", vt = "_bad_36lab_343", bt = "_idle_36lab_347", kt = "_swap_36lab_352", yt = "_swapItem_36lab_358", gt = "_swapIn_36lab_366", wt = "_swapInWait_36lab_370", xt = "_swapOut_36lab_374", $t = "_actionSwap_36lab_399", Nt = "_iconRow_36lab_404", Mt = "_icon_36lab_404", At = "_copied_36lab_440", Ct = "_iconSwap_36lab_444", It = "_iconSlot_36lab_445", Tt = "_iconIn_36lab_458", St = "_iconOut_36lab_462", Lt = "_countdown_36lab_481", Ot = "_pill_36lab_506", Rt = "_danger_36lab_547", Ft = "_formButton_36lab_572", zt = "_sample_36lab_573", Et = "_footer_36lab_579", Pt = "_srOnly_36lab_598", Ut = "_collapse_36lab_631", Bt = "_form_36lab_205", Vt = "_input_36lab_664", Dt = "_cancel_36lab_734", jt = "_save_36lab_740", Wt = "_saveLabel_36lab_757", Ht = "_saveCheck_36lab_764", Gt = "_help_36lab_789", Zt = "_helpInner_36lab_808", Kt = "_helpOk_36lab_822", qt = "_helpText_36lab_826", Yt = "_shimmer_36lab_838", Qt = "_skeleton_36lab_884", Jt = "_tooltipText_36lab_932", a = {
  root: We,
  tooltip: He,
  header: Ge,
  heading: Ze,
  title: Ke,
  description: qe,
  headerButton: Ye,
  list: Qe,
  row: Je,
  mark: Xe,
  name: et,
  key: tt,
  status: nt,
  meta: at,
  actions: st,
  formWrap: ot,
  mono: rt,
  prefix: it,
  dots: lt,
  revealed: ct,
  hint: dt,
  metaText: ut,
  statusChip: ht,
  statusButton: pt,
  statusInner: mt,
  spinner: ft,
  ok: _t,
  bad: vt,
  idle: bt,
  swap: kt,
  swapItem: yt,
  swapIn: gt,
  swapInWait: wt,
  swapOut: xt,
  actionSwap: $t,
  iconRow: Nt,
  icon: Mt,
  copied: At,
  iconSwap: Ct,
  iconSlot: It,
  iconIn: Tt,
  iconOut: St,
  countdown: Lt,
  pill: Ot,
  danger: Rt,
  formButton: Ft,
  sample: zt,
  footer: Et,
  srOnly: Pt,
  collapse: Ut,
  form: Bt,
  input: Vt,
  cancel: Dt,
  save: jt,
  saveLabel: Wt,
  saveCheck: Ht,
  help: Gt,
  helpInner: Zt,
  helpOk: Kt,
  helpText: qt,
  shimmer: Yt,
  skeleton: Qt,
  tooltipText: Jt
}, re = (...t) => t.filter(Boolean).join(" "), Xt = {
  text: { box: a.swap, item: a.swapItem, in: a.swapIn, inWait: a.swapInWait, out: a.swapOut },
  icon: { box: a.iconSwap, item: a.iconSlot, in: a.iconIn, inWait: a.iconIn, out: a.iconOut }
};
function E({
  id: t,
  children: r,
  className: s,
  wait: o,
  kind: h = "text"
}) {
  const v = Xt[h], b = M(r), [i, c] = I({ id: t, prev: null, n: 0 });
  return i.id !== t && c({ id: t, prev: b.current, n: i.n + 1 }), ee(() => {
    b.current = r;
  }), W(() => {
    if (i.prev === null) return;
    const k = setTimeout(() => c((y) => y.n === i.n ? { ...y, prev: null } : y), 110);
    return () => clearTimeout(k);
  }, [i.n, i.prev]), /* @__PURE__ */ f("span", { className: re(v.box, s), "aria-hidden": h === "icon" || void 0, children: [
    i.prev !== null && /* @__PURE__ */ e("span", { className: re(v.item, v.out), "aria-hidden": "true", inert: !0, children: i.prev }, `out${i.n}`),
    /* @__PURE__ */ e("span", { className: re(v.item, i.n > 0 && (o ? v.inWait : v.in)), children: r }, i.n)
  ] });
}
const me = 18;
function en({ open: t, children: r, className: s }) {
  const [o, h] = I(t), v = M(null), b = M({ x: 0, v: 0, raf: 0 });
  return t && !o && h(!0), ee(() => {
    const i = v.current;
    if (!i) return;
    const c = b.current, k = t ? i.scrollHeight : 0;
    t && !c.raf && c.x === 0 && (i.style.height = "0px"), i.dataset.state = t ? "open" : "closed";
    let y = performance.now();
    cancelAnimationFrame(c.raf);
    const $ = (u) => {
      const w = Math.min(0.064, (u - y) / 1e3);
      y = u;
      const g = c.x - k, C = Math.exp(-me * w), N = c.v + me * g;
      if (c.x = k + (g + N * w) * C, c.v = (N - me * (g + N * w)) * C, Math.abs(c.x - k) < 0.3 && Math.abs(c.v) < 3) {
        c.x = k, c.v = 0, c.raf = 0, i.style.height = t ? "auto" : "0px", t || h(!1);
        return;
      }
      i.style.height = `${c.x}px`, c.raf = requestAnimationFrame($);
    };
    return t || (c.x = i.getBoundingClientRect().height), c.raf = requestAnimationFrame($), () => {
      cancelAnimationFrame(c.raf), c.raf = 0;
    };
  }, [t, o]), W(() => () => cancelAnimationFrame(b.current.raf), []), o ? /* @__PURE__ */ e("div", { ref: v, className: re(a.collapse, s), "data-state": t ? "open" : "closed", inert: !t, children: r }) : null;
}
const $e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", X = (t, r = $e) => {
  const s = crypto.getRandomValues(new Uint8Array(t));
  return Array.from(s, (o) => r[o % r.length]).join("");
}, fe = `${$e}_-`, O = {
  anthropic: {
    name: "Anthropic",
    article: "an",
    console: "console.anthropic.com",
    placeholder: "sk-ant-api03-…",
    prefix: "sk-ant-",
    pattern: /^sk-ant-[a-z]+\d{2}-[\w-]{40,}$/,
    rule: "Anthropic keys start with sk-ant-",
    model: "Claude Opus 5.5",
    latency: 444,
    displayPrefix: () => "sk-ant-",
    sample: () => `sk-ant-api03-${X(95, fe)}`,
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
    model: "GPT-6.1 Sol",
    latency: 379,
    displayPrefix: (t) => t === void 0 || t.startsWith("sk-proj-") ? "sk-proj-" : "sk-",
    sample: () => `sk-proj-${X(128, fe)}`,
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
    model: "Gemini 4 Argon",
    latency: 392,
    displayPrefix: () => "AIza",
    sample: () => `AIzaSy${X(33, fe)}`,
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
    model: "Mistral Large 4",
    latency: 379,
    displayPrefix: () => "",
    sample: () => X(32),
    Mark: () => /* @__PURE__ */ f("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Mistral AI", "aria-hidden": "true", children: [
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
    model: "Grok 4.7",
    latency: 392,
    displayPrefix: () => "xai-",
    sample: () => `xai-${X(80)}`,
    Mark: () => /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", fillRule: "evenodd", role: "img", "aria-label": "xAI", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M6.469 8.776L16.512 23h-4.464L2.005 8.776H6.47zm-.004 7.9l2.233 3.164L6.467 23H2l4.465-6.324zM22 2.582V23h-3.659V7.764L22 2.582zM22 1l-9.952 14.095-2.233-3.163L17.533 1H22z" }) })
  }
}, se = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function tn() {
  const t = ie();
  return /* @__PURE__ */ f("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("path", { d: se, fill: "#3186FF" }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${t}0)` }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${t}1)` }),
    /* @__PURE__ */ e("path", { d: se, fill: `url(#${t}2)` }),
    /* @__PURE__ */ f("defs", { children: [
      /* @__PURE__ */ f("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${t}0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ f("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${t}1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ f("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${t}2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ e("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const nn = ["anthropic", "openai", "google", "mistral", "xai"];
function an(t, r) {
  const s = O[t], o = r.trim();
  return o ? s.pattern.test(o) ? "ok" : s.prefix && !o.startsWith(s.prefix) && !s.prefix.startsWith(o) || s.maxLength !== void 0 && o.length > s.maxLength || s.forbidden?.test(o) ? "bad" : "incomplete" : "empty";
}
function Ne(t) {
  return t.value ? t.value.slice(-4) : t.last4 ?? "";
}
function sn(t) {
  return `${O[t.provider].displayPrefix(t.value)}••••${Ne(t)}`;
}
const on = (t) => t instanceof Date ? t.getTime() : typeof t == "string" ? Date.parse(t) : t;
function _e(t, r) {
  const s = Math.max(0, r - on(t)), o = Math.floor(s / 6e4);
  if (o < 1) return "just now";
  if (o < 60) return `${o} min ago`;
  const h = Math.floor(o / 60);
  if (h < 24) return `${h} h ago`;
  const v = Math.floor(h / 24);
  return v === 1 ? "yesterday" : `${v} days ago`;
}
function rn(t = Date.now()) {
  return [
    { provider: "anthropic", status: "connected", value: "sk-ant-api03-eYgMU06SvpOdf6nN9lURze6EYWS6PaYPnhFlcwVc5QIzNVxM6F9ZRnone-6Mm6ELCeX1pVkPetNvRupr9rZhGrdkYoD4f2a", lastUsedAt: t - 2 * 6e4 },
    { provider: "openai", status: "connected", value: "sk-proj-joW0m5EsjYx3k1QDHt7DZMbnIcwi5p6te-gASRh5Q1gD-FqXdGUVQhJd2ddCcvdbE4fP1UnTjKMAOYECVqgvlnlvNASLBLkbo5QZUnvsKur3rwkKn0s2fxYlJ2Uj9c1e", lastUsedAt: t - 14 * 6e4 },
    { provider: "google", status: "connected", value: "AIzaSy9_ExVruZRmEvYh4_38g9EgwA-QxnLQk7w", lastUsedAt: t - 26 * 36e5 },
    { provider: "mistral", status: "invalid", value: "TmC9U9AIkxZnWP4R75wJ0Prr58qBh7Qd", checkedAt: t - 3 * 864e5, error: "401 Unauthorized, the key was revoked" }
  ];
}
const ln = 950, cn = 750;
function dn({ provider: t, mode: r, stored: s, testKey: o, onCancel: h, onSaved: v }) {
  const b = O[t], i = ie(), c = ie(), k = M(null), [y, $] = I(""), [u, w] = I({ name: "edit", submitted: !1 }), g = M(null), C = M(0), [N] = I(() => r === "rotate" && s ? sn(s) : null);
  ee(() => {
    k.current?.focus({ preventScroll: !0 });
  }, []), W(
    () => () => {
      g.current?.abort(), clearTimeout(C.current);
    },
    []
  );
  const R = an(t, y), m = u.name !== "edit", d = async (A) => {
    if (A?.preventDefault(), m) return;
    if (R !== "ok") {
      w({ name: "edit", submitted: !0 });
      return;
    }
    const j = y.trim();
    w({ name: "testing" });
    const B = new AbortController();
    g.current = B;
    let V;
    try {
      V = o ? await o({ provider: t, key: j, signal: B.signal }) : await new Promise((te, q) => {
        const Y = setTimeout(() => te({ ok: !0, detail: `${b.model} answered in ${b.latency} ms` }), ln);
        B.signal.addEventListener("abort", () => {
          clearTimeout(Y), q(B.signal.reason);
        });
      });
    } catch {
      if (B.signal.aborted) return;
      V = { ok: !1, error: "The test could not reach the provider" };
    }
    if (!V.ok) {
      w({ name: "edit", submitted: !0, error: V.error }), requestAnimationFrame(() => k.current?.focus());
      return;
    }
    w({ name: "connected", detail: V.detail }), C.current = window.setTimeout(() => v(j), cn);
  }, F = (A) => {
    A.key === "Escape" && (A.preventDefault(), A.stopPropagation(), g.current?.abort(), h());
  }, Z = N !== null ? { id: "idle", tone: "muted", text: /* @__PURE__ */ f(oe, { children: [
    "Replaces ",
    /* @__PURE__ */ e("span", { className: a.mono, children: N }),
    " once the new key connects"
  ] }) } : { id: "idle", tone: "muted", text: `Create one at ${b.console}` }, S = (A) => ({ id: `bad:${A}`, tone: "bad", icon: "bad", text: A });
  let x;
  u.name === "testing" ? x = { id: "testing", tone: "muted", icon: "spin", text: "Testing connection", shimmer: !0 } : u.name === "connected" ? x = { id: "connected", tone: "ok", icon: "connected", text: `Connected${u.detail ? ` · ${u.detail}` : ""}` } : u.error && R !== "empty" ? x = S(u.error) : R === "ok" ? x = { id: "ok", tone: "ok", icon: "check", text: "Format looks right" } : R === "bad" ? x = S(b.rule) : u.submitted ? R === "empty" ? x = S(`Paste ${b.article} ${b.name} key first`) : x = S(`That ${b.name} key looks incomplete`) : x = Z;
  const K = r === "add" ? "Save key" : "Rotate", L = u.name === "testing" ? "testing" : u.name === "connected" ? "saved" : "label";
  return /* @__PURE__ */ f("form", { className: a.form, noValidate: !0, "data-phase": u.name, onSubmit: d, onKeyDown: F, children: [
    /* @__PURE__ */ e("label", { htmlFor: i, className: a.srOnly, children: r === "add" ? `${b.name} API key` : `New ${b.name} key` }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: k,
        id: i,
        className: a.input,
        placeholder: b.placeholder,
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "off",
        spellCheck: !1,
        "aria-describedby": c,
        "aria-invalid": x.tone === "bad" || void 0,
        "data-tone": x.tone === "bad" ? "bad" : u.name === "connected" ? "ok" : void 0,
        readOnly: m,
        value: y,
        onChange: (A) => {
          $(A.target.value), u.name === "edit" && u.error && w({ name: "edit", submitted: u.submitted });
        }
      }
    ),
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: `${a.formButton} ${a.cancel}`,
        onClick: () => {
          g.current?.abort(), h();
        },
        children: "Cancel"
      }
    ),
    /* @__PURE__ */ e("button", { type: "submit", className: `${a.formButton} ${a.save}`, "aria-disabled": m || void 0, children: /* @__PURE__ */ e(E, { id: L, wait: !0, children: /* @__PURE__ */ e("span", { className: a.saveLabel, children: L === "testing" ? /* @__PURE__ */ f(oe, { children: [
      /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }),
      "Testing"
    ] }) : L === "saved" ? /* @__PURE__ */ f(oe, { children: [
      /* @__PURE__ */ e(ve, { className: a.saveCheck }),
      r === "add" ? "Saved" : "Rotated"
    ] }) : K }) }) }),
    /* @__PURE__ */ e("p", { id: c, className: a.help, "data-tone": x.tone, "aria-live": "polite", children: /* @__PURE__ */ e(E, { id: x.id, children: /* @__PURE__ */ f("span", { className: a.helpInner, children: [
      x.icon === "spin" ? /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }) : x.icon === "check" ? /* @__PURE__ */ e(ve, { className: a.helpOk }) : x.icon === "connected" ? /* @__PURE__ */ e(we, { className: a.helpOk }) : x.icon === "bad" ? /* @__PURE__ */ e(xe, {}) : null,
      /* @__PURE__ */ e("span", { className: a.helpText, children: x.shimmer ? /* @__PURE__ */ e("span", { className: a.shimmer, children: x.text }) : x.text })
    ] }) }) }),
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: a.sample,
        disabled: m,
        onClick: () => {
          $(b.sample()), w({ name: "edit", submitted: !1 }), k.current?.focus();
        },
        children: "Use sample key"
      }
    )
  ] });
}
const un = 250, hn = 300, pn = 8, mn = 100;
function fn(t, r, s) {
  const [o, h] = I(null), v = M(0), b = M(0), i = M(!1), c = M(null), k = M(s);
  k.current = s, W(() => {
    if (!s) return;
    const m = t.current?.querySelector(`[data-tip="${s}"]:not([inert] *)`);
    m && h({ id: s, el: m });
  }, [s, t]);
  const y = (m) => {
    const d = m?.closest?.("[data-tip]");
    return d && t.current?.contains(d) && !d.closest("[inert]") ? d : null;
  }, $ = (m) => {
    clearTimeout(v.current), h({ id: m.dataset.tip, el: m });
  }, u = () => {
    clearTimeout(v.current), !k.current && h((m) => (m && (b.current = performance.now()), null));
  };
  W(() => {
    const m = () => i.current = !1;
    return document.addEventListener("pointerup", m), () => {
      document.removeEventListener("pointerup", m), clearTimeout(v.current);
    };
  }, []);
  const w = {
    onPointerOver(m) {
      if (m.pointerType === "touch") return;
      const d = y(m.target);
      !d || d === o?.el || d === c.current || (clearTimeout(v.current), o || performance.now() - b.current < hn ? $(d) : v.current = window.setTimeout(() => $(d), un));
    },
    onPointerOut(m) {
      const d = y(m.target);
      !d || d.contains(m.relatedTarget) || (c.current === d && (c.current = null), clearTimeout(v.current), o?.el === d && u());
    },
    onPointerDown(m) {
      i.current = !0;
      const d = y(m.target);
      !d || "tipKeep" in d.dataset || (c.current = d, u());
    },
    onFocus(m) {
      const d = y(m.target);
      d && !i.current && $(d);
    },
    onBlur(m) {
      const d = y(m.target);
      d && o?.el === d && u();
    },
    onKeyDown(m) {
      m.key === "Escape" && o && u();
    }
  }, g = s ? t.current?.querySelector(`[data-tip="${s}"]:not([inert] *)`) : null, C = g && s ? { id: s, el: g } : o && o.el.isConnected ? o : null, N = C ? r(C.id) : null, R = /* @__PURE__ */ e(_n, { anchor: N ? C.el : null, text: N });
  return { handlers: w, layer: R };
}
function _n({ anchor: t, text: r }) {
  const [s, o] = I(null), [h, v] = I(!1), b = M(null);
  return t && r && (s?.anchor !== t || s.text !== r || h) ? (o({ anchor: t, text: r, n: s && s.anchor === t && !h ? s.n : (s?.n ?? 0) + 1 }), h && v(!1)) : !t && s && !h && v(!0), W(() => {
    if (!h) return;
    const i = setTimeout(() => {
      o(null), v(!1);
    }, mn);
    return () => clearTimeout(i);
  }, [h]), ee(() => {
    const i = b.current;
    if (!i || !s) return;
    let c = 0, k = "";
    const y = () => {
      const $ = s.anchor.getBoundingClientRect(), u = i.offsetWidth, w = i.offsetHeight, g = Math.min(Math.max(8, $.left + $.width / 2 - u / 2), innerWidth - u - 8), C = $.top - pn - w, N = `${g}px ${C}px`;
      N !== k && (i.style.translate = k = N), c = requestAnimationFrame(y);
    };
    return y(), () => cancelAnimationFrame(c);
  }), s ? ze(
    /* @__PURE__ */ e("div", { ref: b, role: "tooltip", className: a.tooltip, "data-closing": h || void 0, children: /* @__PURE__ */ e(E, { id: s.text, className: a.tooltipText, children: s.text }) }, s.n),
    document.body
  ) : null;
}
const vn = 1450, bn = 750, kn = 3e4, G = (...t) => t.filter(Boolean).join(" ");
function yn(t, r, s, o) {
  return new Promise((h, v) => {
    const b = setTimeout(() => {
      r?.status === "invalid" ? h({ ok: !1, error: r.error ?? "The provider rejected the key" }) : h({ ok: !0, detail: `${O[t].model} answered in ${O[t].latency} ms` });
    }, s);
    o.addEventListener("abort", () => {
      clearTimeout(b), v(o.reason);
    });
  });
}
function An({
  keys: t,
  defaultKeys: r,
  onKeysChange: s,
  providers: o = nn,
  testKey: h,
  onSave: v,
  onRemove: b,
  onCopy: i,
  revealDuration: c = 5e3,
  undoDuration: k = 5e3,
  loading: y = !1,
  title: $ = "Provider keys",
  description: u,
  footer: w,
  className: g
}) {
  const C = ie(), N = M(null), [R, m] = I(() => r ?? rn()), d = t ?? R, F = M(d);
  F.current = d;
  const [Z, S] = I(() => Date.now()), [x, K] = I(""), [L, A] = I({}), [j, B] = I(null), [V, te] = I({}), [q, Y] = I({}), [D, ne] = I(null), H = M(/* @__PURE__ */ new Map()), le = M(/* @__PURE__ */ new Set()), ce = M(null), Me = M(0), Ae = !h, P = (n, l = !0) => K(l && Ae ? `${n} Simulated, nothing was sent.` : n), de = (n, l, p) => {
    clearTimeout(H.current.get(n)), H.current.set(n, window.setTimeout(() => {
      H.current.delete(n), p();
    }, l));
  }, ue = (n) => {
    F.current = n, t === void 0 && m(n), s?.(n);
  }, he = (n) => {
    const l = F.current, p = l.findIndex((_) => _.provider === n.provider);
    ue(p < 0 ? [...l, n] : l.map((_, T) => T === p ? n : _));
  }, Q = (n) => ce.current = n;
  W(() => {
    const n = setInterval(() => S(Date.now()), kn), l = H.current, p = le.current;
    return () => {
      clearInterval(n);
      for (const _ of l.values()) clearTimeout(_);
      for (const _ of p) _.abort();
    };
  }, []), ee(() => {
    const n = ce.current;
    n && (ce.current = null, N.current?.querySelector(`${n}:not([inert] *)`)?.focus());
  });
  const J = new Map(d.map((n) => [n.provider, n])), Ce = (n) => {
    const l = J.get(n);
    return !!l && l.status !== "unset";
  }, Ie = (n) => {
    const l = O[n].name;
    if (L[n]) {
      A(({ [n]: p, ..._ }) => _), clearTimeout(H.current.get(`reveal:${n}`)), P(`${l} key hidden.`);
      return;
    }
    A((p) => ({ ...p, [n]: !0 })), P(`${l} key shown for ${Math.round(c / 1e3)} seconds.`), de(`reveal:${n}`, c, () => A(({ [n]: p, ..._ }) => _));
  }, Te = (n) => {
    const l = J.get(n)?.value;
    l && (navigator.clipboard?.writeText(l).catch(() => {
    }), B(n), P(`${O[n].name} key copied to the clipboard`, !1), i?.(n), de("copied", vn, () => B(null)));
  }, Se = async (n) => {
    if (V[n]) return;
    const l = O[n].name;
    te((ae) => ({ ...ae, [n]: !0 })), P(`Testing the ${l} key.`);
    const p = new AbortController();
    le.current.add(p);
    let _;
    try {
      _ = h ? await h({ provider: n, signal: p.signal }) : await yn(n, J.get(n), bn, p.signal);
    } catch {
      if (p.signal.aborted) return;
      _ = { ok: !1, error: "The test could not reach the provider" };
    } finally {
      le.current.delete(p);
    }
    const T = Date.now();
    S(T), te(({ [n]: ae, ...Fe }) => Fe);
    const U = F.current.find((ae) => ae.provider === n);
    U && (_.ok ? (he({ ...U, status: "connected", lastUsedAt: T, checkedAt: T, error: void 0 }), P(`${l} connected.${_.detail ? ` ${_.detail}.` : ""}`)) : (he({ ...U, status: "invalid", checkedAt: T, error: _.error }), P(`${l} rejected the key: ${_.error}.`)));
  }, Le = (n) => {
    const l = F.current, p = l.findIndex((T) => T.provider === n);
    if (p < 0) return;
    const _ = Date.now();
    S(_), Y((T) => ({ ...T, [n]: { previous: l[p], index: p, at: _ } })), A(({ [n]: T, ...U }) => U), D?.provider === n && ne(null), ue(l.filter((T, U) => U !== p)), P(`${O[n].name} key removed. Undo is available for ${Math.round(k / 1e3)} seconds.`), Q(`[data-undo="${n}"]`), de(`undo:${n}`, k, () => {
      Y(({ [n]: T, ...U }) => U), b?.(n), document.activeElement?.matches(`[data-undo="${n}"]`) && Q(`[data-add="${n}"]`);
    });
  }, Oe = (n) => {
    const l = q[n];
    if (!l) return;
    clearTimeout(H.current.get(`undo:${n}`)), Y(({ [n]: _, ...T }) => T);
    const p = F.current.filter((_) => _.provider !== n);
    ue([...p.slice(0, l.index), l.previous, ...p.slice(l.index)]), S(Date.now()), P(`${O[n].name} key restored.`), Q(`[data-remove="${n}"]`);
  }, be = (n, l, p) => {
    if (D?.provider === n && D.from === p) return ke();
    ne({ provider: n, mode: l, from: p, session: ++Me.current });
  }, ke = (n) => {
    if (!D) return;
    const { provider: l, mode: p, from: _ } = D;
    ne(null), Q(_ === "header" ? "header button" : p === "add" ? `[data-add="${l}"]` : `[data-rotate="${l}"]`);
  }, Re = (n, l, p) => {
    const _ = Date.now();
    S(_), he({ provider: n, status: "connected", value: l, lastUsedAt: void 0, checkedAt: _ }), v?.(n, l, p), P(`${O[n].name} key ${p === "add" ? "added" : "rotated"} and connected.`), ne(null), Q(`[data-rotate="${n}"]`);
  }, pe = o.find((n) => !Ce(n) && !q[n]), ye = fn(N, (n) => {
    const [l, p] = n.split(":"), _ = J.get(p);
    switch (l) {
      case "status":
        return _?.status === "invalid" ? `${_.error ?? "The key was rejected"}. Test again` : "Test connection";
      case "reveal":
        return L[p] ? "Hide key" : `Reveal for ${Math.round(c / 1e3)} seconds`;
      case "copy":
        return j === p ? "Copied" : "Copy key";
      case "rotate":
        return _?.status === "invalid" ? "Replace key" : "Rotate key";
      case "remove":
        return "Remove key";
    }
    return null;
  }, j ? `copy:${j}` : null);
  return /* @__PURE__ */ f("section", { ref: N, className: G(a.root, g), "aria-labelledby": C, ...ye.handlers, children: [
    /* @__PURE__ */ f("header", { className: a.header, children: [
      /* @__PURE__ */ f("div", { className: a.heading, children: [
        /* @__PURE__ */ e("h3", { id: C, className: a.title, children: $ }),
        u ? /* @__PURE__ */ e("p", { className: a.description, children: u }) : null
      ] }),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: a.headerButton,
          disabled: y || !pe,
          "aria-expanded": D?.from === "header" ? !0 : void 0,
          onClick: () => pe && be(pe, "add", "header"),
          children: [
            /* @__PURE__ */ e(ge, {}),
            "Add key"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("ul", { className: a.list, "aria-label": "API keys by provider", "aria-busy": y || void 0, children: o.map(
      (n) => y ? /* @__PURE__ */ e(wn, {}, n) : /* @__PURE__ */ e(
        gn,
        {
          provider: n,
          entry: J.get(n),
          now: Z,
          revealed: !!L[n],
          copied: j === n,
          testing: !!V[n],
          removal: q[n],
          editing: D?.provider === n ? D : null,
          revealDuration: c,
          actions: { reveal: Ie, copy: Te, retest: Se, remove: Le, undo: Oe, openForm: be },
          form: {
            testKey: h,
            onCancel: () => ke(),
            onSaved: Re
          }
        },
        n
      )
    ) }),
    w === null ? null : /* @__PURE__ */ e("p", { className: a.footer, children: w ?? /* @__PURE__ */ f(oe, { children: [
      /* @__PURE__ */ e(je, {}),
      /* @__PURE__ */ e("span", { children: "Keys are encrypted with AES-256 and never written to logs." })
    ] }) }),
    /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: x }),
    ye.layer
  ] });
}
function gn({ provider: t, entry: r, now: s, revealed: o, copied: h, testing: v, removal: b, editing: i, revealDuration: c, actions: k, form: y }) {
  const $ = O[t], u = r?.status ?? "unset", w = u !== "unset", g = $.name, C = Math.round(c / 1e3), N = M(i);
  i && (N.current = i);
  const R = w ? o && r?.value ? /* @__PURE__ */ e("span", { className: G(a.mono, a.revealed), children: r.value }) : /* @__PURE__ */ f("span", { className: a.mono, children: [
    /* @__PURE__ */ e("span", { className: a.prefix, children: $.displayPrefix(r?.value) }),
    /* @__PURE__ */ e("span", { className: a.dots, children: "••••" }),
    /* @__PURE__ */ e("span", { children: r ? Ne(r) : "" })
  ] }) : /* @__PURE__ */ f("span", { className: a.hint, children: [
    "Get one at ",
    $.console
  ] }), m = w ? o ? "revealed" : `masked:${r?.value ?? r?.last4}` : "hint", d = v ? "testing" : u, F = /* @__PURE__ */ f("span", { className: a.statusInner, children: [
    d === "testing" ? /* @__PURE__ */ e("span", { className: a.spinner, "aria-hidden": "true" }) : d === "connected" ? /* @__PURE__ */ e(we, { className: a.ok }) : d === "invalid" ? /* @__PURE__ */ e(xe, { className: a.bad }) : /* @__PURE__ */ e(Ee, { className: a.idle }),
    /* @__PURE__ */ e("span", { children: { testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[d] })
  ] }), Z = `${g}: ${{ testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[d]}. ${u === "invalid" ? `${r?.error ?? "The key was rejected"}. Test again` : "Test connection"}`, S = b ? `Removed ${_e(b.at, s)}` : u === "connected" ? r?.lastUsedAt !== void 0 ? `Used ${_e(r.lastUsedAt, s)}` : "Not used yet" : u === "invalid" && r?.checkedAt !== void 0 ? `Rejected ${_e(r.checkedAt, s)}` : "", x = w ? "icons" : b ? "undo" : "add", K = w ? /* @__PURE__ */ f("span", { className: a.iconRow, children: [
    /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        className: a.icon,
        "data-reveal": t,
        "data-tip": `reveal:${t}`,
        "aria-pressed": o,
        "aria-label": o ? `Hide the ${g} key` : `Reveal the ${g} key for ${C} seconds`,
        disabled: !r?.value,
        onClick: () => k.reveal(t),
        children: [
          /* @__PURE__ */ e(E, { id: o ? "off" : "on", kind: "icon", children: o ? /* @__PURE__ */ e(Ue, {}) : /* @__PURE__ */ e(Pe, {}) }),
          o && /* @__PURE__ */ e("svg", { className: a.countdown, viewBox: "0 0 32 32", "aria-hidden": "true", style: { "--reveal-ms": `${c}ms` }, children: /* @__PURE__ */ e("circle", { cx: "16", cy: "16", r: "15", pathLength: "100" }) })
        ]
      }
    ),
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: G(a.icon, h && a.copied),
        "data-tip": `copy:${t}`,
        "data-tip-keep": "",
        "aria-label": `Copy the ${g} key`,
        disabled: !r?.value,
        onClick: () => k.copy(t),
        children: /* @__PURE__ */ e(E, { id: h ? "check" : "copy", kind: "icon", children: h ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(Be, {}) })
      }
    ),
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: a.icon,
        "data-rotate": t,
        "data-tip": `rotate:${t}`,
        "aria-expanded": !!i,
        "aria-label": `${u === "invalid" ? "Replace" : "Rotate"} the ${g} key`,
        onClick: () => k.openForm(t, "rotate", "row"),
        children: /* @__PURE__ */ e("span", { className: a.iconSlot, "aria-hidden": "true", children: /* @__PURE__ */ e(Ve, {}) })
      }
    ),
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: G(a.icon, a.danger),
        "data-remove": t,
        "data-tip": `remove:${t}`,
        "aria-label": `Remove the ${g} key`,
        onClick: () => k.remove(t),
        children: /* @__PURE__ */ e("span", { className: a.iconSlot, "aria-hidden": "true", children: /* @__PURE__ */ e(De, {}) })
      }
    )
  ] }) : b ? /* @__PURE__ */ e("button", { type: "button", className: a.pill, "data-undo": t, "aria-label": `Undo removing the ${g} key`, onClick: () => k.undo(t), children: "Undo" }) : /* @__PURE__ */ f(
    "button",
    {
      type: "button",
      className: a.pill,
      "data-add": t,
      "aria-expanded": !!i,
      "aria-label": `Add ${$.article} ${g} key`,
      onClick: () => k.openForm(t, "add", "row"),
      children: [
        /* @__PURE__ */ e(ge, {}),
        "Add key"
      ]
    }
  ), L = N.current;
  return /* @__PURE__ */ f("li", { className: a.row, "data-state": v ? "testing" : u, "data-editing": i ? "" : void 0, children: [
    /* @__PURE__ */ e("span", { className: a.mark, children: /* @__PURE__ */ e($.Mark, {}) }),
    /* @__PURE__ */ e("span", { className: a.name, children: g }),
    /* @__PURE__ */ e("span", { className: a.key, children: /* @__PURE__ */ e(E, { id: m, children: R }) }),
    /* @__PURE__ */ e("span", { className: a.status, children: w ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: G(a.statusChip, a.statusButton),
        "data-status": t,
        "data-tip": `status:${t}`,
        "data-testing": v || void 0,
        "aria-label": Z,
        onClick: () => k.retest(t),
        children: /* @__PURE__ */ e(E, { id: d, children: F })
      }
    ) : /* @__PURE__ */ e("span", { className: a.statusChip, children: /* @__PURE__ */ e(E, { id: d, children: F }) }) }),
    /* @__PURE__ */ e("span", { className: a.meta, children: /* @__PURE__ */ e(E, { id: S, children: /* @__PURE__ */ e("span", { className: a.metaText, children: S }) }) }),
    /* @__PURE__ */ e("span", { className: a.actions, children: /* @__PURE__ */ e(E, { id: x, className: a.actionSwap, children: K }) }),
    /* @__PURE__ */ e(en, { open: !!i, className: a.formWrap, children: L && /* @__PURE__ */ e(
      dn,
      {
        provider: t,
        mode: L.mode,
        stored: r,
        testKey: y.testKey,
        onCancel: y.onCancel,
        onSaved: (A) => y.onSaved(t, A, L.mode)
      },
      L.session
    ) })
  ] });
}
function wn() {
  return /* @__PURE__ */ f("li", { className: a.row, "data-state": "loading", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("span", { className: G(a.mark, a.skeleton) }),
    /* @__PURE__ */ e("span", { className: a.name, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 84, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: a.key, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 120, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: a.status, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 72, height: 12 } }) }),
    /* @__PURE__ */ e("span", { className: a.meta, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 64, height: 10 } }) }),
    /* @__PURE__ */ e("span", { className: a.actions, children: /* @__PURE__ */ e("span", { className: a.skeleton, style: { width: 126, height: 32, borderRadius: 16 } }) })
  ] });
}
export {
  An as ProviderKeys
};
