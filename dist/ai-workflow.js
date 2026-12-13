import "./ai-workflow.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as n, Fragment as H } from "react/jsx-runtime";
/* empty css                               */
import { useState as A, useRef as j, useLayoutEffect as X, useEffect as he, useId as xe } from "react";
import { Button as Y, IconButton as we } from "./button.js";
import { p as ee } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Le } from "./segmented-control.js";
import { inputHints as Me, isComposing as Se } from "@ui-sdk/core";
import { u as Ce } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { usePuiPortalProps as Te } from "./theme.js";
import { createPortal as Ae } from "react-dom";
import { S as Be } from "./chunks/swap-HkFMuNJ0.js";
const me = {
  gmail: { name: "Gmail", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Gmail", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#EA4335", d: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" }) }) },
  claude: { name: "Claude", mark: /* @__PURE__ */ e("svg", { role: "img", "aria-label": "Claude", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ e("path", { fill: "#D97757", d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }) },
  branch: { name: "Branch", mark: /* @__PURE__ */ n("svg", { role: "img", "aria-label": "Branch", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", width: "16", height: "16", children: [
    /* @__PURE__ */ e("circle", { cx: "6", cy: "5", r: "2.25" }),
    /* @__PURE__ */ e("circle", { cx: "6", cy: "19", r: "2.25" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "9", r: "2.25" }),
    /* @__PURE__ */ e("path", { d: "M6 7.25v9.5M18 11.25c0 3.5-3 4.75-7 4.75H8.25" })
  ] }) },
  slack: { name: "Slack", mark: /* @__PURE__ */ n("svg", { role: "img", "aria-label": "Slack", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: [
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
}, $e = ({ className: a }) => /* @__PURE__ */ e("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), oe = ({ className: a }) => /* @__PURE__ */ e("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }) }), ue = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), pe = ({ className: a }) => /* @__PURE__ */ e("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), _e = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Ie = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
] }), ze = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "M5 12h14" }),
  /* @__PURE__ */ e("path", { d: "M12 5v14" })
] }), De = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
  /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
] }), Oe = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Fe = "_root_1k5i8_1", He = "_menu_1k5i8_2", je = "_header_1k5i8_41", Ee = "_headText_1k5i8_51", Re = "_title_1k5i8_57", We = "_description_1k5i8_68", Pe = "_runButton_1k5i8_76", Ve = "_addButton_1k5i8_84", Ke = "_retry_1k5i8_90", Ge = "_remove_1k5i8_91", Ze = "_runButtonStop_1k5i8_104", qe = "_canvas_1k5i8_111", Ue = "_item_1k5i8_115", Qe = "_pathItem_1k5i8_116", Xe = "_inner_1k5i8_120", Je = "_body_1k5i8_128", Ye = "_head_1k5i8_41", et = "_tail_1k5i8_134", tt = "_fill_1k5i8_152", at = "_dot_1k5i8_176", nt = "_row_1k5i8_198", st = "_mark_1k5i8_211", rt = "_text_1k5i8_227", it = "_stepTitle_1k5i8_234", ot = "_stepDetail_1k5i8_242", lt = "_detailText_1k5i8_249", ct = "_activity_1k5i8_250", dt = "_status_1k5i8_276", ht = "_statusSwap_1k5i8_282", mt = "_statusInner_1k5i8_287", ut = "_statusContent_1k5i8_291", pt = "_spinner_1k5i8_315", _t = "_ok_1k5i8_326", ft = "_bad_1k5i8_330", kt = "_tabular_1k5i8_334", vt = "_removeSlot_1k5i8_338", gt = "_tabs_1k5i8_392", yt = "_pathSwap_1k5i8_397", Nt = "_swapItem_1k5i8_401", bt = "_fold_1k5i8_406", xt = "_output_1k5i8_418", wt = "_outLine_1k5i8_426", Lt = "_name_1k5i8_434", Mt = "_mono_1k5i8_442", St = "_muted_1k5i8_450", Ct = "_outStrong_1k5i8_456", Tt = "_clamp1_1k5i8_460", At = "_clamp2_1k5i8_466", Bt = "_label_1k5i8_473", $t = "_labelDot_1k5i8_488", It = "_chunk_1k5i8_500", zt = "_errorOut_1k5i8_509", Dt = "_errorText_1k5i8_516", Ot = "_footer_1k5i8_531", Ft = "_summary_1k5i8_542", Ht = "_summarySwap_1k5i8_549", jt = "_summaryInner_1k5i8_554", Et = "_summaryText_1k5i8_562", Rt = "_summaryIcon_1k5i8_567", Wt = "_liveDot_1k5i8_587", Pt = "_addLabel_1k5i8_612", Vt = "_triggerOption_1k5i8_619", Kt = "_empty_1k5i8_630", Gt = "_emptyTitle_1k5i8_634", Zt = "_emptyText_1k5i8_639", qt = "_triggerList_1k5i8_645", Ut = "_optionTitle_1k5i8_666", Qt = "_triggerDetail_1k5i8_672", Xt = "_skeletonMark_1k5i8_679", Jt = "_skeletonLine_1k5i8_684", Yt = "_search_1k5i8_734", ea = "_searchInput_1k5i8_752", ta = "_options_1k5i8_767", aa = "_option_1k5i8_666", na = "_optionMeta_1k5i8_787", sa = "_kbd_1k5i8_792", ra = "_noMatch_1k5i8_811", ia = "_swap_1k5i8_401", oa = "_shimmer_1k5i8_851", la = "_shimmerOn_1k5i8_855", ca = "_srOnly_1k5i8_870", t = {
  root: Fe,
  menu: He,
  header: je,
  headText: Ee,
  title: Re,
  description: We,
  runButton: Pe,
  addButton: Ve,
  retry: Ke,
  remove: Ge,
  runButtonStop: Ze,
  canvas: qe,
  item: Ue,
  pathItem: Qe,
  inner: Xe,
  body: Je,
  head: Ye,
  tail: et,
  fill: tt,
  dot: at,
  row: nt,
  mark: st,
  text: rt,
  stepTitle: it,
  stepDetail: ot,
  detailText: lt,
  activity: ct,
  status: dt,
  statusSwap: ht,
  statusInner: mt,
  statusContent: ut,
  spinner: pt,
  ok: _t,
  bad: ft,
  tabular: kt,
  removeSlot: vt,
  tabs: gt,
  pathSwap: yt,
  swapItem: Nt,
  fold: bt,
  output: xt,
  outLine: wt,
  name: Lt,
  mono: Mt,
  muted: St,
  outStrong: Ct,
  clamp1: Tt,
  clamp2: At,
  label: Bt,
  labelDot: $t,
  chunk: It,
  errorOut: zt,
  errorText: Dt,
  footer: Ot,
  summary: Ft,
  summarySwap: Ht,
  summaryInner: jt,
  summaryText: Et,
  summaryIcon: Rt,
  liveDot: Wt,
  addLabel: Pt,
  triggerOption: Vt,
  empty: Kt,
  emptyTitle: Gt,
  emptyText: Zt,
  triggerList: qt,
  optionTitle: Ut,
  triggerDetail: Qt,
  skeletonMark: Xt,
  skeletonLine: Jt,
  search: Yt,
  searchInput: ea,
  options: ta,
  option: aa,
  optionMeta: na,
  kbd: sa,
  noMatch: ra,
  swap: ia,
  shimmer: oa,
  shimmerOn: la,
  srOnly: ca
}, b = (...a) => a.filter(Boolean).join(" ");
function J({ id: a, children: l, className: d, itemClassName: p }) {
  return /* @__PURE__ */ e(Be, { swapKey: a, reduced: !1, className: b(t.swap, d), itemClassName: b(t.swapItem, p), children: l });
}
const U = 18 * (0.24 / 0.22);
function te({ open: a = !0, appear: l = !1, children: d, className: p }) {
  const [_, m] = A(a), h = j(null), T = j(null), D = j({ x: -1, v: 0, raf: 0, target: 0 }), M = j(a);
  return a && !_ && m(!0), X(() => {
    const c = h.current, i = T.current;
    if (!c || !i) return;
    const o = D.current, B = () => {
      cancelAnimationFrame(o.raf), o.raf = 0, o.v = 0, o.x = o.target, c.style.height = a ? "auto" : "0px", c.style.opacity = a ? "" : "0", a || m(!1);
    }, x = (w) => {
      if (o.target = w, ee()) return B();
      if (o.x < 0)
        if (a && (l || !M.current)) o.x = 0;
        else return B();
      if (o.raf) return;
      let O = performance.now();
      const $ = (s) => {
        const k = Math.min(0.064, (s - O) / 1e3);
        O = s;
        const I = o.x - o.target, F = Math.exp(-U * k), L = o.v + U * I;
        if (o.x = o.target + (I + L * k) * F, o.v = (L - U * (I + L * k)) * F, Math.abs(o.x - o.target) < 0.3 && Math.abs(o.v) < 3) return B();
        c.style.height = `${o.x}px`, o.raf = requestAnimationFrame($);
      };
      c.style.height = `${o.x}px`, o.raf = requestAnimationFrame($);
    }, u = () => {
      cancelAnimationFrame(o.raf), o.raf = 0;
    };
    if (!a)
      return o.x = c.getBoundingClientRect().height, c.style.opacity = "0", x(0), u;
    c.style.opacity = "", x(i.offsetHeight);
    const g = new ResizeObserver(() => {
      const w = i.offsetHeight;
      Math.abs(w - o.target) < 0.5 || (o.x = c.getBoundingClientRect().height, x(w));
    });
    return g.observe(i), () => {
      g.disconnect(), u();
    };
  }, [a, _]), _ ? /* @__PURE__ */ e("div", { ref: h, className: b(t.fold, p), "data-state": a ? "open" : "closed", children: /* @__PURE__ */ e("div", { ref: T, children: d }) }) : null;
}
function le({ text: a, className: l }) {
  const d = a.match(/(\S+\s*){1,5}/g) ?? [], [p, _] = A(() => ee() ? d.length : 0);
  return he(() => {
    if (p >= d.length) return;
    const m = setTimeout(() => _((h) => h + 1), p === 0 ? 0 : 34);
    return () => clearTimeout(m);
  }, [p, d.length]), /* @__PURE__ */ e("p", { className: l, children: d.map((m, h) => /* @__PURE__ */ e("span", { className: t.chunk, "data-shown": h < p, children: m }, h)) });
}
const da = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, Q = 6, ce = (a) => typeof a == "string" ? me[a] : a;
function ha({ label: a, items: l, disabled: d, onAdd: p }) {
  const _ = Te(), [m, h] = A(!1), [T, D] = A(""), [M, c] = A(0), i = j(null), o = j(null), B = j(null), x = xe(), u = T.trim().toLowerCase(), g = u ? l.filter((s) => [s.title, ce(s.app).name, s.detail ?? ""].some((k) => k.toLowerCase().includes(u))) : l, w = (s = !0) => {
    h(!1), s && i.current?.focus();
  }, O = (s) => {
    s && (p(s), w());
  };
  X(() => {
    m && (D(""), c(0), B.current?.focus({ preventScroll: !0 }));
  }, [m]), X(() => {
    const s = o.current, k = i.current;
    if (!m || !s || !k) return;
    let I = 0;
    const F = () => {
      const L = k.getBoundingClientRect(), P = s.offsetHeight, y = L.top - Q - P >= 0;
      s.dataset.side = y ? "top" : "bottom", s.style.translate = `${Math.max(8, L.right - s.offsetWidth)}px ${y ? L.top - Q - P : L.bottom + Q}px`, I = requestAnimationFrame(F);
    };
    return F(), () => cancelAnimationFrame(I);
  }), Ce(m, o, w, i);
  const $ = (s) => {
    Se(s) || (s.key === "Escape" ? (s.preventDefault(), w()) : s.key === "ArrowDown" || s.key === "ArrowUp" ? (s.preventDefault(), g.length && c((k) => (k + (s.key === "ArrowDown" ? 1 : -1) + g.length) % g.length)) : s.key === "Enter" ? (s.preventDefault(), O(g[M])) : !u && /^[1-9]$/.test(s.key) && !s.metaKey && !s.ctrlKey && !s.altKey ? (s.preventDefault(), O(g[Number(s.key) - 1])) : s.key === "Tab" && w(!1));
  };
  return /* @__PURE__ */ n(H, { children: [
    /* @__PURE__ */ n(
      Y,
      {
        ref: i,
        type: "button",
        variant: "ghost",
        size: "sm",
        className: t.addButton,
        "aria-haspopup": "dialog",
        "aria-expanded": m,
        "data-state": m ? "open" : "closed",
        disabled: d,
        onClick: () => m ? w() : h(!0),
        children: [
          /* @__PURE__ */ e(ze, {}),
          /* @__PURE__ */ e("span", { className: t.addLabel, children: a })
        ]
      }
    ),
    m && Ae(
      /* @__PURE__ */ n("div", { ..._, ref: o, className: t.menu, role: "dialog", "aria-label": a, onKeyDown: $, children: [
        /* @__PURE__ */ n("div", { className: t.search, children: [
          /* @__PURE__ */ e(De, {}),
          /* @__PURE__ */ e(
            "input",
            {
              ...Me("search"),
              ref: B,
              className: t.searchInput,
              placeholder: "Search apps and actions",
              "aria-label": "Search steps",
              role: "combobox",
              "aria-expanded": "true",
              "aria-controls": x,
              "aria-autocomplete": "list",
              "aria-activedescendant": g.length ? `${x}-${M}` : void 0,
              value: T,
              onChange: (s) => {
                D(s.target.value), c(0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ e(te, { children: /* @__PURE__ */ n("ul", { id: x, className: t.options, role: "listbox", "aria-label": "Steps", children: [
          g.map((s, k) => /* @__PURE__ */ n(
            "li",
            {
              id: `${x}-${k}`,
              className: t.option,
              role: "option",
              "aria-selected": k === M,
              "data-active": k === M || void 0,
              onPointerMove: () => c(k),
              onClick: () => O(s),
              children: [
                /* @__PURE__ */ e("span", { className: t.mark, children: ce(s.app).mark }),
                /* @__PURE__ */ e("span", { className: t.optionTitle, children: s.title }),
                /* @__PURE__ */ e("span", { className: t.optionMeta, children: u ? da[s.kind] : k < 9 ? /* @__PURE__ */ e("kbd", { className: t.kbd, children: k + 1 }) : null })
              ]
            },
            s.title + s.detail
          )),
          g.length === 0 && /* @__PURE__ */ e("li", { className: t.noMatch, children: "No steps match" })
        ] }) })
      ] }),
      document.body
    )
  ] });
}
const ma = { status: "idle", steps: {} }, de = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, ua = 240, W = (a) => a < 1e3 ? `${Math.round(a)}ms` : `${(a / 1e3).toFixed(1)}s`, fe = (a) => typeof a == "string" ? me[a] : a;
function ke(a) {
  return a.reduce((l, d) => l + 1 + (d.paths?.reduce((p, _) => p + ke(_.steps), 0) ?? 0), 0);
}
function Z(a, l) {
  for (const d of a) {
    if (d.id === l) return d;
    const p = d.paths && Z(d.paths.flatMap((_) => _.steps), l);
    if (p) return p;
  }
}
function pa(a, l) {
  switch (a?.type) {
    case "email":
      return `${a.from}, ${a.subject}.`;
    case "label":
      return `${a.label}${a.confidence !== void 0 ? `, ${Math.round(a.confidence * 100)}% confidence` : ""}.`;
    case "route":
      return `${a.note ?? `took the ${l(a.pathId)} path`}.`;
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
const ve = (a) => Object.values(a.steps).reduce((l, d) => l + (d.status === "done" ? d.durationMs ?? 0 : 0), 0);
function _a(a, l, d, p) {
  if (l.status !== a.status) {
    if (l.status === "running") return a.status === "failed" ? "Retrying the failed step." : "Test run started.";
    if (l.status === "passed") return `Test run passed in ${W(ve(l))}.`;
    if (l.status === "stopped") return "Test run stopped.";
  }
  for (const [_, m] of Object.entries(l.steps)) {
    if (a.steps[_]?.status === m.status) continue;
    const h = Z(d, _)?.title ?? _;
    if (m.status === "done") return `${h}: ${pa(m.output, p)}`;
    if (m.status === "error") return `${h} failed. ${m.error ?? ""}`.trim();
  }
  return null;
}
function fa(a, l, d) {
  for (const [p, _] of Object.entries(l.steps)) if (_.status === "running" && a.steps[p]?.status !== "running" && p !== d) return p;
  return null;
}
function Aa({
  title: a,
  description: l,
  steps: d,
  defaultSteps: p,
  onStepsChange: _,
  catalog: m = [],
  run: h = ma,
  onRun: T,
  onStop: D,
  onRetry: M,
  loading: c = !1,
  editable: i = !0,
  className: o
}) {
  const [B, x] = A(() => p ?? []), u = d ?? B, [g, w] = A({}), [O, $] = A(""), [s, k] = A(!1), [I, F] = A(null), [L, P] = A(h), y = u.at(-1)?.paths ? u.at(-1) : null, E = (r) => g[r.id] ?? r.paths[0].id, V = (r) => y?.paths?.find((v) => v.id === r)?.label ?? r;
  if (L !== h) {
    P(h), k(!1);
    const r = _a(L, h, u, V);
    r && $(r);
    const v = ee() ? null : fa(L, h, u[0]?.id);
    if (v && F(v), y) {
      const S = h.steps[y.id]?.output;
      S?.type === "route" && L.steps[y.id]?.output !== S && g[y.id] !== S.pathId && w((f) => ({ ...f, [y.id]: S.pathId }));
    }
  }
  he(() => {
    if (!I) return;
    const r = setTimeout(() => F(null), ua);
    return () => clearTimeout(r);
  }, [I]);
  const K = (r) => {
    d === void 0 && x(r), _?.(r), k(!0);
  }, ae = (r) => {
    const v = { ...r, id: `step-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` };
    if (u.length === 0) {
      K([v]), $(`Added ${v.title}.`);
      return;
    }
    if (y) {
      const S = E(y), f = V(S);
      K(u.map((N) => N === y ? { ...N, paths: N.paths.map((C) => C.id === S ? { ...C, steps: [...C.steps, v] } : C) } : N)), $(`Added ${v.title} to the ${f} path.`);
    } else
      K([...u, v]), $(`Added ${v.title}.`);
  }, ge = (r) => {
    const v = (f) => f.filter((N) => N.id !== r).map((N) => N.paths ? { ...N, paths: N.paths.map((C) => ({ ...C, steps: v(C.steps) })) } : N), S = Z(u, r);
    K(v(u)), S && $(`Removed ${S.title}.`);
  }, z = h.status === "running", R = s && !z ? "idle" : h.status, ne = Object.entries(h.steps).find(([, r]) => r.status === "error")?.[0], ye = c || u.length === 0, q = ke(u), G = z ? "stop" : R === "passed" || R === "failed" ? "again" : "test", se = c ? { id: "loading", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "Loading steps" }) } : u.length === 0 ? { id: "empty", node: /* @__PURE__ */ e("span", { className: t.summaryText, children: "No steps yet" }) } : z ? {
    id: "running",
    node: /* @__PURE__ */ n(H, { children: [
      /* @__PURE__ */ e("span", { className: t.liveDot, "aria-hidden": "true" }),
      /* @__PURE__ */ e("span", { className: b(t.summaryText, t.shimmer), children: "Test run in progress" })
    ] })
  } : R === "passed" ? {
    id: "passed",
    node: /* @__PURE__ */ n(H, { children: [
      /* @__PURE__ */ e("span", { className: b(t.summaryIcon, t.ok), children: /* @__PURE__ */ e(pe, {}) }),
      /* @__PURE__ */ n("span", { className: t.summaryText, children: [
        "Passed in ",
        /* @__PURE__ */ e("span", { className: t.tabular, children: W(ve(h)) })
      ] })
    ] })
  } : R === "failed" ? {
    id: "failed",
    node: /* @__PURE__ */ n(H, { children: [
      /* @__PURE__ */ e("span", { className: b(t.summaryIcon, t.bad), children: /* @__PURE__ */ e(_e, {}) }),
      /* @__PURE__ */ n("span", { className: t.summaryText, children: [
        "Failed at ",
        ne ? Z(u, ne)?.title : ""
      ] })
    ] })
  } : R === "stopped" ? {
    id: "stopped",
    node: /* @__PURE__ */ n(H, { children: [
      /* @__PURE__ */ e("span", { className: t.summaryIcon, children: /* @__PURE__ */ e(oe, {}) }),
      /* @__PURE__ */ e("span", { className: t.summaryText, children: "Stopped" })
    ] })
  } : {
    id: `idle:${q}`,
    node: /* @__PURE__ */ n("span", { className: t.summaryText, children: [
      /* @__PURE__ */ e("span", { className: t.tabular, children: q }),
      " ",
      q === 1 ? "step" : "steps"
    ] })
  }, re = m.filter((r) => r.kind !== "trigger"), Ne = y ? `Add to ${V(E(y))}` : "Add step", ie = (r, v, S = !1) => /* @__PURE__ */ n("ol", { className: t.list, "aria-label": v, children: [
    r.map((f, N) => /* @__PURE__ */ e(
      ka,
      {
        step: f,
        head: S || N > 0,
        tail: N < r.length - 1 || !!f.paths,
        run: h.steps[f.id],
        travelling: I === f.id,
        removable: i && !z && f.kind !== "trigger",
        onRemove: () => ge(f.id),
        onRetry: M && (() => M(f)),
        tabs: f.paths ? /* @__PURE__ */ e("div", { className: t.tabs, children: /* @__PURE__ */ e(
          Le,
          {
            size: "xs",
            label: `Paths for ${f.title}`,
            options: f.paths.map((C) => ({ value: C.id, label: C.label })),
            value: E(f),
            onValueChange: (C) => w((be) => ({ ...be, [f.id]: C }))
          }
        ) }) : null
      },
      f.id
    )),
    r.at(-1)?.paths && /* @__PURE__ */ e("li", { className: t.pathItem, children: /* @__PURE__ */ e(te, { children: /* @__PURE__ */ e(J, { id: E(r.at(-1)), className: t.pathSwap, children: ie(
      r.at(-1).paths.find((f) => f.id === E(r.at(-1)))?.steps ?? [],
      `${V(E(r.at(-1)))} path`,
      !0
    ) }) }) })
  ] });
  return /* @__PURE__ */ n("section", { className: b(t.root, o), "aria-label": a, "aria-busy": z || c || void 0, children: [
    /* @__PURE__ */ n("header", { className: t.header, children: [
      /* @__PURE__ */ n("div", { className: t.headText, children: [
        /* @__PURE__ */ e("h3", { className: t.title, children: a }),
        l && /* @__PURE__ */ e("p", { className: t.description, children: l })
      ] }),
      T && /* @__PURE__ */ n(
        Y,
        {
          type: "button",
          variant: z ? "secondary" : "primary",
          size: "sm",
          className: b(t.runButton, z && t.runButtonStop),
          disabled: ye || z && !D,
          onClick: () => z ? D?.() : T(),
          children: [
            G === "stop" ? /* @__PURE__ */ e(oe, {}) : G === "again" ? /* @__PURE__ */ e(ue, {}) : /* @__PURE__ */ e($e, {}),
            G === "stop" ? "Stop" : G === "again" ? "Run again" : "Test run"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: t.canvas, children: c ? /* @__PURE__ */ e("ol", { className: t.list, "aria-hidden": "true", children: ["52%", "64%", "44%"].map((r, v) => /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ n("div", { className: t.inner, "data-head": v > 0 ? "" : void 0, children: [
      v > 0 && /* @__PURE__ */ e("span", { className: t.head }),
      /* @__PURE__ */ n("div", { className: t.body, children: [
        v < 2 && /* @__PURE__ */ e("span", { className: t.tail }),
        /* @__PURE__ */ n("div", { className: t.row, children: [
          /* @__PURE__ */ e("span", { className: b(t.mark, t.skeletonMark) }),
          /* @__PURE__ */ e("span", { className: t.skeletonLine, style: { "--w": r } })
        ] })
      ] })
    ] }) }, r)) }) : u.length === 0 ? /* @__PURE__ */ n("div", { className: t.empty, children: [
      /* @__PURE__ */ e("p", { className: t.emptyTitle, children: "Start with a trigger" }),
      /* @__PURE__ */ e("p", { className: t.emptyText, children: "Pick the event that starts this workflow." }),
      /* @__PURE__ */ e("ul", { className: t.triggerList, children: m.filter((r) => r.kind === "trigger").map((r) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ n("button", { type: "button", className: t.triggerOption, onClick: () => ae(r), disabled: !i, children: [
        /* @__PURE__ */ e("span", { className: t.mark, children: fe(r.app).mark }),
        /* @__PURE__ */ e("span", { className: t.optionTitle, children: r.title }),
        /* @__PURE__ */ e("span", { className: t.triggerDetail, children: r.detail })
      ] }) }, r.title)) })
    ] }) : ie(u) }),
    /* @__PURE__ */ n("footer", { className: t.footer, children: [
      /* @__PURE__ */ e("p", { className: t.summary, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: se.id, className: t.summarySwap, itemClassName: t.summaryInner, children: se.node }) }),
      i && !c && u.length > 0 && re.length > 0 && /* @__PURE__ */ e(ha, { label: Ne, items: re, disabled: z, onAdd: ae })
    ] }),
    /* @__PURE__ */ e("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: O })
  ] });
}
function ka({ step: a, head: l, tail: d, run: p, travelling: _, removable: m, onRemove: h, onRetry: T, tabs: D }) {
  const M = fe(a.app), c = _ ? void 0 : p, i = c?.status ?? "idle", o = i !== "idle" && i !== "skipped", B = i === "running" ? "Running" : i === "done" ? `Done in ${W(c?.durationMs ?? 0)}` : i === "error" ? "Failed" : i === "skipped" ? "Skipped" : de[a.kind], x = (g) => g ? "done" : "idle", u = i === "done" && c?.output && c.output.type !== "route" || i === "error";
  return /* @__PURE__ */ e("li", { className: t.item, children: /* @__PURE__ */ n("div", { className: t.inner, "data-head": l ? "" : void 0, children: [
    l && /* @__PURE__ */ e("span", { className: t.head, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": _ ? "active" : x(o) }) }),
    _ && /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true" }),
    /* @__PURE__ */ n("div", { className: t.body, "data-status": i, children: [
      d && /* @__PURE__ */ e("span", { className: t.tail, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.fill, "data-state": x(i === "done" || i === "error") }) }),
      /* @__PURE__ */ n("div", { className: t.row, children: [
        /* @__PURE__ */ e("span", { className: t.mark, children: M.mark }),
        /* @__PURE__ */ n("div", { className: t.text, children: [
          /* @__PURE__ */ n("p", { className: t.stepTitle, children: [
            a.title,
            /* @__PURE__ */ n("span", { className: t.srOnly, children: [
              ", ",
              M.name,
              ", ",
              B
            ] })
          ] }),
          /* @__PURE__ */ n("p", { className: t.stepDetail, children: [
            /* @__PURE__ */ e("span", { className: t.detailText, "data-hidden": i === "running" || void 0, children: a.detail }),
            /* @__PURE__ */ e("span", { className: t.activity, "data-hidden": i === "running" ? void 0 : "true", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: b(t.shimmer, i === "running" && t.shimmerOn), children: a.activity ?? "Working" }) })
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: t.status, "aria-hidden": "true", children: /* @__PURE__ */ e(J, { id: i === "done" ? `done:${W(c?.durationMs ?? 0)}` : i, className: t.statusSwap, itemClassName: t.statusInner, children: /* @__PURE__ */ e("span", { className: t.statusContent, "data-status": i, children: i === "running" ? /* @__PURE__ */ n(H, { children: [
          /* @__PURE__ */ e(Oe, { className: t.spinner }),
          /* @__PURE__ */ e("span", { children: "Running" })
        ] }) : i === "done" ? /* @__PURE__ */ n(H, { children: [
          /* @__PURE__ */ e(pe, { className: t.ok }),
          /* @__PURE__ */ e("span", { className: t.tabular, children: W(c?.durationMs ?? 0) })
        ] }) : i === "error" ? /* @__PURE__ */ n(H, { children: [
          /* @__PURE__ */ e(_e, {}),
          /* @__PURE__ */ e("span", { children: "Failed" })
        ] }) : /* @__PURE__ */ e("span", { children: i === "skipped" ? "Skipped" : de[a.kind] }) }) }) }),
        /* @__PURE__ */ e("span", { className: t.removeSlot, children: m && /* @__PURE__ */ e(we, { type: "button", variant: "ghost", size: "xs", className: t.remove, "aria-label": `Remove ${a.title}`, onClick: h, children: /* @__PURE__ */ e(Ie, {}) }) })
      ] }),
      D,
      /* @__PURE__ */ e(te, { open: !!u, children: i === "error" ? /* @__PURE__ */ n("div", { className: b(t.output, t.errorOut), children: [
        /* @__PURE__ */ e("p", { className: t.errorText, children: c?.error }),
        T && /* @__PURE__ */ n(Y, { type: "button", variant: "secondary", size: "xs", className: t.retry, "aria-label": `Retry ${a.title}`, onClick: T, children: [
          /* @__PURE__ */ e(ue, {}),
          "Retry"
        ] })
      ] }) : c?.output ? /* @__PURE__ */ e(va, { output: c.output }) : null })
    ] })
  ] }) });
}
function va({ output: a }) {
  switch (a.type) {
    case "email":
      return /* @__PURE__ */ n("div", { className: t.output, children: [
        /* @__PURE__ */ n("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.name, children: a.from }),
          a.address && /* @__PURE__ */ e("span", { className: t.mono, children: a.address })
        ] }),
        /* @__PURE__ */ e("p", { className: b(t.outStrong, t.clamp1), children: a.subject }),
        /* @__PURE__ */ e("p", { className: t.clamp1, children: a.preview })
      ] });
    case "label":
      return /* @__PURE__ */ n("div", { className: t.output, children: [
        /* @__PURE__ */ n("p", { className: t.outLine, children: [
          /* @__PURE__ */ n("span", { className: t.label, children: [
            /* @__PURE__ */ e("span", { className: t.labelDot, "data-tone": a.label.toLowerCase(), "aria-hidden": "true" }),
            a.label
          ] }),
          a.confidence !== void 0 && /* @__PURE__ */ n("span", { className: t.mono, children: [
            a.confidence.toFixed(2),
            " confidence"
          ] })
        ] }),
        a.reason && /* @__PURE__ */ e(le, { text: a.reason })
      ] });
    case "message":
      return /* @__PURE__ */ n("div", { className: t.output, children: [
        /* @__PURE__ */ n("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.name, children: a.author }),
          /* @__PURE__ */ e("span", { className: t.muted, children: a.channel }),
          /* @__PURE__ */ e("span", { className: t.muted, children: "now" })
        ] }),
        /* @__PURE__ */ e("p", { className: t.clamp2, children: a.text })
      ] });
    case "record":
      return /* @__PURE__ */ n("div", { className: t.output, children: [
        /* @__PURE__ */ n("p", { className: t.outLine, children: [
          /* @__PURE__ */ e("span", { className: t.mono, children: a.id }),
          /* @__PURE__ */ e("span", { className: b(t.outStrong, t.clamp1), children: a.title })
        ] }),
        a.meta && /* @__PURE__ */ e("p", { className: b(t.muted, t.clamp1), children: a.meta })
      ] });
    case "text":
      return /* @__PURE__ */ e("div", { className: t.output, children: /* @__PURE__ */ e(le, { text: a.text }) });
    default:
      return null;
  }
}
export {
  Aa as AiWorkflow
};
