import "./agent-tasks.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as r, Fragment as S } from "react/jsx-runtime";
import { c as st } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as rt } from "@ui-sdk/core";
/* empty css                               */
import { useId as Ce, useState as k, useCallback as it, useRef as v, useLayoutEffect as y, useMemo as le, useEffect as ae } from "react";
import { IconButton as ct, Button as L } from "./button.js";
import { DropdownMenu as lt } from "./dropdown-menu.js";
import { u as ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as dt } from "./segmented-control.js";
import { S as ut, T as ht } from "./chunks/spring-D7E6BJgv.js";
import { Tooltip as pt } from "./tooltip.js";
import { S as Me } from "./chunks/swap-HkFMuNJ0.js";
const mt = "_root_1nk3u_1", ft = "_panel_1nk3u_15", _t = "_srOnly_1nk3u_28", gt = "_mark_1nk3u_41", vt = "_claude_1nk3u_46", yt = "_composer_1nk3u_51", kt = "_field_1nk3u_56", Nt = "_textarea_1nk3u_65", xt = "_bar_1nk3u_95", wt = "_pickers_1nk3u_102", bt = "_lucideMark_1nk3u_112", Ct = "_optionMark_1nk3u_118", Mt = "_chip_1nk3u_126", $t = "_chipValue_1nk3u_169", Tt = "_chipText_1nk3u_182", St = "_chipChevron_1nk3u_189", It = "_submit_1nk3u_197", Rt = "_hint_1nk3u_204", Ot = "_key_1nk3u_217", Ft = "_startIcon_1nk3u_234", At = "_error_1nk3u_241", Dt = "_toolbar_1nk3u_249", Bt = "_filters_1nk3u_256", qt = "_count_1nk3u_260", Lt = "_countClip_1nk3u_267", Pt = "_list_1nk3u_279", Et = "_card_1nk3u_286", Vt = "_chevron_1nk3u_325", zt = "_summary_1nk3u_348", Ut = "_toggle_1nk3u_353", Gt = "_titleRow_1nk3u_385", Ht = "_title_1nk3u_385", jt = "_time_1nk3u_405", Wt = "_meta_1nk3u_429", Kt = "_metaItem_1nk3u_441", Yt = "_metaText_1nk3u_459", Xt = "_stateRow_1nk3u_465", Zt = "_fade_1nk3u_474", Qt = "_fadeItem_1nk3u_479", Jt = "_stateFade_1nk3u_486", en = "_swapItem_1nk3u_495", tn = "_stateLine_1nk3u_520", nn = "_status_1nk3u_528", an = "_spin_1nk3u_558", sn = "_live_1nk3u_568", rn = "_liveText_1nk3u_572", cn = "_shimmer_1nk3u_579", ln = "_quietFact_1nk3u_616", on = "_reason_1nk3u_622", dn = "_diff_1nk3u_628", un = "_diffNumbers_1nk3u_638", hn = "_add_1nk3u_643", pn = "_del_1nk3u_647", mn = "_diffBar_1nk3u_651", fn = "_diffAdd_1nk3u_660", _n = "_diffDel_1nk3u_661", gn = "_diffFiles_1nk3u_674", vn = "_fact_1nk3u_678", yn = "_swap_1nk3u_495", kn = "_actionsSwap_1nk3u_736", Nn = "_actions_1nk3u_736", xn = "_cardButton_1nk3u_747", wn = "_prChip_1nk3u_753", bn = "_clip_1nk3u_792", Cn = "_details_1nk3u_796", Mn = "_section_1nk3u_804", $n = "_sectionTitle_1nk3u_810", Tn = "_sectionCount_1nk3u_821", Sn = "_quiet_1nk3u_616", In = "_steps_1nk3u_834", Rn = "_files_1nk3u_835", On = "_step_1nk3u_834", Fn = "_stepRow_1nk3u_846", An = "_file_1nk3u_835", Dn = "_stepIcon_1nk3u_861", Bn = "_fileIcon_1nk3u_862", qn = "_stepText_1nk3u_885", Ln = "_stepTime_1nk3u_895", Pn = "_stepDetail_1nk3u_900", En = "_path_1nk3u_919", Vn = "_dir_1nk3u_928", zn = "_base_1nk3u_936", Un = "_fileStat_1nk3u_943", Gn = "_empty_1nk3u_953", Hn = "_emptyTitle_1nk3u_962", jn = "_emptyBody_1nk3u_968", Wn = "_undo_1nk3u_974", Kn = "_undoText_1nk3u_984", Yn = "_undoTitle_1nk3u_994", Xn = "_start_1nk3u_234", Zn = "_startText_1nk3u_1035", n = {
  root: mt,
  panel: ft,
  srOnly: _t,
  mark: gt,
  claude: vt,
  composer: yt,
  field: kt,
  textarea: Nt,
  bar: xt,
  pickers: wt,
  lucideMark: bt,
  optionMark: Ct,
  chip: Mt,
  chipValue: $t,
  chipText: Tt,
  chipChevron: St,
  submit: It,
  hint: Rt,
  key: Ot,
  startIcon: Ft,
  error: At,
  toolbar: Dt,
  filters: Bt,
  count: qt,
  countClip: Lt,
  list: Pt,
  card: Et,
  chevron: Vt,
  summary: zt,
  toggle: Ut,
  titleRow: Gt,
  title: Ht,
  time: jt,
  meta: Wt,
  metaItem: Kt,
  metaText: Yt,
  stateRow: Xt,
  fade: Zt,
  fadeItem: Qt,
  stateFade: Jt,
  swapItem: en,
  stateLine: tn,
  status: nn,
  spin: an,
  live: sn,
  liveText: rn,
  shimmer: cn,
  quietFact: ln,
  reason: on,
  diff: dn,
  diffNumbers: un,
  add: hn,
  del: pn,
  diffBar: mn,
  diffAdd: fn,
  diffDel: _n,
  diffFiles: gn,
  fact: vn,
  swap: yn,
  actionsSwap: kn,
  actions: Nn,
  cardButton: xn,
  prChip: wn,
  clip: bn,
  details: Cn,
  section: Mn,
  sectionTitle: $n,
  sectionCount: Tn,
  quiet: Sn,
  steps: In,
  files: Rn,
  step: On,
  stepRow: Fn,
  file: An,
  stepIcon: Dn,
  fileIcon: Bn,
  stepText: qn,
  stepTime: Ln,
  stepDetail: Pn,
  path: En,
  dir: Vn,
  base: zn,
  fileStat: Un,
  empty: Gn,
  emptyTitle: Hn,
  emptyBody: jn,
  undo: Wn,
  undoText: Kn,
  undoTitle: Yn,
  start: Xn,
  startText: Zn
};
function f({ name: e, className: s, children: i }) {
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
      className: s ? `lucide lucide-${e} ${s}` : `lucide lucide-${e}`,
      "aria-hidden": "true",
      children: i
    }
  );
}
const $e = (e) => /* @__PURE__ */ t(f, { name: "chevron-down", ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), Te = (e) => /* @__PURE__ */ r(f, { name: "git-branch", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M15 6a9 9 0 0 0-9 9V3" }),
  /* @__PURE__ */ t("circle", { cx: "18", cy: "6", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "18", r: "3" })
] }), Qn = (e) => /* @__PURE__ */ r(f, { name: "arrow-up", ...e, children: [
  /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ t("path", { d: "M12 19V5" })
] }), Se = (e) => /* @__PURE__ */ t(f, { name: "loader-circle", ...e, children: /* @__PURE__ */ t("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Ie = (e) => /* @__PURE__ */ t(f, { name: "square", ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Jn = (e) => /* @__PURE__ */ t(f, { name: "check", ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), ea = (e) => /* @__PURE__ */ r(f, { name: "circle-check", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Re = (e) => /* @__PURE__ */ r(f, { name: "circle-x", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m15 9-6 6" }),
  /* @__PURE__ */ t("path", { d: "m9 9 6 6" })
] }), ta = (e) => /* @__PURE__ */ r(f, { name: "circle-slash", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "9", x2: "15", y1: "15", y2: "9" })
] }), na = (e) => /* @__PURE__ */ r(f, { name: "clock-3", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "M12 6v6h4.5" })
] }), aa = (e) => /* @__PURE__ */ r(f, { name: "git-merge", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "18", cy: "18", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M6 21V9a9 9 0 0 0 9 9" })
] }), sa = (e) => /* @__PURE__ */ r(f, { name: "shield-check", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m9 12 2 2 4-4" })
] }), ra = (e) => /* @__PURE__ */ r(f, { name: "shield-x", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m14.5 9.5-5 5" }),
  /* @__PURE__ */ t("path", { d: "m9.5 9.5 5 5" })
] }), ia = (e) => /* @__PURE__ */ t(f, { name: "shield", ...e, children: /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }) }), ca = (e) => /* @__PURE__ */ r(f, { name: "git-pull-request-arrow", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M5 9v12" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" })
] }), la = (e) => /* @__PURE__ */ r(f, { name: "archive", ...e, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ t("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ t("path", { d: "M10 12h4" })
] }), we = (e) => /* @__PURE__ */ r(f, { name: "rotate-ccw", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), oa = (e) => /* @__PURE__ */ r(f, { name: "undo-2", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M9 14 4 9l5-5" }),
  /* @__PURE__ */ t("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
] }), de = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", da = (e) => /* @__PURE__ */ r(f, { name: "file-plus", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" }),
  /* @__PURE__ */ t("path", { d: "M12 18v-6" })
] }), ua = (e) => /* @__PURE__ */ r(f, { name: "file-diff", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M9 10h6" }),
  /* @__PURE__ */ t("path", { d: "M12 13V7" }),
  /* @__PURE__ */ t("path", { d: "M9 17h6" })
] }), ha = (e) => /* @__PURE__ */ r(f, { name: "file-minus", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" })
] });
function oe({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "GitHub", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) });
}
function pa({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: `${n.mark} ${n.claude}${e ? ` ${e}` : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function ma({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
const W = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function fa({ className: e }) {
  const s = Ce();
  return /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t("path", { d: W, fill: "#3186FF" }),
    /* @__PURE__ */ t("path", { d: W, fill: `url(#${s}-0)` }),
    /* @__PURE__ */ t("path", { d: W, fill: `url(#${s}-1)` }),
    /* @__PURE__ */ t("path", { d: W, fill: `url(#${s}-2)` }),
    /* @__PURE__ */ r("defs", { children: [
      /* @__PURE__ */ r("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ r("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ r("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ t("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function Oe({ provider: e, className: s }) {
  return e === "anthropic" ? /* @__PURE__ */ t(pa, { className: s }) : e === "openai" ? /* @__PURE__ */ t(ma, { className: s }) : /* @__PURE__ */ t(fa, { className: s });
}
const se = [
  { value: "all", label: "All", empty: ["No tasks yet", "Describe a task above. An agent works on it in the background and comes back with a branch to review."] },
  { value: "running", label: "Running", empty: ["Nothing running", "Started tasks show here while an agent works on them."] },
  { value: "review", label: "Ready for review", empty: ["Nothing to review", "Finished runs wait here until you open a pull request."] },
  { value: "merged", label: "Merged", empty: ["Nothing merged yet", "Pull requests from agent runs land here once they merge."] }
], P = (e) => e === "queued" || e === "setting-up" || e === "running";
function be(e, s) {
  return s === "running" ? P(e.status) : s === "review" ? e.status === "ready" : s === "merged" ? e.status === "merged" : !0;
}
const K = {
  queued: "Queued",
  "setting-up": "Setting up environment",
  running: "Running",
  ready: "Ready for review",
  merged: "Merged",
  failed: "Failed",
  cancelled: "Cancelled"
}, _a = { done: "Done", active: "In progress", failed: "Failed", stopped: "Stopped" }, ga = { added: "Added", modified: "Modified", deleted: "Deleted" };
function Fe(e) {
  const s = Math.max(0, Math.floor(e));
  if (s < 60) return `${s}s`;
  const i = Math.floor(s / 3600), l = Math.floor(s % 3600 / 60), o = s % 60;
  return i ? l ? `${i}h ${l}m` : `${i}h` : o ? `${l}m ${o}s` : `${l}m`;
}
const re = (e, s) => `${e} ${s}${e === 1 ? "" : "s"}`;
function va(e) {
  const s = Math.max(0, Math.floor(e)), i = Math.floor(s / 3600), l = Math.floor(s % 3600 / 60), o = s % 60;
  return [i && re(i, "hour"), l && re(l, "minute"), (o || s === 0) && !i && re(o, "second")].filter(Boolean).join(" ");
}
function ya(e) {
  return e.reduce((s, i) => ({ additions: s.additions + i.additions, deletions: s.deletions + i.deletions, files: s.files + 1 }), {
    additions: 0,
    deletions: 0,
    files: 0
  });
}
function ka({ additions: e, deletions: s }) {
  const i = e + s;
  return i ? Math.round(e / i * 100) : 100;
}
function Na(e) {
  const s = e.lastIndexOf("/");
  return s < 0 ? { dir: "", base: e } : { dir: e.slice(0, s + 1), base: e.slice(s + 1) };
}
const xa = 16, wa = 24, ba = 25;
function Ae(e, s, i, l, o) {
  const c = new ut(e, { omega: i, eps: Math.max(0.01, Math.abs(s - e) * 5e-4) });
  c.target = s;
  const d = new ht((u) => (c.step(u), l(c.x), c.resting ? (o?.(), !1) : !0));
  return l(e), d.kick(), () => d.stop();
}
function Ca(e) {
  if (e <= 0) return 0;
  if (e >= 1) return 1;
  const s = (c) => 3 * 0.22 * c * (1 - c) ** 2 + 3 * 0.36 * c * c * (1 - c) + c ** 3, i = (c) => 3 * c * (1 - c) ** 2 + 3 * c * c * (1 - c) + c ** 3;
  let l = 0, o = 1;
  for (let c = 0; c < 20; c++) {
    const d = (l + o) / 2;
    s(d) < e ? l = d : o = d;
  }
  return i((l + o) / 2);
}
const Y = /* @__PURE__ */ new WeakMap();
function I(e, s, { reduced: i, fadeMs: l, onDone: o }) {
  Y.get(e)?.();
  const c = () => {
    e.style.height = s ? "" : "0px", e.style.opacity = s ? "" : "0", Y.delete(e), o?.();
  };
  if (i) {
    c();
    return;
  }
  const d = e.getBoundingClientRect().height, u = Number(getComputedStyle(e).opacity), p = s ? e.scrollHeight : 0, _ = s ? 1 : 0, x = performance.now(), $ = Math.abs(p - d) || 1, b = Ae(
    d,
    p,
    xa,
    (w) => {
      e.style.height = `${Math.max(0, w)}px`;
      const N = l ? Ca((performance.now() - x) / l) : Math.min(1, Math.abs(w - d) / $);
      e.style.opacity = String(u + (_ - u) * N);
    },
    c
  );
  Y.set(e, b);
}
function X(e) {
  e && Y.get(e)?.();
}
function De(e, s) {
  const [i, l] = k(() => ({ items: e, entries: e.map((d) => ({ key: s(d), item: d, exiting: !1 })) }));
  let o = i.entries;
  i.items !== e && (o = Ma(i.entries, e, s), l({ items: e, entries: o }));
  const c = it(
    (d) => l((u) => ({ ...u, entries: u.entries.filter((p) => !(p.key === d && p.exiting)) })),
    []
  );
  return [o, c];
}
function Ma(e, s, i) {
  const l = s.map((c) => ({ key: i(c), item: c, exiting: !1 })), o = new Set(l.map((c) => c.key));
  return e.forEach((c, d) => {
    if (o.has(c.key)) return;
    let u = 0;
    for (let p = d - 1; p >= 0; p--) {
      const _ = l.findIndex((x) => x.key === e[p].key);
      if (_ >= 0) {
        u = _ + 1;
        break;
      }
    }
    l.splice(u, 0, { ...c, exiting: !0 });
  }), l;
}
function Be({ k: e, reduced: s, rise: i = "state", className: l, itemClassName: o, title: c, children: d }) {
  return /* @__PURE__ */ t(
    Me,
    {
      swapKey: e,
      reduced: s,
      className: l ? `${n.fade} ${l}` : n.fade,
      "data-rise": i,
      itemClassName: o ? `${n.fadeItem} ${o}` : n.fadeItem,
      itemProps: { title: c },
      children: d
    }
  );
}
function qe({ k: e, reduced: s, align: i = "start", className: l, children: o }) {
  return /* @__PURE__ */ t(
    Me,
    {
      swapKey: e,
      reduced: s,
      className: l ? `${n.swap} ${l}` : n.swap,
      "data-align": i,
      itemClassName: n.swapItem,
      width: { omega: wa, eps: 0.01 },
      children: o
    }
  );
}
function $a({ value: e, reduced: s }) {
  const [i, l] = k({ value: e, prev: null });
  i.value !== e && l({ value: e, prev: s ? null : i.value });
  const o = v(null), c = v(null);
  return y(() => {
    const { prev: d } = i;
    if (d === null) return;
    const u = i.value > d ? 1 : -1;
    return Ae(
      0,
      1,
      ba,
      (p) => {
        o.current && (o.current.style.transform = `translateY(${(1 - p) * 0.7 * u}em)`, o.current.style.opacity = String(p)), c.current && (c.current.style.transform = `translateY(${-p * 0.7 * u}em)`, c.current.style.opacity = String(1 - p));
      },
      () => l((p) => p.prev === d ? { ...p, prev: null } : p)
    );
  }, [i]), /* @__PURE__ */ r("span", { className: n.count, children: [
    /* @__PURE__ */ t("span", { className: n.srOnly, children: e }),
    /* @__PURE__ */ r("span", { className: n.countClip, "aria-hidden": "true", children: [
      i.prev !== null && /* @__PURE__ */ t("span", { ref: c, children: i.prev }, `was-${i.prev}`),
      /* @__PURE__ */ t("span", { ref: o, children: i.value }, i.value)
    ] })
  ] });
}
function Ta(e) {
  return P(e.status) ? "cancel" : e.status === "failed" || e.status === "cancelled" ? "retry" : e.pullRequest ? "pr" : "create";
}
const ie = (e, s) => `${e} ${s}${e === 1 ? "" : "s"}`;
function Sa({ files: e }) {
  const s = ya(e), i = ka(s);
  return /* @__PURE__ */ r("span", { className: n.diff, children: [
    /* @__PURE__ */ r("span", { className: n.srOnly, children: [
      ie(s.additions, "line"),
      " added, ",
      s.deletions,
      " removed,",
      " ",
      ie(s.files, "file"),
      " changed"
    ] }),
    /* @__PURE__ */ r("span", { className: n.diffNumbers, "aria-hidden": "true", children: [
      /* @__PURE__ */ r("span", { className: n.add, children: [
        "+",
        s.additions
      ] }),
      /* @__PURE__ */ r("span", { className: n.del, children: [
        "−",
        s.deletions
      ] })
    ] }),
    /* @__PURE__ */ r("span", { className: n.diffBar, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: n.diffAdd, style: { flexGrow: i } }),
      /* @__PURE__ */ t("span", { className: n.diffDel, style: { flexGrow: 100 - i } })
    ] }),
    /* @__PURE__ */ t("span", { className: n.diffFiles, "aria-hidden": "true", children: ie(s.files, "file") })
  ] });
}
function Ia({ task: e }) {
  if (!e.checks) return null;
  const [s, i, l] = e.checks === "passed" ? ["success", /* @__PURE__ */ t(sa, {}, "i"), "Checks passed"] : e.checks === "failed" ? ["danger", /* @__PURE__ */ t(ra, {}, "i"), "Checks failed"] : ["quiet", /* @__PURE__ */ t(ia, {}, "i"), "Checks running"];
  return /* @__PURE__ */ r("span", { className: n.fact, "data-tone": s, children: [
    i,
    /* @__PURE__ */ t("span", { children: l })
  ] });
}
function Ra({ task: e, reduced: s }) {
  const i = [...e.steps ?? []].reverse().find((o) => o.state === "active")?.text, l = e.status === "setting-up" ? e.step ?? K["setting-up"] : e.step ?? i ?? K.running;
  return /* @__PURE__ */ r("span", { className: n.status, "data-status": e.status, children: [
    /* @__PURE__ */ t(Se, { className: n.spin }),
    /* @__PURE__ */ r("span", { className: n.srOnly, children: [
      K[e.status],
      ": "
    ] }),
    /* @__PURE__ */ t(
      Be,
      {
        k: l,
        reduced: s,
        rise: "live",
        className: n.live,
        itemClassName: `${n.liveText} ${n.shimmer}`,
        title: l,
        children: l
      }
    )
  ] });
}
const Oa = {
  queued: () => /* @__PURE__ */ t(na, {}),
  ready: () => /* @__PURE__ */ t(ea, {}),
  merged: () => /* @__PURE__ */ t(aa, {}),
  failed: () => /* @__PURE__ */ t(Re, {}),
  cancelled: () => /* @__PURE__ */ t(ta, {})
};
function Fa({ task: e, reduced: s }) {
  if (e.status === "running" || e.status === "setting-up")
    return /* @__PURE__ */ t("span", { className: n.stateLine, children: /* @__PURE__ */ t(Ra, { task: e, reduced: s }) });
  const i = e.files ?? [], l = e.status === "ready" || e.status === "merged";
  return /* @__PURE__ */ r("span", { className: n.stateLine, children: [
    /* @__PURE__ */ r("span", { className: n.status, "data-status": e.status, children: [
      Oa[e.status](),
      /* @__PURE__ */ t("span", { children: K[e.status] })
    ] }),
    e.status === "queued" && /* @__PURE__ */ t("span", { className: n.quietFact, children: "Waiting for a runner" }),
    l && i.length > 0 && /* @__PURE__ */ t(Sa, { files: i }),
    l && /* @__PURE__ */ t(Ia, { task: e }),
    e.status === "failed" && e.error && /* @__PURE__ */ t("span", { className: n.reason, children: e.error })
  ] });
}
function Aa(e, s) {
  const i = e.state ?? (s.status === "merged" ? "merged" : "open");
  return i === "merged" ? "" : ` ${i}`;
}
const Da = {
  done: () => /* @__PURE__ */ t(Jn, {}),
  active: () => /* @__PURE__ */ t(Se, { className: n.spin }),
  failed: () => /* @__PURE__ */ t(Re, {}),
  stopped: () => /* @__PURE__ */ t(Ie, {})
};
function Ba({
  step: e,
  appear: s,
  exiting: i,
  open: l,
  reduced: o,
  onExited: c
}) {
  const d = v(null);
  return y(() => {
    const u = d.current;
    !u || !s || o || !l || (u.style.height = "0px", u.style.opacity = "0", I(u, !0, { reduced: o }));
  }, []), y(() => {
    const u = d.current;
    !u || !i || (!l || o ? c() : I(u, !1, { reduced: o, onDone: c }));
  }, [i]), y(() => () => X(d.current), []), /* @__PURE__ */ r(
    "li",
    {
      ref: d,
      className: n.step,
      "data-state": e.state,
      "aria-hidden": i || void 0,
      children: [
        /* @__PURE__ */ r("span", { className: n.stepRow, children: [
          /* @__PURE__ */ t("span", { className: n.stepIcon, children: Da[e.state]() }),
          /* @__PURE__ */ r("span", { className: n.srOnly, children: [
            _a[e.state],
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
function qa({
  steps: e,
  open: s,
  reduced: i
}) {
  const l = le(
    () => e.map((u, p) => ({ ...u, key: `${p}-${u.state}` })),
    [e]
  ), [o, c] = De(l, (u) => u.key), d = v(!1);
  return y(() => {
    d.current = !0;
  }, []), /* @__PURE__ */ t("ol", { className: n.steps, children: o.map((u) => /* @__PURE__ */ t(
    Ba,
    {
      step: u.item,
      appear: d.current,
      exiting: u.exiting,
      open: s,
      reduced: i,
      onExited: () => c(u.key)
    },
    u.key
  )) });
}
const La = {
  added: () => /* @__PURE__ */ t(da, {}),
  modified: () => /* @__PURE__ */ t(ua, {}),
  deleted: () => /* @__PURE__ */ t(ha, {})
};
function Pa({ file: e }) {
  const { dir: s, base: i } = Na(e.path);
  return /* @__PURE__ */ r("li", { className: n.file, "data-change": e.change, children: [
    /* @__PURE__ */ t("span", { className: n.fileIcon, children: La[e.change]() }),
    /* @__PURE__ */ r("span", { className: n.srOnly, children: [
      ga[e.change],
      ": "
    ] }),
    /* @__PURE__ */ r("span", { className: n.path, title: e.path, children: [
      s && /* @__PURE__ */ t("span", { className: n.dir, children: s }),
      /* @__PURE__ */ t("span", { className: n.base, children: i })
    ] }),
    /* @__PURE__ */ r("span", { className: n.fileStat, children: [
      /* @__PURE__ */ r("span", { className: n.add, children: [
        "+",
        e.additions
      ] }),
      /* @__PURE__ */ r("span", { className: n.del, children: [
        "−",
        e.deletions
      ] })
    ] })
  ] });
}
function Ea(e) {
  const {
    task: s,
    model: i,
    now: l,
    detailsId: o,
    expanded: c,
    prPhase: d,
    enter: u,
    exiting: p,
    reduced: _
  } = e, x = v(null), $ = v(null), b = Ta(s), w = P(s.status), N = ((w ? l : s.finishedAt ?? l) - s.startedAt) / 1e3, R = s.files ?? [], E = s.steps ?? [];
  y(() => {
    const m = x.current;
    if (!m || u === "none" || _ || (m.style.height = "0px", m.style.opacity = "0", I(m, !0, { reduced: _, fadeMs: 200 }), u !== "fresh")) return;
    m.dataset.fresh = "";
    const O = setTimeout(() => delete m.dataset.fresh, 1800);
    return () => clearTimeout(O);
  }, []);
  const C = v(!1);
  y(() => {
    const m = x.current;
    m && (p ? I(m, !1, { reduced: _, fadeMs: 200, onDone: e.onExited }) : C.current && I(m, !0, { reduced: _, fadeMs: 200 }), C.current = p);
  }, [p]);
  const V = v(!0);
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
      X(x.current), X($.current);
    },
    []
  );
  const Z = /* @__PURE__ */ r(S, { children: [
    /* @__PURE__ */ t("span", { className: n.time, "aria-hidden": "true", children: Fe(N) }),
    /* @__PURE__ */ r("span", { className: n.srOnly, children: [
      ", ",
      w ? "running for" : "took",
      " ",
      va(N)
    ] })
  ] }), A = e.onArchive && /* @__PURE__ */ t(pt, { content: "Archive", children: /* @__PURE__ */ t(ct, { variant: "ghost", size: "sm", className: n.cardButton, "data-focus": "archive", "aria-label": `Archive ${s.title}`, onClick: e.onArchive, children: /* @__PURE__ */ t(la, {}) }) }), D = {
    cancel: () => e.onCancel && /* @__PURE__ */ r(L, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "cancel", "aria-label": `Cancel ${s.title}`, onClick: e.onCancel, children: [
      /* @__PURE__ */ t(Ie, {}),
      "Cancel"
    ] }),
    retry: () => /* @__PURE__ */ r(S, { children: [
      e.onRetry && /* @__PURE__ */ r(L, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "retry", "aria-label": `Retry ${s.title}`, onClick: e.onRetry, children: [
        /* @__PURE__ */ t(we, {}),
        "Retry"
      ] }),
      A
    ] }),
    create: () => /* @__PURE__ */ r(S, { children: [
      e.onCreatePullRequest && /* @__PURE__ */ t(L, { size: "sm", className: n.cardButton, "data-focus": "create", loading: d === "creating", onClick: e.onCreatePullRequest, children: d === "error" ? /* @__PURE__ */ r(S, { children: [
        /* @__PURE__ */ t(we, {}),
        "Try again"
      ] }) : /* @__PURE__ */ r(S, { children: [
        /* @__PURE__ */ t(ca, {}),
        "Create pull request"
      ] }) }),
      A
    ] }),
    pr: () => {
      const m = s.pullRequest, O = /* @__PURE__ */ r(S, { children: [
        /* @__PURE__ */ t(oe, {}),
        "PR #",
        m.number,
        Aa(m, s)
      ] });
      return /* @__PURE__ */ r(S, { children: [
        m.url ? /* @__PURE__ */ t("a", { className: n.prChip, href: m.url, target: "_blank", rel: "noreferrer", "data-focus": "pr", children: O }) : /* @__PURE__ */ t("span", { className: n.prChip, children: O }),
        A
      ] });
    }
  };
  return /* @__PURE__ */ r(
    "li",
    {
      ref: x,
      className: n.card,
      "data-task-id": s.id,
      "data-status": s.status,
      "data-open": c || void 0,
      "data-exiting": p || void 0,
      inert: p || void 0,
      children: [
        /* @__PURE__ */ r("div", { className: n.summary, children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: n.toggle,
              "data-focus": "toggle",
              "aria-expanded": c,
              "aria-controls": o,
              onClick: e.onToggle,
              children: [
                /* @__PURE__ */ r("span", { className: n.titleRow, children: [
                  /* @__PURE__ */ t("span", { className: n.title, children: s.title }),
                  Z,
                  /* @__PURE__ */ t($e, { className: n.chevron })
                ] }),
                /* @__PURE__ */ r("span", { className: n.meta, children: [
                  /* @__PURE__ */ r("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(oe, {}),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: s.repo })
                  ] }),
                  /* @__PURE__ */ r("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(Te, { className: n.lucideMark }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: s.branch })
                  ] }),
                  i && /* @__PURE__ */ r("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(Oe, { provider: i.provider }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: i.short })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ r(
            "div",
            {
              className: n.stateRow,
              "data-actions": b === "cancel" ? "compact" : "wide",
              children: [
                /* @__PURE__ */ t(Be, { k: s.status, reduced: _, className: n.stateFade, children: /* @__PURE__ */ t(Fa, { task: s, reduced: _ }) }),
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
            children: /* @__PURE__ */ r(
              "div",
              {
                className: n.details,
                "data-files": R.length > 0 || void 0,
                children: [
                  /* @__PURE__ */ r(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${o}-steps`,
                      children: [
                        /* @__PURE__ */ t("span", { id: `${o}-steps`, className: n.sectionTitle, children: "Steps" }),
                        E.length ? /* @__PURE__ */ t(qa, { steps: E, open: c, reduced: _ }) : /* @__PURE__ */ t("p", { className: n.quiet, children: "Waiting for a runner" })
                      ]
                    }
                  ),
                  R.length > 0 && /* @__PURE__ */ r(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${o}-files`,
                      children: [
                        /* @__PURE__ */ r("span", { id: `${o}-files`, className: n.sectionTitle, children: [
                          "Changed files",
                          /* @__PURE__ */ t("span", { className: n.sectionCount, children: R.length })
                        ] }),
                        /* @__PURE__ */ t("ul", { className: n.files, children: R.map((m) => /* @__PURE__ */ t(Pa, { file: m }, m.path)) })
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
const Va = 6e3, za = {
  ready: (e) => `${e} is ready for review.`,
  failed: (e) => `${e} failed.`,
  cancelled: (e) => `Cancelled ${e}.`
};
function ce({ label: e, value: s, options: i, onValueChange: l, reduced: o }) {
  const c = i.find((d) => d.value === s) ?? i[0];
  return c ? /* @__PURE__ */ t(
    lt,
    {
      align: "start",
      items: [{ type: "label", label: e }, { type: "radio", value: s, onValueChange: l, options: i }],
      trigger: /* @__PURE__ */ r("button", { type: "button", className: n.chip, "aria-label": `${e}: ${c.label}`, children: [
        /* @__PURE__ */ t(qe, { k: c.value, reduced: o, children: /* @__PURE__ */ r("span", { className: n.chipValue, children: [
          c.icon,
          /* @__PURE__ */ t("span", { className: n.chipText, children: c.label })
        ] }) }),
        /* @__PURE__ */ t($e, { className: n.chipChevron })
      ] })
    }
  ) : null;
}
function Ua({ task: e, reduced: s, onUndo: i }) {
  const [l, o] = k(e);
  e && e !== l && o(e);
  const c = v(null), d = !!e;
  return y(() => {
    const u = c.current;
    u && (d && u.dataset.state !== "open" && (u.style.height = "0px", u.style.opacity = "0"), u.dataset.state = d ? "open" : "closed", I(u, d, { reduced: s, onDone: d ? void 0 : () => o(null) }));
  }, [d, !!l]), y(() => () => X(c.current), []), l ? /* @__PURE__ */ t("div", { ref: c, className: n.clip, inert: !d || void 0, children: /* @__PURE__ */ r("div", { className: n.undo, children: [
    /* @__PURE__ */ r("span", { className: n.undoText, children: [
      "Archived ",
      /* @__PURE__ */ t("span", { className: n.undoTitle, children: l.title })
    ] }),
    /* @__PURE__ */ r(L, { variant: "secondary", size: "sm", className: n.cardButton, onClick: () => i(l), children: [
      /* @__PURE__ */ t(oa, {}),
      "Undo"
    ] })
  ] }) }) : null;
}
function ns({
  tasks: e,
  repositories: s,
  models: i,
  onStart: l,
  onCreatePullRequest: o,
  onCancel: c,
  onRetry: d,
  onArchive: u,
  onRestore: p,
  filter: _,
  defaultFilter: x = "all",
  onFilterChange: $,
  className: b
}) {
  const w = Ce(), N = ot(), [R, E] = k(x), C = _ ?? R, V = (a) => {
    _ === void 0 && E(a), $?.(a);
  }, [Z, A] = k(() => /* @__PURE__ */ new Set()), [D, m] = k(null), [O, ue] = k({}), [Le, T] = k(""), [z, he] = k(""), [U, Q] = k({ repo: "", branch: "", model: "" }), G = s.find((a) => a.name === U.repo) ?? s[0], F = G?.name ?? "", pe = G?.branches.includes(U.branch) ? U.branch : G?.defaultBranch ?? "", H = (i.find((a) => a.id === U.model) ?? i[0])?.id ?? "", [me, J] = k(!1), [B, ee] = k(null), fe = v(null), te = v(null), M = v(null), _e = e.some((a) => P(a.status)), [Pe, ge] = k(() => Date.now());
  ae(() => {
    if (!_e) return;
    ge(Date.now());
    const a = setInterval(() => ge(Date.now()), 1e3);
    return () => clearInterval(a);
  }, [_e]);
  const ve = v(new Map(e.map((a) => [a.id, a])));
  ae(() => {
    for (const a of e) {
      const h = ve.current.get(a.id);
      if (!h) continue;
      const g = za[a.status];
      a.pullRequest && !h.pullRequest ? T(`Opened pull request #${a.pullRequest.number} for ${a.title}.`) : g && h.status !== a.status && P(h.status) && T(g(a.title));
    }
    ve.current = new Map(e.map((a) => [a.id, a]));
  }, [e]), ae(() => {
    if (!D) return;
    const a = setTimeout(() => m(null), Va);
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
  const q = le(() => e.filter((a) => be(a, C)), [e, C]), Ee = le(() => Object.fromEntries(se.map((a) => [a.value, e.filter((h) => be(h, a.value)).length])), [e]), [Ve, ze] = De(q, (a) => a.id), j = v(null), Ue = (a) => j.current ? j.current.has(a) ? "grow" : "fresh" : "none";
  y(() => {
    j.current ??= /* @__PURE__ */ new Set();
    for (const a of e) j.current.add(a.id);
  });
  const Ge = (a) => i.find((h) => h.id === a), ye = async () => {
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
  }, je = (a) => {
    rt(a) || st(a, "enter") && (a.preventDefault(), ye());
  };
  y(() => {
    const a = te.current;
    a && (a.style.height = "auto", a.style.height = `${a.scrollHeight + (a.offsetHeight - a.clientHeight)}px`);
  }, [z]);
  const ne = (a, h) => ue((g) => ({ ...g, [a]: h })), We = (a) => {
    o && (ne(a.id, "creating"), Promise.resolve().then(() => o(a)).then(
      () => {
        ne(a.id, "idle"), M.current = { id: a.id, target: "toggle" };
      },
      () => {
        ne(a.id, "error"), T(`The pull request for ${a.title} could not be opened.`);
      }
    ));
  }, Ke = (a) => {
    c?.(a), M.current = { id: a.id, target: d ? "retry" : "toggle" };
  }, Ye = (a) => {
    d?.(a), ue(({ [a.id]: h, ...g }) => g), T(`Retrying ${a.title}.`), M.current = { id: a.id, target: c ? "cancel" : "toggle" };
  }, Xe = (a) => {
    u?.(a);
    const h = q.findIndex((at) => at.id === a.id), g = q[h + 1] ?? q[h - 1];
    M.current = g ? { id: g.id, target: "toggle" } : "composer", p && m(a), T(`Archived ${a.title}.`);
  }, Ze = (a) => {
    p?.(a), m(null), T(`Restored ${a.title}.`), M.current = { id: a.id, target: "toggle" };
  }, Qe = (a) => A((h) => {
    const g = new Set(h);
    return g.delete(a) || g.add(a), g;
  }), Je = se.map((a) => ({ value: a.value, label: a.label, accessory: /* @__PURE__ */ t($a, { value: Ee[a.value], reduced: N }) })), et = s.map((a) => ({ value: a.name, label: a.name, icon: /* @__PURE__ */ t(oe, { className: n.optionMark }) })), tt = (G?.branches ?? []).map((a) => ({ value: a, label: a, icon: /* @__PURE__ */ t(Te, { className: n.optionMark }) })), nt = i.map((a) => ({ value: a.id, label: a.short, icon: /* @__PURE__ */ t(Oe, { provider: a.provider, className: n.optionMark }) })), ke = se.find((a) => a.value === C).empty, Ne = `${w}-prompt`, xe = `${w}-error`;
  return /* @__PURE__ */ t("div", { ref: fe, className: b ? `${n.root} ${b}` : n.root, "data-agent-tasks": "", children: /* @__PURE__ */ r("div", { className: n.panel, children: [
    /* @__PURE__ */ r("form", { className: n.composer, "aria-label": "New task", onSubmit: He, children: [
      /* @__PURE__ */ r("div", { className: n.field, children: [
        /* @__PURE__ */ t("label", { className: n.srOnly, htmlFor: Ne, children: "Describe a task" }),
        /* @__PURE__ */ t(
          "textarea",
          {
            ref: te,
            id: Ne,
            className: n.textarea,
            rows: 2,
            placeholder: "Describe a task",
            value: z,
            "aria-invalid": B ? !0 : void 0,
            "aria-describedby": B ? xe : void 0,
            onChange: (a) => {
              he(a.target.value), B && ee(null);
            },
            onKeyDown: je
          }
        ),
        /* @__PURE__ */ r("div", { className: n.bar, children: [
          /* @__PURE__ */ r("div", { className: n.pickers, children: [
            /* @__PURE__ */ t(ce, { label: "Repository", value: F, options: et, reduced: N, onValueChange: (a) => Q((h) => ({ ...h, repo: a, branch: "" })) }),
            /* @__PURE__ */ t(ce, { label: "Branch", value: pe, options: tt, reduced: N, onValueChange: (a) => Q((h) => ({ ...h, repo: F, branch: a })) }),
            /* @__PURE__ */ t(ce, { label: "Model", value: H, options: nt, reduced: N, onValueChange: (a) => Q((h) => ({ ...h, model: a })) })
          ] }),
          /* @__PURE__ */ r("div", { className: n.submit, children: [
            /* @__PURE__ */ r("kbd", { "aria-hidden": "true", className: n.hint, children: [
              /* @__PURE__ */ t("kbd", { className: n.key, children: "⌘" }),
              /* @__PURE__ */ t("kbd", { className: n.key, children: "↵" })
            ] }),
            /* @__PURE__ */ r(L, { type: "submit", size: "sm", className: n.start, disabled: !z.trim() || !F || !H, loading: me, children: [
              /* @__PURE__ */ t("span", { className: n.startText, children: "Start" }),
              /* @__PURE__ */ t(Qn, { className: n.startIcon })
            ] })
          ] })
        ] })
      ] }),
      B && /* @__PURE__ */ t("p", { id: xe, className: n.error, role: "alert", children: B })
    ] }),
    /* @__PURE__ */ t("div", { className: n.toolbar, children: /* @__PURE__ */ t(dt, { label: "Filter tasks", options: Je, value: C, onValueChange: V, className: n.filters }) }),
    /* @__PURE__ */ r("ul", { className: n.list, "aria-label": "Tasks", children: [
      Ve.map(({ key: a, item: h, exiting: g }) => /* @__PURE__ */ t(
        Ea,
        {
          task: h,
          model: Ge(h.model),
          now: Pe,
          detailsId: `${w}-${h.id}-details`,
          expanded: Z.has(h.id),
          prPhase: O[h.id] ?? "idle",
          enter: Ue(h.id),
          exiting: g,
          reduced: N,
          onToggle: () => Qe(h.id),
          onCreatePullRequest: o && (() => We(h)),
          onCancel: c && (() => Ke(h)),
          onRetry: d && (() => Ye(h)),
          onArchive: u && (() => Xe(h)),
          onExited: () => ze(a)
        },
        a
      )),
      q.length === 0 && /* @__PURE__ */ r("li", { className: n.empty, children: [
        /* @__PURE__ */ t("span", { className: n.emptyTitle, children: ke[0] }),
        /* @__PURE__ */ t("span", { className: n.emptyBody, children: ke[1] })
      ] }, `empty-${C}`)
    ] }),
    /* @__PURE__ */ t(Ua, { task: D, reduced: N, onUndo: Ze }),
    /* @__PURE__ */ t("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: Le })
  ] }) });
}
export {
  ns as AgentTasks
};
