import "./ai-workflow.css";
import { jsx as e, jsxs as a, Fragment as E } from "react/jsx-runtime";
import { useState as I, useRef as F, useLayoutEffect as X, useEffect as Y, useId as xe } from "react";
import { Button as ee, IconButton as we } from "./button.js";
import { p as te } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as Le } from "./segmented-control.js";
import { createPortal as Me } from "react-dom";
import { S as Se } from "./chunks/swap-BqmEHyVP.js";
const he = {
  gmail: { name: "Gmail", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Gmail", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#EA4335", d: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" }) }) },
  claude: { name: "Claude", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Claude", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#D97757", d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }) },
  branch: { name: "Branch", mark: /* @__PURE__ */ a("svg", { role: "img", "aria-label": "Branch", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", width: "16", height: "16", children: [
    /* @__PURE__ */ e("circle", { cx: "6", cy: "5", r: "2.25" }),
    /* @__PURE__ */ e("circle", { cx: "6", cy: "19", r: "2.25" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "9", r: "2.25" }),
    /* @__PURE__ */ e("path", { d: "M6 7.25v9.5M18 11.25c0 3.5-3 4.75-7 4.75H8.25" })
  ] }) },
  slack: { name: "Slack", mark: /* @__PURE__ */ a("svg", { role: "img", "aria-label": "Slack", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: [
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
}, Ce = ({ className: n }) => /* @__PURE__ */ e("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), le = ({ className: n }) => /* @__PURE__ */ e("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("rect", { x: "3", y: "3", rx: "2" }) }), ue = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), pe = ({ className: n }) => /* @__PURE__ */ e("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), _e = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Te = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
] }), Ae = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M5 12h14" }),
  /* @__PURE__ */ e("path", { d: "M12 5v14" })
] }), Be = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
  /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
] }), $e = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Ie = "_root_18m3n_1", ze = "_menu_18m3n_2", Oe = "_header_18m3n_59", De = "_headText_18m3n_67", Ee = "_title_18m3n_73", Fe = "_description_18m3n_85", je = "_runButton_18m3n_93", He = "_runButtonStop_18m3n_104", Re = "_canvas_18m3n_111", We = "_item_18m3n_115", Ve = "_pathItem_18m3n_116", Pe = "_inner_18m3n_120", Ke = "_body_18m3n_128", Ge = "_head_18m3n_59", Ze = "_tail_18m3n_134", qe = "_fill_18m3n_152", Ue = "_dot_18m3n_176", Qe = "_row_18m3n_198", Xe = "_mark_18m3n_210", Je = "_text_18m3n_223", Ye = "_stepTitle_18m3n_230", et = "_stepDetail_18m3n_238", tt = "_detailText_18m3n_245", nt = "_activity_18m3n_246", at = "_status_18m3n_272", st = "_statusSwap_18m3n_278", rt = "_statusInner_18m3n_283", it = "_statusContent_18m3n_287", ot = "_spinner_18m3n_311", lt = "_ok_18m3n_322", ct = "_bad_18m3n_326", dt = "_tabular_18m3n_330", mt = "_removeSlot_18m3n_334", ht = "_remove_18m3n_334", ut = "_tabs_18m3n_388", pt = "_pathSwap_18m3n_393", _t = "_swapItem_18m3n_397", ft = "_fold_18m3n_402", vt = "_output_18m3n_414", gt = "_outLine_18m3n_422", kt = "_name_18m3n_430", yt = "_mono_18m3n_438", Nt = "_muted_18m3n_446", bt = "_outStrong_18m3n_452", xt = "_clamp1_18m3n_456", wt = "_clamp2_18m3n_462", Lt = "_label_18m3n_469", Mt = "_labelDot_18m3n_484", St = "_chunk_18m3n_496", Ct = "_errorOut_18m3n_505", Tt = "_errorText_18m3n_512", At = "_retry_18m3n_516", Bt = "_footer_18m3n_527", $t = "_summary_18m3n_536", It = "_summarySwap_18m3n_543", zt = "_summaryInner_18m3n_548", Ot = "_summaryText_18m3n_556", Dt = "_summaryIcon_18m3n_561", Et = "_liveDot_18m3n_581", Ft = "_addButton_18m3n_591", jt = "_addLabel_18m3n_606", Ht = "_triggerOption_18m3n_613", Rt = "_empty_18m3n_624", Wt = "_emptyTitle_18m3n_628", Vt = "_emptyText_18m3n_633", Pt = "_triggerList_18m3n_639", Kt = "_optionTitle_18m3n_660", Gt = "_triggerDetail_18m3n_666", Zt = "_skeletonMark_18m3n_673", qt = "_skeletonLine_18m3n_678", Ut = "_search_18m3n_741", Qt = "_searchInput_18m3n_759", Xt = "_options_18m3n_774", Jt = "_option_18m3n_660", Yt = "_optionMeta_18m3n_789", en = "_kbd_18m3n_794", tn = "_noMatch_18m3n_813", nn = "_swap_18m3n_397", an = "_shimmer_18m3n_853", sn = "_shimmerOn_18m3n_857", rn = "_srOnly_18m3n_872", t = {
  root: Ie,
  menu: ze,
  header: Oe,
  headText: De,
  title: Ee,
  description: Fe,
  runButton: je,
  runButtonStop: He,
  canvas: Re,
  item: We,
  pathItem: Ve,
  inner: Pe,
  body: Ke,
  head: Ge,
  tail: Ze,
  fill: qe,
  dot: Ue,
  row: Qe,
  mark: Xe,
  text: Je,
  stepTitle: Ye,
  stepDetail: et,
  detailText: tt,
  activity: nt,
  status: at,
  statusSwap: st,
  statusInner: rt,
  statusContent: it,
  spinner: ot,
  ok: lt,
  bad: ct,
  tabular: dt,
  removeSlot: mt,
  remove: ht,
  tabs: ut,
  pathSwap: pt,
  swapItem: _t,
  fold: ft,
  output: vt,
  outLine: gt,
  name: kt,
  mono: yt,
  muted: Nt,
  outStrong: bt,
  clamp1: xt,
  clamp2: wt,
  label: Lt,
  labelDot: Mt,
  chunk: St,
  errorOut: Ct,
  errorText: Tt,
  retry: At,
  footer: Bt,
  summary: $t,
  summarySwap: It,
  summaryInner: zt,
  summaryText: Ot,
  summaryIcon: Dt,
  liveDot: Et,
  addButton: Ft,
  addLabel: jt,
  triggerOption: Ht,
  empty: Rt,
  emptyTitle: Wt,
  emptyText: Vt,
  triggerList: Pt,
  optionTitle: Kt,
  triggerDetail: Gt,
  skeletonMark: Zt,
  skeletonLine: qt,
  search: Ut,
  searchInput: Qt,
  options: Xt,
  option: Jt,
  optionMeta: Yt,
  kbd: en,
  noMatch: tn,
  swap: nn,
  shimmer: an,
  shimmerOn: sn,
  srOnly: rn
}, y = (...n) => n.filter(Boolean).join(" ");
function J({ id: n, children: l, className: h, itemClassName: p }) {
  return /* @__PURE__ */ e(Se, { swapKey: n, reduced: !1, className: y(t.swap, h), itemClassName: y(t.swapItem, p), children: l });
}
const U = 18 * (0.24 / 0.22);
function ne({ open: n = !0, appear: l = !1, children: h, className: p }) {
  const [c, f] = I(n), u = F(null), C = F(null), T = F({ x: -1, v: 0, raf: 0, target: 0 }), x = F(n);
  return n && !c && f(!0), X(() => {
    const d = u.current, i = C.current;
    if (!d || !i) return;
    const o = T.current, w = () => {
      cancelAnimationFrame(o.raf), o.raf = 0, o.v = 0, o.x = o.target, d.style.height = n ? "auto" : "0px", d.style.opacity = n ? "" : "0", n || f(!1);
    }, N = (A) => {
      if (o.target = A, te()) return w();
      if (o.x < 0)
        if (n && (l || !x.current)) o.x = 0;
        else return w();
      if (o.raf) return;
      let j = performance.now();
      const s = (v) => {
        const L = Math.min(0.064, (v - j) / 1e3);
        j = v;
        const z = o.x - o.target, O = Math.exp(-U * L), B = o.v + U * z;
        if (o.x = o.target + (z + B * L) * O, o.v = (B - U * (z + B * L)) * O, Math.abs(o.x - o.target) < 0.3 && Math.abs(o.v) < 3) return w();
        d.style.height = `${o.x}px`, o.raf = requestAnimationFrame(s);
      };
      d.style.height = `${o.x}px`, o.raf = requestAnimationFrame(s);
    }, m = () => {
      cancelAnimationFrame(o.raf), o.raf = 0;
    };
    if (!n)
      return o.x = d.getBoundingClientRect().height, d.style.opacity = "0", N(0), m;
    d.style.opacity = "", N(i.offsetHeight);
    const b = new ResizeObserver(() => {
      const A = i.offsetHeight;
      Math.abs(A - o.target) < 0.5 || (o.x = d.getBoundingClientRect().height, N(A));
    });
    return b.observe(i), () => {
      b.disconnect(), m();
    };
  }, [n, c]), c ? /* @__PURE__ */ e("div", { ref: u, className: y(t.fold, p), "data-state": n ? "open" : "closed", children: /* @__PURE__ */ e("div", { ref: C, children: h }) }) : null;
}
function ce({ text: n, className: l }) {
  const h = n.match(/(\S+\s*){1,5}/g) ?? [], [p, c] = I(() => te() ? h.length : 0);
  return Y(() => {
    if (p >= h.length) return;
    const f = setTimeout(() => c((u) => u + 1), p === 0 ? 0 : 34);
    return () => clearTimeout(f);
  }, [p, h.length]), /* @__PURE__ */ e("p", { className: l, children: h.map((f, u) => /* @__PURE__ */ e("span", { className: t.chunk, "data-shown": u < p, children: f }, u)) });
}
const on = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, Q = 6, de = (n) => typeof n == "string" ? he[n] : n;
function ln({ label: n, items: l, disabled: h, onAdd: p }) {
  const [c, f] = I(!1), [u, C] = I(""), [T, x] = I(0), d = F(null), i = F(null), o = F(null), w = xe(), N = u.trim().toLowerCase(), m = N ? l.filter((s) => [s.title, de(s.app).name, s.detail ?? ""].some((v) => v.toLowerCase().includes(N))) : l, b = (s = !0) => {
    f(!1), s && d.current?.focus();
  }, A = (s) => {
    s && (p(s), b());
  };
  X(() => {
    c && (C(""), x(0), o.current?.focus({ preventScroll: !0 }));
  }, [c]), X(() => {
    const s = i.current, v = d.current;
    if (!c || !s || !v) return;
    let L = 0;
    const z = () => {
      const O = v.getBoundingClientRect(), B = s.offsetHeight, V = O.top - Q - B >= 0;
      s.dataset.side = V ? "top" : "bottom", s.style.translate = `${Math.max(8, O.right - s.offsetWidth)}px ${V ? O.top - Q - B : O.bottom + Q}px`, L = requestAnimationFrame(z);
    };
    return z(), () => cancelAnimationFrame(L);
  }), Y(() => {
    if (!c) return;
    const s = (v) => {
      const L = v.target;
      !i.current?.contains(L) && !d.current?.contains(L) && b(!1);
    };
    return document.addEventListener("pointerdown", s), () => document.removeEventListener("pointerdown", s);
  }, [c]);
  const j = (s) => {
    s.key === "Escape" ? (s.preventDefault(), b()) : s.key === "ArrowDown" || s.key === "ArrowUp" ? (s.preventDefault(), m.length && x((v) => (v + (s.key === "ArrowDown" ? 1 : -1) + m.length) % m.length)) : s.key === "Enter" ? (s.preventDefault(), A(m[T])) : !N && /^[1-9]$/.test(s.key) && !s.metaKey && !s.ctrlKey && !s.altKey ? (s.preventDefault(), A(m[Number(s.key) - 1])) : s.key === "Tab" && b(!1);
  };
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ a(
      ee,
      {
        ref: d,
        type: "button",
        variant: "ghost",
        size: "sm",
        className: t.addButton,
        "aria-haspopup": "dialog",
        "aria-expanded": c,
        "data-state": c ? "open" : "closed",
        disabled: h,
        onClick: () => c ? b() : f(!0),
        children: [
          /* @__PURE__ */ e(Ae, {}),
          /* @__PURE__ */ e("span", { className: t.addLabel, children: n })
        ]
      }
    ),
    c && Me(
      /* @__PURE__ */ a("div", { ref: i, className: t.menu, role: "dialog", "aria-label": n, onKeyDown: j, children: [
        /* @__PURE__ */ a("div", { className: t.search, children: [
          /* @__PURE__ */ e(Be, {}),
          /* @__PURE__ */ e(
            "input",
            {
              ref: o,
              className: t.searchInput,
              placeholder: "Search apps and actions",
              "aria-label": "Search steps",
              role: "combobox",
              "aria-expanded": "true",
              "aria-controls": w,
              "aria-autocomplete": "list",
              "aria-activedescendant": m.length ? `${w}-${T}` : void 0,
              value: u,
              onChange: (s) => {
                C(s.target.value), x(0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ a("ul", { id: w, className: t.options, role: "listbox", "aria-label": "Steps", children: [
          m.map((s, v) => /* @__PURE__ */ a(
            "li",
            {
              id: `${w}-${v}`,
              className: t.option,
              role: "option",
              "aria-selected": v === T,
              "data-active": v === T || void 0,
              onPointerMove: () => x(v),
              onClick: () => A(s),
              children: [
                /* @__PURE__ */ e("span", { className: t.mark, children: de(s.app).mark }),
                /* @__PURE__ */ e("span", { className: t.optionTitle, children: s.title }),
                /* @__PURE__ */ e("span", { className: t.optionMeta, children: N ? on[s.kind] : v < 9 ? /* @__PURE__ */ e("kbd", { className: t.kbd, children: v + 1 }) : null })
              ]
            },
            s.title + s.detail
          )),
          m.length === 0 && /* @__PURE__ */ e("li", { className: t.noMatch, children: "No steps match" })
        ] }) })
      ] }),
      document.body
    )
  ] });
}
const cn = { status: "idle", steps: {} }, me = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, dn = 240, W = (n) => n < 1e3 ? `${Math.round(n)}ms` : `${(n / 1e3).toFixed(1)}s`, fe = (n) => typeof n == "string" ? he[n] : n;
function ve(n) {
  return n.reduce((l, h) => l + 1 + (h.paths?.reduce((p, c) => p + ve(c.steps), 0) ?? 0), 0);
}
function Z(n, l) {
  for (const h of n) {
    if (h.id === l) return h;
    const p = h.paths && Z(h.paths.flatMap((c) => c.steps), l);
    if (p) return p;
  }
}
function mn(n, l) {
  switch (n?.type) {
    case "email":
      return `${n.from}, ${n.subject}.`;
    case "label":
      return `${n.label}${n.confidence !== void 0 ? `, ${Math.round(n.confidence * 100)}% confidence` : ""}.`;
    case "route":
      return `${n.note ?? `took the ${l(n.pathId)} path`}.`;
    case "message":
      return `posted to ${n.channel}.`;
    case "record":
      return `${n.id}, ${n.title}.`;
    case "text":
      return "draft ready.";
    default:
      return "done.";
  }
}
const ge = (n) => Object.values(n.steps).reduce((l, h) => l + (h.status === "done" ? h.durationMs ?? 0 : 0), 0);
function hn(n, l, h, p) {
  if (l.status !== n.status) {
    if (l.status === "running") return n.status === "failed" ? "Retrying the failed step." : "Test run started.";
    if (l.status === "passed") return `Test run passed in ${W(ge(l))}.`;
    if (l.status === "stopped") return "Test run stopped.";
  }
  for (const [c, f] of Object.entries(l.steps)) {
    if (n.steps[c]?.status === f.status) continue;
    const u = Z(h, c)?.title ?? c;
    if (f.status === "done") return `${u}: ${mn(f.output, p)}`;
    if (f.status === "error") return `${u} failed. ${f.error ?? ""}`.trim();
  }
  return null;
}
function un(n, l, h) {
  for (const [p, c] of Object.entries(l.steps)) if (c.status === "running" && n.steps[p]?.status !== "running" && p !== h) return p;
  return null;
}
function xn({
  title: n,
  description: l,
  steps: h,
  defaultSteps: p,
  onStepsChange: c,
  catalog: f = [],
  run: u = cn,
  onRun: C,
  onStop: T,
  onRetry: x,
  loading: d = !1,
  editable: i = !0,
  className: o
}) {
  const [w, N] = I(() => p ?? []), m = h ?? w, [b, A] = I({}), [j, s] = I(""), [v, L] = I(!1), [z, O] = I(null), [B, V] = I(u), $ = m.at(-1)?.paths ? m.at(-1) : null, H = (r) => b[r.id] ?? r.paths[0].id, P = (r) => $?.paths?.find((g) => g.id === r)?.label ?? r;
  if (B !== u) {
    V(u), L(!1);
    const r = hn(B, u, m, P);
    r && s(r);
    const g = te() ? null : un(B, u, m[0]?.id);
    if (g && O(g), $) {
      const M = u.steps[$.id]?.output;
      M?.type === "route" && B.steps[$.id]?.output !== M && b[$.id] !== M.pathId && A((_) => ({ ..._, [$.id]: M.pathId }));
    }
  }
  Y(() => {
    if (!z) return;
    const r = setTimeout(() => O(null), dn);
    return () => clearTimeout(r);
  }, [z]);
  const K = (r) => {
    h === void 0 && N(r), c?.(r), L(!0);
  }, ae = (r) => {
    const g = { ...r, id: `step-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` };
    if (m.length === 0) {
      K([g]), s(`Added ${g.title}.`);
      return;
    }
    if ($) {
      const M = H($), _ = P(M);
      K(m.map((k) => k === $ ? { ...k, paths: k.paths.map((S) => S.id === M ? { ...S, steps: [...S.steps, g] } : S) } : k)), s(`Added ${g.title} to the ${_} path.`);
    } else
      K([...m, g]), s(`Added ${g.title}.`);
  }, ke = (r) => {
    const g = (_) => _.filter((k) => k.id !== r).map((k) => k.paths ? { ...k, paths: k.paths.map((S) => ({ ...S, steps: g(S.steps) })) } : k), M = Z(m, r);
    K(g(m)), M && s(`Removed ${M.title}.`);
  }, D = u.status === "running", R = v && !D ? "idle" : u.status, se = Object.entries(u.steps).find(([, r]) => r.status === "error")?.[0], ye = d || m.length === 0, q = ve(m), G = D ? "stop" : R === "passed" || R === "failed" ? "again" : "test", re = d ? { id: "loading", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "Loading steps" }) } : m.length === 0 ? { id: "empty", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "No steps yet" }) } : D ? {
    id: "running",
    node: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e("span", { className: t.liveDot, "aria-hidden": "true" }),
      /* @__PURE__ */ e("span", { className: y(t.summaryText, t.shimmer), children: "Test run in progress" })
    ] })
  } : R === "passed" ? {
    id: "passed",
    node: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e("span", { className: y(t.summaryIcon, t.ok), children: /* @__PURE__ */ e(pe, {}) }),
      /* @__PURE__ */ a("span", { className: t.summaryText, children: [
        "Passed in ",
        /* @__PURE__ */ e("span", { className: t.tabular, children: W(ge(u)) })
      ] })
    ] })
  } : R === "failed" ? {
    id: "failed",
    node: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e("span", { className: y(t.summaryIcon, t.bad), children: /* @__PURE__ */ e(_e, {}) }),
      /* @__PURE__ */ a("span", { className: t.summaryText, children: [
        "Failed at ",
        se ? Z(m, se)?.title : ""
      ] })
    ] })
  } : R === "stopped" ? {
    id: "stopped",
    node: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e("span", { className: t.summaryIcon, children: /* @__PURE__ */ e(le, {}) }),
      /* @__PURE__ */ e("span", { className: t.summaryText, children: "Stopped" })
    ] })
  } : {
    id: `idle:${q}`,
    node: /* @__PURE__ */ a("span", { className: t.summaryText, children: [
      /* @__PURE__ */ e("span", { className: t.tabular, children: q }),
      " ",
      q === 1 ? "step" : "steps"
    ] })
  }, ie = f.filter((r) => r.kind !== "trigger"), Ne = $ ? `Add to ${P(H($))}` : "Add step", oe = (r, g, M = !1) => /* @__PURE__ */ a("ol", { className: t.list, "aria-label": g, children: [
    r.map((_, k) => /* @__PURE__ */ e(
      pn,
      {
        step: _,
        head: M || k > 0,
        tail: k < r.length - 1 || !!_.paths,
        run: u.steps[_.id],
        travelling: z === _.id,
        removable: i && !D && _.kind !== "trigger",
        onRemove: () => ke(_.id),
        onRetry: x && (() => x(_)),
        tabs: _.paths ? /* @__PURE__ */ e("div", { className: t.tabs, children: /* @__PURE__ */ e(
          Le,
          {
            size: "xs",
            label: `Paths for ${_.title}`,
            options: _.paths.map((S) => ({ value: S.id, label: S.label })),
            value: H(_),
            onValueChange: (S) => A((be) => ({ ...be, [_.id]: S }))
          }
        ) }) : null
      },
      _.id
    )),
    r.at(-1)?.paths && /* @__PURE__ */ e("li", { className: t.pathItem, children: /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(J, { id: H(r.at(-1)), className: t.pathSwap, children: oe(
      r.at(-1).paths.find((_) => _.id === H(r.at(-1)))?.steps ?? [],
      `${P(H(r.at(-1)))} path`,
      !0
    ) }) }) })
  ] });
  return /* @__PURE__ */ a("section", { className: y(t.root, o), "aria-label": n, "aria-busy": D || d || void 0, children: [
    /* @__PURE__ */ a("header", { className: t.header, children: [
      /* @__PURE__ */ a("div", { className: t.headText, children: [
        /* @__PURE__ */ e("h3", { className: t.title, children: n }),
        l && /* @__PURE__ */ e("p", { className: t.description, children: l })
      ] }),
      C && /* @__PURE__ */ a(
        ee,
        {
          type: "button",
          variant: D ? "secondary" : "primary",
          size: "sm",
          className: y(t.runButton, D && t.runButtonStop),
          disabled: ye || D && !T,
          onClick: () => D ? T?.() : C(),
          children: [
            G === "stop" ? /* @__PURE__ */ e(le, {}) : G === "again" ? /* @__PURE__ */ e(ue, {}) : /* @__PURE__ */ e(Ce, {}),
            G === "stop" ? "Stop" : G === "again" ? "Run again" : "Test run"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: t.canvas, children: d ? /* @__PURE__ */ e("ol", { className: t.list, "aria-hidden": "true", children: ["52%", "64%", "44%"].map((r, g) => /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ a("div", { className: t.inner, "data-head": g > 0 ? "" : void 0, children: [
      g > 0 && /* @__PURE__ */ e("span", { className: t.head }),
      /* @__PURE__ */ a("div", { className: t.body, children: [
        g < 2 && /* @__PURE__ */ e("span", { className: t.tail }),
        /* @__PURE__ */ a("div", { className: t.row, children: [
          /* @__PURE__ */ e("span", { className: y(t.mark, t.skeletonMark) }),
          /* @__PURE__ */ e("span", { className: t.skeletonLine, style: { "--w": r } })
        ] })
      ] })
    ] }) }, r)) }) : m.length === 0 ? /* @__PURE__ */ a("div", { className: t.empty, children: [
      /* @__PURE__ */ e("p", { className: t.emptyTitle, children: "Start with a trigger" }),
      /* @__PURE__ */ e("p", { className: t.emptyText, children: "Pick the event that starts this workflow." }),
      /* @__PURE__ */ e("ul", { className: t.triggerList, children: f.filter((r) => r.kind === "trigger").map((r) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: t.triggerOption, onClick: () => ae(r), disabled: !i, children: [
        /* @__PURE__ */ e("span", { className: t.mark, children: fe(r.app).mark }),
        /* @__PURE__ */ e("span", { className: t.optionTitle, children: r.title }),
        /* @__PURE__ */ e("span", { className: t.triggerDetail, children: r.detail })
      ] }) }, r.title)) })
    ] }) : oe(m) }),
    /* @__PURE__ */ a("footer", { className: t.footer, children: [
      /* @__PURE__ */ e("p", { className: t.summary, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: re.id, className: t.summarySwap, itemClassName: t.summaryInner, children: re.node }) }),
      i && !d && m.length > 0 && ie.length > 0 && /* @__PURE__ */ e(ln, { label: Ne, items: ie, disabled: D, onAdd: ae })
    ] }),
    /* @__PURE__ */ e("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: j })
  ] });
}
function pn({ step: n, head: l, tail: h, run: p, travelling: c, removable: f, onRemove: u, onRetry: C, tabs: T }) {
  const x = fe(n.app), d = c ? void 0 : p, i = d?.status ?? "idle", o = i !== "idle" && i !== "skipped", w = i === "running" ? "Running" : i === "done" ? `Done in ${W(d?.durationMs ?? 0)}` : i === "error" ? "Failed" : i === "skipped" ? "Skipped" : me[n.kind], N = (b) => b ? "done" : "idle", m = i === "done" && d?.output && d.output.type !== "route" || i === "error";
  return /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ a("div", { className: t.inner, "data-head": l ? "" : void 0, children: [
    l && /* @__PURE__ */ e("span", { className: t.head, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": c ? "active" : N(o) }) }),
    c && /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true" }),
    /* @__PURE__ */ a("div", { className: t.body, "data-status": i, children: [
      h && /* @__PURE__ */ e("span", { className: t.tail, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": N(i === "done" || i === "error") }) }),
      /* @__PURE__ */ a("div", { className: t.row, children: [
        /* @__PURE__ */ e("span", { className: t.mark, children: x.mark }),
        /* @__PURE__ */ a("div", { className: t.text, children: [
          /* @__PURE__ */ a("p", { className: t.stepTitle, children: [
            n.title,
            /* @__PURE__ */ a("span", { className: t.srOnly, children: [
              ", ",
              x.name,
              ", ",
              w
            ] })
          ] }),
          /* @__PURE__ */ a("p", { className: t.stepDetail, children: [
            /* @__PURE__ */ e("span", { className: t.detailText, "data-hidden": i === "running" || void 0, children: n.detail }),
            /* @__PURE__ */ e("span", { className: t.activity, "data-hidden": i === "running" ? void 0 : "true", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: y(t.shimmer, i === "running" && t.shimmerOn), children: n.activity ?? "Working" }) })
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: t.status, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: i === "done" ? `done:${W(d?.durationMs ?? 0)}` : i, className: t.statusSwap, itemClassName: t.statusInner, children: /* @__PURE__ */ e("span", { className: t.statusContent, "data-status": i, children: i === "running" ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e($e, { className: t.spinner }),
          /* @__PURE__ */ e("span", { children: "Running" })
        ] }) : i === "done" ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e(pe, { className: t.ok }),
          /* @__PURE__ */ e("span", { className: t.tabular, children: W(d?.durationMs ?? 0) })
        ] }) : i === "error" ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e(_e, {}),
          /* @__PURE__ */ e("span", { children: "Failed" })
        ] }) : /* @__PURE__ */ e("span", { children: i === "skipped" ? "Skipped" : me[n.kind] }) }) }) }),
        /* @__PURE__ */ e("span", { className: t.removeSlot, children: f && /* @__PURE__ */ e(we, { type: "button", variant: "ghost", size: "xs", className: t.remove, "aria-label": `Remove ${n.title}`, onClick: u, children: /* @__PURE__ */ e(Te, {}) }) })
      ] }),
      T,
      /* @__PURE__ */ e(ne, { open: !!m, children: i === "error" ? /* @__PURE__ */ a("div", { className: y(t.output, t.errorOut), children: [
        /* @__PURE__ */ e("p", { className: t.errorText, children: d?.error }),
        C && /* @__PURE__ */ a(ee, { type: "button", variant: "secondary", size: "xs", className: t.retry, "aria-label": `Retry ${n.title}`, onClick: C, children: [
          /* @__PURE__ */ e(ue, {}),
          "Retry"
        ] })
      ] }) : d?.output ? /* @__PURE__ */ e(_n, { output: d.output }) : null })
    ] })
  ] }) });
}
function _n({ output: n }) {
  switch (n.type) {
    case "email":
      return /* @__PURE__ */ a("div", { className: t.output, children: [
        /* @__PURE__ */ a("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.name, children: n.from }),
          n.address && /* @__PURE__ */ e("span", { className: t.mono, children: n.address })
        ] }),
        /* @__PURE__ */ e("p", { className: y(t.outStrong, t.clamp1), children: n.subject }),
        /* @__PURE__ */ e("p", { className: t.clamp1, children: n.preview })
      ] });
    case "label":
      return /* @__PURE__ */ a("div", { className: t.output, children: [
        /* @__PURE__ */ a("p", { className: t.outLine, children: [
          /* @__PURE__ */ a("span", { className: t.label, children: [
            /* @__PURE__ */ e("span", { className: t.labelDot, "data-tone": n.label.toLowerCase(), "aria-hidden": "true" }),
            n.label
          ] }),
          n.confidence !== void 0 && /* @__PURE__ */ a("span", { className: t.mono, children: [
            n.confidence.toFixed(2),
            " confidence"
          ] })
        ] }),
        n.reason && /* @__PURE__ */ e(ce, { text: n.reason })
      ] });
    case "message":
      return /* @__PURE__ */ a("div", { className: t.output, children: [
        /* @__PURE__ */ a("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.name, children: n.author }),
          /* @__PURE__ */ e("span", { className: t.muted, children: n.channel }),
          /* @__PURE__ */ e("span", { className: t.muted, children: "now" })
        ] }),
        /* @__PURE__ */ e("p", { className: t.clamp2, children: n.text })
      ] });
    case "record":
      return /* @__PURE__ */ a("div", { className: t.output, children: [
        /* @__PURE__ */ a("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.mono, children: n.id }),
          /* @__PURE__ */ e("span", { className: y(t.outStrong, t.clamp1), children: n.title })
        ] }),
        n.meta && /* @__PURE__ */ e("p", { className: y(t.muted, t.clamp1), children: n.meta })
      ] });
    case "text":
      return /* @__PURE__ */ e("div", { className: t.output, children: /* @__PURE__ */ e(ce, { text: n.text }) });
    default:
      return null;
  }
}
export {
  xn as AiWorkflow
};
