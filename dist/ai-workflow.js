import "./ai-workflow.css";
import { jsx as t, jsxs as n, Fragment as R } from "react/jsx-runtime";
import { useRef as x, useState as D, useLayoutEffect as st, useEffect as G, useId as Pt } from "react";
import { createPortal as Ut } from "react-dom";
const Mt = {
  gmail: { name: "Gmail", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "Gmail", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { fill: "#EA4335", d: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" }) }) },
  claude: { name: "Claude", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "Claude", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { fill: "#D97757", d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }) },
  branch: { name: "Branch", mark: /* @__PURE__ */ n("svg", { role: "img", "aria-label": "Branch", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", width: "16", height: "16", children: [
    /* @__PURE__ */ t("circle", { cx: "6", cy: "5", r: "2.25" }),
    /* @__PURE__ */ t("circle", { cx: "6", cy: "19", r: "2.25" }),
    /* @__PURE__ */ t("circle", { cx: "18", cy: "9", r: "2.25" }),
    /* @__PURE__ */ t("path", { d: "M6 7.25v9.5M18 11.25c0 3.5-3 4.75-7 4.75H8.25" })
  ] }) },
  slack: { name: "Slack", mark: /* @__PURE__ */ n("svg", { role: "img", "aria-label": "Slack", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: [
    /* @__PURE__ */ t("path", { fill: "#E01E5A", d: "M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" }),
    /* @__PURE__ */ t("path", { fill: "#36C5F0", d: "M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" }),
    /* @__PURE__ */ t("path", { fill: "#2EB67D", d: "M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" }),
    /* @__PURE__ */ t("path", { fill: "#ECB22E", d: "M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" })
  ] }) },
  linear: { name: "Linear", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "Linear", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { fill: "#5E6AD2", d: "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z" }) }) },
  notion: { name: "Notion", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "Notion", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) }) },
  sheets: { name: "Google Sheets", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "Google Sheets", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { fill: "#34A853", d: "M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6l-6-6zm1.363 10.636h-3.41v1.91h3.41v-1.91zm0 3.273h-3.41v1.91h3.41v-1.91zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5h6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z" }) }) },
  hubspot: { name: "HubSpot", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "HubSpot", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { fill: "#FF7A59", d: "M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z" }) }) },
  zendesk: { name: "Zendesk", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "Zendesk", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { d: "M12.914 2.904V16.29L24 2.905H12.914zM0 2.906C0 5.966 2.483 8.45 5.543 8.45s5.542-2.484 5.543-5.544H0zm11.086 4.807L0 21.096h11.086V7.713zm7.37 7.84c-3.063 0-5.542 2.48-5.542 5.543H24c0-3.06-2.48-5.543-5.543-5.543z" }) }) },
  stripe: { name: "Stripe", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "Stripe", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { fill: "#635BFF", d: "M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z" }) }) },
  github: { name: "GitHub", mark: /* @__PURE__ */ t("svg", { role: "img", "aria-label": "GitHub", focusable: "false", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }) }
}, Wt = ({ className: a }) => /* @__PURE__ */ t("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), St = ({ className: a }) => /* @__PURE__ */ t("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ t("rect", { x: "3", y: "3", rx: "2" }) }), Tt = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), Ct = ({ className: a }) => /* @__PURE__ */ t("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), At = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Vt = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), Gt = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), Kt = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ t("path", { d: "m21 21-4.34-4.34" }),
  /* @__PURE__ */ t("circle", { cx: "11", cy: "11", r: "8" })
] }), Zt = ({ className: a }) => /* @__PURE__ */ n("svg", { className: a, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ t("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ t("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Qt = "_root_jtdqs_1", Yt = "_menu_jtdqs_2", Xt = "_header_jtdqs_61", Jt = "_headText_jtdqs_69", te = "_title_jtdqs_75", ee = "_description_jtdqs_87", ae = "_runButton_jtdqs_95", ne = "_runButtonStop_jtdqs_120", se = "_runLabel_jtdqs_131", re = "_runPhase_jtdqs_135", ie = "_canvas_jtdqs_157", oe = "_item_jtdqs_161", le = "_pathItem_jtdqs_162", ce = "_inner_jtdqs_166", de = "_body_jtdqs_174", ue = "_head_jtdqs_61", he = "_tail_jtdqs_180", pe = "_fill_jtdqs_198", me = "_dot_jtdqs_222", fe = "_row_jtdqs_244", ge = "_mark_jtdqs_256", _e = "_text_jtdqs_269", ve = "_stepTitle_jtdqs_275", ye = "_stepDetail_jtdqs_282", be = "_detailText_jtdqs_289", ke = "_activity_jtdqs_290", we = "_status_jtdqs_316", Ne = "_statusSwap_jtdqs_322", xe = "_statusInner_jtdqs_327", Se = "_statusContent_jtdqs_331", je = "_spinner_jtdqs_355", qe = "_ok_jtdqs_366", Le = "_bad_jtdqs_370", Me = "_tabular_jtdqs_374", Te = "_removeSlot_jtdqs_378", Ce = "_remove_jtdqs_378", Ae = "_tabs_jtdqs_451", Ie = "_tab_jtdqs_374", Oe = "_tabHighlight_jtdqs_478", $e = "_tabLabel_jtdqs_491", Be = "_pathSwap_jtdqs_496", De = "_swapItem_jtdqs_500", Ee = "_fold_jtdqs_505", ze = "_output_jtdqs_517", He = "_outLine_jtdqs_525", Fe = "_name_jtdqs_533", Re = "_mono_jtdqs_541", Pe = "_muted_jtdqs_549", Ue = "_outStrong_jtdqs_555", We = "_clamp1_jtdqs_559", Ve = "_clamp2_jtdqs_565", Ge = "_label_jtdqs_572", Ke = "_labelDot_jtdqs_587", Ze = "_chunk_jtdqs_599", Qe = "_errorOut_jtdqs_608", Ye = "_errorText_jtdqs_615", Xe = "_retry_jtdqs_619", Je = "_footer_jtdqs_648", ta = "_summary_jtdqs_657", ea = "_summarySwap_jtdqs_664", aa = "_summaryInner_jtdqs_669", na = "_summaryText_jtdqs_677", sa = "_summaryIcon_jtdqs_682", ra = "_liveDot_jtdqs_702", ia = "_addButton_jtdqs_712", oa = "_addLabel_jtdqs_749", la = "_triggerOption_jtdqs_761", ca = "_empty_jtdqs_782", da = "_emptyTitle_jtdqs_786", ua = "_emptyText_jtdqs_791", ha = "_triggerList_jtdqs_797", pa = "_optionTitle_jtdqs_818", ma = "_triggerDetail_jtdqs_824", fa = "_skeletonMark_jtdqs_831", ga = "_skeletonLine_jtdqs_836", _a = "_search_jtdqs_899", va = "_searchInput_jtdqs_917", ya = "_options_jtdqs_932", ba = "_option_jtdqs_818", ka = "_optionMeta_jtdqs_947", wa = "_kbd_jtdqs_952", Na = "_noMatch_jtdqs_971", xa = "_swap_jtdqs_500", Sa = "_swapIn_jtdqs_989", ja = "_swapOut_jtdqs_993", qa = "_shimmer_jtdqs_1011", La = "_shimmerOn_jtdqs_1015", Ma = "_srOnly_jtdqs_1030", Ta = "_summarySuffix_jtdqs_1067", e = {
  root: Qt,
  menu: Yt,
  header: Xt,
  headText: Jt,
  title: te,
  description: ee,
  runButton: ae,
  runButtonStop: ne,
  runLabel: se,
  runPhase: re,
  canvas: ie,
  item: oe,
  pathItem: le,
  inner: ce,
  body: de,
  head: ue,
  tail: he,
  fill: pe,
  dot: me,
  row: fe,
  mark: ge,
  text: _e,
  stepTitle: ve,
  stepDetail: ye,
  detailText: be,
  activity: ke,
  status: we,
  statusSwap: Ne,
  statusInner: xe,
  statusContent: Se,
  spinner: je,
  ok: qe,
  bad: Le,
  tabular: Me,
  removeSlot: Te,
  remove: Ce,
  tabs: Ae,
  tab: Ie,
  tabHighlight: Oe,
  tabLabel: $e,
  pathSwap: Be,
  swapItem: De,
  fold: Ee,
  output: ze,
  outLine: He,
  name: Fe,
  mono: Re,
  muted: Pe,
  outStrong: Ue,
  clamp1: We,
  clamp2: Ve,
  label: Ge,
  labelDot: Ke,
  chunk: Ze,
  errorOut: Qe,
  errorText: Ye,
  retry: Xe,
  footer: Je,
  summary: ta,
  summarySwap: ea,
  summaryInner: aa,
  summaryText: na,
  summaryIcon: sa,
  liveDot: ra,
  addButton: ia,
  addLabel: oa,
  triggerOption: la,
  empty: ca,
  emptyTitle: da,
  emptyText: ua,
  triggerList: ha,
  optionTitle: pa,
  triggerDetail: ma,
  skeletonMark: fa,
  skeletonLine: ga,
  search: _a,
  searchInput: va,
  options: ya,
  option: ba,
  optionMeta: ka,
  kbd: wa,
  noMatch: Na,
  swap: xa,
  swapIn: Sa,
  swapOut: ja,
  shimmer: qa,
  shimmerOn: La,
  srOnly: Ma,
  summarySuffix: Ta
}, q = (...a) => a.filter(Boolean).join(" "), Ca = "(prefers-reduced-motion: reduce)", dt = () => typeof matchMedia == "function" && matchMedia(Ca).matches;
function nt({ id: a, children: u, className: m, itemClassName: l }) {
  const h = x(u), [f, w] = D({ id: a, prev: null, n: 0 });
  return f.id !== a && w({ id: a, prev: h.current, n: f.n + 1 }), st(() => {
    h.current = u;
  }), G(() => {
    if (f.prev === null) return;
    const L = setTimeout(() => w((c) => c.n === f.n ? { ...c, prev: null } : c), 110);
    return () => clearTimeout(L);
  }, [f.n, f.prev]), /* @__PURE__ */ n("span", { className: q(e.swap, m), children: [
    f.prev !== null && /* @__PURE__ */ t("span", { className: q(e.swapItem, l, e.swapOut), "aria-hidden": "true", inert: !0, children: f.prev }, `out${f.n}`),
    /* @__PURE__ */ t("span", { className: q(e.swapItem, l, f.n > 0 && e.swapIn), children: u }, f.n)
  ] });
}
const ot = 18 * (0.24 / 0.22);
function ut({ open: a = !0, appear: u = !1, children: m, className: l }) {
  const [h, f] = D(a), w = x(null), L = x(null), c = x({ x: -1, v: 0, raf: 0, target: 0 }), v = x(a);
  return a && !h && f(!0), st(() => {
    const i = w.current, j = L.current;
    if (!i || !j) return;
    const d = c.current, M = () => {
      cancelAnimationFrame(d.raf), d.raf = 0, d.v = 0, d.x = d.target, i.style.height = a ? "auto" : "0px", i.style.opacity = a ? "" : "0", a || f(!1);
    }, y = ($) => {
      if (d.target = $, dt()) return M();
      if (d.x < 0)
        if (a && (u || !v.current)) d.x = 0;
        else return M();
      if (d.raf) return;
      let P = performance.now();
      const r = (_) => {
        const A = Math.min(0.064, (_ - P) / 1e3);
        P = _;
        const I = d.x - d.target, O = Math.exp(-ot * A), T = d.v + ot * I;
        if (d.x = d.target + (I + T * A) * O, d.v = (T - ot * (I + T * A)) * O, Math.abs(d.x - d.target) < 0.3 && Math.abs(d.v) < 3) return M();
        i.style.height = `${d.x}px`, d.raf = requestAnimationFrame(r);
      };
      i.style.height = `${d.x}px`, d.raf = requestAnimationFrame(r);
    }, g = () => {
      cancelAnimationFrame(d.raf), d.raf = 0;
    };
    if (!a)
      return d.x = i.getBoundingClientRect().height, i.style.opacity = "0", y(0), g;
    i.style.opacity = "", y(j.offsetHeight);
    const C = new ResizeObserver(() => {
      const $ = j.offsetHeight;
      Math.abs($ - d.target) < 0.5 || (d.x = i.getBoundingClientRect().height, y($));
    });
    return C.observe(j), () => {
      C.disconnect(), g();
    };
  }, [a, h]), h ? /* @__PURE__ */ t("div", { ref: w, className: q(e.fold, l), "data-state": a ? "open" : "closed", children: /* @__PURE__ */ t("div", { ref: L, children: m }) }) : null;
}
function jt({ text: a, className: u }) {
  const m = a.match(/(\S+\s*){1,5}/g) ?? [], [l, h] = D(() => dt() ? m.length : 0);
  return G(() => {
    if (l >= m.length) return;
    const f = setTimeout(() => h((w) => w + 1), l === 0 ? 0 : 34);
    return () => clearTimeout(f);
  }, [l, m.length]), /* @__PURE__ */ t("p", { className: u, children: m.map((f, w) => /* @__PURE__ */ t("span", { className: e.chunk, "data-shown": w < l, children: f }, w)) });
}
const Aa = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, lt = 6, qt = (a) => typeof a == "string" ? Mt[a] : a;
function Ia({ label: a, items: u, disabled: m, onAdd: l }) {
  const [h, f] = D(!1), [w, L] = D(""), [c, v] = D(0), i = x(null), j = x(null), d = x(null), M = Pt(), y = w.trim().toLowerCase(), g = y ? u.filter((r) => [r.title, qt(r.app).name, r.detail ?? ""].some((_) => _.toLowerCase().includes(y))) : u, C = (r = !0) => {
    f(!1), r && i.current?.focus();
  }, $ = (r) => {
    r && (l(r), C());
  };
  st(() => {
    h && (L(""), v(0), d.current?.focus({ preventScroll: !0 }));
  }, [h]), st(() => {
    const r = j.current, _ = i.current;
    if (!h || !r || !_) return;
    let A = 0;
    const I = () => {
      const O = _.getBoundingClientRect(), T = r.offsetHeight, E = O.top - lt - T >= 0;
      r.dataset.side = E ? "top" : "bottom", r.style.translate = `${Math.max(8, O.right - r.offsetWidth)}px ${E ? O.top - lt - T : O.bottom + lt}px`, A = requestAnimationFrame(I);
    };
    return I(), () => cancelAnimationFrame(A);
  }), G(() => {
    if (!h) return;
    const r = (_) => {
      const A = _.target;
      !j.current?.contains(A) && !i.current?.contains(A) && C(!1);
    };
    return document.addEventListener("pointerdown", r), () => document.removeEventListener("pointerdown", r);
  }, [h]);
  const P = (r) => {
    r.key === "Escape" ? (r.preventDefault(), C()) : r.key === "ArrowDown" || r.key === "ArrowUp" ? (r.preventDefault(), g.length && v((_) => (_ + (r.key === "ArrowDown" ? 1 : -1) + g.length) % g.length)) : r.key === "Enter" ? (r.preventDefault(), $(g[c])) : !y && /^[1-9]$/.test(r.key) && !r.metaKey && !r.ctrlKey && !r.altKey ? (r.preventDefault(), $(g[Number(r.key) - 1])) : r.key === "Tab" && C(!1);
  };
  return /* @__PURE__ */ n(R, { children: [
    /* @__PURE__ */ n(
      "button",
      {
        ref: i,
        type: "button",
        className: e.addButton,
        "aria-haspopup": "dialog",
        "aria-expanded": h,
        "data-state": h ? "open" : "closed",
        disabled: m,
        onClick: () => h ? C() : f(!0),
        children: [
          /* @__PURE__ */ t(Gt, {}),
          /* @__PURE__ */ t("span", { className: e.addLabel, children: a })
        ]
      }
    ),
    h && Ut(
      /* @__PURE__ */ n("div", { ref: j, className: e.menu, role: "dialog", "aria-label": a, onKeyDown: P, children: [
        /* @__PURE__ */ n("div", { className: e.search, children: [
          /* @__PURE__ */ t(Kt, {}),
          /* @__PURE__ */ t(
            "input",
            {
              ref: d,
              className: e.searchInput,
              placeholder: "Search apps and actions",
              "aria-label": "Search steps",
              role: "combobox",
              "aria-expanded": "true",
              "aria-controls": M,
              "aria-autocomplete": "list",
              "aria-activedescendant": g.length ? `${M}-${c}` : void 0,
              value: w,
              onChange: (r) => {
                L(r.target.value), v(0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ t(ut, { children: /* @__PURE__ */ n("ul", { id: M, className: e.options, role: "listbox", "aria-label": "Steps", children: [
          g.map((r, _) => /* @__PURE__ */ n(
            "li",
            {
              id: `${M}-${_}`,
              className: e.option,
              role: "option",
              "aria-selected": _ === c,
              "data-active": _ === c || void 0,
              onPointerMove: () => v(_),
              onClick: () => $(r),
              children: [
                /* @__PURE__ */ t("span", { className: e.mark, children: qt(r.app).mark }),
                /* @__PURE__ */ t("span", { className: e.optionTitle, children: r.title }),
                /* @__PURE__ */ t("span", { className: e.optionMeta, children: y ? Aa[r.kind] : _ < 9 ? /* @__PURE__ */ t("kbd", { className: e.kbd, children: _ + 1 }) : null })
              ]
            },
            r.title + r.detail
          )),
          g.length === 0 && /* @__PURE__ */ t("li", { className: e.noMatch, children: "No steps match" })
        ] }) })
      ] }),
      document.body
    )
  ] });
}
const ht = [
  {
    id: "gmail",
    kind: "trigger",
    app: "gmail",
    title: "New email in Gmail",
    detail: "support@northwind.dev",
    activity: "Fetching the latest email",
    durationMs: 420,
    output: {
      type: "email",
      from: "Maya Chen",
      address: "maya.chen@ledgerline.io",
      subject: "SSO sign-in broken for our whole team since this morning",
      preview: "Since the 2.14 update none of our 42 seats can sign in through Okta. We demo to our board on Thursday, can someone look today?"
    }
  },
  {
    id: "classify",
    kind: "ai",
    app: "claude",
    title: "Classify with Claude Sonnet 5.5",
    detail: "Urgent, billing, question or feedback",
    activity: "Reading the email",
    durationMs: 1080,
    output: {
      type: "label",
      label: "Urgent",
      confidence: 0.96,
      reason: "Full team lockout after the 2.14 release, 42 seats affected and a board demo on Thursday. Route to on-call now."
    }
  },
  {
    id: "route",
    kind: "branch",
    app: "branch",
    title: "Route by label",
    detail: "If label is Urgent",
    activity: "Checking the rule",
    durationMs: 260,
    output: { type: "route", pathId: "urgent", note: "Label is Urgent, so the email took the Urgent path." },
    paths: [
      {
        id: "urgent",
        label: "Urgent",
        steps: [
          {
            id: "slack",
            kind: "action",
            app: "slack",
            title: "Post to #support in Slack",
            detail: "As Triage bot, mentions @oncall",
            activity: "Posting the message",
            durationMs: 620,
            output: {
              type: "message",
              channel: "#support",
              author: "Triage bot",
              text: "Urgent from Ledgerline: SSO sign-in fails for all 42 seats since 2.14. Maya Chen is waiting on a reply. @oncall"
            }
          },
          {
            id: "linear",
            kind: "action",
            app: "linear",
            title: "Create Linear issue",
            detail: "Support team, priority Urgent",
            activity: "Creating the issue",
            durationMs: 700,
            output: { type: "record", id: "SUP-482", title: "SSO sign-in fails for Ledgerline after 2.14", meta: "Urgent · Assigned to Priya Raman" }
          }
        ]
      },
      {
        id: "else",
        label: "Everything else",
        steps: [
          {
            id: "notion",
            kind: "action",
            app: "notion",
            title: "Add to Support backlog in Notion",
            detail: "Database: Inbound, status Triage",
            activity: "Adding the page",
            durationMs: 540,
            output: { type: "record", id: "Inbound", title: "SSO sign-in broken for our whole team", meta: "Status Triage" }
          }
        ]
      }
    ]
  }
], Oa = [
  { kind: "trigger", app: "gmail", title: "New email in Gmail", detail: "support@northwind.dev", activity: "Fetching the latest email", durationMs: 420, output: ht[0].output },
  { kind: "trigger", app: "zendesk", title: "New ticket in Zendesk", detail: "Group: Tier 1", activity: "Fetching the latest ticket", durationMs: 380, output: { type: "record", id: "#20417", title: "SSO sign-in broken for our whole team", meta: "Tier 1 · High" } },
  { kind: "trigger", app: "stripe", title: "Failed payment in Stripe", detail: "Live mode, all products", activity: "Fetching the latest event", durationMs: 360, output: { type: "record", id: "in_1Q8x", title: "Payment failed for Ledgerline, $1,260.00", meta: "Card declined · Retry in 3 days" } },
  { kind: "trigger", app: "github", title: "New issue in GitHub", detail: "northwind/app", activity: "Fetching the latest issue", durationMs: 400, output: { type: "record", id: "#1893", title: "SSO redirect loops after 2.14", meta: "Opened by mchen · bug" } },
  {
    kind: "ai",
    app: "claude",
    title: "Draft reply with Claude Sonnet 5.5",
    detail: "Tone: calm, specific, no promises",
    activity: "Writing the draft",
    durationMs: 1200,
    output: { type: "text", text: "Hi Maya, thanks for the detail. We have reproduced the Okta sign-in failure from 2.14 and the on-call engineer is on it now. I will update you within the hour." }
  },
  { kind: "action", app: "slack", title: "Message the account owner in Slack", detail: "Direct message to the owner", activity: "Sending the message", durationMs: 540, output: { type: "message", channel: "Direct message", author: "Triage bot", text: "Ledgerline reported an urgent SSO lockout. The issue is with on-call now." } },
  { kind: "action", app: "linear", title: "Create Linear issue", detail: "Support team, priority High", activity: "Creating the issue", durationMs: 700, output: { type: "record", id: "SUP-483", title: "SSO sign-in fails for Ledgerline after 2.14", meta: "High · Unassigned" } },
  { kind: "action", app: "hubspot", title: "Update company in HubSpot", detail: "Property: health score", activity: "Updating the record", durationMs: 480, output: { type: "record", id: "Ledgerline", title: "Health score set to At risk", meta: "Company · 42 seats" } },
  { kind: "action", app: "sheets", title: "Append row to Support log", detail: "Sheet: Q4 inbound", activity: "Appending the row", durationMs: 420, output: { type: "record", id: "Row 318", title: "Ledgerline, Urgent, SSO", meta: "Q4 inbound" } },
  { kind: "action", app: "notion", title: "Add page to Incidents in Notion", detail: "Database: Incidents", activity: "Adding the page", durationMs: 520, output: { type: "record", id: "INC-77", title: "SSO lockout after 2.14", meta: "Incidents · Open" } }
], Ga = ht.map(
  (a) => a.paths ? {
    ...a,
    paths: a.paths.map((u) => ({
      ...u,
      steps: u.steps.map((m) => m.id === "linear" ? { ...m, error: "Linear rejected the request: the Support team needs a project for Urgent issues." } : m)
    }))
  } : a
), $a = { phase: "idle", steps: {}, travel: null, totalMs: 0 }, Lt = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" }, Ba = 120, Da = 240, Ea = 600, za = 4100, Y = (a) => a < 1e3 ? `${Math.round(a)}ms` : `${(a / 1e3).toFixed(1)}s`, It = (a) => typeof a == "string" ? Mt[a] : a;
function Ot(a) {
  return a.reduce((u, m) => u + 1 + (m.paths?.reduce((l, h) => l + Ot(h.steps), 0) ?? 0), 0);
}
function ct(a, u) {
  return new Promise((m, l) => {
    const h = setTimeout(m, a);
    u.addEventListener("abort", () => {
      clearTimeout(h), l(u.reason);
    });
  });
}
function Ha(a, u) {
  switch (a?.type) {
    case "email":
      return `${a.from}, ${a.subject}.`;
    case "label":
      return `${a.label}${a.confidence !== void 0 ? `, ${Math.round(a.confidence * 100)}% confidence` : ""}.`;
    case "route":
      return `${a.note ?? `took the ${u(a.pathId)} path`}.`;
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
function Ka({
  title: a = "Escalate urgent support email",
  description: u = "Runs on every new email to support@northwind.dev",
  steps: m,
  defaultSteps: l,
  onStepsChange: h,
  catalog: f = Oa,
  onRunStep: w,
  onRunComplete: L,
  loading: c = !1,
  autoPlay: v = !0,
  editable: i = !0,
  className: j
}) {
  const [d, M] = D(() => l ?? ht), y = m ?? d, [g, C] = D($a), [$, P] = D({}), [r, _] = D(""), A = x(null), I = x(null), O = x({ off: !v, visible: !1, timer: 0 }), T = x({ steps: y, run: g });
  T.current = { steps: y, run: g };
  const E = !w, Bt = x(0), pt = x({}), X = (s) => {
    m === void 0 && M(s), h?.(s), C((o) => o.phase === "passed" || o.phase === "failed" || o.phase === "stopped" ? { ...o, phase: "idle" } : o);
  }, K = y.at(-1)?.paths ? y.at(-1) : null, Z = (s) => $[s.id] ?? s.paths[0].id, J = (s) => K?.paths?.find((o) => o.id === s)?.label ?? s, mt = async (s) => {
    I.current?.abort();
    const o = new AbortController();
    I.current = o;
    const { signal: S } = o, k = T.current.steps;
    let b = s ? { ...s.state, phase: "running", failedId: void 0 } : { phase: "running", steps: {}, travel: null, totalMs: 0 };
    const N = (p) => C(b = { ...b, ...p }), z = (p, W) => N({ steps: { ...b.steps, [p]: W } });
    N({}), _(s ? "Retrying the failed step." : `Test run started.${E ? " Simulated, nothing is sent." : ""}`);
    const H = {};
    for (const [p, W] of Object.entries(b.steps)) W.output && (H[p] = W.output);
    const tt = pt.current, et = [...k];
    let wt = !s, it = !0;
    try {
      for (; et.length; ) {
        const p = et.shift();
        if (!wt) {
          if (p.id !== s.from) {
            p.paths && et.push(...p.paths.find((B) => B.id === b.steps[p.id]?.output?.pathId)?.steps ?? []);
            continue;
          }
          wt = !0;
        }
        it && !s || ((!s || !it) && await ct(Ba, S), N({ travel: p.id }), await ct(dt() ? 0 : Da, S)), it = !1, z(p.id, { status: "running" }), N({ travel: null });
        const W = tt[p.id] = (tt[p.id] ?? 0) + 1, Nt = performance.now();
        let F;
        try {
          if (w) F = await w(p, { signal: S, previous: { ...H }, attempt: W }) ?? void 0;
          else {
            if (await ct(p.durationMs ?? 400, S), p.error && W === 1) throw new Error(p.error);
            F = p.output;
          }
        } catch (B) {
          if (S.aborted) throw B;
          const at = B instanceof Error ? B.message : String(B);
          z(p.id, { status: "error", error: at, ms: performance.now() - Nt }), N({ phase: "failed", failedId: p.id }), _(`${p.title} failed. ${at}`), L?.({ status: "failed", durationMs: b.totalMs, outputs: H, failedStepId: p.id });
          return;
        }
        const xt = performance.now() - Nt;
        if (F && (H[p.id] = F), z(p.id, { status: "done", ms: xt, output: F }), N({ totalMs: b.totalMs + xt }), _(`${p.title}: ${Ha(F, J)}`), p.paths) {
          const B = F?.type === "route" ? F.pathId : p.paths[0].id;
          P((V) => ({ ...V, [p.id]: B }));
          const at = Object.fromEntries(p.paths.filter((V) => V.id !== B).flatMap((V) => V.steps.map((Rt) => [Rt.id, { status: "skipped" }])));
          N({ steps: { ...b.steps, ...at } }), et.push(...p.paths.find((V) => V.id === B)?.steps ?? []);
        }
      }
    } catch {
      return;
    }
    N({ phase: "passed", travel: null }), _(`Test run passed in ${Y(b.totalMs)}.${E ? " Simulated, nothing was sent." : ""}`), L?.({ status: "passed", durationMs: b.totalMs, outputs: H });
  }, ft = () => {
    pt.current = {}, mt();
  }, Dt = () => {
    I.current?.abort(), I.current = null, C((s) => ({
      ...s,
      phase: "stopped",
      travel: null,
      steps: Object.fromEntries(Object.entries(s.steps).filter(([, o]) => o.status !== "running"))
    })), _("Test run stopped. Nothing was sent.");
  }, Et = (s) => {
    mt({ from: s, state: T.current.run });
  };
  G(() => {
    const s = O.current;
    s.off = !v;
    const o = A.current;
    if (!o || !v) return;
    const S = new IntersectionObserver(([k]) => {
      s.visible = k.isIntersecting, gt(Ea);
    });
    return S.observe(o), () => {
      S.disconnect(), clearTimeout(s.timer);
    };
  }, [v]);
  const gt = (s) => {
    const o = O.current;
    clearTimeout(o.timer), !(o.off || !o.visible || c || T.current.steps.length === 0) && T.current.run.phase !== "running" && (o.timer = window.setTimeout(() => {
      !o.off && o.visible && T.current.run.phase !== "running" && ft();
    }, s));
  };
  G(() => {
    (g.phase === "passed" || g.phase === "failed") && gt(za);
  }, [g.phase]);
  const _t = () => {
    O.current.off = !0, clearTimeout(O.current.timer);
  };
  G(() => () => I.current?.abort(), []);
  const U = g.phase === "running", zt = c || y.length === 0, vt = (s) => {
    const o = { ...s, id: `step-${Date.now().toString(36)}-${++Bt.current}` };
    if (y.length === 0) {
      X([o]), _(`Added ${o.title}.`);
      return;
    }
    if (K) {
      const S = Z(K), k = J(S);
      X(y.map((b) => b === K ? { ...b, paths: b.paths.map((N) => N.id === S ? { ...N, steps: [...N.steps, o] } : N) } : b)), _(`Added ${o.title} to the ${k} path.`);
    } else
      X([...y, o]), _(`Added ${o.title}.`);
  }, Ht = (s) => {
    const o = (k) => k.filter((b) => b.id !== s).map((b) => b.paths ? { ...b, paths: b.paths.map((N) => ({ ...N, steps: o(N.steps) })) } : b), S = (function k(b) {
      for (const N of b) {
        if (N.id === s) return N;
        const z = N.paths?.flatMap((tt) => tt.steps), H = z && k(z);
        if (H) return H;
      }
    })(y);
    X(o(y)), S && _(`Removed ${S.title}.`);
  }, rt = Ot(y), Q = U ? "stop" : g.phase === "passed" || g.phase === "failed" ? "again" : "test", yt = c ? { id: "loading", node: /* @__PURE__ */ t("span", { className: e.summaryText, children: "Loading steps" }) } : y.length === 0 ? { id: "empty", node: /* @__PURE__ */ t("span", { className: e.summaryText, children: "No steps yet" }) } : U ? {
    id: "running",
    node: /* @__PURE__ */ n(R, { children: [
      /* @__PURE__ */ t("span", { className: e.liveDot, "aria-hidden": "true" }),
      /* @__PURE__ */ t("span", { className: q(e.summaryText, e.shimmer), children: "Test run in progress" })
    ] })
  } : g.phase === "passed" ? {
    id: "passed",
    node: /* @__PURE__ */ n(R, { children: [
      /* @__PURE__ */ t("span", { className: q(e.summaryIcon, e.ok), children: /* @__PURE__ */ t(Ct, {}) }),
      /* @__PURE__ */ n("span", { className: e.summaryText, children: [
        "Passed in ",
        /* @__PURE__ */ t("span", { className: e.tabular, children: Y(g.totalMs) }),
        E && /* @__PURE__ */ t("span", { className: e.summarySuffix, children: ", simulated, nothing was sent" })
      ] })
    ] })
  } : g.phase === "failed" ? {
    id: "failed",
    node: /* @__PURE__ */ n(R, { children: [
      /* @__PURE__ */ t("span", { className: q(e.summaryIcon, e.bad), children: /* @__PURE__ */ t(At, {}) }),
      /* @__PURE__ */ n("span", { className: e.summaryText, children: [
        "Failed at ",
        $t(y, g.failedId)
      ] })
    ] })
  } : g.phase === "stopped" ? {
    id: "stopped",
    node: /* @__PURE__ */ n(R, { children: [
      /* @__PURE__ */ t("span", { className: e.summaryIcon, children: /* @__PURE__ */ t(St, {}) }),
      /* @__PURE__ */ n("span", { className: e.summaryText, children: [
        "Stopped",
        E && /* @__PURE__ */ t("span", { className: e.summarySuffix, children: ", nothing was sent" })
      ] })
    ] })
  } : {
    id: `idle:${rt}`,
    node: /* @__PURE__ */ n("span", { className: e.summaryText, children: [
      /* @__PURE__ */ t("span", { className: e.tabular, children: rt }),
      " ",
      rt === 1 ? "step" : "steps",
      E && /* @__PURE__ */ t("span", { className: e.summarySuffix, children: ", test runs are simulated" })
    ] })
  }, bt = f.filter((s) => s.kind !== "trigger"), Ft = K ? `Add to ${J(Z(K))}` : "Add step", kt = (s, o, S = !1) => /* @__PURE__ */ n("ol", { className: e.list, "aria-label": o, children: [
    s.map((k, b) => /* @__PURE__ */ t(
      Fa,
      {
        step: k,
        head: S || b > 0,
        tail: b < s.length - 1 || !!k.paths,
        run: g.steps[k.id],
        travelling: g.travel === k.id,
        removable: i && !U && k.kind !== "trigger",
        onRemove: () => Ht(k.id),
        onRetry: () => Et(k.id),
        tabs: k.paths ? /* @__PURE__ */ t(
          Pa,
          {
            step: k,
            selected: Z(k),
            onSelect: (N) => P((z) => ({ ...z, [k.id]: N }))
          }
        ) : null
      },
      k.id
    )),
    s.at(-1)?.paths && /* @__PURE__ */ t("li", { className: e.pathItem, children: /* @__PURE__ */ t(ut, { children: /* @__PURE__ */ t(nt, { id: Z(s.at(-1)), className: e.pathSwap, children: kt(
      s.at(-1).paths.find((k) => k.id === Z(s.at(-1)))?.steps ?? [],
      `${J(Z(s.at(-1)))} path`,
      !0
    ) }) }) })
  ] });
  return /* @__PURE__ */ n(
    "section",
    {
      ref: A,
      className: q(e.root, j),
      "aria-label": a,
      "aria-busy": U || c || void 0,
      onPointerDownCapture: _t,
      onKeyDownCapture: _t,
      children: [
        /* @__PURE__ */ n("header", { className: e.header, children: [
          /* @__PURE__ */ n("div", { className: e.headText, children: [
            /* @__PURE__ */ t("h3", { className: e.title, children: a }),
            u && /* @__PURE__ */ t("p", { className: e.description, children: u })
          ] }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: q(e.runButton, U && e.runButtonStop),
              disabled: zt,
              onClick: () => U ? Dt() : ft(),
              children: /* @__PURE__ */ t(nt, { id: Q, className: e.runLabel, children: /* @__PURE__ */ n("span", { className: e.runPhase, children: [
                Q === "stop" ? /* @__PURE__ */ t(St, {}) : Q === "again" ? /* @__PURE__ */ t(Tt, {}) : /* @__PURE__ */ t(Wt, {}),
                Q === "stop" ? "Stop" : Q === "again" ? "Run again" : "Test run"
              ] }) })
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: e.canvas, children: c ? /* @__PURE__ */ t("ol", { className: e.list, "aria-hidden": "true", children: ["52%", "64%", "44%"].map((s, o) => /* @__PURE__ */ t("li", { className: e.item, children: /* @__PURE__ */ n("div", { className: e.inner, "data-head": o > 0 ? "" : void 0, children: [
          o > 0 && /* @__PURE__ */ t("span", { className: e.head }),
          /* @__PURE__ */ n("div", { className: e.body, children: [
            o < 2 && /* @__PURE__ */ t("span", { className: e.tail }),
            /* @__PURE__ */ n("div", { className: e.row, children: [
              /* @__PURE__ */ t("span", { className: q(e.mark, e.skeletonMark) }),
              /* @__PURE__ */ t("span", { className: e.skeletonLine, style: { "--w": s } })
            ] })
          ] })
        ] }) }, s)) }) : y.length === 0 ? /* @__PURE__ */ n("div", { className: e.empty, children: [
          /* @__PURE__ */ t("p", { className: e.emptyTitle, children: "Start with a trigger" }),
          /* @__PURE__ */ t("p", { className: e.emptyText, children: "Pick the event that starts this workflow." }),
          /* @__PURE__ */ t("ul", { className: e.triggerList, children: f.filter((s) => s.kind === "trigger").map((s) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ n("button", { type: "button", className: e.triggerOption, onClick: () => vt(s), disabled: !i, children: [
            /* @__PURE__ */ t("span", { className: e.mark, children: It(s.app).mark }),
            /* @__PURE__ */ t("span", { className: e.optionTitle, children: s.title }),
            /* @__PURE__ */ t("span", { className: e.triggerDetail, children: s.detail })
          ] }) }, s.title)) })
        ] }) : kt(y) }),
        /* @__PURE__ */ n("footer", { className: e.footer, children: [
          /* @__PURE__ */ t("p", { className: e.summary, "aria-hidden": "true", children: /* @__PURE__ */ t(nt, { id: yt.id, className: e.summarySwap, itemClassName: e.summaryInner, children: yt.node }) }),
          i && !c && y.length > 0 && bt.length > 0 && /* @__PURE__ */ t(Ia, { label: Ft, items: bt, disabled: U, onAdd: vt })
        ] }),
        /* @__PURE__ */ t("p", { className: e.srOnly, role: "status", "aria-live": "polite", children: r })
      ]
    }
  );
}
function $t(a, u) {
  for (const m of a) {
    if (m.id === u) return m.title;
    for (const l of m.paths ?? []) {
      const h = $t(l.steps, u);
      if (h) return h;
    }
  }
  return "";
}
function Fa({ step: a, head: u, tail: m, run: l, travelling: h, removable: f, onRemove: w, onRetry: L, tabs: c }) {
  const v = It(a.app), i = l?.status ?? "idle", j = i !== "idle" && i !== "skipped", d = i === "running" ? "Running" : i === "done" ? `Done in ${Y(l.ms)}` : i === "error" ? "Failed" : i === "skipped" ? "Skipped" : Lt[a.kind], M = (g) => g ? "done" : "idle", y = i === "done" && l?.output && l.output.type !== "route" || i === "error";
  return /* @__PURE__ */ t("li", { className: e.item, children: /* @__PURE__ */ n("div", { className: e.inner, "data-head": u ? "" : void 0, children: [
    u && /* @__PURE__ */ t("span", { className: e.head, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: e.fill, "data-state": h ? "active" : M(j) }) }),
    h && /* @__PURE__ */ t("span", { className: e.dot, "aria-hidden": "true" }),
    /* @__PURE__ */ n("div", { className: e.body, "data-status": i, children: [
      m && /* @__PURE__ */ t("span", { className: e.tail, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: e.fill, "data-state": M(i === "done" || i === "error") }) }),
      /* @__PURE__ */ n("div", { className: e.row, children: [
        /* @__PURE__ */ t("span", { className: e.mark, children: v.mark }),
        /* @__PURE__ */ n("div", { className: e.text, children: [
          /* @__PURE__ */ n("p", { className: e.stepTitle, children: [
            a.title,
            /* @__PURE__ */ n("span", { className: e.srOnly, children: [
              ", ",
              v.name,
              ", ",
              d
            ] })
          ] }),
          /* @__PURE__ */ n("p", { className: e.stepDetail, children: [
            /* @__PURE__ */ t("span", { className: e.detailText, "data-hidden": i === "running" || void 0, children: a.detail }),
            /* @__PURE__ */ t("span", { className: e.activity, "data-hidden": i === "running" ? void 0 : "true", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: q(e.shimmer, i === "running" && e.shimmerOn), children: a.activity ?? "Working" }) })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: e.status, "aria-hidden": "true", children: /* @__PURE__ */ t(nt, { id: i === "done" ? `done:${Y(l.ms)}` : i, className: e.statusSwap, itemClassName: e.statusInner, children: /* @__PURE__ */ t("span", { className: e.statusContent, "data-status": i, children: i === "running" ? /* @__PURE__ */ n(R, { children: [
          /* @__PURE__ */ t(Zt, { className: e.spinner }),
          /* @__PURE__ */ t("span", { children: "Running" })
        ] }) : i === "done" ? /* @__PURE__ */ n(R, { children: [
          /* @__PURE__ */ t(Ct, { className: e.ok }),
          /* @__PURE__ */ t("span", { className: e.tabular, children: Y(l.ms) })
        ] }) : i === "error" ? /* @__PURE__ */ n(R, { children: [
          /* @__PURE__ */ t(At, {}),
          /* @__PURE__ */ t("span", { children: "Failed" })
        ] }) : /* @__PURE__ */ t("span", { children: i === "skipped" ? "Skipped" : Lt[a.kind] }) }) }) }),
        /* @__PURE__ */ t("span", { className: e.removeSlot, children: f && /* @__PURE__ */ t("button", { type: "button", className: e.remove, "aria-label": `Remove ${a.title}`, onClick: w, children: /* @__PURE__ */ t(Vt, {}) }) })
      ] }),
      c,
      /* @__PURE__ */ t(ut, { open: !!y, children: i === "error" ? /* @__PURE__ */ n("div", { className: q(e.output, e.errorOut), children: [
        /* @__PURE__ */ t("p", { className: e.errorText, children: l?.error }),
        /* @__PURE__ */ n("button", { type: "button", className: e.retry, "aria-label": `Retry ${a.title}`, onClick: L, children: [
          /* @__PURE__ */ t(Tt, {}),
          "Retry"
        ] })
      ] }) : l?.output ? /* @__PURE__ */ t(Ra, { output: l.output }) : null })
    ] })
  ] }) });
}
function Ra({ output: a }) {
  switch (a.type) {
    case "email":
      return /* @__PURE__ */ n("div", { className: e.output, children: [
        /* @__PURE__ */ n("p", { className: e.outLine, children: [
          /* @__PURE__ */ t("span", { className: e.name, children: a.from }),
          a.address && /* @__PURE__ */ t("span", { className: e.mono, children: a.address })
        ] }),
        /* @__PURE__ */ t("p", { className: q(e.outStrong, e.clamp1), children: a.subject }),
        /* @__PURE__ */ t("p", { className: e.clamp1, children: a.preview })
      ] });
    case "label":
      return /* @__PURE__ */ n("div", { className: e.output, children: [
        /* @__PURE__ */ n("p", { className: e.outLine, children: [
          /* @__PURE__ */ n("span", { className: e.label, children: [
            /* @__PURE__ */ t("span", { className: e.labelDot, "data-tone": a.label.toLowerCase(), "aria-hidden": "true" }),
            a.label
          ] }),
          a.confidence !== void 0 && /* @__PURE__ */ n("span", { className: e.mono, children: [
            a.confidence.toFixed(2),
            " confidence"
          ] })
        ] }),
        a.reason && /* @__PURE__ */ t(jt, { text: a.reason })
      ] });
    case "message":
      return /* @__PURE__ */ n("div", { className: e.output, children: [
        /* @__PURE__ */ n("p", { className: e.outLine, children: [
          /* @__PURE__ */ t("span", { className: e.name, children: a.author }),
          /* @__PURE__ */ t("span", { className: e.muted, children: a.channel }),
          /* @__PURE__ */ t("span", { className: e.muted, children: "now" })
        ] }),
        /* @__PURE__ */ t("p", { className: e.clamp2, children: a.text })
      ] });
    case "record":
      return /* @__PURE__ */ n("div", { className: e.output, children: [
        /* @__PURE__ */ n("p", { className: e.outLine, children: [
          /* @__PURE__ */ t("span", { className: e.mono, children: a.id }),
          /* @__PURE__ */ t("span", { className: q(e.outStrong, e.clamp1), children: a.title })
        ] }),
        a.meta && /* @__PURE__ */ t("p", { className: q(e.muted, e.clamp1), children: a.meta })
      ] });
    case "text":
      return /* @__PURE__ */ t("div", { className: e.output, children: /* @__PURE__ */ t(jt, { text: a.text }) });
    default:
      return null;
  }
}
function Pa({ step: a, selected: u, onSelect: m }) {
  const l = a.paths, h = x(null), f = x(null), w = x(!1);
  G(() => {
    const c = h.current?.querySelector(`[data-path="${u}"]`), v = f.current;
    !c || !v || (w.current || (v.style.transition = "none"), v.style.width = `${c.offsetWidth}px`, v.style.height = `${c.offsetHeight}px`, v.style.transform = `translate(${c.offsetLeft}px, ${c.offsetTop}px)`, w.current || (v.offsetWidth, v.style.transition = "", w.current = !0));
  });
  const L = (c) => {
    const v = l.findIndex((d) => d.id === u), i = { ArrowRight: v + 1, ArrowDown: v + 1, ArrowLeft: v - 1, ArrowUp: v - 1, Home: 0, End: l.length - 1 }[c.key];
    if (i === void 0) return;
    c.preventDefault();
    const j = l[(i + l.length) % l.length];
    m(j.id), h.current?.querySelector(`[data-path="${j.id}"]`)?.focus();
  };
  return /* @__PURE__ */ n("div", { ref: h, className: e.tabs, role: "radiogroup", "aria-label": `Paths for ${a.title}`, onKeyDown: L, children: [
    /* @__PURE__ */ t("span", { ref: f, className: e.tabHighlight, "aria-hidden": "true" }),
    l.map((c) => /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": c.id === u,
        tabIndex: c.id === u ? 0 : -1,
        className: e.tab,
        "data-selected": c.id === u || void 0,
        "data-path": c.id,
        onClick: () => m(c.id),
        children: /* @__PURE__ */ t("span", { className: e.tabLabel, children: c.label })
      },
      c.id
    ))
  ] });
}
export {
  Ka as AiWorkflow,
  Ga as workflowFailingSteps,
  Oa as workflowSampleCatalog,
  ht as workflowSampleSteps
};
