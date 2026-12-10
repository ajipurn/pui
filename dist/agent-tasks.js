import "./agent-tasks.css";
import { jsx as t, jsxs as c, Fragment as q } from "react/jsx-runtime";
import { useId as ae, useState as $, useEffect as K, useCallback as Rt, useRef as N, useLayoutEffect as T, useMemo as de } from "react";
import { createPortal as Ze } from "react-dom";
const St = "_root_vv2zn_1", It = "_panel_vv2zn_44", At = "_srOnly_vv2zn_56", Dt = "_mark_vv2zn_69", Lt = "_claude_vv2zn_74", Et = "_composer_vv2zn_79", Ft = "_field_vv2zn_83", qt = "_textarea_vv2zn_91", Bt = "_bar_vv2zn_121", Ot = "_pickers_vv2zn_128", Pt = "_lucideMark_vv2zn_138", Ut = "_submit_vv2zn_143", Vt = "_hint_vv2zn_150", Gt = "_key_vv2zn_163", Ht = "_start_vv2zn_180", Kt = "_startIcon_vv2zn_225", Wt = "_error_vv2zn_232", jt = "_toolbar_vv2zn_240", Yt = "_filters_vv2zn_247", Xt = "_count_vv2zn_251", Zt = "_countClip_vv2zn_258", Qt = "_list_vv2zn_270", Jt = "_card_vv2zn_277", en = "_chevron_vv2zn_315", tn = "_summary_vv2zn_338", nn = "_toggle_vv2zn_343", sn = "_titleRow_vv2zn_375", an = "_title_vv2zn_375", rn = "_time_vv2zn_395", cn = "_meta_vv2zn_419", on = "_metaItem_vv2zn_430", ln = "_metaBranch_vv2zn_438", dn = "_metaText_vv2zn_451", un = "_stateRow_vv2zn_457", hn = "_fade_vv2zn_466", pn = "_fadeItem_vv2zn_471", mn = "_stateFade_vv2zn_478", fn = "_swapItem_vv2zn_487", vn = "_stateLine_vv2zn_512", _n = "_status_vv2zn_520", gn = "_spin_vv2zn_550", yn = "_live_vv2zn_560", bn = "_liveText_vv2zn_564", wn = "_shimmer_vv2zn_571", xn = "_quietFact_vv2zn_608", Nn = "_reason_vv2zn_614", kn = "_diff_vv2zn_620", Cn = "_diffNumbers_vv2zn_630", zn = "_add_vv2zn_635", $n = "_del_vv2zn_639", Mn = "_diffBar_vv2zn_643", Tn = "_diffAdd_vv2zn_652", Rn = "_diffDel_vv2zn_653", Sn = "_diffFiles_vv2zn_666", In = "_fact_vv2zn_670", An = "_swap_vv2zn_487", Dn = "_swapContent_vv2zn_707", Ln = "_actionsSwap_vv2zn_733", En = "_actions_vv2zn_733", Fn = "_action_vv2zn_733", qn = "_primary_vv2zn_744", Bn = "_iconAction_vv2zn_745", On = "_prChip_vv2zn_746", Pn = "_primaryLabel_vv2zn_849", Un = "_clip_vv2zn_856", Vn = "_details_vv2zn_860", Gn = "_section_vv2zn_868", Hn = "_sectionTitle_vv2zn_874", Kn = "_sectionCount_vv2zn_885", Wn = "_quiet_vv2zn_608", jn = "_steps_vv2zn_898", Yn = "_files_vv2zn_899", Xn = "_step_vv2zn_898", Zn = "_stepRow_vv2zn_910", Qn = "_file_vv2zn_899", Jn = "_stepIcon_vv2zn_925", es = "_fileIcon_vv2zn_926", ts = "_stepText_vv2zn_949", ns = "_stepTime_vv2zn_959", ss = "_stepDetail_vv2zn_964", as = "_path_vv2zn_983", rs = "_dir_vv2zn_992", is = "_base_vv2zn_1000", cs = "_fileStat_vv2zn_1007", os = "_empty_vv2zn_1017", ls = "_emptyTitle_vv2zn_1026", ds = "_emptyBody_vv2zn_1032", us = "_undo_vv2zn_1038", hs = "_undoText_vv2zn_1048", ps = "_undoTitle_vv2zn_1058", ms = "_startText_vv2zn_1105", a = {
  root: St,
  panel: It,
  srOnly: At,
  mark: Dt,
  claude: Lt,
  composer: Et,
  field: Ft,
  textarea: qt,
  bar: Bt,
  pickers: Ot,
  lucideMark: Pt,
  submit: Ut,
  hint: Vt,
  key: Gt,
  start: Ht,
  startIcon: Kt,
  error: Wt,
  toolbar: jt,
  filters: Yt,
  count: Xt,
  countClip: Zt,
  list: Qt,
  card: Jt,
  chevron: en,
  summary: tn,
  toggle: nn,
  titleRow: sn,
  title: an,
  time: rn,
  meta: cn,
  metaItem: on,
  metaBranch: ln,
  metaText: dn,
  stateRow: un,
  fade: hn,
  fadeItem: pn,
  stateFade: mn,
  swapItem: fn,
  stateLine: vn,
  status: _n,
  spin: gn,
  live: yn,
  liveText: bn,
  shimmer: wn,
  quietFact: xn,
  reason: Nn,
  diff: kn,
  diffNumbers: Cn,
  add: zn,
  del: $n,
  diffBar: Mn,
  diffAdd: Tn,
  diffDel: Rn,
  diffFiles: Sn,
  fact: In,
  swap: An,
  swapContent: Dn,
  actionsSwap: Ln,
  actions: En,
  action: Fn,
  primary: qn,
  iconAction: Bn,
  prChip: On,
  primaryLabel: Pn,
  clip: Un,
  details: Vn,
  section: Gn,
  sectionTitle: Hn,
  sectionCount: Kn,
  quiet: Wn,
  steps: jn,
  files: Yn,
  step: Xn,
  stepRow: Zn,
  file: Qn,
  stepIcon: Jn,
  fileIcon: es,
  stepText: ts,
  stepTime: ns,
  stepDetail: ss,
  path: as,
  dir: rs,
  base: is,
  fileStat: cs,
  empty: os,
  emptyTitle: ls,
  emptyBody: ds,
  undo: us,
  undoText: hs,
  undoTitle: ps,
  startText: ms
};
function R({ name: e, className: n, children: r }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: n ? `lucide lucide-${e} ${n}` : `lucide lucide-${e}`,
      "aria-hidden": "true",
      children: r
    }
  );
}
const Qe = (e) => /* @__PURE__ */ t(R, { name: "chevron-down", ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), Je = (e) => /* @__PURE__ */ c(R, { name: "git-branch", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M15 6a9 9 0 0 0-9 9V3" }),
  /* @__PURE__ */ t("circle", { cx: "18", cy: "6", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "18", r: "3" })
] }), fs = (e) => /* @__PURE__ */ c(R, { name: "arrow-up", ...e, children: [
  /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ t("path", { d: "M12 19V5" })
] }), Te = (e) => /* @__PURE__ */ t(R, { name: "loader-circle", ...e, children: /* @__PURE__ */ t("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), et = (e) => /* @__PURE__ */ t(R, { name: "square", ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), tt = (e) => /* @__PURE__ */ t(R, { name: "check", ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), vs = (e) => /* @__PURE__ */ c(R, { name: "circle-check", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m16 9-5.5 5.5L8 12" })
] }), nt = (e) => /* @__PURE__ */ c(R, { name: "circle-x", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m15 9-6 6" }),
  /* @__PURE__ */ t("path", { d: "m9 9 6 6" })
] }), _s = (e) => /* @__PURE__ */ c(R, { name: "circle-slash", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "9", x2: "15", y1: "15", y2: "9" })
] }), gs = (e) => /* @__PURE__ */ c(R, { name: "clock-3", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "M12 6v6h4.5" })
] }), ys = (e) => /* @__PURE__ */ c(R, { name: "git-merge", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "18", cy: "18", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M6 21V9a9 9 0 0 0 9 9" })
] }), bs = (e) => /* @__PURE__ */ c(R, { name: "shield-check", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m9 12 2 2 4-4" })
] }), ws = (e) => /* @__PURE__ */ c(R, { name: "shield-x", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m14.5 9.5-5 5" }),
  /* @__PURE__ */ t("path", { d: "m9.5 9.5 5 5" })
] }), xs = (e) => /* @__PURE__ */ t(R, { name: "shield", ...e, children: /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }) }), Ns = (e) => /* @__PURE__ */ c(R, { name: "git-pull-request-arrow", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M5 9v12" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" })
] }), ks = (e) => /* @__PURE__ */ c(R, { name: "archive", ...e, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ t("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ t("path", { d: "M10 12h4" })
] }), Ve = (e) => /* @__PURE__ */ c(R, { name: "rotate-ccw", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), Cs = (e) => /* @__PURE__ */ c(R, { name: "undo-2", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M9 14 4 9l5-5" }),
  /* @__PURE__ */ t("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
] }), Re = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", zs = (e) => /* @__PURE__ */ c(R, { name: "file-plus", ...e, children: [
  /* @__PURE__ */ t("path", { d: Re }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" }),
  /* @__PURE__ */ t("path", { d: "M12 18v-6" })
] }), $s = (e) => /* @__PURE__ */ c(R, { name: "file-diff", ...e, children: [
  /* @__PURE__ */ t("path", { d: Re }),
  /* @__PURE__ */ t("path", { d: "M9 10h6" }),
  /* @__PURE__ */ t("path", { d: "M12 13V7" }),
  /* @__PURE__ */ t("path", { d: "M9 17h6" })
] }), Ms = (e) => /* @__PURE__ */ c(R, { name: "file-minus", ...e, children: [
  /* @__PURE__ */ t("path", { d: Re }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" })
] });
function Ce({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "GitHub", className: e ? `${a.mark} ${e}` : a.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) });
}
function Ts({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: `${a.mark} ${a.claude}${e ? ` ${e}` : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function Rs({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", className: e ? `${a.mark} ${e}` : a.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
const oe = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function Ss({ className: e }) {
  const n = ae();
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", className: e ? `${a.mark} ${e}` : a.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t("path", { d: oe, fill: "#3186FF" }),
    /* @__PURE__ */ t("path", { d: oe, fill: `url(#${n}-0)` }),
    /* @__PURE__ */ t("path", { d: oe, fill: `url(#${n}-1)` }),
    /* @__PURE__ */ t("path", { d: oe, fill: `url(#${n}-2)` }),
    /* @__PURE__ */ c("defs", { children: [
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${n}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${n}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${n}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ t("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function st({ provider: e, className: n }) {
  return e === "anthropic" ? /* @__PURE__ */ t(Ts, { className: n }) : e === "openai" ? /* @__PURE__ */ t(Rs, { className: n }) : /* @__PURE__ */ t(Ss, { className: n });
}
const Is = 16, ze = 24, As = 25, Ge = 1 / 240;
class $e {
  constructor(n, r, i = 0.01) {
    this.x = n, this.omega = r, this.eps = i, this.target = n;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(n = this.target) {
    this.x = this.target = n, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(n) {
    const r = this.omega * this.omega, i = 2 * this.omega;
    for (let l = Math.min(n, 0.064); l > 1e-9; l -= Ge) {
      const o = Math.min(Ge, l);
      this.v += (-r * (this.x - this.target) - i * this.v) * o, this.x += this.v * o;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class at {
  constructor(n) {
    this.frame = n;
  }
  frame;
  raf = 0;
  last = 0;
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = (n) => {
    const r = Math.max(0, (n - this.last) / 1e3);
    this.last = n, this.raf = 0, this.frame(r) && (this.raf = requestAnimationFrame(this.run));
  };
}
function Se(e, n, r, i, l) {
  const o = new $e(e, r, Math.max(0.01, Math.abs(n - e) * 5e-4));
  o.target = n;
  const u = new at((d) => (o.step(d), i(o.x), o.resting ? (l?.(), !1) : !0));
  return i(e), u.kick(), () => u.stop();
}
function Ds(e) {
  if (e <= 0) return 0;
  if (e >= 1) return 1;
  const n = (o) => 3 * 0.22 * o * (1 - o) ** 2 + 3 * 0.36 * o * o * (1 - o) + o ** 3, r = (o) => 3 * o * (1 - o) ** 2 + 3 * o * o * (1 - o) + o ** 3;
  let i = 0, l = 1;
  for (let o = 0; o < 20; o++) {
    const u = (i + l) / 2;
    n(u) < e ? i = u : l = u;
  }
  return r((i + l) / 2);
}
const ue = /* @__PURE__ */ new WeakMap();
function W(e, n, { reduced: r, fadeMs: i, onDone: l }) {
  ue.get(e)?.();
  const o = () => {
    e.style.height = n ? "" : "0px", e.style.opacity = n ? "" : "0", ue.delete(e), l?.();
  };
  if (r) {
    o();
    return;
  }
  const u = e.getBoundingClientRect().height, d = Number(getComputedStyle(e).opacity), p = n ? e.scrollHeight : 0, _ = n ? 1 : 0, v = performance.now(), y = Math.abs(p - u) || 1, x = Se(
    u,
    p,
    Is,
    (M) => {
      e.style.height = `${Math.max(0, M)}px`;
      const S = i ? Ds((performance.now() - v) / i) : Math.min(1, Math.abs(M - u) / y);
      e.style.opacity = String(d + (_ - d) * S);
    },
    o
  );
  ue.set(e, x);
}
function pe(e) {
  e && ue.get(e)?.();
}
const He = "(prefers-reduced-motion: reduce)";
function Ls() {
  const [e, n] = $(() => typeof matchMedia == "function" && matchMedia(He).matches);
  return K(() => {
    const r = matchMedia(He), i = () => n(r.matches);
    return i(), r.addEventListener("change", i), () => r.removeEventListener("change", i);
  }, []), e;
}
function rt(e, n) {
  const [r, i] = $(() => ({ items: e, entries: e.map((u) => ({ key: n(u), item: u, exiting: !1 })) }));
  let l = r.entries;
  r.items !== e && (l = Es(r.entries, e, n), i({ items: e, entries: l }));
  const o = Rt(
    (u) => i((d) => ({ ...d, entries: d.entries.filter((p) => !(p.key === u && p.exiting)) })),
    []
  );
  return [l, o];
}
function Es(e, n, r) {
  const i = n.map((o) => ({ key: r(o), item: o, exiting: !1 })), l = new Set(i.map((o) => o.key));
  return e.forEach((o, u) => {
    if (l.has(o.key)) return;
    let d = 0;
    for (let p = u - 1; p >= 0; p--) {
      const _ = i.findIndex((v) => v.key === e[p].key);
      if (_ >= 0) {
        d = _ + 1;
        break;
      }
    }
    i.splice(d, 0, { ...o, exiting: !0 });
  }), i;
}
function it(e, n, r) {
  const i = N(n), [l, o] = $({ key: e, n: 0, leaving: [] });
  if (l.key !== e) {
    const d = r ? [] : [...l.leaving.filter((p) => p.key !== e), { key: l.key, node: i.current }];
    o({ key: e, n: l.n + 1, leaving: d });
  }
  T(() => {
    i.current = n;
  });
  const u = (d) => o((p) => ({ ...p, leaving: p.leaving.filter((_) => _.key !== d) }));
  return { n: l.n, leaving: l.key === e ? l.leaving : [], drop: u };
}
function ct({ k: e, reduced: n, rise: r = "state", className: i, itemClassName: l, title: o, children: u }) {
  const { n: d, leaving: p, drop: _ } = it(e, u, n), v = l ? `${a.fadeItem} ${l}` : a.fadeItem;
  return /* @__PURE__ */ c("span", { className: i ? `${a.fade} ${i}` : a.fade, "data-rise": r, children: [
    p.map((y) => /* @__PURE__ */ t("span", { className: v, "data-phase": "exit", "aria-hidden": "true", inert: !0, onAnimationEnd: (x) => x.target === x.currentTarget && _(y.key), children: y.node }, `out-${y.key}`)),
    /* @__PURE__ */ t("span", { className: v, title: o, "data-phase": d && !n ? "enter" : void 0, children: u }, e)
  ] });
}
function Me({ k: e, reduced: n, align: r = "start", className: i, children: l }) {
  const { n: o, leaving: u, drop: d } = it(e, l, n), p = N(null), _ = N(0), v = N(null);
  return T(() => {
    const y = p.current;
    if (!y || !o) return;
    const x = _.current;
    v.current?.(), y.style.width = "";
    const M = y.getBoundingClientRect().width;
    n || !x || Math.abs(M - x) < 0.5 || (v.current = Se(
      x,
      M,
      ze,
      (S) => {
        y.style.width = `${S}px`, _.current = S;
      },
      () => {
        y.style.width = "", v.current = null;
      }
    ));
  }, [e]), T(() => {
    !v.current && p.current && (_.current = p.current.getBoundingClientRect().width);
  }), T(() => () => v.current?.(), []), /* @__PURE__ */ t("span", { ref: p, className: i ? `${a.swap} ${i}` : a.swap, "data-align": r, children: /* @__PURE__ */ c("span", { className: a.swapContent, children: [
    u.map((y) => /* @__PURE__ */ t("span", { className: a.swapItem, "data-phase": "exit", "aria-hidden": "true", inert: !0, onAnimationEnd: (x) => x.target === x.currentTarget && d(y.key), children: y.node }, `out-${y.key}`)),
    /* @__PURE__ */ t("span", { className: a.swapItem, "data-phase": o && !n ? "enter" : void 0, children: l }, e)
  ] }) });
}
function Fs({ value: e, reduced: n }) {
  const [r, i] = $({ value: e, prev: null });
  r.value !== e && i({ value: e, prev: n ? null : r.value });
  const l = N(null), o = N(null);
  return T(() => {
    const { prev: u } = r;
    if (u === null) return;
    const d = r.value > u ? 1 : -1;
    return Se(
      0,
      1,
      As,
      (p) => {
        l.current && (l.current.style.transform = `translateY(${(1 - p) * 0.7 * d}em)`, l.current.style.opacity = String(p)), o.current && (o.current.style.transform = `translateY(${-p * 0.7 * d}em)`, o.current.style.opacity = String(1 - p));
      },
      () => i((p) => p.prev === u ? { ...p, prev: null } : p)
    );
  }, [r]), /* @__PURE__ */ c("span", { className: a.count, children: [
    /* @__PURE__ */ t("span", { className: a.srOnly, children: e }),
    /* @__PURE__ */ c("span", { className: a.countClip, "aria-hidden": "true", children: [
      r.prev !== null && /* @__PURE__ */ t("span", { ref: o, children: r.prev }, `was-${r.prev}`),
      /* @__PURE__ */ t("span", { ref: l, children: r.value }, r.value)
    ] })
  ] });
}
const qs = "_layer_1mhh1_3", Bs = "_chip_1mhh1_43", Os = "_chipValue_1mhh1_86", Ps = "_chipText_1mhh1_99", Us = "_chipChevron_1mhh1_106", Vs = "_menu_1mhh1_115", Gs = "_menuLabel_1mhh1_145", Hs = "_menuItem_1mhh1_152", Ks = "_menuIcon_1mhh1_172", Ws = "_menuText_1mhh1_186", js = "_menuCheck_1mhh1_192", Ys = "_tooltip_1mhh1_205", F = {
  layer: qs,
  chip: Bs,
  chipValue: Os,
  chipText: Ps,
  chipChevron: Us,
  menu: Vs,
  menuLabel: Gs,
  menuItem: Hs,
  menuIcon: Ks,
  menuText: Ws,
  menuCheck: js,
  tooltip: Ys
}, le = 8;
function ot(e, n, r, i, l) {
  const o = n.getBoundingClientRect(), u = e.offsetWidth, d = e.offsetHeight, p = o.bottom + l, _ = o.top - l - d, v = p + d <= innerHeight - le, y = _ >= le, x = r === "bottom" ? v || !y ? p : _ : y || !(p + d <= innerHeight) ? _ : p, M = i === "start" ? o.left : o.left + o.width / 2 - u / 2;
  e.style.left = `${Math.round(Math.max(le, Math.min(M, innerWidth - u - le)) * 100) / 100}px`, e.style.top = `${x}px`, e.dataset.side = x === p ? "bottom" : "top";
}
function be({ label: e, value: n, options: r, onValueChange: i, reduced: l }) {
  const o = ae(), u = `${o}-trigger`, d = `${o}-menu`, [p, _] = $(null), [v, y] = $(-1), x = N(null), M = N(null), S = N([]), I = N({ text: "", at: 0 }), D = r.find((h) => h.value === n) ?? r[0], f = (h) => {
    _(null), y(-1), h && x.current?.focus();
  }, g = (h) => {
    const w = Math.max(0, Math.min(r.length - 1, h));
    y(w), S.current[w]?.focus();
  };
  T(() => {
    const h = M.current, w = x.current;
    if (!p || !h || !w) return;
    const L = () => ot(h, w, "bottom", "start", 6);
    return L(), p === "keyboard" ? g(0) : h.focus(), addEventListener("resize", L), addEventListener("scroll", L, !0), () => {
      removeEventListener("resize", L), removeEventListener("scroll", L, !0);
    };
  }, [p]), K(() => {
    if (!p) return;
    const h = (w) => {
      const L = w.target;
      M.current?.contains(L) || x.current?.contains(L) || f(!1);
    };
    return document.addEventListener("pointerdown", h), () => document.removeEventListener("pointerdown", h);
  }, [p]);
  const k = (h) => {
    const w = r[h];
    w && w.value !== n && i(w.value), f(!0);
  }, B = (h) => {
    (h.key === "Enter" || h.key === " " || h.key === "ArrowDown") && (h.preventDefault(), _("keyboard"));
  }, j = (h) => {
    const w = S.current.findIndex((Y) => Y === document.activeElement), H = {
      ArrowDown: () => g(w < 0 ? 0 : w + 1),
      ArrowUp: () => g(w < 0 ? r.length - 1 : w - 1),
      Home: () => g(0),
      End: () => g(r.length - 1),
      Enter: () => w >= 0 && k(w),
      " ": () => w >= 0 && k(w),
      Escape: () => f(!0),
      Tab: () => {
      }
    }[h.key];
    if (H) {
      h.preventDefault(), h.stopPropagation(), H();
      return;
    }
    if (h.key.length === 1 && !h.metaKey && !h.ctrlKey && !h.altKey) {
      const Y = performance.now();
      I.current = { text: (Y - I.current.at < 800 ? I.current.text : "") + h.key.toLowerCase(), at: Y };
      const E = I.current.text, J = r.map((O, me) => (Math.max(w, 0) + (E.length === 1 ? 1 : 0) + me) % r.length).find((O) => r[O].label.toLowerCase().startsWith(E));
      J !== void 0 && g(J);
    }
  }, U = (h) => (w) => {
    w.pointerType === "touch" || v === h || g(h);
  }, G = () => {
    y(-1), M.current?.focus();
  };
  return /* @__PURE__ */ c(q, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: x,
        id: u,
        type: "button",
        className: F.chip,
        "aria-haspopup": "menu",
        "aria-expanded": !!p,
        "aria-controls": p ? d : void 0,
        "data-state": p ? "open" : "closed",
        "aria-label": `${e}: ${D.label}`,
        onClick: (h) => {
          h.detail !== 0 && (p ? f(!1) : _("pointer"));
        },
        onKeyDown: B,
        children: [
          /* @__PURE__ */ t(Me, { k: D.value, reduced: l, children: /* @__PURE__ */ c("span", { className: F.chipValue, children: [
            D.icon,
            /* @__PURE__ */ t("span", { className: F.chipText, children: D.label })
          ] }) }),
          /* @__PURE__ */ t(Qe, { className: F.chipChevron })
        ]
      }
    ),
    p && Ze(
      /* @__PURE__ */ t("div", { className: F.layer, children: /* @__PURE__ */ c(
        "div",
        {
          ref: M,
          id: d,
          role: "menu",
          "aria-orientation": "vertical",
          "aria-labelledby": u,
          tabIndex: -1,
          className: F.menu,
          "data-state": "open",
          "data-reduced": l || void 0,
          onKeyDown: j,
          children: [
            /* @__PURE__ */ t("div", { className: F.menuLabel, children: e }),
            /* @__PURE__ */ t("div", { role: "group", children: r.map((h, w) => /* @__PURE__ */ c(
              "div",
              {
                ref: (L) => {
                  S.current[w] = L;
                },
                role: "menuitemradio",
                "aria-checked": h.value === n,
                tabIndex: -1,
                className: F.menuItem,
                "data-state": h.value === n ? "checked" : "unchecked",
                "data-highlighted": v === w ? "" : void 0,
                onPointerMove: U(w),
                onPointerLeave: G,
                onFocus: () => y(w),
                onClick: () => k(w),
                children: [
                  /* @__PURE__ */ t("span", { className: F.menuIcon, "aria-hidden": "true", children: h.icon }),
                  /* @__PURE__ */ t("span", { className: F.menuText, children: h.label }),
                  h.value === n && /* @__PURE__ */ t("span", { className: F.menuCheck, "data-state": "checked", children: /* @__PURE__ */ t(tt, {}) })
                ]
              },
              h.value
            )) })
          ]
        }
      ) }),
      document.body
    )
  ] });
}
function Xs(e) {
  const n = ae(), [r, i] = $(!1), l = N(null), o = N(null), u = N(0);
  T(() => {
    r && o.current && l.current && ot(o.current, l.current, "top", "center", 8);
  }, [r]), K(() => () => clearTimeout(u.current), []);
  const d = () => {
    clearTimeout(u.current), i(!1);
  }, p = {
    "aria-describedby": r ? n : void 0,
    "data-state": r ? "delayed-open" : "closed",
    onPointerEnter: (v) => {
      v.pointerType !== "touch" && (l.current = v.currentTarget, clearTimeout(u.current), u.current = window.setTimeout(() => i(!0), 500));
    },
    onPointerLeave: d,
    onPointerDown: d,
    onFocus: (v) => {
      l.current = v.currentTarget, v.currentTarget.matches(":focus-visible") && i(!0);
    },
    onBlur: d,
    onKeyDown: (v) => v.key === "Escape" && d()
  }, _ = r ? Ze(
    /* @__PURE__ */ t("div", { className: F.layer, children: /* @__PURE__ */ t("div", { ref: o, id: n, role: "tooltip", className: F.tooltip, children: e }) }),
    document.body
  ) : null;
  return { props: p, node: _ };
}
const we = [
  { value: "all", label: "All", empty: ["No tasks yet", "Describe a task above. An agent works on it in the background and comes back with a branch to review."] },
  { value: "running", label: "Running", empty: ["Nothing running", "Started tasks show here while an agent works on them."] },
  { value: "review", label: "Ready for review", empty: ["Nothing to review", "Finished runs wait here until you open a pull request."] },
  { value: "merged", label: "Merged", empty: ["Nothing merged yet", "Pull requests from agent runs land here once they merge."] }
], se = (e) => e === "queued" || e === "setting-up" || e === "running";
function Ke(e, n) {
  return n === "running" ? se(e.status) : n === "review" ? e.status === "ready" : n === "merged" ? e.status === "merged" : !0;
}
const he = {
  queued: "Queued",
  "setting-up": "Setting up environment",
  running: "Running",
  ready: "Ready for review",
  merged: "Merged",
  failed: "Failed",
  cancelled: "Cancelled"
}, Zs = { done: "Done", active: "In progress", failed: "Failed", stopped: "Stopped" }, Qs = { added: "Added", modified: "Modified", deleted: "Deleted" };
function lt(e) {
  const n = Math.max(0, Math.floor(e));
  if (n < 60) return `${n}s`;
  const r = Math.floor(n / 3600), i = Math.floor(n % 3600 / 60), l = n % 60;
  return r ? i ? `${r}h ${i}m` : `${r}h` : l ? `${i}m ${l}s` : `${i}m`;
}
const xe = (e, n) => `${e} ${n}${e === 1 ? "" : "s"}`;
function Js(e) {
  const n = Math.max(0, Math.floor(e)), r = Math.floor(n / 3600), i = Math.floor(n % 3600 / 60), l = n % 60;
  return [r && xe(r, "hour"), i && xe(i, "minute"), (l || n === 0) && !r && xe(l, "second")].filter(Boolean).join(" ");
}
function ea(e) {
  return e.reduce((n, r) => ({ additions: n.additions + r.additions, deletions: n.deletions + r.deletions, files: n.files + 1 }), {
    additions: 0,
    deletions: 0,
    files: 0
  });
}
function ta({ additions: e, deletions: n }) {
  const r = e + n;
  return r ? Math.round(e / r * 100) : 100;
}
const na = /* @__PURE__ */ new Set(["a", "an", "the", "to", "of", "for", "in", "on", "at", "by", "and", "or", "with", "from", "into", "onto", "our", "my", "is", "be"]);
function sa(e) {
  return `agent/${e.toLowerCase().split(/[^a-z0-9]+/).filter((r) => r && !na.has(r)).slice(0, 4).join("-") || "task"}`;
}
function aa(e) {
  const n = e.lastIndexOf("/");
  return n < 0 ? { dir: "", base: e } : { dir: e.slice(0, n + 1), base: e.slice(n + 1) };
}
const ra = [
  { name: "pui/web", branches: ["main", "release/2026-10", "next"], defaultBranch: "main" },
  { name: "pui/api", branches: ["main", "staging"], defaultBranch: "main" },
  { name: "pui/billing", branches: ["main", "stripe-migration"], defaultBranch: "main" },
  { name: "pui/docs", branches: ["main"], defaultBranch: "main" }
], ia = [
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", short: "Opus 5.5", provider: "anthropic" },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", short: "Sonnet 5.5", provider: "anthropic" },
  { id: "claude-fable-5-1", name: "Claude Fable 5.1", short: "Fable 5.1", provider: "anthropic" },
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", short: "GPT-6.1 Sol", provider: "openai" },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", short: "Gemini 4 Argon", provider: "google" }
], z = (e, n) => ({ text: e, state: "done", seconds: n }), C = (e, n, r, i) => ({ path: e, change: n, additions: r, deletions: i });
function ca(e) {
  const n = (r, i) => ({ startedAt: e - r * 1e3, finishedAt: e - (r - i) * 1e3 });
  return [
    {
      id: "task-flaky-checkout",
      title: "Fix the flaky checkout test in CI",
      repo: "pui/web",
      branch: "fix/flaky-checkout-test",
      baseBranch: "main",
      model: "claude-opus-5-5",
      status: "running",
      startedAt: e - 112e3,
      step: "Reading src/checkout/payment.test.ts",
      steps: [
        z("Cloned pui/web at main", 4),
        z("Installed dependencies with pnpm", 38),
        z("Searched for waitForPayment", 2),
        z("Read src/checkout/payment.ts", 6),
        { text: "Reading src/checkout/payment.test.ts", state: "active" }
      ]
    },
    {
      id: "task-rate-limit",
      title: "Add rate limiting to the public API",
      repo: "pui/api",
      branch: "feat/api-rate-limit",
      baseBranch: "main",
      model: "claude-sonnet-5-5",
      status: "ready",
      ...n(1500, 400),
      steps: [
        z("Cloned pui/api at main", 3),
        z("Installed dependencies with pnpm", 41),
        z("Read src/server.ts and src/middleware", 9),
        z("Added a sliding window limiter keyed by API key", 132),
        z("Wrote 12 tests for limits and headers", 96),
        z("Ran pnpm test, 148 passed", 64),
        z("Ran pnpm lint and typecheck", 55)
      ],
      files: [
        C("src/middleware/rate-limit.ts", "added", 68, 0),
        C("src/middleware/rate-limit.test.ts", "added", 31, 0),
        C("src/server.ts", "modified", 6, 2),
        C("src/config/limits.ts", "added", 11, 0),
        C("src/routes/public/index.ts", "modified", 4, 9),
        C("src/lib/redis.ts", "modified", 3, 7),
        C("docs/api/rate-limits.md", "modified", 2, 0)
      ],
      checks: "passed"
    },
    {
      id: "task-zod-upgrade",
      title: "Upgrade zod to v4 and fix the schema types",
      repo: "pui/web",
      branch: "chore/zod-v4",
      baseBranch: "main",
      model: "gpt-6-1-sol",
      status: "ready",
      ...n(5400, 860),
      steps: [
        z("Cloned pui/web at main", 4),
        z("Installed dependencies with pnpm", 39),
        z("Bumped zod from 3.25 to 4.1", 12),
        z("Fixed 31 type errors across 19 schemas", 488),
        z("Ran pnpm test, 412 passed", 211),
        z("Ran pnpm typecheck", 106)
      ],
      files: [
        C("package.json", "modified", 1, 1),
        C("pnpm-lock.yaml", "modified", 18, 22),
        C("src/schemas/checkout.ts", "modified", 46, 51),
        C("src/schemas/account.ts", "modified", 38, 40),
        C("src/schemas/invoice.ts", "modified", 29, 33),
        C("src/lib/forms/resolver.ts", "modified", 22, 17),
        C("src/schemas/errors.ts", "added", 64, 0),
        C("src/schemas/legacy-messages.ts", "deleted", 0, 58)
      ],
      checks: "passed",
      pullRequest: { number: 479, state: "open" }
    },
    {
      id: "task-webhook-retry",
      title: "Retry failed webhook deliveries with backoff",
      repo: "pui/billing",
      branch: "feat/webhook-backoff",
      baseBranch: "main",
      model: "gemini-4-argon",
      status: "failed",
      ...n(9e3, 410),
      steps: [
        z("Cloned pui/billing at main", 3),
        z("Installed dependencies with pnpm", 44),
        z("Added exponential backoff to the delivery queue", 174),
        { text: "Ran pnpm test", state: "failed", seconds: 188, detail: "sender.test.ts: retries a 503 within 30 seconds timed out after 5000 ms" }
      ],
      files: [C("packages/webhooks/src/sender.ts", "modified", 52, 14), C("packages/webhooks/src/backoff.ts", "added", 27, 0)],
      error: "2 of 148 tests failed in packages/webhooks"
    },
    {
      id: "task-invoices-v1",
      title: "Remove the deprecated invoices v1 endpoint",
      repo: "pui/api",
      branch: "chore/remove-invoices-v1",
      baseBranch: "main",
      model: "claude-opus-5-5",
      status: "merged",
      ...n(86400, 540),
      steps: [
        z("Cloned pui/api at main", 3),
        z("Installed dependencies with pnpm", 40),
        z("Found 6 callers of /v1/invoices", 18),
        z("Removed the route, handlers and fixtures", 241),
        z("Ran pnpm test, 139 passed", 72)
      ],
      files: [
        C("src/routes/v1/invoices.ts", "deleted", 0, 318),
        C("src/routes/v1/invoices.test.ts", "deleted", 0, 204),
        C("src/routes/index.ts", "modified", 2, 9),
        C("test/fixtures/invoices-v1.json", "deleted", 0, 96),
        C("docs/api/changelog.md", "modified", 10, 0)
      ],
      checks: "passed",
      pullRequest: { number: 476, state: "merged" }
    }
  ];
}
const We = {
  steps: [
    { active: "Reading src/checkout/payment.test.ts", done: "Read src/checkout/payment.test.ts", ms: 1300, status: "running" },
    { active: "Replacing the fixed timeout with a polled assertion", done: "Replaced the fixed timeout with a polled assertion", ms: 1600, status: "running" },
    { active: "Running tests 20 times in a row", done: "Ran the checkout tests 20 times, all passed", ms: 1300, status: "running" },
    { active: "Running lint and typecheck", done: "Ran pnpm lint and typecheck", ms: 1700, status: "running" }
  ],
  files: [
    C("src/checkout/payment.test.ts", "modified", 14, 9),
    C("src/test/wait-for.ts", "added", 19, 0),
    C("vitest.config.ts", "modified", 1, 1)
  ],
  checks: "passed"
};
function je(e, n) {
  return {
    queuedMs: 1100,
    steps: [
      { active: `Cloning ${e}`, done: `Cloned ${e} at ${n}`, ms: 900, status: "setting-up" },
      { active: "Installing dependencies", done: "Installed dependencies with pnpm", ms: 1500, status: "setting-up" },
      { active: "Reading the repository layout", done: "Read the repository layout", ms: 1150, status: "running" },
      { active: "Reading src/billing/invoice.ts", done: "Read src/billing/invoice.ts", ms: 1550, status: "running" },
      { active: "Editing src/billing/invoice.ts", done: "Edited src/billing/invoice.ts", ms: 1250, status: "running" },
      { active: "Running tests", done: "Ran pnpm test, all passed", ms: 1600, status: "running" },
      { active: "Running lint and typecheck", done: "Ran pnpm lint and typecheck", ms: 1300, status: "running" }
    ],
    files: [C("src/billing/invoice.ts", "modified", 34, 11), C("src/billing/invoice.test.ts", "modified", 22, 3)],
    checks: "passed"
  };
}
const oa = 482, la = 1100, da = "_root_1a27e_1", ua = "_track_1a27e_18", ha = "_thumb_1a27e_38", pa = "_button_1a27e_51", ma = "_label_1a27e_90", Z = {
  root: da,
  track: ua,
  thumb: ha,
  button: pa,
  label: ma
}, Ye = 20;
function fa({ label: e, options: n, value: r, onValueChange: i, reduced: l, className: o }) {
  const u = ae(), d = N(null), p = N(null), _ = Math.max(0, n.findIndex((f) => f.value === r)), v = N(null), y = N({ selected: _, reduced: l });
  if (y.current = { selected: _, reduced: l }, !v.current) {
    const f = new $e(0, ze), g = new $e(0, ze), k = new at((B) => (f.step(B), g.step(B), x(), !(f.resting && g.resting)));
    v.current = { x: f, w: g, ticker: k, placed: !1 };
  }
  const x = () => {
    const f = p.current, g = v.current;
    f && (f.style.width = `${g.w.x}px`, f.style.transform = `translateX(${g.x.x}px)`);
  }, M = (f) => {
    const g = d.current?.querySelectorAll("button")[y.current.selected], k = v.current;
    if (g) {
      if (!f || y.current.reduced || !k.placed) {
        k.x.snap(g.offsetLeft), k.w.snap(g.offsetWidth), k.placed = !0, k.ticker.stop(), x();
        return;
      }
      k.x.target = g.offsetLeft, k.w.target = g.offsetWidth, k.ticker.kick();
    }
  }, S = () => {
    const f = d.current;
    if (!f) return;
    const g = f.scrollWidth - f.clientWidth;
    f.style.setProperty("--fade-start", `${f.scrollLeft > 1 ? Ye : 0}px`), f.style.setProperty("--fade-end", `${f.scrollLeft < g - 1 ? Ye : 0}px`);
  };
  T(() => {
    M(!0);
  }), T(() => {
    const f = d.current;
    if (!f) return;
    const g = new ResizeObserver(() => {
      M(!1), S();
    });
    g.observe(f);
    for (const k of f.querySelectorAll("button")) g.observe(k);
    return S(), () => {
      g.disconnect(), v.current?.ticker.stop();
    };
  }, []);
  const I = (f, g) => {
    i(n[f].value);
    const k = d.current?.querySelectorAll("button")[f];
    k && (g && k.focus(), k.scrollIntoView({ block: "nearest", inline: "nearest", behavior: l ? "auto" : "smooth" }));
  }, D = (f) => {
    const g = n.length, k = f.key === "ArrowRight" ? (_ + 1) % g : f.key === "ArrowLeft" ? (_ - 1 + g) % g : f.key === "Home" ? 0 : f.key === "End" ? g - 1 : -1;
    k < 0 || (f.preventDefault(), I(k, !0));
  };
  return /* @__PURE__ */ t("div", { className: o ? `${Z.root} ${o}` : Z.root, role: "group", "aria-label": e, children: /* @__PURE__ */ c("div", { ref: d, className: Z.track, onScroll: S, children: [
    /* @__PURE__ */ t("span", { ref: p, className: Z.thumb, "aria-hidden": "true" }),
    n.map((f, g) => /* @__PURE__ */ t(
      "button",
      {
        id: `${u}-${f.value}`,
        type: "button",
        className: Z.button,
        "data-value": f.value,
        "aria-pressed": g === _,
        tabIndex: g === _ ? 0 : -1,
        onClick: () => I(g, !1),
        onKeyDown: D,
        children: /* @__PURE__ */ t("span", { className: Z.label, children: f.label })
      },
      f.value
    ))
  ] }) });
}
const va = (e) => Math.max(1, Math.round(e / 1e3));
class _a {
  constructor(n) {
    this.update = n;
  }
  update;
  timers = /* @__PURE__ */ new Map();
  later(n, r, i) {
    clearTimeout(this.timers.get(n)), this.timers.set(
      n,
      window.setTimeout(() => {
        this.timers.delete(n), i();
      }, r)
    );
  }
  stop(n) {
    clearTimeout(this.timers.get(n)), this.timers.delete(n);
  }
  stopAll() {
    for (const n of this.timers.values()) clearTimeout(n);
    this.timers.clear();
  }
  /** Runs from queued when the script has a queue time, otherwise from its first step, already live. */
  run(n, r) {
    const { steps: i } = r, l = (u) => {
      const d = i[u + 1];
      this.update(n, (p) => {
        const _ = [...p.steps ?? []];
        return _[_.length - 1] = { text: i[u].done, state: "done", seconds: va(i[u].ms) }, d ? (_.push({ text: d.active, state: "active" }), { ...p, status: d.status, steps: _, step: d.status === "running" ? d.active : void 0 }) : { ...p, status: "ready", steps: _, step: void 0, finishedAt: Date.now(), files: r.files, checks: r.checks };
      }), d && this.later(n, d.ms, () => l(u + 1));
    }, o = () => {
      const u = i[0];
      this.update(n, (d) => ({ ...d, status: u.status, steps: [{ text: u.active, state: "active" }], step: u.status === "running" ? u.active : void 0 })), this.later(n, u.ms, () => l(0));
    };
    r.queuedMs === void 0 ? this.later(n, i[0].ms, () => l(0)) : this.later(n, r.queuedMs, o);
  }
}
function ga(e, n) {
  return se(e.status) ? "cancel" : e.status === "failed" || e.status === "cancelled" ? "retry" : n ? "pr" : "create";
}
const Ne = (e, n) => `${e} ${n}${e === 1 ? "" : "s"}`;
function ya({ files: e }) {
  const n = ea(e), r = ta(n);
  return /* @__PURE__ */ c("span", { className: a.diff, children: [
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      Ne(n.additions, "line"),
      " added, ",
      n.deletions,
      " removed,",
      " ",
      Ne(n.files, "file"),
      " changed"
    ] }),
    /* @__PURE__ */ c("span", { className: a.diffNumbers, "aria-hidden": "true", children: [
      /* @__PURE__ */ c("span", { className: a.add, children: [
        "+",
        n.additions
      ] }),
      /* @__PURE__ */ c("span", { className: a.del, children: [
        "−",
        n.deletions
      ] })
    ] }),
    /* @__PURE__ */ c("span", { className: a.diffBar, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: a.diffAdd, style: { flexGrow: r } }),
      /* @__PURE__ */ t("span", { className: a.diffDel, style: { flexGrow: 100 - r } })
    ] }),
    /* @__PURE__ */ t("span", { className: a.diffFiles, "aria-hidden": "true", children: Ne(n.files, "file") })
  ] });
}
function ba({ task: e }) {
  if (!e.checks) return null;
  const [n, r, i] = e.checks === "passed" ? ["success", /* @__PURE__ */ t(bs, {}, "i"), "Checks passed"] : e.checks === "failed" ? ["danger", /* @__PURE__ */ t(ws, {}, "i"), "Checks failed"] : ["quiet", /* @__PURE__ */ t(xs, {}, "i"), "Checks running"];
  return /* @__PURE__ */ c("span", { className: a.fact, "data-tone": n, children: [
    r,
    /* @__PURE__ */ t("span", { children: i })
  ] });
}
function wa({ task: e, reduced: n }) {
  const r = [...e.steps ?? []].reverse().find((l) => l.state === "active")?.text, i = e.status === "setting-up" ? e.step ?? he["setting-up"] : e.step ?? r ?? he.running;
  return /* @__PURE__ */ c("span", { className: a.status, "data-status": e.status, children: [
    /* @__PURE__ */ t(Te, { className: a.spin }),
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      he[e.status],
      ": "
    ] }),
    /* @__PURE__ */ t(
      ct,
      {
        k: i,
        reduced: n,
        rise: "live",
        className: a.live,
        itemClassName: `${a.liveText} ${a.shimmer}`,
        title: i,
        children: i
      }
    )
  ] });
}
const xa = {
  queued: () => /* @__PURE__ */ t(gs, {}),
  ready: () => /* @__PURE__ */ t(vs, {}),
  merged: () => /* @__PURE__ */ t(ys, {}),
  failed: () => /* @__PURE__ */ t(nt, {}),
  cancelled: () => /* @__PURE__ */ t(_s, {})
};
function Na({ task: e, reduced: n }) {
  if (e.status === "running" || e.status === "setting-up")
    return /* @__PURE__ */ t("span", { className: a.stateLine, children: /* @__PURE__ */ t(wa, { task: e, reduced: n }) });
  const r = e.files ?? [], i = e.status === "ready" || e.status === "merged";
  return /* @__PURE__ */ c("span", { className: a.stateLine, children: [
    /* @__PURE__ */ c("span", { className: a.status, "data-status": e.status, children: [
      xa[e.status](),
      /* @__PURE__ */ t("span", { children: he[e.status] })
    ] }),
    e.status === "queued" && /* @__PURE__ */ t("span", { className: a.quietFact, children: "Waiting for a runner" }),
    i && r.length > 0 && /* @__PURE__ */ t(ya, { files: r }),
    i && /* @__PURE__ */ t(ba, { task: e }),
    e.status === "failed" && e.error && /* @__PURE__ */ t("span", { className: a.reason, children: e.error })
  ] });
}
function ka(e, n) {
  const r = e.state ?? (n.status === "merged" ? "merged" : "open");
  return r === "merged" ? "" : ` ${r}`;
}
const Ca = {
  done: () => /* @__PURE__ */ t(tt, {}),
  active: () => /* @__PURE__ */ t(Te, { className: a.spin }),
  failed: () => /* @__PURE__ */ t(nt, {}),
  stopped: () => /* @__PURE__ */ t(et, {})
};
function za({
  step: e,
  appear: n,
  exiting: r,
  open: i,
  reduced: l,
  onExited: o
}) {
  const u = N(null);
  return T(() => {
    const d = u.current;
    !d || !n || l || !i || (d.style.height = "0px", d.style.opacity = "0", W(d, !0, { reduced: l }));
  }, []), T(() => {
    const d = u.current;
    !d || !r || (!i || l ? o() : W(d, !1, { reduced: l, onDone: o }));
  }, [r]), T(() => () => pe(u.current), []), /* @__PURE__ */ c(
    "li",
    {
      ref: u,
      className: a.step,
      "data-state": e.state,
      "aria-hidden": r || void 0,
      children: [
        /* @__PURE__ */ c("span", { className: a.stepRow, children: [
          /* @__PURE__ */ t("span", { className: a.stepIcon, children: Ca[e.state]() }),
          /* @__PURE__ */ c("span", { className: a.srOnly, children: [
            Zs[e.state],
            ": "
          ] }),
          /* @__PURE__ */ t("span", { className: a.stepText, children: e.text }),
          e.seconds !== void 0 && /* @__PURE__ */ t("span", { className: a.stepTime, children: lt(e.seconds) })
        ] }),
        e.detail && /* @__PURE__ */ t("span", { className: a.stepDetail, children: e.detail })
      ]
    }
  );
}
function $a({
  steps: e,
  open: n,
  reduced: r
}) {
  const i = de(
    () => e.map((d, p) => ({ ...d, key: `${p}-${d.state}` })),
    [e]
  ), [l, o] = rt(i, (d) => d.key), u = N(!1);
  return T(() => {
    u.current = !0;
  }, []), /* @__PURE__ */ t("ol", { className: a.steps, children: l.map((d) => /* @__PURE__ */ t(
    za,
    {
      step: d.item,
      appear: u.current,
      exiting: d.exiting,
      open: n,
      reduced: r,
      onExited: () => o(d.key)
    },
    d.key
  )) });
}
const Ma = {
  added: () => /* @__PURE__ */ t(zs, {}),
  modified: () => /* @__PURE__ */ t($s, {}),
  deleted: () => /* @__PURE__ */ t(Ms, {})
};
function Ta({ file: e }) {
  const { dir: n, base: r } = aa(e.path);
  return /* @__PURE__ */ c("li", { className: a.file, "data-change": e.change, children: [
    /* @__PURE__ */ t("span", { className: a.fileIcon, children: Ma[e.change]() }),
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      Qs[e.change],
      ": "
    ] }),
    /* @__PURE__ */ c("span", { className: a.path, title: e.path, children: [
      n && /* @__PURE__ */ t("span", { className: a.dir, children: n }),
      /* @__PURE__ */ t("span", { className: a.base, children: r })
    ] }),
    /* @__PURE__ */ c("span", { className: a.fileStat, children: [
      /* @__PURE__ */ c("span", { className: a.add, children: [
        "+",
        e.additions
      ] }),
      /* @__PURE__ */ c("span", { className: a.del, children: [
        "−",
        e.deletions
      ] })
    ] })
  ] });
}
function Ra(e) {
  const {
    task: n,
    model: r,
    now: i,
    detailsId: l,
    expanded: o,
    pullRequest: u,
    prPhase: d,
    enter: p,
    exiting: _,
    reduced: v
  } = e, y = N(null), x = N(null), M = Xs("Archive"), S = ga(n, u), I = se(n.status), D = ((I ? i : n.finishedAt ?? i) - n.startedAt) / 1e3, f = n.files ?? [], g = n.steps ?? [];
  T(() => {
    const h = y.current;
    if (!h || p === "none" || v || (h.style.height = "0px", h.style.opacity = "0", W(h, !0, { reduced: v, fadeMs: 200 }), p !== "fresh")) return;
    h.dataset.fresh = "";
    const w = setTimeout(() => delete h.dataset.fresh, 1800);
    return () => clearTimeout(w);
  }, []);
  const k = N(!1);
  T(() => {
    const h = y.current;
    h && (_ ? W(h, !1, { reduced: v, fadeMs: 200, onDone: e.onExited }) : k.current && W(h, !0, { reduced: v, fadeMs: 200 }), k.current = _);
  }, [_]);
  const B = N(!0);
  T(() => {
    const h = x.current;
    if (h) {
      if (B.current) {
        B.current = !1, o || (h.style.height = "0px", h.style.opacity = "0");
        return;
      }
      W(h, o, { reduced: v });
    }
  }, [o]), T(
    () => () => {
      pe(y.current), pe(x.current);
    },
    []
  );
  const j = /* @__PURE__ */ c(q, { children: [
    /* @__PURE__ */ t("span", { className: a.time, "aria-hidden": "true", children: lt(D) }),
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      ", ",
      I ? "running for" : "took",
      " ",
      Js(D)
    ] })
  ] }), U = /* @__PURE__ */ c(q, { children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: a.iconAction,
        "data-focus": "archive",
        "aria-label": `Archive ${n.title}`,
        onClick: e.onArchive,
        ...M.props,
        children: /* @__PURE__ */ t(ks, {})
      }
    ),
    M.node
  ] }), G = {
    cancel: () => /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: a.action,
        "data-focus": "cancel",
        "aria-label": `Cancel ${n.title}`,
        onClick: e.onCancel,
        children: [
          /* @__PURE__ */ t(et, {}),
          "Cancel"
        ]
      }
    ),
    retry: () => /* @__PURE__ */ c(q, { children: [
      /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: a.action,
          "data-focus": "retry",
          "aria-label": `Retry ${n.title}`,
          onClick: e.onRetry,
          children: [
            /* @__PURE__ */ t(Ve, {}),
            "Retry"
          ]
        }
      ),
      U
    ] }),
    create: () => /* @__PURE__ */ c(q, { children: [
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: a.primary,
          "data-focus": "create",
          "aria-busy": d === "creating" || void 0,
          "aria-disabled": d === "creating" || void 0,
          onClick: () => d !== "creating" && e.onCreatePullRequest(),
          children: /* @__PURE__ */ t(Me, { k: d, reduced: v, children: /* @__PURE__ */ t("span", { className: a.primaryLabel, children: d === "creating" ? /* @__PURE__ */ c(q, { children: [
            /* @__PURE__ */ t(Te, { className: a.spin }),
            "Creating pull request"
          ] }) : d === "error" ? /* @__PURE__ */ c(q, { children: [
            /* @__PURE__ */ t(Ve, {}),
            "Try again"
          ] }) : /* @__PURE__ */ c(q, { children: [
            /* @__PURE__ */ t(Ns, {}),
            "Create pull request"
          ] }) }) })
        }
      ),
      U
    ] }),
    pr: () => {
      const h = u, w = /* @__PURE__ */ c(q, { children: [
        /* @__PURE__ */ t(Ce, {}),
        "PR #",
        h.number,
        ka(h, n)
      ] });
      return /* @__PURE__ */ c(q, { children: [
        h.url ? /* @__PURE__ */ t(
          "a",
          {
            className: a.prChip,
            href: h.url,
            target: "_blank",
            rel: "noreferrer",
            "data-focus": "pr",
            children: w
          }
        ) : /* @__PURE__ */ t("span", { className: a.prChip, children: w }),
        U
      ] });
    }
  };
  return /* @__PURE__ */ c(
    "li",
    {
      ref: y,
      className: a.card,
      "data-task-id": n.id,
      "data-status": n.status,
      "data-open": o || void 0,
      "data-exiting": _ || void 0,
      inert: _ || void 0,
      children: [
        /* @__PURE__ */ c("div", { className: a.summary, children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: a.toggle,
              "data-focus": "toggle",
              "aria-expanded": o,
              "aria-controls": l,
              onClick: e.onToggle,
              children: [
                /* @__PURE__ */ c("span", { className: a.titleRow, children: [
                  /* @__PURE__ */ t("span", { className: a.title, children: n.title }),
                  j,
                  /* @__PURE__ */ t(Qe, { className: a.chevron })
                ] }),
                /* @__PURE__ */ c("span", { className: a.meta, children: [
                  /* @__PURE__ */ c("span", { className: a.metaItem, children: [
                    /* @__PURE__ */ t(Ce, {}),
                    /* @__PURE__ */ t("span", { className: a.metaText, children: n.repo })
                  ] }),
                  /* @__PURE__ */ c("span", { className: `${a.metaItem} ${a.metaBranch}`, children: [
                    /* @__PURE__ */ t(Je, { className: a.lucideMark }),
                    /* @__PURE__ */ t("span", { className: a.metaText, children: n.branch })
                  ] }),
                  r && /* @__PURE__ */ c("span", { className: a.metaItem, children: [
                    /* @__PURE__ */ t(st, { provider: r.provider }),
                    /* @__PURE__ */ t("span", { className: a.metaText, children: r.short })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ c(
            "div",
            {
              className: a.stateRow,
              "data-actions": S === "cancel" ? "compact" : "wide",
              children: [
                /* @__PURE__ */ t(ct, { k: n.status, reduced: v, className: a.stateFade, children: /* @__PURE__ */ t(Na, { task: n, reduced: v }) }),
                /* @__PURE__ */ t(
                  Me,
                  {
                    k: S,
                    reduced: v,
                    align: "end",
                    className: a.actionsSwap,
                    children: /* @__PURE__ */ t("span", { className: a.actions, children: G[S]() })
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: x,
            id: l,
            className: a.clip,
            inert: !o || void 0,
            children: /* @__PURE__ */ c(
              "div",
              {
                className: a.details,
                "data-files": f.length > 0 || void 0,
                children: [
                  /* @__PURE__ */ c(
                    "section",
                    {
                      className: a.section,
                      "aria-labelledby": `${l}-steps`,
                      children: [
                        /* @__PURE__ */ t("span", { id: `${l}-steps`, className: a.sectionTitle, children: "Steps" }),
                        g.length ? /* @__PURE__ */ t($a, { steps: g, open: o, reduced: v }) : /* @__PURE__ */ t("p", { className: a.quiet, children: "Waiting for a runner" })
                      ]
                    }
                  ),
                  f.length > 0 && /* @__PURE__ */ c(
                    "section",
                    {
                      className: a.section,
                      "aria-labelledby": `${l}-files`,
                      children: [
                        /* @__PURE__ */ c("span", { id: `${l}-files`, className: a.sectionTitle, children: [
                          "Changed files",
                          /* @__PURE__ */ t("span", { className: a.sectionCount, children: f.length })
                        ] }),
                        /* @__PURE__ */ t("ul", { className: a.files, children: f.map((h) => /* @__PURE__ */ t(Ta, { file: h }, h.path)) })
                      ]
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}
const Xe = "The agent run is simulated in this preview.", Sa = 6e3, ke = "task-flaky-checkout", Ia = 112e3;
function Aa({ task: e, reduced: n, onUndo: r }) {
  const [i, l] = $(e);
  e && e !== i && l(e);
  const o = N(null), u = !!e;
  return T(() => {
    const d = o.current;
    d && (u && d.dataset.state !== "open" && (d.style.height = "0px", d.style.opacity = "0"), d.dataset.state = u ? "open" : "closed", W(d, u, { reduced: n, onDone: u ? void 0 : () => l(null) }));
  }, [u, !!i]), T(() => () => pe(o.current), []), i ? /* @__PURE__ */ t("div", { ref: o, className: a.clip, inert: !u || void 0, children: /* @__PURE__ */ c("div", { className: a.undo, children: [
    /* @__PURE__ */ c("span", { className: a.undoText, children: [
      "Archived ",
      /* @__PURE__ */ t("span", { className: a.undoTitle, children: i.title })
    ] }),
    /* @__PURE__ */ c("button", { type: "button", className: a.action, onClick: () => r(i), children: [
      /* @__PURE__ */ t(Cs, {}),
      "Undo"
    ] })
  ] }) }) : null;
}
function Fa({
  tasks: e,
  repositories: n = ra,
  models: r = ia,
  onStart: i,
  onCreatePullRequest: l,
  onCancel: o,
  onRetry: u,
  onArchive: d,
  defaultFilter: p = "all",
  className: _
}) {
  const v = ae(), y = Ls(), x = e === void 0, [M, S] = $(() => x ? ca(Date.now()) : []), I = e ?? M, [D, f] = $(p), [g, k] = $(() => /* @__PURE__ */ new Set()), [B, j] = $(() => /* @__PURE__ */ new Set()), [U, G] = $(null), [h, w] = $({}), [L, H] = $({}), [Y, E] = $(""), [Q, J] = $(""), [O, me] = $(n[0]?.name ?? ""), [ee, Ie] = $(n[0]?.defaultBranch ?? ""), [fe, dt] = $(r[0]?.id ?? ""), [ve, _e] = $(!1), [te, ge] = $(null), Ae = N(null), ye = N(null), V = N(null), ut = N(oa), re = (s, m) => S((b) => b.map((A) => A.id === s ? m(A) : A)), X = N(null);
  X.current ??= new _a(re);
  const De = N(M);
  De.current = M, K(() => {
    const s = X.current, m = De.current.find((b) => b.id === ke);
    if (x && m?.status === "running" && m.steps?.at(-1)?.text === We.steps[0].active) {
      const b = Date.now() - Ia;
      S((A) => A.map((P) => P.id === ke && P.status === "running" ? { ...P, startedAt: b } : P)), s.run(ke, We);
    }
    return () => s.stopAll();
  }, [x]);
  const Le = I.some((s) => se(s.status)), [ht, Ee] = $(() => Date.now());
  K(() => {
    if (!Le) return;
    Ee(Date.now());
    const s = setInterval(() => Ee(Date.now()), 1e3);
    return () => clearInterval(s);
  }, [Le]);
  const Fe = N(new Map(I.map((s) => [s.id, s.status])));
  K(() => {
    for (const s of I) {
      const m = Fe.current.get(s.id);
      !m || m === s.status || !se(m) || (s.status === "ready" && E(`${s.title} is ready for review.`), s.status === "failed" && E(`${s.title} failed.`));
    }
    Fe.current = new Map(I.map((s) => [s.id, s.status]));
  }, [I]), K(() => {
    if (!U) return;
    const s = setTimeout(() => G(null), Sa);
    return () => clearTimeout(s);
  }, [U]), T(() => {
    const s = V.current;
    if (!s) return;
    if (s === "composer") {
      ye.current?.focus(), V.current = null;
      return;
    }
    const m = Ae.current?.querySelector(
      `li[data-task-id="${CSS.escape(s.id)}"]:not([data-exiting]) [data-focus="${s.target}"]:not([inert] *)`
    );
    m && (m.focus(), V.current = null);
  });
  const ie = de(() => I.filter((s) => !B.has(s.id)), [I, B]), ne = de(() => ie.filter((s) => Ke(s, D)), [ie, D]), pt = de(() => Object.fromEntries(we.map((s) => [s.value, ie.filter((m) => Ke(m, s.value)).length])), [ie]), [mt, ft] = rt(ne, (s) => s.id), ce = N(null), vt = (s) => ce.current ? ce.current.has(s) ? "grow" : "fresh" : "none";
  T(() => {
    ce.current ??= /* @__PURE__ */ new Set();
    for (const s of I) ce.current.add(s.id);
  });
  const _t = (s) => r.find((m) => m.id === s), qe = (s) => n.find((m) => m.name === s)?.defaultBranch ?? "main", Be = async () => {
    const s = Q.trim();
    if (!s || ve) return;
    const m = { prompt: s, repo: O, branch: ee, model: fe };
    if (i) {
      _e(!0);
      try {
        await i(m);
      } catch (A) {
        _e(!1), ge(A instanceof Error && A.message ? A.message : "The task could not start. Try again.");
        return;
      }
      _e(!1);
    }
    if (J(""), ge(null), !x) {
      E(`Started ${s} on ${O}.`);
      return;
    }
    const b = { id: `task-${Date.now().toString(36)}`, title: s, repo: O, branch: sa(s), baseBranch: ee, model: fe, status: "queued", startedAt: Date.now() };
    S((A) => [b, ...A]), X.current.run(b.id, je(O, ee)), E(`Started ${s} on ${O}. ${Xe}`);
  }, gt = (s) => {
    s.preventDefault(), Be();
  }, yt = (s) => {
    s.key === "Enter" && (s.metaKey || s.ctrlKey) && (s.preventDefault(), Be());
  };
  T(() => {
    const s = ye.current;
    s && (s.style.height = "auto", s.style.height = `${s.scrollHeight + (s.offsetHeight - s.clientHeight)}px`);
  }, [Q]);
  const bt = (s) => {
    H((b) => ({ ...b, [s.id]: "creating" }));
    const m = (b, A) => {
      x ? re(s.id, (P) => ({ ...P, pullRequest: b })) : w((P) => ({ ...P, [s.id]: b })), H((P) => ({ ...P, [s.id]: "idle" })), E(`Opened pull request #${b.number} for ${s.title}.${A ? " Simulated in this preview." : ""}`), V.current = { id: s.id, target: "toggle" };
    };
    if (!l) {
      X.current.later(`pr:${s.id}`, la, () => m({ number: ut.current++, state: "open" }, !0));
      return;
    }
    Promise.resolve().then(() => l(s)).then(
      (b) => m(b, !1),
      () => {
        H((b) => ({ ...b, [s.id]: "error" })), E(`The pull request for ${s.title} could not be opened.`);
      }
    );
  }, wt = (s) => {
    o?.(s), x && (X.current.stop(s.id), re(s.id, (m) => ({
      ...m,
      status: "cancelled",
      finishedAt: Date.now(),
      step: void 0,
      steps: m.steps?.map((b) => b.state === "active" ? { ...b, state: "stopped" } : b)
    }))), E(`Cancelled ${s.title}.`), V.current = { id: s.id, target: "retry" };
  }, xt = (s) => {
    u?.(s), w(({ [s.id]: m, ...b }) => b), H(({ [s.id]: m, ...b }) => b), x && (re(s.id, (m) => ({
      ...m,
      status: "queued",
      startedAt: Date.now(),
      finishedAt: void 0,
      step: void 0,
      steps: void 0,
      files: void 0,
      checks: void 0,
      error: void 0,
      pullRequest: void 0
    })), X.current.run(s.id, je(s.repo, s.baseBranch ?? qe(s.repo)))), E(`Retrying ${s.title}.${x ? ` ${Xe}` : ""}`), V.current = { id: s.id, target: "cancel" };
  }, Nt = (s) => {
    d?.(s);
    const m = ne.findIndex((A) => A.id === s.id), b = ne[m + 1] ?? ne[m - 1];
    V.current = b ? { id: b.id, target: "toggle" } : "composer", j((A) => new Set(A).add(s.id)), G(s), E(`Archived ${s.title}.`);
  }, kt = (s) => {
    j((m) => {
      const b = new Set(m);
      return b.delete(s.id), b;
    }), G(null), E(`Restored ${s.title}.`), V.current = { id: s.id, target: "toggle" };
  }, Ct = (s) => k((m) => {
    const b = new Set(m);
    return b.delete(s) || b.add(s), b;
  }), zt = we.map((s) => ({
    value: s.value,
    label: /* @__PURE__ */ c(q, { children: [
      s.label,
      /* @__PURE__ */ t(Fs, { value: pt[s.value], reduced: y })
    ] })
  })), $t = n.map((s) => ({ value: s.name, label: s.name, icon: /* @__PURE__ */ t(Ce, {}) })), Mt = (n.find((s) => s.name === O)?.branches ?? [ee]).map((s) => ({ value: s, label: s, icon: /* @__PURE__ */ t(Je, { className: a.lucideMark }) })), Tt = r.map((s) => ({ value: s.id, label: s.short, icon: /* @__PURE__ */ t(st, { provider: s.provider }) })), Oe = we.find((s) => s.value === D).empty, Pe = `${v}-prompt`, Ue = `${v}-error`;
  return /* @__PURE__ */ t("div", { ref: Ae, className: _ ? `${a.root} ${_}` : a.root, "data-agent-tasks": "", children: /* @__PURE__ */ c("div", { className: a.panel, children: [
    /* @__PURE__ */ c("form", { className: a.composer, "aria-label": "New task", onSubmit: gt, children: [
      /* @__PURE__ */ c("div", { className: a.field, children: [
        /* @__PURE__ */ t("label", { className: a.srOnly, htmlFor: Pe, children: "Describe a task" }),
        /* @__PURE__ */ t(
          "textarea",
          {
            ref: ye,
            id: Pe,
            className: a.textarea,
            rows: 2,
            placeholder: "Describe a task",
            value: Q,
            "aria-invalid": te ? !0 : void 0,
            "aria-describedby": te ? Ue : void 0,
            onChange: (s) => {
              J(s.target.value), te && ge(null);
            },
            onKeyDown: yt
          }
        ),
        /* @__PURE__ */ c("div", { className: a.bar, children: [
          /* @__PURE__ */ c("div", { className: a.pickers, children: [
            /* @__PURE__ */ t(
              be,
              {
                label: "Repository",
                value: O,
                options: $t,
                reduced: y,
                onValueChange: (s) => {
                  me(s), Ie(qe(s));
                }
              }
            ),
            /* @__PURE__ */ t(be, { label: "Branch", value: ee, options: Mt, reduced: y, onValueChange: Ie }),
            /* @__PURE__ */ t(be, { label: "Model", value: fe, options: Tt, reduced: y, onValueChange: dt })
          ] }),
          /* @__PURE__ */ c("div", { className: a.submit, children: [
            /* @__PURE__ */ c("kbd", { "aria-hidden": "true", className: a.hint, children: [
              /* @__PURE__ */ t("kbd", { className: a.key, children: "⌘" }),
              /* @__PURE__ */ t("kbd", { className: a.key, children: "↵" })
            ] }),
            /* @__PURE__ */ c("button", { type: "submit", className: a.start, disabled: !Q.trim() || ve, "aria-busy": ve || void 0, children: [
              /* @__PURE__ */ t("span", { className: a.startText, children: "Start" }),
              /* @__PURE__ */ t(fs, { className: a.startIcon })
            ] })
          ] })
        ] })
      ] }),
      te && /* @__PURE__ */ t("p", { id: Ue, className: a.error, role: "alert", children: te })
    ] }),
    /* @__PURE__ */ t("div", { className: a.toolbar, children: /* @__PURE__ */ t(fa, { label: "Filter tasks", options: zt, value: D, onValueChange: f, reduced: y, className: a.filters }) }),
    /* @__PURE__ */ c("ul", { className: a.list, "aria-label": "Tasks", children: [
      mt.map(({ key: s, item: m, exiting: b }) => /* @__PURE__ */ t(
        Ra,
        {
          task: m,
          model: _t(m.model),
          now: ht,
          detailsId: `${v}-${m.id}-details`,
          expanded: g.has(m.id),
          pullRequest: m.pullRequest ?? h[m.id],
          prPhase: L[m.id] ?? "idle",
          enter: vt(m.id),
          exiting: b,
          reduced: y,
          onToggle: () => Ct(m.id),
          onCreatePullRequest: () => bt(m),
          onCancel: () => wt(m),
          onRetry: () => xt(m),
          onArchive: () => Nt(m),
          onExited: () => ft(s)
        },
        s
      )),
      ne.length === 0 && /* @__PURE__ */ c("li", { className: a.empty, children: [
        /* @__PURE__ */ t("span", { className: a.emptyTitle, children: Oe[0] }),
        /* @__PURE__ */ t("span", { className: a.emptyBody, children: Oe[1] })
      ] }, `empty-${D}`)
    ] }),
    /* @__PURE__ */ t(Aa, { task: U, reduced: y, onUndo: kt }),
    /* @__PURE__ */ t("p", { className: a.srOnly, role: "status", "aria-live": "polite", children: Y })
  ] }) });
}
export {
  Fa as AgentTasks,
  ia as sampleModels,
  ra as sampleRepositories
};
