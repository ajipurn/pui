import "./agent-tasks.css";
import { jsx as t, jsxs as s, Fragment as S } from "react/jsx-runtime";
import { useId as Ce, useState as v, useCallback as it, useRef as g, useLayoutEffect as y, useMemo as le, useEffect as ae } from "react";
import { IconButton as st, Button as L } from "./button.js";
import { DropdownMenu as rt } from "./dropdown-menu.js";
import { u as ct } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as lt } from "./segmented-control.js";
import { S as ot, T as dt } from "./chunks/spring-D7E6BJgv.js";
import { Tooltip as ut } from "./tooltip.js";
import { S as Me } from "./chunks/swap-BqmEHyVP.js";
const ht = "_root_1kwi4_1", pt = "_panel_1kwi4_44", mt = "_srOnly_1kwi4_56", ft = "_mark_1kwi4_69", _t = "_claude_1kwi4_74", wt = "_composer_1kwi4_79", gt = "_field_1kwi4_83", yt = "_textarea_1kwi4_91", vt = "_bar_1kwi4_121", kt = "_pickers_1kwi4_128", Nt = "_lucideMark_1kwi4_138", xt = "_optionMark_1kwi4_144", bt = "_chip_1kwi4_152", Ct = "_chipValue_1kwi4_195", Mt = "_chipText_1kwi4_208", $t = "_chipChevron_1kwi4_215", Tt = "_submit_1kwi4_223", St = "_hint_1kwi4_230", It = "_key_1kwi4_243", Rt = "_startIcon_1kwi4_260", Ot = "_error_1kwi4_267", Ft = "_toolbar_1kwi4_275", At = "_filters_1kwi4_282", Dt = "_count_1kwi4_286", Bt = "_countClip_1kwi4_293", qt = "_list_1kwi4_305", Lt = "_card_1kwi4_312", Pt = "_chevron_1kwi4_350", Et = "_summary_1kwi4_373", Vt = "_toggle_1kwi4_378", zt = "_titleRow_1kwi4_410", Ut = "_title_1kwi4_410", Gt = "_time_1kwi4_430", Ht = "_meta_1kwi4_454", Kt = "_metaItem_1kwi4_466", jt = "_metaText_1kwi4_484", Wt = "_stateRow_1kwi4_490", Yt = "_fade_1kwi4_499", Xt = "_fadeItem_1kwi4_504", Zt = "_stateFade_1kwi4_511", Qt = "_swapItem_1kwi4_520", Jt = "_stateLine_1kwi4_545", en = "_status_1kwi4_553", tn = "_spin_1kwi4_583", nn = "_live_1kwi4_593", an = "_liveText_1kwi4_597", sn = "_shimmer_1kwi4_604", rn = "_quietFact_1kwi4_641", cn = "_reason_1kwi4_647", ln = "_diff_1kwi4_653", on = "_diffNumbers_1kwi4_663", dn = "_add_1kwi4_668", un = "_del_1kwi4_672", hn = "_diffBar_1kwi4_676", pn = "_diffAdd_1kwi4_685", mn = "_diffDel_1kwi4_686", fn = "_diffFiles_1kwi4_699", _n = "_fact_1kwi4_703", wn = "_swap_1kwi4_520", gn = "_actionsSwap_1kwi4_761", yn = "_actions_1kwi4_761", vn = "_cardButton_1kwi4_772", kn = "_prChip_1kwi4_778", Nn = "_clip_1kwi4_817", xn = "_details_1kwi4_821", bn = "_section_1kwi4_829", Cn = "_sectionTitle_1kwi4_835", Mn = "_sectionCount_1kwi4_846", $n = "_quiet_1kwi4_641", Tn = "_steps_1kwi4_859", Sn = "_files_1kwi4_860", In = "_step_1kwi4_859", Rn = "_stepRow_1kwi4_871", On = "_file_1kwi4_860", Fn = "_stepIcon_1kwi4_886", An = "_fileIcon_1kwi4_887", Dn = "_stepText_1kwi4_910", Bn = "_stepTime_1kwi4_920", qn = "_stepDetail_1kwi4_925", Ln = "_path_1kwi4_944", Pn = "_dir_1kwi4_953", En = "_base_1kwi4_961", Vn = "_fileStat_1kwi4_968", zn = "_empty_1kwi4_978", Un = "_emptyTitle_1kwi4_987", Gn = "_emptyBody_1kwi4_993", Hn = "_undo_1kwi4_999", Kn = "_undoText_1kwi4_1009", jn = "_undoTitle_1kwi4_1019", Wn = "_start_1kwi4_260", Yn = "_startText_1kwi4_1066", n = {
  root: ht,
  panel: pt,
  srOnly: mt,
  mark: ft,
  claude: _t,
  composer: wt,
  field: gt,
  textarea: yt,
  bar: vt,
  pickers: kt,
  lucideMark: Nt,
  optionMark: xt,
  chip: bt,
  chipValue: Ct,
  chipText: Mt,
  chipChevron: $t,
  submit: Tt,
  hint: St,
  key: It,
  startIcon: Rt,
  error: Ot,
  toolbar: Ft,
  filters: At,
  count: Dt,
  countClip: Bt,
  list: qt,
  card: Lt,
  chevron: Pt,
  summary: Et,
  toggle: Vt,
  titleRow: zt,
  title: Ut,
  time: Gt,
  meta: Ht,
  metaItem: Kt,
  metaText: jt,
  stateRow: Wt,
  fade: Yt,
  fadeItem: Xt,
  stateFade: Zt,
  swapItem: Qt,
  stateLine: Jt,
  status: en,
  spin: tn,
  live: nn,
  liveText: an,
  shimmer: sn,
  quietFact: rn,
  reason: cn,
  diff: ln,
  diffNumbers: on,
  add: dn,
  del: un,
  diffBar: hn,
  diffAdd: pn,
  diffDel: mn,
  diffFiles: fn,
  fact: _n,
  swap: wn,
  actionsSwap: gn,
  actions: yn,
  cardButton: vn,
  prChip: kn,
  clip: Nn,
  details: xn,
  section: bn,
  sectionTitle: Cn,
  sectionCount: Mn,
  quiet: $n,
  steps: Tn,
  files: Sn,
  step: In,
  stepRow: Rn,
  file: On,
  stepIcon: Fn,
  fileIcon: An,
  stepText: Dn,
  stepTime: Bn,
  stepDetail: qn,
  path: Ln,
  dir: Pn,
  base: En,
  fileStat: Vn,
  empty: zn,
  emptyTitle: Un,
  emptyBody: Gn,
  undo: Hn,
  undoText: Kn,
  undoTitle: jn,
  start: Wn,
  startText: Yn
};
function f({ name: e, className: i, children: r }) {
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
      className: i ? `lucide lucide-${e} ${i}` : `lucide lucide-${e}`,
      "aria-hidden": "true",
      children: r
    }
  );
}
const $e = (e) => /* @__PURE__ */ t(f, { name: "chevron-down", ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), Te = (e) => /* @__PURE__ */ s(f, { name: "git-branch", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M15 6a9 9 0 0 0-9 9V3" }),
  /* @__PURE__ */ t("circle", { cx: "18", cy: "6", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "18", r: "3" })
] }), Xn = (e) => /* @__PURE__ */ s(f, { name: "arrow-up", ...e, children: [
  /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ t("path", { d: "M12 19V5" })
] }), Se = (e) => /* @__PURE__ */ t(f, { name: "loader-circle", ...e, children: /* @__PURE__ */ t("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Ie = (e) => /* @__PURE__ */ t(f, { name: "square", ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Zn = (e) => /* @__PURE__ */ t(f, { name: "check", ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), Qn = (e) => /* @__PURE__ */ s(f, { name: "circle-check", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Re = (e) => /* @__PURE__ */ s(f, { name: "circle-x", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m15 9-6 6" }),
  /* @__PURE__ */ t("path", { d: "m9 9 6 6" })
] }), Jn = (e) => /* @__PURE__ */ s(f, { name: "circle-slash", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "9", x2: "15", y1: "15", y2: "9" })
] }), ea = (e) => /* @__PURE__ */ s(f, { name: "clock-3", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "M12 6v6h4.5" })
] }), ta = (e) => /* @__PURE__ */ s(f, { name: "git-merge", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "18", cy: "18", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M6 21V9a9 9 0 0 0 9 9" })
] }), na = (e) => /* @__PURE__ */ s(f, { name: "shield-check", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m9 12 2 2 4-4" })
] }), aa = (e) => /* @__PURE__ */ s(f, { name: "shield-x", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m14.5 9.5-5 5" }),
  /* @__PURE__ */ t("path", { d: "m9.5 9.5 5 5" })
] }), ia = (e) => /* @__PURE__ */ t(f, { name: "shield", ...e, children: /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }) }), sa = (e) => /* @__PURE__ */ s(f, { name: "git-pull-request-arrow", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M5 9v12" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" })
] }), ra = (e) => /* @__PURE__ */ s(f, { name: "archive", ...e, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ t("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ t("path", { d: "M10 12h4" })
] }), xe = (e) => /* @__PURE__ */ s(f, { name: "rotate-ccw", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), ca = (e) => /* @__PURE__ */ s(f, { name: "undo-2", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M9 14 4 9l5-5" }),
  /* @__PURE__ */ t("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
] }), de = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", la = (e) => /* @__PURE__ */ s(f, { name: "file-plus", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" }),
  /* @__PURE__ */ t("path", { d: "M12 18v-6" })
] }), oa = (e) => /* @__PURE__ */ s(f, { name: "file-diff", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M9 10h6" }),
  /* @__PURE__ */ t("path", { d: "M12 13V7" }),
  /* @__PURE__ */ t("path", { d: "M9 17h6" })
] }), da = (e) => /* @__PURE__ */ s(f, { name: "file-minus", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" })
] });
function oe({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "GitHub", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) });
}
function ua({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: `${n.mark} ${n.claude}${e ? ` ${e}` : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function ha({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
const j = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function pa({ className: e }) {
  const i = Ce();
  return /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t("path", { d: j, fill: "#3186FF" }),
    /* @__PURE__ */ t("path", { d: j, fill: `url(#${i}-0)` }),
    /* @__PURE__ */ t("path", { d: j, fill: `url(#${i}-1)` }),
    /* @__PURE__ */ t("path", { d: j, fill: `url(#${i}-2)` }),
    /* @__PURE__ */ s("defs", { children: [
      /* @__PURE__ */ s("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${i}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ s("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${i}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ s("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${i}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ t("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function Oe({ provider: e, className: i }) {
  return e === "anthropic" ? /* @__PURE__ */ t(ua, { className: i }) : e === "openai" ? /* @__PURE__ */ t(ha, { className: i }) : /* @__PURE__ */ t(pa, { className: i });
}
const ie = [
  { value: "all", label: "All", empty: ["No tasks yet", "Describe a task above. An agent works on it in the background and comes back with a branch to review."] },
  { value: "running", label: "Running", empty: ["Nothing running", "Started tasks show here while an agent works on them."] },
  { value: "review", label: "Ready for review", empty: ["Nothing to review", "Finished runs wait here until you open a pull request."] },
  { value: "merged", label: "Merged", empty: ["Nothing merged yet", "Pull requests from agent runs land here once they merge."] }
], P = (e) => e === "queued" || e === "setting-up" || e === "running";
function be(e, i) {
  return i === "running" ? P(e.status) : i === "review" ? e.status === "ready" : i === "merged" ? e.status === "merged" : !0;
}
const W = {
  queued: "Queued",
  "setting-up": "Setting up environment",
  running: "Running",
  ready: "Ready for review",
  merged: "Merged",
  failed: "Failed",
  cancelled: "Cancelled"
}, ma = { done: "Done", active: "In progress", failed: "Failed", stopped: "Stopped" }, fa = { added: "Added", modified: "Modified", deleted: "Deleted" };
function Fe(e) {
  const i = Math.max(0, Math.floor(e));
  if (i < 60) return `${i}s`;
  const r = Math.floor(i / 3600), l = Math.floor(i % 3600 / 60), o = i % 60;
  return r ? l ? `${r}h ${l}m` : `${r}h` : o ? `${l}m ${o}s` : `${l}m`;
}
const se = (e, i) => `${e} ${i}${e === 1 ? "" : "s"}`;
function _a(e) {
  const i = Math.max(0, Math.floor(e)), r = Math.floor(i / 3600), l = Math.floor(i % 3600 / 60), o = i % 60;
  return [r && se(r, "hour"), l && se(l, "minute"), (o || i === 0) && !r && se(o, "second")].filter(Boolean).join(" ");
}
function wa(e) {
  return e.reduce((i, r) => ({ additions: i.additions + r.additions, deletions: i.deletions + r.deletions, files: i.files + 1 }), {
    additions: 0,
    deletions: 0,
    files: 0
  });
}
function ga({ additions: e, deletions: i }) {
  const r = e + i;
  return r ? Math.round(e / r * 100) : 100;
}
function ya(e) {
  const i = e.lastIndexOf("/");
  return i < 0 ? { dir: "", base: e } : { dir: e.slice(0, i + 1), base: e.slice(i + 1) };
}
const va = 16, ka = 24, Na = 25;
function Ae(e, i, r, l, o) {
  const c = new ot(e, { omega: r, eps: Math.max(0.01, Math.abs(i - e) * 5e-4) });
  c.target = i;
  const d = new dt((u) => (c.step(u), l(c.x), c.resting ? (o?.(), !1) : !0));
  return l(e), d.kick(), () => d.stop();
}
function xa(e) {
  if (e <= 0) return 0;
  if (e >= 1) return 1;
  const i = (c) => 3 * 0.22 * c * (1 - c) ** 2 + 3 * 0.36 * c * c * (1 - c) + c ** 3, r = (c) => 3 * c * (1 - c) ** 2 + 3 * c * c * (1 - c) + c ** 3;
  let l = 0, o = 1;
  for (let c = 0; c < 20; c++) {
    const d = (l + o) / 2;
    i(d) < e ? l = d : o = d;
  }
  return r((l + o) / 2);
}
const Y = /* @__PURE__ */ new WeakMap();
function I(e, i, { reduced: r, fadeMs: l, onDone: o }) {
  Y.get(e)?.();
  const c = () => {
    e.style.height = i ? "" : "0px", e.style.opacity = i ? "" : "0", Y.delete(e), o?.();
  };
  if (r) {
    c();
    return;
  }
  const d = e.getBoundingClientRect().height, u = Number(getComputedStyle(e).opacity), p = i ? e.scrollHeight : 0, _ = i ? 1 : 0, N = performance.now(), $ = Math.abs(p - d) || 1, b = Ae(
    d,
    p,
    va,
    (x) => {
      e.style.height = `${Math.max(0, x)}px`;
      const k = l ? xa((performance.now() - N) / l) : Math.min(1, Math.abs(x - d) / $);
      e.style.opacity = String(u + (_ - u) * k);
    },
    c
  );
  Y.set(e, b);
}
function X(e) {
  e && Y.get(e)?.();
}
function De(e, i) {
  const [r, l] = v(() => ({ items: e, entries: e.map((d) => ({ key: i(d), item: d, exiting: !1 })) }));
  let o = r.entries;
  r.items !== e && (o = ba(r.entries, e, i), l({ items: e, entries: o }));
  const c = it(
    (d) => l((u) => ({ ...u, entries: u.entries.filter((p) => !(p.key === d && p.exiting)) })),
    []
  );
  return [o, c];
}
function ba(e, i, r) {
  const l = i.map((c) => ({ key: r(c), item: c, exiting: !1 })), o = new Set(l.map((c) => c.key));
  return e.forEach((c, d) => {
    if (o.has(c.key)) return;
    let u = 0;
    for (let p = d - 1; p >= 0; p--) {
      const _ = l.findIndex((N) => N.key === e[p].key);
      if (_ >= 0) {
        u = _ + 1;
        break;
      }
    }
    l.splice(u, 0, { ...c, exiting: !0 });
  }), l;
}
function Be({ k: e, reduced: i, rise: r = "state", className: l, itemClassName: o, title: c, children: d }) {
  return /* @__PURE__ */ t(
    Me,
    {
      swapKey: e,
      reduced: i,
      className: l ? `${n.fade} ${l}` : n.fade,
      "data-rise": r,
      itemClassName: o ? `${n.fadeItem} ${o}` : n.fadeItem,
      itemProps: { title: c },
      children: d
    }
  );
}
function qe({ k: e, reduced: i, align: r = "start", className: l, children: o }) {
  return /* @__PURE__ */ t(
    Me,
    {
      swapKey: e,
      reduced: i,
      className: l ? `${n.swap} ${l}` : n.swap,
      "data-align": r,
      itemClassName: n.swapItem,
      width: { omega: ka, eps: 0.01 },
      children: o
    }
  );
}
function Ca({ value: e, reduced: i }) {
  const [r, l] = v({ value: e, prev: null });
  r.value !== e && l({ value: e, prev: i ? null : r.value });
  const o = g(null), c = g(null);
  return y(() => {
    const { prev: d } = r;
    if (d === null) return;
    const u = r.value > d ? 1 : -1;
    return Ae(
      0,
      1,
      Na,
      (p) => {
        o.current && (o.current.style.transform = `translateY(${(1 - p) * 0.7 * u}em)`, o.current.style.opacity = String(p)), c.current && (c.current.style.transform = `translateY(${-p * 0.7 * u}em)`, c.current.style.opacity = String(1 - p));
      },
      () => l((p) => p.prev === d ? { ...p, prev: null } : p)
    );
  }, [r]), /* @__PURE__ */ s("span", { className: n.count, children: [
    /* @__PURE__ */ t("span", { className: n.srOnly, children: e }),
    /* @__PURE__ */ s("span", { className: n.countClip, "aria-hidden": "true", children: [
      r.prev !== null && /* @__PURE__ */ t("span", { ref: c, children: r.prev }, `was-${r.prev}`),
      /* @__PURE__ */ t("span", { ref: o, children: r.value }, r.value)
    ] })
  ] });
}
function Ma(e) {
  return P(e.status) ? "cancel" : e.status === "failed" || e.status === "cancelled" ? "retry" : e.pullRequest ? "pr" : "create";
}
const re = (e, i) => `${e} ${i}${e === 1 ? "" : "s"}`;
function $a({ files: e }) {
  const i = wa(e), r = ga(i);
  return /* @__PURE__ */ s("span", { className: n.diff, children: [
    /* @__PURE__ */ s("span", { className: n.srOnly, children: [
      re(i.additions, "line"),
      " added, ",
      i.deletions,
      " removed,",
      " ",
      re(i.files, "file"),
      " changed"
    ] }),
    /* @__PURE__ */ s("span", { className: n.diffNumbers, "aria-hidden": "true", children: [
      /* @__PURE__ */ s("span", { className: n.add, children: [
        "+",
        i.additions
      ] }),
      /* @__PURE__ */ s("span", { className: n.del, children: [
        "−",
        i.deletions
      ] })
    ] }),
    /* @__PURE__ */ s("span", { className: n.diffBar, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: n.diffAdd, style: { flexGrow: r } }),
      /* @__PURE__ */ t("span", { className: n.diffDel, style: { flexGrow: 100 - r } })
    ] }),
    /* @__PURE__ */ t("span", { className: n.diffFiles, "aria-hidden": "true", children: re(i.files, "file") })
  ] });
}
function Ta({ task: e }) {
  if (!e.checks) return null;
  const [i, r, l] = e.checks === "passed" ? ["success", /* @__PURE__ */ t(na, {}, "i"), "Checks passed"] : e.checks === "failed" ? ["danger", /* @__PURE__ */ t(aa, {}, "i"), "Checks failed"] : ["quiet", /* @__PURE__ */ t(ia, {}, "i"), "Checks running"];
  return /* @__PURE__ */ s("span", { className: n.fact, "data-tone": i, children: [
    r,
    /* @__PURE__ */ t("span", { children: l })
  ] });
}
function Sa({ task: e, reduced: i }) {
  const r = [...e.steps ?? []].reverse().find((o) => o.state === "active")?.text, l = e.status === "setting-up" ? e.step ?? W["setting-up"] : e.step ?? r ?? W.running;
  return /* @__PURE__ */ s("span", { className: n.status, "data-status": e.status, children: [
    /* @__PURE__ */ t(Se, { className: n.spin }),
    /* @__PURE__ */ s("span", { className: n.srOnly, children: [
      W[e.status],
      ": "
    ] }),
    /* @__PURE__ */ t(
      Be,
      {
        k: l,
        reduced: i,
        rise: "live",
        className: n.live,
        itemClassName: `${n.liveText} ${n.shimmer}`,
        title: l,
        children: l
      }
    )
  ] });
}
const Ia = {
  queued: () => /* @__PURE__ */ t(ea, {}),
  ready: () => /* @__PURE__ */ t(Qn, {}),
  merged: () => /* @__PURE__ */ t(ta, {}),
  failed: () => /* @__PURE__ */ t(Re, {}),
  cancelled: () => /* @__PURE__ */ t(Jn, {})
};
function Ra({ task: e, reduced: i }) {
  if (e.status === "running" || e.status === "setting-up")
    return /* @__PURE__ */ t("span", { className: n.stateLine, children: /* @__PURE__ */ t(Sa, { task: e, reduced: i }) });
  const r = e.files ?? [], l = e.status === "ready" || e.status === "merged";
  return /* @__PURE__ */ s("span", { className: n.stateLine, children: [
    /* @__PURE__ */ s("span", { className: n.status, "data-status": e.status, children: [
      Ia[e.status](),
      /* @__PURE__ */ t("span", { children: W[e.status] })
    ] }),
    e.status === "queued" && /* @__PURE__ */ t("span", { className: n.quietFact, children: "Waiting for a runner" }),
    l && r.length > 0 && /* @__PURE__ */ t($a, { files: r }),
    l && /* @__PURE__ */ t(Ta, { task: e }),
    e.status === "failed" && e.error && /* @__PURE__ */ t("span", { className: n.reason, children: e.error })
  ] });
}
function Oa(e, i) {
  const r = e.state ?? (i.status === "merged" ? "merged" : "open");
  return r === "merged" ? "" : ` ${r}`;
}
const Fa = {
  done: () => /* @__PURE__ */ t(Zn, {}),
  active: () => /* @__PURE__ */ t(Se, { className: n.spin }),
  failed: () => /* @__PURE__ */ t(Re, {}),
  stopped: () => /* @__PURE__ */ t(Ie, {})
};
function Aa({
  step: e,
  appear: i,
  exiting: r,
  open: l,
  reduced: o,
  onExited: c
}) {
  const d = g(null);
  return y(() => {
    const u = d.current;
    !u || !i || o || !l || (u.style.height = "0px", u.style.opacity = "0", I(u, !0, { reduced: o }));
  }, []), y(() => {
    const u = d.current;
    !u || !r || (!l || o ? c() : I(u, !1, { reduced: o, onDone: c }));
  }, [r]), y(() => () => X(d.current), []), /* @__PURE__ */ s(
    "li",
    {
      ref: d,
      className: n.step,
      "data-state": e.state,
      "aria-hidden": r || void 0,
      children: [
        /* @__PURE__ */ s("span", { className: n.stepRow, children: [
          /* @__PURE__ */ t("span", { className: n.stepIcon, children: Fa[e.state]() }),
          /* @__PURE__ */ s("span", { className: n.srOnly, children: [
            ma[e.state],
            ": "
          ] }),
          /* @__PURE__ */ t("span", { className: n.stepText, children: e.text }),
          e.seconds !== void 0 && /* @__PURE__ */ t("span", { className: n.stepTime, children: Fe(e.seconds) })
        ] }),
        e.detail && /* @__PURE__ */ t("span", { className: n.stepDetail, children: e.detail })
      ]
    }
  );
}
function Da({
  steps: e,
  open: i,
  reduced: r
}) {
  const l = le(
    () => e.map((u, p) => ({ ...u, key: `${p}-${u.state}` })),
    [e]
  ), [o, c] = De(l, (u) => u.key), d = g(!1);
  return y(() => {
    d.current = !0;
  }, []), /* @__PURE__ */ t("ol", { className: n.steps, children: o.map((u) => /* @__PURE__ */ t(
    Aa,
    {
      step: u.item,
      appear: d.current,
      exiting: u.exiting,
      open: i,
      reduced: r,
      onExited: () => c(u.key)
    },
    u.key
  )) });
}
const Ba = {
  added: () => /* @__PURE__ */ t(la, {}),
  modified: () => /* @__PURE__ */ t(oa, {}),
  deleted: () => /* @__PURE__ */ t(da, {})
};
function qa({ file: e }) {
  const { dir: i, base: r } = ya(e.path);
  return /* @__PURE__ */ s("li", { className: n.file, "data-change": e.change, children: [
    /* @__PURE__ */ t("span", { className: n.fileIcon, children: Ba[e.change]() }),
    /* @__PURE__ */ s("span", { className: n.srOnly, children: [
      fa[e.change],
      ": "
    ] }),
    /* @__PURE__ */ s("span", { className: n.path, title: e.path, children: [
      i && /* @__PURE__ */ t("span", { className: n.dir, children: i }),
      /* @__PURE__ */ t("span", { className: n.base, children: r })
    ] }),
    /* @__PURE__ */ s("span", { className: n.fileStat, children: [
      /* @__PURE__ */ s("span", { className: n.add, children: [
        "+",
        e.additions
      ] }),
      /* @__PURE__ */ s("span", { className: n.del, children: [
        "−",
        e.deletions
      ] })
    ] })
  ] });
}
function La(e) {
  const {
    task: i,
    model: r,
    now: l,
    detailsId: o,
    expanded: c,
    prPhase: d,
    enter: u,
    exiting: p,
    reduced: _
  } = e, N = g(null), $ = g(null), b = Ma(i), x = P(i.status), k = ((x ? l : i.finishedAt ?? l) - i.startedAt) / 1e3, R = i.files ?? [], E = i.steps ?? [];
  y(() => {
    const m = N.current;
    if (!m || u === "none" || _ || (m.style.height = "0px", m.style.opacity = "0", I(m, !0, { reduced: _, fadeMs: 200 }), u !== "fresh")) return;
    m.dataset.fresh = "";
    const O = setTimeout(() => delete m.dataset.fresh, 1800);
    return () => clearTimeout(O);
  }, []);
  const C = g(!1);
  y(() => {
    const m = N.current;
    m && (p ? I(m, !1, { reduced: _, fadeMs: 200, onDone: e.onExited }) : C.current && I(m, !0, { reduced: _, fadeMs: 200 }), C.current = p);
  }, [p]);
  const V = g(!0);
  y(() => {
    const m = $.current;
    if (m) {
      if (V.current) {
        V.current = !1, c || (m.style.height = "0px", m.style.opacity = "0");
        return;
      }
      I(m, c, { reduced: _ });
    }
  }, [c]), y(
    () => () => {
      X(N.current), X($.current);
    },
    []
  );
  const Z = /* @__PURE__ */ s(S, { children: [
    /* @__PURE__ */ t("span", { className: n.time, "aria-hidden": "true", children: Fe(k) }),
    /* @__PURE__ */ s("span", { className: n.srOnly, children: [
      ", ",
      x ? "running for" : "took",
      " ",
      _a(k)
    ] })
  ] }), A = e.onArchive && /* @__PURE__ */ t(ut, { content: "Archive", children: /* @__PURE__ */ t(st, { variant: "ghost", size: "sm", className: n.cardButton, "data-focus": "archive", "aria-label": `Archive ${i.title}`, onClick: e.onArchive, children: /* @__PURE__ */ t(ra, {}) }) }), D = {
    cancel: () => e.onCancel && /* @__PURE__ */ s(L, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "cancel", "aria-label": `Cancel ${i.title}`, onClick: e.onCancel, children: [
      /* @__PURE__ */ t(Ie, {}),
      "Cancel"
    ] }),
    retry: () => /* @__PURE__ */ s(S, { children: [
      e.onRetry && /* @__PURE__ */ s(L, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "retry", "aria-label": `Retry ${i.title}`, onClick: e.onRetry, children: [
        /* @__PURE__ */ t(xe, {}),
        "Retry"
      ] }),
      A
    ] }),
    create: () => /* @__PURE__ */ s(S, { children: [
      e.onCreatePullRequest && /* @__PURE__ */ t(L, { size: "sm", className: n.cardButton, "data-focus": "create", loading: d === "creating", onClick: e.onCreatePullRequest, children: d === "error" ? /* @__PURE__ */ s(S, { children: [
        /* @__PURE__ */ t(xe, {}),
        "Try again"
      ] }) : /* @__PURE__ */ s(S, { children: [
        /* @__PURE__ */ t(sa, {}),
        "Create pull request"
      ] }) }),
      A
    ] }),
    pr: () => {
      const m = i.pullRequest, O = /* @__PURE__ */ s(S, { children: [
        /* @__PURE__ */ t(oe, {}),
        "PR #",
        m.number,
        Oa(m, i)
      ] });
      return /* @__PURE__ */ s(S, { children: [
        m.url ? /* @__PURE__ */ t("a", { className: n.prChip, href: m.url, target: "_blank", rel: "noreferrer", "data-focus": "pr", children: O }) : /* @__PURE__ */ t("span", { className: n.prChip, children: O }),
        A
      ] });
    }
  };
  return /* @__PURE__ */ s(
    "li",
    {
      ref: N,
      className: n.card,
      "data-task-id": i.id,
      "data-status": i.status,
      "data-open": c || void 0,
      "data-exiting": p || void 0,
      inert: p || void 0,
      children: [
        /* @__PURE__ */ s("div", { className: n.summary, children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: n.toggle,
              "data-focus": "toggle",
              "aria-expanded": c,
              "aria-controls": o,
              onClick: e.onToggle,
              children: [
                /* @__PURE__ */ s("span", { className: n.titleRow, children: [
                  /* @__PURE__ */ t("span", { className: n.title, children: i.title }),
                  Z,
                  /* @__PURE__ */ t($e, { className: n.chevron })
                ] }),
                /* @__PURE__ */ s("span", { className: n.meta, children: [
                  /* @__PURE__ */ s("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(oe, {}),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: i.repo })
                  ] }),
                  /* @__PURE__ */ s("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(Te, { className: n.lucideMark }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: i.branch })
                  ] }),
                  r && /* @__PURE__ */ s("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(Oe, { provider: r.provider }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: r.short })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ s(
            "div",
            {
              className: n.stateRow,
              "data-actions": b === "cancel" ? "compact" : "wide",
              children: [
                /* @__PURE__ */ t(Be, { k: i.status, reduced: _, className: n.stateFade, children: /* @__PURE__ */ t(Ra, { task: i, reduced: _ }) }),
                /* @__PURE__ */ t(
                  qe,
                  {
                    k: b,
                    reduced: _,
                    align: "end",
                    className: n.actionsSwap,
                    children: /* @__PURE__ */ t("span", { className: n.actions, children: D[b]() })
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: $,
            id: o,
            className: n.clip,
            inert: !c || void 0,
            children: /* @__PURE__ */ s(
              "div",
              {
                className: n.details,
                "data-files": R.length > 0 || void 0,
                children: [
                  /* @__PURE__ */ s(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${o}-steps`,
                      children: [
                        /* @__PURE__ */ t("span", { id: `${o}-steps`, className: n.sectionTitle, children: "Steps" }),
                        E.length ? /* @__PURE__ */ t(Da, { steps: E, open: c, reduced: _ }) : /* @__PURE__ */ t("p", { className: n.quiet, children: "Waiting for a runner" })
                      ]
                    }
                  ),
                  R.length > 0 && /* @__PURE__ */ s(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${o}-files`,
                      children: [
                        /* @__PURE__ */ s("span", { id: `${o}-files`, className: n.sectionTitle, children: [
                          "Changed files",
                          /* @__PURE__ */ t("span", { className: n.sectionCount, children: R.length })
                        ] }),
                        /* @__PURE__ */ t("ul", { className: n.files, children: R.map((m) => /* @__PURE__ */ t(qa, { file: m }, m.path)) })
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
const Pa = 6e3, Ea = {
  ready: (e) => `${e} is ready for review.`,
  failed: (e) => `${e} failed.`,
  cancelled: (e) => `Cancelled ${e}.`
};
function ce({ label: e, value: i, options: r, onValueChange: l, reduced: o }) {
  const c = r.find((d) => d.value === i) ?? r[0];
  return c ? /* @__PURE__ */ t(
    rt,
    {
      align: "start",
      items: [{ type: "label", label: e }, { type: "radio", value: i, onValueChange: l, options: r }],
      trigger: /* @__PURE__ */ s("button", { type: "button", className: n.chip, "aria-label": `${e}: ${c.label}`, children: [
        /* @__PURE__ */ t(qe, { k: c.value, reduced: o, children: /* @__PURE__ */ s("span", { className: n.chipValue, children: [
          c.icon,
          /* @__PURE__ */ t("span", { className: n.chipText, children: c.label })
        ] }) }),
        /* @__PURE__ */ t($e, { className: n.chipChevron })
      ] })
    }
  ) : null;
}
function Va({ task: e, reduced: i, onUndo: r }) {
  const [l, o] = v(e);
  e && e !== l && o(e);
  const c = g(null), d = !!e;
  return y(() => {
    const u = c.current;
    u && (d && u.dataset.state !== "open" && (u.style.height = "0px", u.style.opacity = "0"), u.dataset.state = d ? "open" : "closed", I(u, d, { reduced: i, onDone: d ? void 0 : () => o(null) }));
  }, [d, !!l]), y(() => () => X(c.current), []), l ? /* @__PURE__ */ t("div", { ref: c, className: n.clip, inert: !d || void 0, children: /* @__PURE__ */ s("div", { className: n.undo, children: [
    /* @__PURE__ */ s("span", { className: n.undoText, children: [
      "Archived ",
      /* @__PURE__ */ t("span", { className: n.undoTitle, children: l.title })
    ] }),
    /* @__PURE__ */ s(L, { variant: "secondary", size: "sm", className: n.cardButton, onClick: () => r(l), children: [
      /* @__PURE__ */ t(ca, {}),
      "Undo"
    ] })
  ] }) }) : null;
}
function Za({
  tasks: e,
  repositories: i,
  models: r,
  onStart: l,
  onCreatePullRequest: o,
  onCancel: c,
  onRetry: d,
  onArchive: u,
  onRestore: p,
  filter: _,
  defaultFilter: N = "all",
  onFilterChange: $,
  className: b
}) {
  const x = Ce(), k = ct(), [R, E] = v(N), C = _ ?? R, V = (a) => {
    _ === void 0 && E(a), $?.(a);
  }, [Z, A] = v(() => /* @__PURE__ */ new Set()), [D, m] = v(null), [O, ue] = v({}), [Le, T] = v(""), [z, he] = v(""), [U, Q] = v({ repo: "", branch: "", model: "" }), G = i.find((a) => a.name === U.repo) ?? i[0], F = G?.name ?? "", pe = G?.branches.includes(U.branch) ? U.branch : G?.defaultBranch ?? "", H = (r.find((a) => a.id === U.model) ?? r[0])?.id ?? "", [me, J] = v(!1), [B, ee] = v(null), fe = g(null), te = g(null), M = g(null), _e = e.some((a) => P(a.status)), [Pe, we] = v(() => Date.now());
  ae(() => {
    if (!_e) return;
    we(Date.now());
    const a = setInterval(() => we(Date.now()), 1e3);
    return () => clearInterval(a);
  }, [_e]);
  const ge = g(new Map(e.map((a) => [a.id, a])));
  ae(() => {
    for (const a of e) {
      const h = ge.current.get(a.id);
      if (!h) continue;
      const w = Ea[a.status];
      a.pullRequest && !h.pullRequest ? T(`Opened pull request #${a.pullRequest.number} for ${a.title}.`) : w && h.status !== a.status && P(h.status) && T(w(a.title));
    }
    ge.current = new Map(e.map((a) => [a.id, a]));
  }, [e]), ae(() => {
    if (!D) return;
    const a = setTimeout(() => m(null), Pa);
    return () => clearTimeout(a);
  }, [D]), y(() => {
    const a = M.current;
    if (!a) return;
    if (a === "composer") {
      te.current?.focus(), M.current = null;
      return;
    }
    const h = fe.current?.querySelector(
      `li[data-task-id="${CSS.escape(a.id)}"]:not([data-exiting]) [data-focus="${a.target}"]:not([inert] *)`
    );
    h && (h.focus(), M.current = null);
  });
  const q = le(() => e.filter((a) => be(a, C)), [e, C]), Ee = le(() => Object.fromEntries(ie.map((a) => [a.value, e.filter((h) => be(h, a.value)).length])), [e]), [Ve, ze] = De(q, (a) => a.id), K = g(null), Ue = (a) => K.current ? K.current.has(a) ? "grow" : "fresh" : "none";
  y(() => {
    K.current ??= /* @__PURE__ */ new Set();
    for (const a of e) K.current.add(a.id);
  });
  const Ge = (a) => r.find((h) => h.id === a), ye = async () => {
    const a = z.trim();
    if (!(!a || !F || !H || me)) {
      J(!0);
      try {
        await l({ prompt: a, repo: F, branch: pe, model: H });
      } catch (h) {
        J(!1), ee(h instanceof Error && h.message ? h.message : "The task could not start. Try again.");
        return;
      }
      J(!1), he(""), ee(null), T(`Started ${a} on ${F}.`);
    }
  }, He = (a) => {
    a.preventDefault(), ye();
  }, Ke = (a) => {
    a.key === "Enter" && (a.metaKey || a.ctrlKey) && (a.preventDefault(), ye());
  };
  y(() => {
    const a = te.current;
    a && (a.style.height = "auto", a.style.height = `${a.scrollHeight + (a.offsetHeight - a.clientHeight)}px`);
  }, [z]);
  const ne = (a, h) => ue((w) => ({ ...w, [a]: h })), je = (a) => {
    o && (ne(a.id, "creating"), Promise.resolve().then(() => o(a)).then(
      () => {
        ne(a.id, "idle"), M.current = { id: a.id, target: "toggle" };
      },
      () => {
        ne(a.id, "error"), T(`The pull request for ${a.title} could not be opened.`);
      }
    ));
  }, We = (a) => {
    c?.(a), M.current = { id: a.id, target: d ? "retry" : "toggle" };
  }, Ye = (a) => {
    d?.(a), ue(({ [a.id]: h, ...w }) => w), T(`Retrying ${a.title}.`), M.current = { id: a.id, target: c ? "cancel" : "toggle" };
  }, Xe = (a) => {
    u?.(a);
    const h = q.findIndex((at) => at.id === a.id), w = q[h + 1] ?? q[h - 1];
    M.current = w ? { id: w.id, target: "toggle" } : "composer", p && m(a), T(`Archived ${a.title}.`);
  }, Ze = (a) => {
    p?.(a), m(null), T(`Restored ${a.title}.`), M.current = { id: a.id, target: "toggle" };
  }, Qe = (a) => A((h) => {
    const w = new Set(h);
    return w.delete(a) || w.add(a), w;
  }), Je = ie.map((a) => ({ value: a.value, label: a.label, accessory: /* @__PURE__ */ t(Ca, { value: Ee[a.value], reduced: k }) })), et = i.map((a) => ({ value: a.name, label: a.name, icon: /* @__PURE__ */ t(oe, { className: n.optionMark }) })), tt = (G?.branches ?? []).map((a) => ({ value: a, label: a, icon: /* @__PURE__ */ t(Te, { className: n.optionMark }) })), nt = r.map((a) => ({ value: a.id, label: a.short, icon: /* @__PURE__ */ t(Oe, { provider: a.provider, className: n.optionMark }) })), ve = ie.find((a) => a.value === C).empty, ke = `${x}-prompt`, Ne = `${x}-error`;
  return /* @__PURE__ */ t("div", { ref: fe, className: b ? `${n.root} ${b}` : n.root, "data-agent-tasks": "", children: /* @__PURE__ */ s("div", { className: n.panel, children: [
    /* @__PURE__ */ s("form", { className: n.composer, "aria-label": "New task", onSubmit: He, children: [
      /* @__PURE__ */ s("div", { className: n.field, children: [
        /* @__PURE__ */ t("label", { className: n.srOnly, htmlFor: ke, children: "Describe a task" }),
        /* @__PURE__ */ t(
          "textarea",
          {
            ref: te,
            id: ke,
            className: n.textarea,
            rows: 2,
            placeholder: "Describe a task",
            value: z,
            "aria-invalid": B ? !0 : void 0,
            "aria-describedby": B ? Ne : void 0,
            onChange: (a) => {
              he(a.target.value), B && ee(null);
            },
            onKeyDown: Ke
          }
        ),
        /* @__PURE__ */ s("div", { className: n.bar, children: [
          /* @__PURE__ */ s("div", { className: n.pickers, children: [
            /* @__PURE__ */ t(ce, { label: "Repository", value: F, options: et, reduced: k, onValueChange: (a) => Q((h) => ({ ...h, repo: a, branch: "" })) }),
            /* @__PURE__ */ t(ce, { label: "Branch", value: pe, options: tt, reduced: k, onValueChange: (a) => Q((h) => ({ ...h, repo: F, branch: a })) }),
            /* @__PURE__ */ t(ce, { label: "Model", value: H, options: nt, reduced: k, onValueChange: (a) => Q((h) => ({ ...h, model: a })) })
          ] }),
          /* @__PURE__ */ s("div", { className: n.submit, children: [
            /* @__PURE__ */ s("kbd", { "aria-hidden": "true", className: n.hint, children: [
              /* @__PURE__ */ t("kbd", { className: n.key, children: "⌘" }),
              /* @__PURE__ */ t("kbd", { className: n.key, children: "↵" })
            ] }),
            /* @__PURE__ */ s(L, { type: "submit", size: "sm", className: n.start, disabled: !z.trim() || !F || !H, loading: me, children: [
              /* @__PURE__ */ t("span", { className: n.startText, children: "Start" }),
              /* @__PURE__ */ t(Xn, { className: n.startIcon })
            ] })
          ] })
        ] })
      ] }),
      B && /* @__PURE__ */ t("p", { id: Ne, className: n.error, role: "alert", children: B })
    ] }),
    /* @__PURE__ */ t("div", { className: n.toolbar, children: /* @__PURE__ */ t(lt, { label: "Filter tasks", options: Je, value: C, onValueChange: V, className: n.filters }) }),
    /* @__PURE__ */ s("ul", { className: n.list, "aria-label": "Tasks", children: [
      Ve.map(({ key: a, item: h, exiting: w }) => /* @__PURE__ */ t(
        La,
        {
          task: h,
          model: Ge(h.model),
          now: Pe,
          detailsId: `${x}-${h.id}-details`,
          expanded: Z.has(h.id),
          prPhase: O[h.id] ?? "idle",
          enter: Ue(h.id),
          exiting: w,
          reduced: k,
          onToggle: () => Qe(h.id),
          onCreatePullRequest: o && (() => je(h)),
          onCancel: c && (() => We(h)),
          onRetry: d && (() => Ye(h)),
          onArchive: u && (() => Xe(h)),
          onExited: () => ze(a)
        },
        a
      )),
      q.length === 0 && /* @__PURE__ */ s("li", { className: n.empty, children: [
        /* @__PURE__ */ t("span", { className: n.emptyTitle, children: ve[0] }),
        /* @__PURE__ */ t("span", { className: n.emptyBody, children: ve[1] })
      ] }, `empty-${C}`)
    ] }),
    /* @__PURE__ */ t(Va, { task: D, reduced: k, onUndo: Ze }),
    /* @__PURE__ */ t("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: Le })
  ] }) });
}
export {
  Za as AgentTasks
};
