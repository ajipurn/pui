import "./ai-workflow.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as a, Fragment as F } from "react/jsx-runtime";
/* empty css                               */
import { useState as $, useRef as H, useLayoutEffect as X, useEffect as he, useId as xe } from "react";
import { Button as Y, IconButton as we } from "./button.js";
import { p as ee } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Le } from "./segmented-control.js";
import { inputHints as Me, isComposing as Se } from "@ui-sdk/core";
import { u as Ce } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as Te } from "react-dom";
import { S as Ae } from "./chunks/swap-HkFMuNJ0.js";
const ue = {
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
}, Be = ({ className: n }) => /* @__PURE__ */ e("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), oe = ({ className: n }) => /* @__PURE__ */ e("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }) }), me = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), pe = ({ className: n }) => /* @__PURE__ */ e("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), fe = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), $e = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
] }), Ie = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M5 12h14" }),
  /* @__PURE__ */ e("path", { d: "M12 5v14" })
] }), ze = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
  /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
] }), De = ({ className: n }) => /* @__PURE__ */ a("svg", { className: n, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Oe = "_root_nuhf9_1", Fe = "_menu_nuhf9_2", He = "_header_nuhf9_45", je = "_headText_nuhf9_55", Ee = "_title_nuhf9_61", Re = "_description_nuhf9_72", We = "_runButton_nuhf9_80", Ve = "_addButton_nuhf9_88", Pe = "_retry_nuhf9_94", Ke = "_remove_nuhf9_95", Ge = "_runButtonStop_nuhf9_108", Ze = "_canvas_nuhf9_115", qe = "_item_nuhf9_119", Ue = "_pathItem_nuhf9_120", Qe = "_inner_nuhf9_124", Xe = "_body_nuhf9_132", Je = "_head_nuhf9_45", Ye = "_tail_nuhf9_138", et = "_fill_nuhf9_156", tt = "_dot_nuhf9_180", nt = "_row_nuhf9_202", at = "_mark_nuhf9_215", st = "_text_nuhf9_231", rt = "_stepTitle_nuhf9_238", it = "_stepDetail_nuhf9_246", ot = "_detailText_nuhf9_253", lt = "_activity_nuhf9_254", ct = "_status_nuhf9_280", dt = "_statusSwap_nuhf9_286", ht = "_statusInner_nuhf9_291", ut = "_statusContent_nuhf9_295", mt = "_spinner_nuhf9_319", pt = "_ok_nuhf9_330", ft = "_bad_nuhf9_334", _t = "_tabular_nuhf9_338", vt = "_removeSlot_nuhf9_342", gt = "_tabs_nuhf9_396", kt = "_pathSwap_nuhf9_401", yt = "_swapItem_nuhf9_405", Nt = "_fold_nuhf9_410", bt = "_output_nuhf9_422", xt = "_outLine_nuhf9_430", wt = "_name_nuhf9_438", Lt = "_mono_nuhf9_446", Mt = "_muted_nuhf9_454", St = "_outStrong_nuhf9_460", Ct = "_clamp1_nuhf9_464", Tt = "_clamp2_nuhf9_470", At = "_label_nuhf9_477", Bt = "_labelDot_nuhf9_492", $t = "_chunk_nuhf9_504", It = "_errorOut_nuhf9_513", zt = "_errorText_nuhf9_520", Dt = "_footer_nuhf9_535", Ot = "_summary_nuhf9_546", Ft = "_summarySwap_nuhf9_553", Ht = "_summaryInner_nuhf9_558", jt = "_summaryText_nuhf9_566", Et = "_summaryIcon_nuhf9_571", Rt = "_liveDot_nuhf9_591", Wt = "_addLabel_nuhf9_616", Vt = "_triggerOption_nuhf9_623", Pt = "_empty_nuhf9_634", Kt = "_emptyTitle_nuhf9_638", Gt = "_emptyText_nuhf9_643", Zt = "_triggerList_nuhf9_649", qt = "_optionTitle_nuhf9_670", Ut = "_triggerDetail_nuhf9_676", Qt = "_skeletonMark_nuhf9_683", Xt = "_skeletonLine_nuhf9_688", Jt = "_search_nuhf9_738", Yt = "_searchInput_nuhf9_756", en = "_options_nuhf9_771", tn = "_option_nuhf9_670", nn = "_optionMeta_nuhf9_791", an = "_kbd_nuhf9_796", sn = "_noMatch_nuhf9_815", rn = "_swap_nuhf9_405", on = "_shimmer_nuhf9_855", ln = "_shimmerOn_nuhf9_859", cn = "_srOnly_nuhf9_874", t = {
  root: Oe,
  menu: Fe,
  header: He,
  headText: je,
  title: Ee,
  description: Re,
  runButton: We,
  addButton: Ve,
  retry: Pe,
  remove: Ke,
  runButtonStop: Ge,
  canvas: Ze,
  item: qe,
  pathItem: Ue,
  inner: Qe,
  body: Xe,
  head: Je,
  tail: Ye,
  fill: et,
  dot: tt,
  row: nt,
  mark: at,
  text: st,
  stepTitle: rt,
  stepDetail: it,
  detailText: ot,
  activity: lt,
  status: ct,
  statusSwap: dt,
  statusInner: ht,
  statusContent: ut,
  spinner: mt,
  ok: pt,
  bad: ft,
  tabular: _t,
  removeSlot: vt,
  tabs: gt,
  pathSwap: kt,
  swapItem: yt,
  fold: Nt,
  output: bt,
  outLine: xt,
  name: wt,
  mono: Lt,
  muted: Mt,
  outStrong: St,
  clamp1: Ct,
  clamp2: Tt,
  label: At,
  labelDot: Bt,
  chunk: $t,
  errorOut: It,
  errorText: zt,
  footer: Dt,
  summary: Ot,
  summarySwap: Ft,
  summaryInner: Ht,
  summaryText: jt,
  summaryIcon: Et,
  liveDot: Rt,
  addLabel: Wt,
  triggerOption: Vt,
  empty: Pt,
  emptyTitle: Kt,
  emptyText: Gt,
  triggerList: Zt,
  optionTitle: qt,
  triggerDetail: Ut,
  skeletonMark: Qt,
  skeletonLine: Xt,
  search: Jt,
  searchInput: Yt,
  options: en,
  option: tn,
  optionMeta: nn,
  kbd: an,
  noMatch: sn,
  swap: rn,
  shimmer: on,
  shimmerOn: ln,
  srOnly: cn
}, y = (...n) => n.filter(Boolean).join(" ");
function J({ id: n, children: l, className: u, itemClassName: p }) {
  return /* @__PURE__ */ e(Ae, { swapKey: n, reduced: !1, className: y(t.swap, u), itemClassName: y(t.swapItem, p), children: l });
}
const U = 18 * (0.24 / 0.22);
function te({ open: n = !0, appear: l = !1, children: u, className: p }) {
  const [c, _] = $(n), m = H(null), S = H(null), C = H({ x: -1, v: 0, raf: 0, target: 0 }), x = H(n);
  return n && !c && _(!0), X(() => {
    const d = m.current, i = S.current;
    if (!d || !i) return;
    const o = C.current, w = () => {
      cancelAnimationFrame(o.raf), o.raf = 0, o.v = 0, o.x = o.target, d.style.height = n ? "auto" : "0px", d.style.opacity = n ? "" : "0", n || _(!1);
    }, N = (T) => {
      if (o.target = T, ee()) return w();
      if (o.x < 0)
        if (n && (l || !x.current)) o.x = 0;
        else return w();
      if (o.raf) return;
      let j = performance.now();
      const s = (g) => {
        const O = Math.min(0.064, (g - j) / 1e3);
        j = g;
        const I = o.x - o.target, z = Math.exp(-U * O), A = o.v + U * I;
        if (o.x = o.target + (I + A * O) * z, o.v = (A - U * (I + A * O)) * z, Math.abs(o.x - o.target) < 0.3 && Math.abs(o.v) < 3) return w();
        d.style.height = `${o.x}px`, o.raf = requestAnimationFrame(s);
      };
      d.style.height = `${o.x}px`, o.raf = requestAnimationFrame(s);
    }, h = () => {
      cancelAnimationFrame(o.raf), o.raf = 0;
    };
    if (!n)
      return o.x = d.getBoundingClientRect().height, d.style.opacity = "0", N(0), h;
    d.style.opacity = "", N(i.offsetHeight);
    const b = new ResizeObserver(() => {
      const T = i.offsetHeight;
      Math.abs(T - o.target) < 0.5 || (o.x = d.getBoundingClientRect().height, N(T));
    });
    return b.observe(i), () => {
      b.disconnect(), h();
    };
  }, [n, c]), c ? /* @__PURE__ */ e("div", { ref: m, className: y(t.fold, p), "data-state": n ? "open" : "closed", children: /* @__PURE__ */ e("div", { ref: S, children: u }) }) : null;
}
function le({ text: n, className: l }) {
  const u = n.match(/(\S+\s*){1,5}/g) ?? [], [p, c] = $(() => ee() ? u.length : 0);
  return he(() => {
    if (p >= u.length) return;
    const _ = setTimeout(() => c((m) => m + 1), p === 0 ? 0 : 34);
    return () => clearTimeout(_);
  }, [p, u.length]), /* @__PURE__ */ e("p", { className: l, children: u.map((_, m) => /* @__PURE__ */ e("span", { className: t.chunk, "data-shown": m < p, children: _ }, m)) });
}
const dn = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, Q = 6, ce = (n) => typeof n == "string" ? ue[n] : n;
function hn({ label: n, items: l, disabled: u, onAdd: p }) {
  const [c, _] = $(!1), [m, S] = $(""), [C, x] = $(0), d = H(null), i = H(null), o = H(null), w = xe(), N = m.trim().toLowerCase(), h = N ? l.filter((s) => [s.title, ce(s.app).name, s.detail ?? ""].some((g) => g.toLowerCase().includes(N))) : l, b = (s = !0) => {
    _(!1), s && d.current?.focus();
  }, T = (s) => {
    s && (p(s), b());
  };
  X(() => {
    c && (S(""), x(0), o.current?.focus({ preventScroll: !0 }));
  }, [c]), X(() => {
    const s = i.current, g = d.current;
    if (!c || !s || !g) return;
    let O = 0;
    const I = () => {
      const z = g.getBoundingClientRect(), A = s.offsetHeight, V = z.top - Q - A >= 0;
      s.dataset.side = V ? "top" : "bottom", s.style.translate = `${Math.max(8, z.right - s.offsetWidth)}px ${V ? z.top - Q - A : z.bottom + Q}px`, O = requestAnimationFrame(I);
    };
    return I(), () => cancelAnimationFrame(O);
  }), Ce(c, i, b, d);
  const j = (s) => {
    Se(s) || (s.key === "Escape" ? (s.preventDefault(), b()) : s.key === "ArrowDown" || s.key === "ArrowUp" ? (s.preventDefault(), h.length && x((g) => (g + (s.key === "ArrowDown" ? 1 : -1) + h.length) % h.length)) : s.key === "Enter" ? (s.preventDefault(), T(h[C])) : !N && /^[1-9]$/.test(s.key) && !s.metaKey && !s.ctrlKey && !s.altKey ? (s.preventDefault(), T(h[Number(s.key) - 1])) : s.key === "Tab" && b(!1));
  };
  return /* @__PURE__ */ a(F, { children: [
    /* @__PURE__ */ a(
      Y,
      {
        ref: d,
        type: "button",
        variant: "ghost",
        size: "sm",
        className: t.addButton,
        "aria-haspopup": "dialog",
        "aria-expanded": c,
        "data-state": c ? "open" : "closed",
        disabled: u,
        onClick: () => c ? b() : _(!0),
        children: [
          /* @__PURE__ */ e(Ie, {}),
          /* @__PURE__ */ e("span", { className: t.addLabel, children: n })
        ]
      }
    ),
    c && Te(
      /* @__PURE__ */ a("div", { ref: i, className: t.menu, role: "dialog", "aria-label": n, onKeyDown: j, children: [
        /* @__PURE__ */ a("div", { className: t.search, children: [
          /* @__PURE__ */ e(ze, {}),
          /* @__PURE__ */ e(
            "input",
            {
              ...Me("search"),
              ref: o,
              className: t.searchInput,
              placeholder: "Search apps and actions",
              "aria-label": "Search steps",
              role: "combobox",
              "aria-expanded": "true",
              "aria-controls": w,
              "aria-autocomplete": "list",
              "aria-activedescendant": h.length ? `${w}-${C}` : void 0,
              value: m,
              onChange: (s) => {
                S(s.target.value), x(0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ e(te, { children: /* @__PURE__ */ a("ul", { id: w, className: t.options, role: "listbox", "aria-label": "Steps", children: [
          h.map((s, g) => /* @__PURE__ */ a(
            "li",
            {
              id: `${w}-${g}`,
              className: t.option,
              role: "option",
              "aria-selected": g === C,
              "data-active": g === C || void 0,
              onPointerMove: () => x(g),
              onClick: () => T(s),
              children: [
                /* @__PURE__ */ e("span", { className: t.mark, children: ce(s.app).mark }),
                /* @__PURE__ */ e("span", { className: t.optionTitle, children: s.title }),
                /* @__PURE__ */ e("span", { className: t.optionMeta, children: N ? dn[s.kind] : g < 9 ? /* @__PURE__ */ e("kbd", { className: t.kbd, children: g + 1 }) : null })
              ]
            },
            s.title + s.detail
          )),
          h.length === 0 && /* @__PURE__ */ e("li", { className: t.noMatch, children: "No steps match" })
        ] }) })
      ] }),
      document.body
    )
  ] });
}
const un = { status: "idle", steps: {} }, de = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, mn = 240, W = (n) => n < 1e3 ? `${Math.round(n)}ms` : `${(n / 1e3).toFixed(1)}s`, _e = (n) => typeof n == "string" ? ue[n] : n;
function ve(n) {
  return n.reduce((l, u) => l + 1 + (u.paths?.reduce((p, c) => p + ve(c.steps), 0) ?? 0), 0);
}
function Z(n, l) {
  for (const u of n) {
    if (u.id === l) return u;
    const p = u.paths && Z(u.paths.flatMap((c) => c.steps), l);
    if (p) return p;
  }
}
function pn(n, l) {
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
const ge = (n) => Object.values(n.steps).reduce((l, u) => l + (u.status === "done" ? u.durationMs ?? 0 : 0), 0);
function fn(n, l, u, p) {
  if (l.status !== n.status) {
    if (l.status === "running") return n.status === "failed" ? "Retrying the failed step." : "Test run started.";
    if (l.status === "passed") return `Test run passed in ${W(ge(l))}.`;
    if (l.status === "stopped") return "Test run stopped.";
  }
  for (const [c, _] of Object.entries(l.steps)) {
    if (n.steps[c]?.status === _.status) continue;
    const m = Z(u, c)?.title ?? c;
    if (_.status === "done") return `${m}: ${pn(_.output, p)}`;
    if (_.status === "error") return `${m} failed. ${_.error ?? ""}`.trim();
  }
  return null;
}
function _n(n, l, u) {
  for (const [p, c] of Object.entries(l.steps)) if (c.status === "running" && n.steps[p]?.status !== "running" && p !== u) return p;
  return null;
}
function Tn({
  title: n,
  description: l,
  steps: u,
  defaultSteps: p,
  onStepsChange: c,
  catalog: _ = [],
  run: m = un,
  onRun: S,
  onStop: C,
  onRetry: x,
  loading: d = !1,
  editable: i = !0,
  className: o
}) {
  const [w, N] = $(() => p ?? []), h = u ?? w, [b, T] = $({}), [j, s] = $(""), [g, O] = $(!1), [I, z] = $(null), [A, V] = $(m), B = h.at(-1)?.paths ? h.at(-1) : null, E = (r) => b[r.id] ?? r.paths[0].id, P = (r) => B?.paths?.find((v) => v.id === r)?.label ?? r;
  if (A !== m) {
    V(m), O(!1);
    const r = fn(A, m, h, P);
    r && s(r);
    const v = ee() ? null : _n(A, m, h[0]?.id);
    if (v && z(v), B) {
      const L = m.steps[B.id]?.output;
      L?.type === "route" && A.steps[B.id]?.output !== L && b[B.id] !== L.pathId && T((f) => ({ ...f, [B.id]: L.pathId }));
    }
  }
  he(() => {
    if (!I) return;
    const r = setTimeout(() => z(null), mn);
    return () => clearTimeout(r);
  }, [I]);
  const K = (r) => {
    u === void 0 && N(r), c?.(r), O(!0);
  }, ne = (r) => {
    const v = { ...r, id: `step-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` };
    if (h.length === 0) {
      K([v]), s(`Added ${v.title}.`);
      return;
    }
    if (B) {
      const L = E(B), f = P(L);
      K(h.map((k) => k === B ? { ...k, paths: k.paths.map((M) => M.id === L ? { ...M, steps: [...M.steps, v] } : M) } : k)), s(`Added ${v.title} to the ${f} path.`);
    } else
      K([...h, v]), s(`Added ${v.title}.`);
  }, ke = (r) => {
    const v = (f) => f.filter((k) => k.id !== r).map((k) => k.paths ? { ...k, paths: k.paths.map((M) => ({ ...M, steps: v(M.steps) })) } : k), L = Z(h, r);
    K(v(h)), L && s(`Removed ${L.title}.`);
  }, D = m.status === "running", R = g && !D ? "idle" : m.status, ae = Object.entries(m.steps).find(([, r]) => r.status === "error")?.[0], ye = d || h.length === 0, q = ve(h), G = D ? "stop" : R === "passed" || R === "failed" ? "again" : "test", se = d ? { id: "loading", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "Loading steps" }) } : h.length === 0 ? { id: "empty", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "No steps yet" }) } : D ? {
    id: "running",
    node: /* @__PURE__ */ a(F, { children: [
      /* @__PURE__ */ e("span", { className: t.liveDot, "aria-hidden": "true" }),
      /* @__PURE__ */ e("span", { className: y(t.summaryText, t.shimmer), children: "Test run in progress" })
    ] })
  } : R === "passed" ? {
    id: "passed",
    node: /* @__PURE__ */ a(F, { children: [
      /* @__PURE__ */ e("span", { className: y(t.summaryIcon, t.ok), children: /* @__PURE__ */ e(pe, {}) }),
      /* @__PURE__ */ a("span", { className: t.summaryText, children: [
        "Passed in ",
        /* @__PURE__ */ e("span", { className: t.tabular, children: W(ge(m)) })
      ] })
    ] })
  } : R === "failed" ? {
    id: "failed",
    node: /* @__PURE__ */ a(F, { children: [
      /* @__PURE__ */ e("span", { className: y(t.summaryIcon, t.bad), children: /* @__PURE__ */ e(fe, {}) }),
      /* @__PURE__ */ a("span", { className: t.summaryText, children: [
        "Failed at ",
        ae ? Z(h, ae)?.title : ""
      ] })
    ] })
  } : R === "stopped" ? {
    id: "stopped",
    node: /* @__PURE__ */ a(F, { children: [
      /* @__PURE__ */ e("span", { className: t.summaryIcon, children: /* @__PURE__ */ e(oe, {}) }),
      /* @__PURE__ */ e("span", { className: t.summaryText, children: "Stopped" })
    ] })
  } : {
    id: `idle:${q}`,
    node: /* @__PURE__ */ a("span", { className: t.summaryText, children: [
      /* @__PURE__ */ e("span", { className: t.tabular, children: q }),
      " ",
      q === 1 ? "step" : "steps"
    ] })
  }, re = _.filter((r) => r.kind !== "trigger"), Ne = B ? `Add to ${P(E(B))}` : "Add step", ie = (r, v, L = !1) => /* @__PURE__ */ a("ol", { className: t.list, "aria-label": v, children: [
    r.map((f, k) => /* @__PURE__ */ e(
      vn,
      {
        step: f,
        head: L || k > 0,
        tail: k < r.length - 1 || !!f.paths,
        run: m.steps[f.id],
        travelling: I === f.id,
        removable: i && !D && f.kind !== "trigger",
        onRemove: () => ke(f.id),
        onRetry: x && (() => x(f)),
        tabs: f.paths ? /* @__PURE__ */ e("div", { className: t.tabs, children: /* @__PURE__ */ e(
          Le,
          {
            size: "xs",
            label: `Paths for ${f.title}`,
            options: f.paths.map((M) => ({ value: M.id, label: M.label })),
            value: E(f),
            onValueChange: (M) => T((be) => ({ ...be, [f.id]: M }))
          }
        ) }) : null
      },
      f.id
    )),
    r.at(-1)?.paths && /* @__PURE__ */ e("li", { className: t.pathItem, children: /* @__PURE__ */ e(te, { children: /* @__PURE__ */ e(J, { id: E(r.at(-1)), className: t.pathSwap, children: ie(
      r.at(-1).paths.find((f) => f.id === E(r.at(-1)))?.steps ?? [],
      `${P(E(r.at(-1)))} path`,
      !0
    ) }) }) })
  ] });
  return /* @__PURE__ */ a("section", { className: y(t.root, o), "aria-label": n, "aria-busy": D || d || void 0, children: [
    /* @__PURE__ */ a("header", { className: t.header, children: [
      /* @__PURE__ */ a("div", { className: t.headText, children: [
        /* @__PURE__ */ e("h3", { className: t.title, children: n }),
        l && /* @__PURE__ */ e("p", { className: t.description, children: l })
      ] }),
      S && /* @__PURE__ */ a(
        Y,
        {
          type: "button",
          variant: D ? "secondary" : "primary",
          size: "sm",
          className: y(t.runButton, D && t.runButtonStop),
          disabled: ye || D && !C,
          onClick: () => D ? C?.() : S(),
          children: [
            G === "stop" ? /* @__PURE__ */ e(oe, {}) : G === "again" ? /* @__PURE__ */ e(me, {}) : /* @__PURE__ */ e(Be, {}),
            G === "stop" ? "Stop" : G === "again" ? "Run again" : "Test run"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: t.canvas, children: d ? /* @__PURE__ */ e("ol", { className: t.list, "aria-hidden": "true", children: ["52%", "64%", "44%"].map((r, v) => /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ a("div", { className: t.inner, "data-head": v > 0 ? "" : void 0, children: [
      v > 0 && /* @__PURE__ */ e("span", { className: t.head }),
      /* @__PURE__ */ a("div", { className: t.body, children: [
        v < 2 && /* @__PURE__ */ e("span", { className: t.tail }),
        /* @__PURE__ */ a("div", { className: t.row, children: [
          /* @__PURE__ */ e("span", { className: y(t.mark, t.skeletonMark) }),
          /* @__PURE__ */ e("span", { className: t.skeletonLine, style: { "--w": r } })
        ] })
      ] })
    ] }) }, r)) }) : h.length === 0 ? /* @__PURE__ */ a("div", { className: t.empty, children: [
      /* @__PURE__ */ e("p", { className: t.emptyTitle, children: "Start with a trigger" }),
      /* @__PURE__ */ e("p", { className: t.emptyText, children: "Pick the event that starts this workflow." }),
      /* @__PURE__ */ e("ul", { className: t.triggerList, children: _.filter((r) => r.kind === "trigger").map((r) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: t.triggerOption, onClick: () => ne(r), disabled: !i, children: [
        /* @__PURE__ */ e("span", { className: t.mark, children: _e(r.app).mark }),
        /* @__PURE__ */ e("span", { className: t.optionTitle, children: r.title }),
        /* @__PURE__ */ e("span", { className: t.triggerDetail, children: r.detail })
      ] }) }, r.title)) })
    ] }) : ie(h) }),
    /* @__PURE__ */ a("footer", { className: t.footer, children: [
      /* @__PURE__ */ e("p", { className: t.summary, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: se.id, className: t.summarySwap, itemClassName: t.summaryInner, children: se.node }) }),
      i && !d && h.length > 0 && re.length > 0 && /* @__PURE__ */ e(hn, { label: Ne, items: re, disabled: D, onAdd: ne })
    ] }),
    /* @__PURE__ */ e("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: j })
  ] });
}
function vn({ step: n, head: l, tail: u, run: p, travelling: c, removable: _, onRemove: m, onRetry: S, tabs: C }) {
  const x = _e(n.app), d = c ? void 0 : p, i = d?.status ?? "idle", o = i !== "idle" && i !== "skipped", w = i === "running" ? "Running" : i === "done" ? `Done in ${W(d?.durationMs ?? 0)}` : i === "error" ? "Failed" : i === "skipped" ? "Skipped" : de[n.kind], N = (b) => b ? "done" : "idle", h = i === "done" && d?.output && d.output.type !== "route" || i === "error";
  return /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ a("div", { className: t.inner, "data-head": l ? "" : void 0, children: [
    l && /* @__PURE__ */ e("span", { className: t.head, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": c ? "active" : N(o) }) }),
    c && /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true" }),
    /* @__PURE__ */ a("div", { className: t.body, "data-status": i, children: [
      u && /* @__PURE__ */ e("span", { className: t.tail, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": N(i === "done" || i === "error") }) }),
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
        /* @__PURE__ */ e("span", { className: t.status, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: i === "done" ? `done:${W(d?.durationMs ?? 0)}` : i, className: t.statusSwap, itemClassName: t.statusInner, children: /* @__PURE__ */ e("span", { className: t.statusContent, "data-status": i, children: i === "running" ? /* @__PURE__ */ a(F, { children: [
          /* @__PURE__ */ e(De, { className: t.spinner }),
          /* @__PURE__ */ e("span", { children: "Running" })
        ] }) : i === "done" ? /* @__PURE__ */ a(F, { children: [
          /* @__PURE__ */ e(pe, { className: t.ok }),
          /* @__PURE__ */ e("span", { className: t.tabular, children: W(d?.durationMs ?? 0) })
        ] }) : i === "error" ? /* @__PURE__ */ a(F, { children: [
          /* @__PURE__ */ e(fe, {}),
          /* @__PURE__ */ e("span", { children: "Failed" })
        ] }) : /* @__PURE__ */ e("span", { children: i === "skipped" ? "Skipped" : de[n.kind] }) }) }) }),
        /* @__PURE__ */ e("span", { className: t.removeSlot, children: _ && /* @__PURE__ */ e(we, { type: "button", variant: "ghost", size: "xs", className: t.remove, "aria-label": `Remove ${n.title}`, onClick: m, children: /* @__PURE__ */ e($e, {}) }) })
      ] }),
      C,
      /* @__PURE__ */ e(te, { open: !!h, children: i === "error" ? /* @__PURE__ */ a("div", { className: y(t.output, t.errorOut), children: [
        /* @__PURE__ */ e("p", { className: t.errorText, children: d?.error }),
        S && /* @__PURE__ */ a(Y, { type: "button", variant: "secondary", size: "xs", className: t.retry, "aria-label": `Retry ${n.title}`, onClick: S, children: [
          /* @__PURE__ */ e(me, {}),
          "Retry"
        ] })
      ] }) : d?.output ? /* @__PURE__ */ e(gn, { output: d.output }) : null })
    ] })
  ] }) });
}
function gn({ output: n }) {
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
        n.reason && /* @__PURE__ */ e(le, { text: n.reason })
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
      return /* @__PURE__ */ e("div", { className: t.output, children: /* @__PURE__ */ e(le, { text: n.text }) });
    default:
      return null;
  }
}
export {
  Tn as AiWorkflow
};
