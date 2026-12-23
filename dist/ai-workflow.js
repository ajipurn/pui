import "./ai-workflow.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as s, Fragment as H } from "react/jsx-runtime";
/* empty css                               */
import { useState as I, useRef as E, useLayoutEffect as Q, useEffect as ue, useId as xe } from "react";
import { Button as Y, IconButton as we } from "./button.js";
import { p as ee } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Se } from "./segmented-control.js";
import { inputHints as Me, isComposing as Le } from "@ui-sdk/core";
import { u as Te } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { usePuiPortalProps as Ce } from "./theme.js";
import { createPortal as Ie } from "react-dom";
import { IconCheck as Ae, IconAlertCircle as $e, IconSquare as Be, IconRotate as ze, IconPlayerPlay as De, IconPlus as Oe, IconSearch as Fe, IconX as He } from "@tabler/icons-react";
import { S as Ee } from "./chunks/swap-BgkkopKK.js";
const he = {
  gmail: { name: "Gmail", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Gmail", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#EA4335", d: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" }) }) },
  claude: { name: "Claude", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Claude", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#D97757", d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }) },
  branch: { name: "Branch", mark: /* @__PURE__ */ s("svg", { role: "img", "aria-label": "Branch", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", width: "16", height: "16", children: [
    /* @__PURE__ */ e("circle", { cx: "6", cy: "5", r: "2.25" }),
    /* @__PURE__ */ e("circle", { cx: "6", cy: "19", r: "2.25" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "9", r: "2.25" }),
    /* @__PURE__ */ e("path", { d: "M6 7.25v9.5M18 11.25c0 3.5-3 4.75-7 4.75H8.25" })
  ] }) },
  slack: { name: "Slack", mark: /* @__PURE__ */ s("svg", { role: "img", "aria-label": "Slack", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: [
    /* @__PURE__ */ e("path", { fill: "#E01E5A", d: "M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" }),
    /* @__PURE__ */ e("path", { fill: "#36C5F0", d: "M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" }),
    /* @__PURE__ */ e("path", { fill: "#2EB67D", d: "M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" }),
    /* @__PURE__ */ e("path", { fill: "#ECB22E", d: "M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" })
  ] }) },
  linear: { name: "Linear", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Linear", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#5E6AD2", d: "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z" }) }) },
  notion: { name: "Notion", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Notion", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) }) },
  sheets: { name: "Google Sheets", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Google Sheets", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#34A853", d: "M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6l-6-6zm1.363 10.636h-3.41v1.91h3.41v-1.91zm0 3.273h-3.41v1.91h3.41v-1.91zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5h6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z" }) }) },
  hubspot: { name: "HubSpot", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "HubSpot", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#FF7A59", d: "M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z" }) }) },
  zendesk: { name: "Zendesk", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Zendesk", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { d: "M12.914 2.904V16.29L24 2.905H12.914zM0 2.906C0 5.966 2.483 8.45 5.543 8.45s5.542-2.484 5.543-5.544H0zm11.086 4.807L0 21.096h11.086V7.713zm7.37 7.84c-3.063 0-5.542 2.48-5.542 5.543H24c0-3.06-2.48-5.543-5.543-5.543z" }) }) },
  stripe: { name: "Stripe", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Stripe", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#635BFF", d: "M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z" }) }) },
  github: { name: "GitHub", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "GitHub", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }) }
}, Re = ({ className: a }) => /* @__PURE__ */ e(De, { className: a, strokeWidth: 2.2, "aria-hidden": "true" }), le = ({ className: a }) => /* @__PURE__ */ e(Be, { className: a, strokeWidth: 2.4, "aria-hidden": "true" }), me = ({ className: a }) => /* @__PURE__ */ e(ze, { className: a, "aria-hidden": "true" }), pe = ({ className: a }) => /* @__PURE__ */ e(Ae, { className: a, "aria-hidden": "true" }), _e = ({ className: a }) => /* @__PURE__ */ e($e, { className: a, "aria-hidden": "true" }), Pe = ({ className: a }) => /* @__PURE__ */ e(He, { className: a, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), Ve = ({ className: a }) => /* @__PURE__ */ e(Oe, { className: a, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), We = ({ className: a }) => /* @__PURE__ */ e(Fe, { className: a, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), je = ({ className: a }) => /* @__PURE__ */ s("svg", { className: a, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Ke = "_root_3uek4_1", qe = "_menu_3uek4_2", Ge = "_header_3uek4_41", Ze = "_headText_3uek4_51", Ue = "_title_3uek4_57", Xe = "_description_3uek4_68", Qe = "_runButton_3uek4_76", Je = "_addButton_3uek4_84", Ye = "_retry_3uek4_90", et = "_remove_3uek4_91", tt = "_runButtonStop_3uek4_104", at = "_canvas_3uek4_111", st = "_item_3uek4_115", nt = "_pathItem_3uek4_116", rt = "_inner_3uek4_120", it = "_body_3uek4_128", lt = "_head_3uek4_41", ot = "_tail_3uek4_134", ct = "_fill_3uek4_152", dt = "_dot_3uek4_176", ut = "_row_3uek4_198", ht = "_mark_3uek4_212", mt = "_text_3uek4_228", pt = "_stepTitle_3uek4_235", _t = "_stepDetail_3uek4_243", ft = "_detailText_3uek4_250", kt = "_activity_3uek4_251", gt = "_status_3uek4_277", vt = "_statusSwap_3uek4_283", Nt = "_statusInner_3uek4_288", bt = "_statusContent_3uek4_292", yt = "_spinner_3uek4_317", xt = "_ok_3uek4_328", wt = "_bad_3uek4_332", St = "_tabular_3uek4_336", Mt = "_removeSlot_3uek4_340", Lt = "_tabs_3uek4_394", Tt = "_pathSwap_3uek4_399", Ct = "_swapItem_3uek4_403", It = "_fold_3uek4_408", At = "_output_3uek4_420", $t = "_outLine_3uek4_428", Bt = "_name_3uek4_436", zt = "_mono_3uek4_444", Dt = "_muted_3uek4_452", Ot = "_outStrong_3uek4_458", Ft = "_clamp1_3uek4_462", Ht = "_clamp2_3uek4_468", Et = "_label_3uek4_475", Rt = "_labelDot_3uek4_490", Pt = "_chunk_3uek4_502", Vt = "_errorOut_3uek4_511", Wt = "_errorText_3uek4_518", jt = "_footer_3uek4_533", Kt = "_summary_3uek4_544", qt = "_summarySwap_3uek4_551", Gt = "_summaryInner_3uek4_556", Zt = "_summaryText_3uek4_565", Ut = "_summaryIcon_3uek4_570", Xt = "_liveDot_3uek4_590", Qt = "_addLabel_3uek4_615", Jt = "_triggerOption_3uek4_622", Yt = "_empty_3uek4_633", ea = "_emptyTitle_3uek4_637", ta = "_emptyText_3uek4_642", aa = "_triggerList_3uek4_648", sa = "_optionTitle_3uek4_670", na = "_triggerDetail_3uek4_676", ra = "_skeletonMark_3uek4_683", ia = "_skeletonLine_3uek4_688", la = "_search_3uek4_738", oa = "_searchInput_3uek4_756", ca = "_options_3uek4_771", da = "_option_3uek4_670", ua = "_optionMeta_3uek4_791", ha = "_kbd_3uek4_796", ma = "_noMatch_3uek4_815", pa = "_swap_3uek4_403", _a = "_shimmer_3uek4_855", fa = "_shimmerOn_3uek4_859", ka = "_srOnly_3uek4_874", t = {
  root: Ke,
  menu: qe,
  header: Ge,
  headText: Ze,
  title: Ue,
  description: Xe,
  runButton: Qe,
  addButton: Je,
  retry: Ye,
  remove: et,
  runButtonStop: tt,
  canvas: at,
  item: st,
  pathItem: nt,
  inner: rt,
  body: it,
  head: lt,
  tail: ot,
  fill: ct,
  dot: dt,
  row: ut,
  mark: ht,
  text: mt,
  stepTitle: pt,
  stepDetail: _t,
  detailText: ft,
  activity: kt,
  status: gt,
  statusSwap: vt,
  statusInner: Nt,
  statusContent: bt,
  spinner: yt,
  ok: xt,
  bad: wt,
  tabular: St,
  removeSlot: Mt,
  tabs: Lt,
  pathSwap: Tt,
  swapItem: Ct,
  fold: It,
  output: At,
  outLine: $t,
  name: Bt,
  mono: zt,
  muted: Dt,
  outStrong: Ot,
  clamp1: Ft,
  clamp2: Ht,
  label: Et,
  labelDot: Rt,
  chunk: Pt,
  errorOut: Vt,
  errorText: Wt,
  footer: jt,
  summary: Kt,
  summarySwap: qt,
  summaryInner: Gt,
  summaryText: Zt,
  summaryIcon: Ut,
  liveDot: Xt,
  addLabel: Qt,
  triggerOption: Jt,
  empty: Yt,
  emptyTitle: ea,
  emptyText: ta,
  triggerList: aa,
  optionTitle: sa,
  triggerDetail: na,
  skeletonMark: ra,
  skeletonLine: ia,
  search: la,
  searchInput: oa,
  options: ca,
  option: da,
  optionMeta: ua,
  kbd: ha,
  noMatch: ma,
  swap: pa,
  shimmer: _a,
  shimmerOn: fa,
  srOnly: ka
}, y = (...a) => a.filter(Boolean).join(" ");
function J({ id: a, children: o, className: d, itemClassName: p }) {
  return /* @__PURE__ */ e(Ee, { swapKey: a, reduced: !1, className: y(t.swap, d), itemClassName: y(t.swapItem, p), children: o });
}
const U = 18 * (0.24 / 0.22);
function te({ open: a = !0, appear: o = !1, children: d, className: p }) {
  const [_, h] = I(a), u = E(null), C = E(null), D = E({ x: -1, v: 0, raf: 0, target: 0 }), M = E(a);
  return a && !_ && h(!0), Q(() => {
    const c = u.current, i = C.current;
    if (!c || !i) return;
    const l = D.current, A = () => {
      cancelAnimationFrame(l.raf), l.raf = 0, l.v = 0, l.x = l.target, c.style.height = a ? "auto" : "0px", c.style.opacity = a ? "" : "0", a || h(!1);
    }, x = (w) => {
      if (l.target = w, ee()) return A();
      if (l.x < 0)
        if (a && (o || !M.current)) l.x = 0;
        else return A();
      if (l.raf) return;
      let O = performance.now();
      const $ = (n) => {
        const k = Math.min(0.064, (n - O) / 1e3);
        O = n;
        const B = l.x - l.target, F = Math.exp(-U * k), S = l.v + U * B;
        if (l.x = l.target + (B + S * k) * F, l.v = (S - U * (B + S * k)) * F, Math.abs(l.x - l.target) < 0.3 && Math.abs(l.v) < 3) return A();
        c.style.height = `${l.x}px`, l.raf = requestAnimationFrame($);
      };
      c.style.height = `${l.x}px`, l.raf = requestAnimationFrame($);
    }, m = () => {
      cancelAnimationFrame(l.raf), l.raf = 0;
    };
    if (!a)
      return l.x = c.getBoundingClientRect().height, c.style.opacity = "0", x(0), m;
    c.style.opacity = "", x(i.offsetHeight);
    const v = new ResizeObserver(() => {
      const w = i.offsetHeight;
      Math.abs(w - l.target) < 0.5 || (l.x = c.getBoundingClientRect().height, x(w));
    });
    return v.observe(i), () => {
      v.disconnect(), m();
    };
  }, [a, _]), _ ? /* @__PURE__ */ e("div", { ref: u, className: y(t.fold, p), "data-state": a ? "open" : "closed", children: /* @__PURE__ */ e("div", { ref: C, children: d }) }) : null;
}
function oe({ text: a, className: o }) {
  const d = a.match(/(\S+\s*){1,5}/g) ?? [], [p, _] = I(() => ee() ? d.length : 0);
  return ue(() => {
    if (p >= d.length) return;
    const h = setTimeout(() => _((u) => u + 1), p === 0 ? 0 : 34);
    return () => clearTimeout(h);
  }, [p, d.length]), /* @__PURE__ */ e("p", { className: o, children: d.map((h, u) => /* @__PURE__ */ e("span", { className: t.chunk, "data-shown": u < p, children: h }, u)) });
}
const ga = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, X = 6, ce = (a) => typeof a == "string" ? he[a] : a;
function va({ label: a, items: o, disabled: d, onAdd: p }) {
  const _ = Ce(), [h, u] = I(!1), [C, D] = I(""), [M, c] = I(0), i = E(null), l = E(null), A = E(null), x = xe(), m = C.trim().toLowerCase(), v = m ? o.filter((n) => [n.title, ce(n.app).name, n.detail ?? ""].some((k) => k.toLowerCase().includes(m))) : o, w = (n = !0) => {
    u(!1), n && i.current?.focus();
  }, O = (n) => {
    n && (p(n), w());
  };
  Q(() => {
    h && (D(""), c(0), A.current?.focus({ preventScroll: !0 }));
  }, [h]), Q(() => {
    const n = l.current, k = i.current;
    if (!h || !n || !k) return;
    let B = 0;
    const F = () => {
      const S = k.getBoundingClientRect(), W = n.offsetHeight, N = S.top - X - W >= 0;
      n.dataset.side = N ? "top" : "bottom", n.style.translate = `${Math.max(8, S.right - n.offsetWidth)}px ${N ? S.top - X - W : S.bottom + X}px`, B = requestAnimationFrame(F);
    };
    return F(), () => cancelAnimationFrame(B);
  }), Te(h, l, w, i);
  const $ = (n) => {
    Le(n) || (n.key === "Escape" ? (n.preventDefault(), w()) : n.key === "ArrowDown" || n.key === "ArrowUp" ? (n.preventDefault(), v.length && c((k) => (k + (n.key === "ArrowDown" ? 1 : -1) + v.length) % v.length)) : n.key === "Enter" ? (n.preventDefault(), O(v[M])) : !m && /^[1-9]$/.test(n.key) && !n.metaKey && !n.ctrlKey && !n.altKey ? (n.preventDefault(), O(v[Number(n.key) - 1])) : n.key === "Tab" && w(!1));
  };
  return /* @__PURE__ */ s(H, { children: [
    /* @__PURE__ */ s(
      Y,
      {
        ref: i,
        type: "button",
        variant: "ghost",
        size: "sm",
        className: t.addButton,
        "aria-haspopup": "dialog",
        "aria-expanded": h,
        "data-state": h ? "open" : "closed",
        disabled: d,
        onClick: () => h ? w() : u(!0),
        children: [
          /* @__PURE__ */ e(Ve, {}),
          /* @__PURE__ */ e("span", { className: t.addLabel, children: a })
        ]
      }
    ),
    h && Ie(
      /* @__PURE__ */ s("div", { ..._, ref: l, className: t.menu, role: "dialog", "aria-label": a, onKeyDown: $, children: [
        /* @__PURE__ */ s("div", { className: t.search, children: [
          /* @__PURE__ */ e(We, {}),
          /* @__PURE__ */ e(
            "input",
            {
              ...Me("search"),
              ref: A,
              className: t.searchInput,
              placeholder: "Search apps and actions",
              "aria-label": "Search steps",
              role: "combobox",
              "aria-expanded": "true",
              "aria-controls": x,
              "aria-autocomplete": "list",
              "aria-activedescendant": v.length ? `${x}-${M}` : void 0,
              value: C,
              onChange: (n) => {
                D(n.target.value), c(0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ e(te, { children: /* @__PURE__ */ s("ul", { id: x, className: t.options, role: "listbox", "aria-label": "Steps", children: [
          v.map((n, k) => /* @__PURE__ */ s(
            "li",
            {
              id: `${x}-${k}`,
              className: t.option,
              role: "option",
              "aria-selected": k === M,
              "data-active": k === M || void 0,
              onPointerMove: () => c(k),
              onClick: () => O(n),
              children: [
                /* @__PURE__ */ e("span", { className: t.mark, children: ce(n.app).mark }),
                /* @__PURE__ */ e("span", { className: t.optionTitle, children: n.title }),
                /* @__PURE__ */ e("span", { className: t.optionMeta, children: m ? ga[n.kind] : k < 9 ? /* @__PURE__ */ e("kbd", { className: t.kbd, children: k + 1 }) : null })
              ]
            },
            n.title + n.detail
          )),
          v.length === 0 && /* @__PURE__ */ e("li", { className: t.noMatch, children: "No steps match" })
        ] }) })
      ] }),
      document.body
    )
  ] });
}
const Na = { status: "idle", steps: {} }, de = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, ba = 240, V = (a) => a < 1e3 ? `${Math.round(a)}ms` : `${(a / 1e3).toFixed(1)}s`, fe = (a) => typeof a == "string" ? he[a] : a;
function ke(a) {
  return a.reduce((o, d) => o + 1 + (d.paths?.reduce((p, _) => p + ke(_.steps), 0) ?? 0), 0);
}
function G(a, o) {
  for (const d of a) {
    if (d.id === o) return d;
    const p = d.paths && G(d.paths.flatMap((_) => _.steps), o);
    if (p) return p;
  }
}
function ya(a, o) {
  switch (a?.type) {
    case "email":
      return `${a.from}, ${a.subject}.`;
    case "label":
      return `${a.label}${a.confidence !== void 0 ? `, ${Math.round(a.confidence * 100)}% confidence` : ""}.`;
    case "route":
      return `${a.note ?? `took the ${o(a.pathId)} path`}.`;
    case "message":
      return `posted to ${a.channel}.`;
    case "record":
      return `${a.id}, ${a.title}.`;
    case "text":
      return "draft ready.";
    default:
      return "done.";
  }
}
const ge = (a) => Object.values(a.steps).reduce((o, d) => o + (d.status === "done" ? d.durationMs ?? 0 : 0), 0);
function xa(a, o, d, p) {
  if (o.status !== a.status) {
    if (o.status === "running") return a.status === "failed" ? "Retrying the failed step." : "Test run started.";
    if (o.status === "passed") return `Test run passed in ${V(ge(o))}.`;
    if (o.status === "stopped") return "Test run stopped.";
  }
  for (const [_, h] of Object.entries(o.steps)) {
    if (a.steps[_]?.status === h.status) continue;
    const u = G(d, _)?.title ?? _;
    if (h.status === "done") return `${u}: ${ya(h.output, p)}`;
    if (h.status === "error") return `${u} failed. ${h.error ?? ""}`.trim();
  }
  return null;
}
function wa(a, o, d) {
  for (const [p, _] of Object.entries(o.steps)) if (_.status === "running" && a.steps[p]?.status !== "running" && p !== d) return p;
  return null;
}
function Ea({
  title: a,
  description: o,
  steps: d,
  defaultSteps: p,
  onStepsChange: _,
  catalog: h = [],
  run: u = Na,
  onRun: C,
  onStop: D,
  onRetry: M,
  loading: c = !1,
  editable: i = !0,
  className: l
}) {
  const [A, x] = I(() => p ?? []), m = d ?? A, [v, w] = I({}), [O, $] = I(""), [n, k] = I(!1), [B, F] = I(null), [S, W] = I(u), N = m.at(-1)?.paths ? m.at(-1) : null, R = (r) => v[r.id] ?? r.paths[0].id, j = (r) => N?.paths?.find((g) => g.id === r)?.label ?? r;
  if (S !== u) {
    W(u), k(!1);
    const r = xa(S, u, m, j);
    r && $(r);
    const g = ee() ? null : wa(S, u, m[0]?.id);
    if (g && F(g), N) {
      const L = u.steps[N.id]?.output;
      L?.type === "route" && S.steps[N.id]?.output !== L && v[N.id] !== L.pathId && w((f) => ({ ...f, [N.id]: L.pathId }));
    }
  }
  ue(() => {
    if (!B) return;
    const r = setTimeout(() => F(null), ba);
    return () => clearTimeout(r);
  }, [B]);
  const K = (r) => {
    d === void 0 && x(r), _?.(r), k(!0);
  }, ae = (r) => {
    const g = { ...r, id: `step-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` };
    if (m.length === 0) {
      K([g]), $(`Added ${g.title}.`);
      return;
    }
    if (N) {
      const L = R(N), f = j(L);
      K(m.map((b) => b === N ? { ...b, paths: b.paths.map((T) => T.id === L ? { ...T, steps: [...T.steps, g] } : T) } : b)), $(`Added ${g.title} to the ${f} path.`);
    } else
      K([...m, g]), $(`Added ${g.title}.`);
  }, ve = (r) => {
    const g = (f) => f.filter((b) => b.id !== r).map((b) => b.paths ? { ...b, paths: b.paths.map((T) => ({ ...T, steps: g(T.steps) })) } : b), L = G(m, r);
    K(g(m)), L && $(`Removed ${L.title}.`);
  }, z = u.status === "running", P = n && !z ? "idle" : u.status, se = Object.entries(u.steps).find(([, r]) => r.status === "error")?.[0], Ne = c || m.length === 0, Z = ke(m), q = z ? "stop" : P === "passed" || P === "failed" ? "again" : "test", ne = c ? { id: "loading", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "Loading steps" }) } : m.length === 0 ? { id: "empty", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "No steps yet" }) } : z ? {
    id: "running",
    node: /* @__PURE__ */ s(H, { children: [
      /* @__PURE__ */ e("span", { className: t.liveDot, "aria-hidden": "true" }),
      /* @__PURE__ */ e("span", { className: y(t.summaryText, t.shimmer), children: "Test run in progress" })
    ] })
  } : P === "passed" ? {
    id: "passed",
    node: /* @__PURE__ */ s(H, { children: [
      /* @__PURE__ */ e("span", { className: y(t.summaryIcon, t.ok), children: /* @__PURE__ */ e(pe, {}) }),
      /* @__PURE__ */ s("span", { className: t.summaryText, children: [
        "Passed in ",
        /* @__PURE__ */ e("span", { className: t.tabular, children: V(ge(u)) })
      ] })
    ] })
  } : P === "failed" ? {
    id: "failed",
    node: /* @__PURE__ */ s(H, { children: [
      /* @__PURE__ */ e("span", { className: y(t.summaryIcon, t.bad), children: /* @__PURE__ */ e(_e, {}) }),
      /* @__PURE__ */ s("span", { className: t.summaryText, children: [
        "Failed at ",
        se ? G(m, se)?.title : ""
      ] })
    ] })
  } : P === "stopped" ? {
    id: "stopped",
    node: /* @__PURE__ */ s(H, { children: [
      /* @__PURE__ */ e("span", { className: t.summaryIcon, children: /* @__PURE__ */ e(le, {}) }),
      /* @__PURE__ */ e("span", { className: t.summaryText, children: "Stopped" })
    ] })
  } : {
    id: `idle:${Z}`,
    node: /* @__PURE__ */ s("span", { className: t.summaryText, children: [
      /* @__PURE__ */ e("span", { className: t.tabular, children: Z }),
      " ",
      Z === 1 ? "step" : "steps"
    ] })
  }, re = h.filter((r) => r.kind !== "trigger"), be = N ? `Add to ${j(R(N))}` : "Add step", ie = (r, g, L = !1) => /* @__PURE__ */ s("ol", { className: t.list, "aria-label": g, children: [
    r.map((f, b) => /* @__PURE__ */ e(
      Sa,
      {
        step: f,
        head: L || b > 0,
        tail: b < r.length - 1 || !!f.paths,
        run: u.steps[f.id],
        travelling: B === f.id,
        removable: i && !z && f.kind !== "trigger",
        onRemove: () => ve(f.id),
        onRetry: M && (() => M(f)),
        tabs: f.paths ? /* @__PURE__ */ e("div", { className: t.tabs, children: /* @__PURE__ */ e(
          Se,
          {
            size: "xs",
            label: `Paths for ${f.title}`,
            options: f.paths.map((T) => ({ value: T.id, label: T.label })),
            value: R(f),
            onValueChange: (T) => w((ye) => ({ ...ye, [f.id]: T }))
          }
        ) }) : null
      },
      f.id
    )),
    r.at(-1)?.paths && /* @__PURE__ */ e("li", { className: t.pathItem, children: /* @__PURE__ */ e(te, { children: /* @__PURE__ */ e(J, { id: R(r.at(-1)), className: t.pathSwap, children: ie(
      r.at(-1).paths.find((f) => f.id === R(r.at(-1)))?.steps ?? [],
      `${j(R(r.at(-1)))} path`,
      !0
    ) }) }) })
  ] });
  return /* @__PURE__ */ s("section", { className: y(t.root, l), "aria-label": a, "aria-busy": z || c || void 0, children: [
    /* @__PURE__ */ s("header", { className: t.header, children: [
      /* @__PURE__ */ s("div", { className: t.headText, children: [
        /* @__PURE__ */ e("h3", { className: t.title, children: a }),
        o && /* @__PURE__ */ e("p", { className: t.description, children: o })
      ] }),
      C && /* @__PURE__ */ s(
        Y,
        {
          type: "button",
          variant: z ? "secondary" : "primary",
          size: "sm",
          className: y(t.runButton, z && t.runButtonStop),
          disabled: Ne || z && !D,
          onClick: () => z ? D?.() : C(),
          children: [
            q === "stop" ? /* @__PURE__ */ e(le, {}) : q === "again" ? /* @__PURE__ */ e(me, {}) : /* @__PURE__ */ e(Re, {}),
            q === "stop" ? "Stop" : q === "again" ? "Run again" : "Test run"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: t.canvas, children: c ? /* @__PURE__ */ e("ol", { className: t.list, "aria-hidden": "true", children: ["52%", "64%", "44%"].map((r, g) => /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ s("div", { className: t.inner, "data-head": g > 0 ? "" : void 0, children: [
      g > 0 && /* @__PURE__ */ e("span", { className: t.head }),
      /* @__PURE__ */ s("div", { className: t.body, children: [
        g < 2 && /* @__PURE__ */ e("span", { className: t.tail }),
        /* @__PURE__ */ s("div", { className: t.row, children: [
          /* @__PURE__ */ e("span", { className: y(t.mark, t.skeletonMark) }),
          /* @__PURE__ */ e("span", { className: t.skeletonLine, style: { "--w": r } })
        ] })
      ] })
    ] }) }, r)) }) : m.length === 0 ? /* @__PURE__ */ s("div", { className: t.empty, children: [
      /* @__PURE__ */ e("p", { className: t.emptyTitle, children: "Start with a trigger" }),
      /* @__PURE__ */ e("p", { className: t.emptyText, children: "Pick the event that starts this workflow." }),
      /* @__PURE__ */ e("ul", { className: t.triggerList, children: h.filter((r) => r.kind === "trigger").map((r) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ s("button", { type: "button", className: t.triggerOption, onClick: () => ae(r), disabled: !i, children: [
        /* @__PURE__ */ e("span", { className: t.mark, children: fe(r.app).mark }),
        /* @__PURE__ */ e("span", { className: t.optionTitle, children: r.title }),
        /* @__PURE__ */ e("span", { className: t.triggerDetail, children: r.detail })
      ] }) }, r.title)) })
    ] }) : ie(m) }),
    /* @__PURE__ */ s("footer", { className: t.footer, children: [
      /* @__PURE__ */ e("p", { className: t.summary, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: ne.id, className: t.summarySwap, itemClassName: t.summaryInner, children: ne.node }) }),
      i && !c && m.length > 0 && re.length > 0 && /* @__PURE__ */ e(va, { label: be, items: re, disabled: z, onAdd: ae })
    ] }),
    /* @__PURE__ */ e("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: O })
  ] });
}
function Sa({ step: a, head: o, tail: d, run: p, travelling: _, removable: h, onRemove: u, onRetry: C, tabs: D }) {
  const M = fe(a.app), c = _ ? void 0 : p, i = c?.status ?? "idle", l = i !== "idle" && i !== "skipped", A = i === "running" ? "Running" : i === "done" ? `Done in ${V(c?.durationMs ?? 0)}` : i === "error" ? "Failed" : i === "skipped" ? "Skipped" : de[a.kind], x = (v) => v ? "done" : "idle", m = i === "done" && c?.output && c.output.type !== "route" || i === "error";
  return /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ s("div", { className: t.inner, "data-head": o ? "" : void 0, children: [
    o && /* @__PURE__ */ e("span", { className: t.head, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": _ ? "active" : x(l) }) }),
    _ && /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true" }),
    /* @__PURE__ */ s("div", { className: t.body, "data-status": i, children: [
      d && /* @__PURE__ */ e("span", { className: t.tail, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": x(i === "done" || i === "error") }) }),
      /* @__PURE__ */ s("div", { className: t.row, children: [
        /* @__PURE__ */ e("span", { className: t.mark, children: M.mark }),
        /* @__PURE__ */ s("div", { className: t.text, children: [
          /* @__PURE__ */ s("p", { className: t.stepTitle, children: [
            a.title,
            /* @__PURE__ */ s("span", { className: t.srOnly, children: [
              ", ",
              M.name,
              ", ",
              A
            ] })
          ] }),
          /* @__PURE__ */ s("p", { className: t.stepDetail, children: [
            /* @__PURE__ */ e("span", { className: t.detailText, "data-hidden": i === "running" || void 0, children: a.detail }),
            /* @__PURE__ */ e("span", { className: t.activity, "data-hidden": i === "running" ? void 0 : "true", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: y(t.shimmer, i === "running" && t.shimmerOn), children: a.activity ?? "Working" }) })
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: t.status, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: i === "done" ? `done:${V(c?.durationMs ?? 0)}` : i, className: t.statusSwap, itemClassName: t.statusInner, children: /* @__PURE__ */ e("span", { className: t.statusContent, "data-status": i, children: i === "running" ? /* @__PURE__ */ s(H, { children: [
          /* @__PURE__ */ e(je, { className: t.spinner }),
          /* @__PURE__ */ e("span", { children: "Running" })
        ] }) : i === "done" ? /* @__PURE__ */ s(H, { children: [
          /* @__PURE__ */ e(pe, { className: t.ok }),
          /* @__PURE__ */ e("span", { className: t.tabular, children: V(c?.durationMs ?? 0) })
        ] }) : i === "error" ? /* @__PURE__ */ s(H, { children: [
          /* @__PURE__ */ e(_e, {}),
          /* @__PURE__ */ e("span", { children: "Failed" })
        ] }) : /* @__PURE__ */ e("span", { children: i === "skipped" ? "Skipped" : de[a.kind] }) }) }) }),
        /* @__PURE__ */ e("span", { className: t.removeSlot, children: h && /* @__PURE__ */ e(we, { type: "button", variant: "ghost", size: "xs", className: t.remove, "aria-label": `Remove ${a.title}`, onClick: u, children: /* @__PURE__ */ e(Pe, {}) }) })
      ] }),
      D,
      /* @__PURE__ */ e(te, { open: !!m, children: i === "error" ? /* @__PURE__ */ s("div", { className: y(t.output, t.errorOut), children: [
        /* @__PURE__ */ e("p", { className: t.errorText, children: c?.error }),
        C && /* @__PURE__ */ s(Y, { type: "button", variant: "secondary", size: "xs", className: t.retry, "aria-label": `Retry ${a.title}`, onClick: C, children: [
          /* @__PURE__ */ e(me, {}),
          "Retry"
        ] })
      ] }) : c?.output ? /* @__PURE__ */ e(Ma, { output: c.output }) : null })
    ] })
  ] }) });
}
function Ma({ output: a }) {
  switch (a.type) {
    case "email":
      return /* @__PURE__ */ s("div", { className: t.output, children: [
        /* @__PURE__ */ s("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.name, children: a.from }),
          a.address && /* @__PURE__ */ e("span", { className: t.mono, children: a.address })
        ] }),
        /* @__PURE__ */ e("p", { className: y(t.outStrong, t.clamp1), children: a.subject }),
        /* @__PURE__ */ e("p", { className: t.clamp1, children: a.preview })
      ] });
    case "label":
      return /* @__PURE__ */ s("div", { className: t.output, children: [
        /* @__PURE__ */ s("p", { className: t.outLine, children: [
          /* @__PURE__ */ s("span", { className: t.label, children: [
            /* @__PURE__ */ e("span", { className: t.labelDot, "data-tone": a.label.toLowerCase(), "aria-hidden": "true" }),
            a.label
          ] }),
          a.confidence !== void 0 && /* @__PURE__ */ s("span", { className: t.mono, children: [
            a.confidence.toFixed(2),
            " confidence"
          ] })
        ] }),
        a.reason && /* @__PURE__ */ e(oe, { text: a.reason })
      ] });
    case "message":
      return /* @__PURE__ */ s("div", { className: t.output, children: [
        /* @__PURE__ */ s("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.name, children: a.author }),
          /* @__PURE__ */ e("span", { className: t.muted, children: a.channel }),
          /* @__PURE__ */ e("span", { className: t.muted, children: "now" })
        ] }),
        /* @__PURE__ */ e("p", { className: t.clamp2, children: a.text })
      ] });
    case "record":
      return /* @__PURE__ */ s("div", { className: t.output, children: [
        /* @__PURE__ */ s("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.mono, children: a.id }),
          /* @__PURE__ */ e("span", { className: y(t.outStrong, t.clamp1), children: a.title })
        ] }),
        a.meta && /* @__PURE__ */ e("p", { className: y(t.muted, t.clamp1), children: a.meta })
      ] });
    case "text":
      return /* @__PURE__ */ e("div", { className: t.output, children: /* @__PURE__ */ e(oe, { text: a.text }) });
    default:
      return null;
  }
}
export {
  Ea as AiWorkflow
};
