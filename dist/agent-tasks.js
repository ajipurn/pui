import "./agent-tasks.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as c, Fragment as k } from "react/jsx-runtime";
import { c as st } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as ct } from "@ui-sdk/core";
/* empty css                               */
import { useId as Me, useState as N, useCallback as rt, useRef as v, useLayoutEffect as y, useMemo as le, useEffect as ne } from "react";
import { IconButton as it, Button as L } from "./button.js";
import { DropdownMenu as lt } from "./dropdown-menu.js";
import { u as ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as dt } from "./segmented-control.js";
import { S as ut, T as ht } from "./chunks/spring-D7E6BJgv.js";
import { Tooltip as ft } from "./tooltip.js";
import { S as $e } from "./chunks/swap-HkFMuNJ0.js";
const pt = "_root_f7aca_1", mt = "_panel_f7aca_22", _t = "_srOnly_f7aca_35", gt = "_mark_f7aca_48", vt = "_claude_f7aca_53", yt = "_composer_f7aca_58", Nt = "_field_f7aca_63", xt = "_textarea_f7aca_72", wt = "_bar_f7aca_102", bt = "_pickers_f7aca_109", Ct = "_lucideMark_f7aca_119", Mt = "_optionMark_f7aca_125", $t = "_chip_f7aca_133", Tt = "_chipValue_f7aca_176", St = "_chipText_f7aca_189", kt = "_chipChevron_f7aca_196", It = "_submit_f7aca_204", Rt = "_hint_f7aca_211", Ot = "_key_f7aca_224", Ft = "_startIcon_f7aca_241", At = "_error_f7aca_248", Dt = "_toolbar_f7aca_256", Bt = "_filters_f7aca_263", qt = "_count_f7aca_267", Lt = "_countClip_f7aca_274", Pt = "_list_f7aca_286", Et = "_card_f7aca_293", Vt = "_chevron_f7aca_332", zt = "_summary_f7aca_355", Ut = "_toggle_f7aca_360", Gt = "_titleRow_f7aca_392", Ht = "_title_f7aca_392", jt = "_time_f7aca_412", Wt = "_meta_f7aca_436", Kt = "_metaItem_f7aca_448", Yt = "_metaText_f7aca_466", Xt = "_stateRow_f7aca_472", Zt = "_fade_f7aca_481", Qt = "_fadeItem_f7aca_486", Jt = "_stateFade_f7aca_493", ea = "_swapItem_f7aca_502", ta = "_stateLine_f7aca_527", aa = "_status_f7aca_535", na = "_spin_f7aca_565", sa = "_live_f7aca_575", ca = "_liveText_f7aca_579", ra = "_shimmer_f7aca_586", ia = "_quietFact_f7aca_623", la = "_reason_f7aca_629", oa = "_diff_f7aca_635", da = "_diffNumbers_f7aca_645", ua = "_add_f7aca_650", ha = "_del_f7aca_654", fa = "_diffBar_f7aca_658", pa = "_diffAdd_f7aca_667", ma = "_diffDel_f7aca_668", _a = "_diffFiles_f7aca_681", ga = "_fact_f7aca_685", va = "_swap_f7aca_502", ya = "_actionsSwap_f7aca_743", Na = "_actions_f7aca_743", xa = "_cardButton_f7aca_754", wa = "_prChip_f7aca_760", ba = "_clip_f7aca_799", Ca = "_details_f7aca_803", Ma = "_section_f7aca_811", $a = "_sectionTitle_f7aca_817", Ta = "_sectionCount_f7aca_828", Sa = "_quiet_f7aca_623", ka = "_steps_f7aca_841", Ia = "_files_f7aca_842", Ra = "_step_f7aca_841", Oa = "_stepRow_f7aca_853", Fa = "_file_f7aca_842", Aa = "_stepIcon_f7aca_868", Da = "_fileIcon_f7aca_869", Ba = "_stepText_f7aca_892", qa = "_stepTime_f7aca_902", La = "_stepDetail_f7aca_907", Pa = "_path_f7aca_926", Ea = "_dir_f7aca_935", Va = "_base_f7aca_943", za = "_fileStat_f7aca_950", Ua = "_empty_f7aca_960", Ga = "_emptyTitle_f7aca_969", Ha = "_emptyBody_f7aca_975", ja = "_undo_f7aca_981", Wa = "_undoText_f7aca_991", Ka = "_undoTitle_f7aca_1001", Ya = "_start_f7aca_241", Xa = "_startText_f7aca_1042", a = {
  root: pt,
  panel: mt,
  srOnly: _t,
  mark: gt,
  claude: vt,
  composer: yt,
  field: Nt,
  textarea: xt,
  bar: wt,
  pickers: bt,
  lucideMark: Ct,
  optionMark: Mt,
  chip: $t,
  chipValue: Tt,
  chipText: St,
  chipChevron: kt,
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
  swapItem: ea,
  stateLine: ta,
  status: aa,
  spin: na,
  live: sa,
  liveText: ca,
  shimmer: ra,
  quietFact: ia,
  reason: la,
  diff: oa,
  diffNumbers: da,
  add: ua,
  del: ha,
  diffBar: fa,
  diffAdd: pa,
  diffDel: ma,
  diffFiles: _a,
  fact: ga,
  swap: va,
  actionsSwap: ya,
  actions: Na,
  cardButton: xa,
  prChip: wa,
  clip: ba,
  details: Ca,
  section: Ma,
  sectionTitle: $a,
  sectionCount: Ta,
  quiet: Sa,
  steps: ka,
  files: Ia,
  step: Ra,
  stepRow: Oa,
  file: Fa,
  stepIcon: Aa,
  fileIcon: Da,
  stepText: Ba,
  stepTime: qa,
  stepDetail: La,
  path: Pa,
  dir: Ea,
  base: Va,
  fileStat: za,
  empty: Ua,
  emptyTitle: Ga,
  emptyBody: Ha,
  undo: ja,
  undoText: Wa,
  undoTitle: Ka,
  start: Ya,
  startText: Xa
};
function m({ name: e, className: s, children: r }) {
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
      children: r
    }
  );
}
const Te = (e) => /* @__PURE__ */ t(m, { name: "chevron-down", ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), Se = (e) => /* @__PURE__ */ c(m, { name: "git-branch", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M15 6a9 9 0 0 0-9 9V3" }),
  /* @__PURE__ */ t("circle", { cx: "18", cy: "6", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "18", r: "3" })
] }), Za = (e) => /* @__PURE__ */ c(m, { name: "arrow-up", ...e, children: [
  /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ t("path", { d: "M12 19V5" })
] }), ke = (e) => /* @__PURE__ */ t(m, { name: "loader-circle", ...e, children: /* @__PURE__ */ t("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Ie = (e) => /* @__PURE__ */ t(m, { name: "square", ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Qa = (e) => /* @__PURE__ */ t(m, { name: "check", ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), Ja = (e) => /* @__PURE__ */ c(m, { name: "circle-check", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Re = (e) => /* @__PURE__ */ c(m, { name: "circle-x", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m15 9-6 6" }),
  /* @__PURE__ */ t("path", { d: "m9 9 6 6" })
] }), en = (e) => /* @__PURE__ */ c(m, { name: "circle-slash", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "9", x2: "15", y1: "15", y2: "9" })
] }), tn = (e) => /* @__PURE__ */ c(m, { name: "clock-3", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "M12 6v6h4.5" })
] }), an = (e) => /* @__PURE__ */ c(m, { name: "git-merge", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "18", cy: "18", r: "3" }),
  /* @__PURE__ */ t("circle", { cx: "6", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M6 21V9a9 9 0 0 0 9 9" })
] }), nn = (e) => /* @__PURE__ */ c(m, { name: "shield-check", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m9 12 2 2 4-4" })
] }), sn = (e) => /* @__PURE__ */ c(m, { name: "shield-x", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ t("path", { d: "m14.5 9.5-5 5" }),
  /* @__PURE__ */ t("path", { d: "m9.5 9.5 5 5" })
] }), cn = (e) => /* @__PURE__ */ t(m, { name: "shield", ...e, children: /* @__PURE__ */ t("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }) }), rn = (e) => /* @__PURE__ */ c(m, { name: "git-pull-request-arrow", ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M5 9v12" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" })
] }), ln = (e) => /* @__PURE__ */ c(m, { name: "archive", ...e, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ t("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ t("path", { d: "M10 12h4" })
] }), be = (e) => /* @__PURE__ */ c(m, { name: "rotate-ccw", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), on = (e) => /* @__PURE__ */ c(m, { name: "undo-2", ...e, children: [
  /* @__PURE__ */ t("path", { d: "M9 14 4 9l5-5" }),
  /* @__PURE__ */ t("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
] }), de = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", dn = (e) => /* @__PURE__ */ c(m, { name: "file-plus", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" }),
  /* @__PURE__ */ t("path", { d: "M12 18v-6" })
] }), un = (e) => /* @__PURE__ */ c(m, { name: "file-diff", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M9 10h6" }),
  /* @__PURE__ */ t("path", { d: "M12 13V7" }),
  /* @__PURE__ */ t("path", { d: "M9 17h6" })
] }), hn = (e) => /* @__PURE__ */ c(m, { name: "file-minus", ...e, children: [
  /* @__PURE__ */ t("path", { d: de }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M9 15h6" })
] });
function oe({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "GitHub", className: e ? `${a.mark} ${e}` : a.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) });
}
function fn({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: `${a.mark} ${a.claude}${e ? ` ${e}` : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function pn({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", className: e ? `${a.mark} ${e}` : a.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
const W = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function mn({ className: e }) {
  const s = Me();
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", className: e ? `${a.mark} ${e}` : a.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t("path", { d: W, fill: "#3186FF" }),
    /* @__PURE__ */ t("path", { d: W, fill: `url(#${s}-0)` }),
    /* @__PURE__ */ t("path", { d: W, fill: `url(#${s}-1)` }),
    /* @__PURE__ */ t("path", { d: W, fill: `url(#${s}-2)` }),
    /* @__PURE__ */ c("defs", { children: [
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ t("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function Oe({ provider: e, className: s }) {
  return e === "anthropic" ? /* @__PURE__ */ t(fn, { className: s }) : e === "openai" ? /* @__PURE__ */ t(pn, { className: s }) : /* @__PURE__ */ t(mn, { className: s });
}
const se = [
  { value: "all", label: "All", empty: ["No tasks yet", "Describe a task above. An agent works on it in the background and comes back with a branch to review."] },
  { value: "running", label: "Running", empty: ["Nothing running", "Started tasks show here while an agent works on them."] },
  { value: "review", label: "Ready for review", empty: ["Nothing to review", "Finished runs wait here until you open a pull request."] },
  { value: "merged", label: "Merged", empty: ["Nothing merged yet", "Pull requests from agent runs land here once they merge."] }
], P = (e) => e === "queued" || e === "setting-up" || e === "running";
function Ce(e, s) {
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
}, _n = { done: "Done", active: "In progress", failed: "Failed", stopped: "Stopped" }, gn = { added: "Added", modified: "Modified", deleted: "Deleted" };
function Fe(e) {
  const s = Math.max(0, Math.floor(e));
  if (s < 60) return `${s}s`;
  const r = Math.floor(s / 3600), l = Math.floor(s % 3600 / 60), o = s % 60;
  return r ? l ? `${r}h ${l}m` : `${r}h` : o ? `${l}m ${o}s` : `${l}m`;
}
const ce = (e, s) => `${e} ${s}${e === 1 ? "" : "s"}`;
function vn(e) {
  const s = Math.max(0, Math.floor(e)), r = Math.floor(s / 3600), l = Math.floor(s % 3600 / 60), o = s % 60;
  return [r && ce(r, "hour"), l && ce(l, "minute"), (o || s === 0) && !r && ce(o, "second")].filter(Boolean).join(" ");
}
function yn(e) {
  return e.reduce((s, r) => ({ additions: s.additions + r.additions, deletions: s.deletions + r.deletions, files: s.files + 1 }), {
    additions: 0,
    deletions: 0,
    files: 0
  });
}
function Nn({ additions: e, deletions: s }) {
  const r = e + s;
  return r ? Math.round(e / r * 100) : 100;
}
function xn(e) {
  const s = e.lastIndexOf("/");
  return s < 0 ? { dir: "", base: e } : { dir: e.slice(0, s + 1), base: e.slice(s + 1) };
}
const wn = 16, bn = 24, Cn = 25;
function Ae(e, s, r, l, o) {
  const i = new ut(e, { omega: r, eps: Math.max(0.01, Math.abs(s - e) * 5e-4) });
  i.target = s;
  const d = new ht((u) => (i.step(u), l(i.x), i.resting ? (o?.(), !1) : !0));
  return l(e), d.kick(), () => d.stop();
}
function Mn(e) {
  if (e <= 0) return 0;
  if (e >= 1) return 1;
  const s = (i) => 3 * 0.22 * i * (1 - i) ** 2 + 3 * 0.36 * i * i * (1 - i) + i ** 3, r = (i) => 3 * i * (1 - i) ** 2 + 3 * i * i * (1 - i) + i ** 3;
  let l = 0, o = 1;
  for (let i = 0; i < 20; i++) {
    const d = (l + o) / 2;
    s(d) < e ? l = d : o = d;
  }
  return r((l + o) / 2);
}
const Y = /* @__PURE__ */ new WeakMap();
function I(e, s, { reduced: r, fadeMs: l, onDone: o }) {
  Y.get(e)?.();
  const i = () => {
    e.style.height = s ? "" : "0px", e.style.opacity = s ? "" : "0", Y.delete(e), o?.();
  };
  if (r) {
    i();
    return;
  }
  const d = e.getBoundingClientRect().height, u = Number(getComputedStyle(e).opacity), f = s ? e.scrollHeight : 0, _ = s ? 1 : 0, w = performance.now(), T = Math.abs(f - d) || 1, C = Ae(
    d,
    f,
    wn,
    (b) => {
      e.style.height = `${Math.max(0, b)}px`;
      const x = l ? Mn((performance.now() - w) / l) : Math.min(1, Math.abs(b - d) / T);
      e.style.opacity = String(u + (_ - u) * x);
    },
    i
  );
  Y.set(e, C);
}
function X(e) {
  e && Y.get(e)?.();
}
function De(e, s) {
  const [r, l] = N(() => ({ items: e, entries: e.map((d) => ({ key: s(d), item: d, exiting: !1 })) }));
  let o = r.entries;
  r.items !== e && (o = $n(r.entries, e, s), l({ items: e, entries: o }));
  const i = rt(
    (d) => l((u) => ({ ...u, entries: u.entries.filter((f) => !(f.key === d && f.exiting)) })),
    []
  );
  return [o, i];
}
function $n(e, s, r) {
  const l = s.map((i) => ({ key: r(i), item: i, exiting: !1 })), o = new Set(l.map((i) => i.key));
  return e.forEach((i, d) => {
    if (o.has(i.key)) return;
    let u = 0;
    for (let f = d - 1; f >= 0; f--) {
      const _ = l.findIndex((w) => w.key === e[f].key);
      if (_ >= 0) {
        u = _ + 1;
        break;
      }
    }
    l.splice(u, 0, { ...i, exiting: !0 });
  }), l;
}
function Be({ k: e, reduced: s, rise: r = "state", className: l, itemClassName: o, title: i, children: d }) {
  return /* @__PURE__ */ t(
    $e,
    {
      swapKey: e,
      reduced: s,
      className: l ? `${a.fade} ${l}` : a.fade,
      "data-rise": r,
      itemClassName: o ? `${a.fadeItem} ${o}` : a.fadeItem,
      itemProps: { title: i },
      children: d
    }
  );
}
function qe({ k: e, reduced: s, align: r = "start", className: l, children: o }) {
  return /* @__PURE__ */ t(
    $e,
    {
      swapKey: e,
      reduced: s,
      className: l ? `${a.swap} ${l}` : a.swap,
      "data-align": r,
      itemClassName: a.swapItem,
      width: { omega: bn, eps: 0.01 },
      children: o
    }
  );
}
function Tn({ value: e, reduced: s }) {
  const [r, l] = N({ value: e, prev: null });
  r.value !== e && l({ value: e, prev: s ? null : r.value });
  const o = v(null), i = v(null);
  return y(() => {
    const { prev: d } = r;
    if (d === null) return;
    const u = r.value > d ? 1 : -1;
    return Ae(
      0,
      1,
      Cn,
      (f) => {
        o.current && (o.current.style.transform = `translateY(${(1 - f) * 0.7 * u}em)`, o.current.style.opacity = String(f)), i.current && (i.current.style.transform = `translateY(${-f * 0.7 * u}em)`, i.current.style.opacity = String(1 - f));
      },
      () => l((f) => f.prev === d ? { ...f, prev: null } : f)
    );
  }, [r]), /* @__PURE__ */ c("span", { className: a.count, children: [
    /* @__PURE__ */ t("span", { className: a.srOnly, children: e }),
    /* @__PURE__ */ c("span", { className: a.countClip, "aria-hidden": "true", children: [
      r.prev !== null && /* @__PURE__ */ t("span", { ref: i, children: r.prev }, `was-${r.prev}`),
      /* @__PURE__ */ t("span", { ref: o, children: r.value }, r.value)
    ] })
  ] });
}
function Sn(e) {
  return P(e.status) ? "cancel" : e.status === "failed" || e.status === "cancelled" ? "retry" : e.pullRequest ? "pr" : "create";
}
const re = (e, s) => `${e} ${s}${e === 1 ? "" : "s"}`;
function kn({ files: e }) {
  const s = yn(e), r = Nn(s);
  return /* @__PURE__ */ c("span", { className: a.diff, children: [
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      re(s.additions, "line"),
      " added, ",
      s.deletions,
      " removed,",
      " ",
      re(s.files, "file"),
      " changed"
    ] }),
    /* @__PURE__ */ c("span", { className: a.diffNumbers, "aria-hidden": "true", children: [
      /* @__PURE__ */ c("span", { className: a.add, children: [
        "+",
        s.additions
      ] }),
      /* @__PURE__ */ c("span", { className: a.del, children: [
        "−",
        s.deletions
      ] })
    ] }),
    /* @__PURE__ */ c("span", { className: a.diffBar, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: a.diffAdd, style: { flexGrow: r } }),
      /* @__PURE__ */ t("span", { className: a.diffDel, style: { flexGrow: 100 - r } })
    ] }),
    /* @__PURE__ */ t("span", { className: a.diffFiles, "aria-hidden": "true", children: re(s.files, "file") })
  ] });
}
function In({ task: e }) {
  if (!e.checks) return null;
  const [s, r, l] = e.checks === "passed" ? ["success", /* @__PURE__ */ t(nn, {}, "i"), "Checks passed"] : e.checks === "failed" ? ["danger", /* @__PURE__ */ t(sn, {}, "i"), "Checks failed"] : ["quiet", /* @__PURE__ */ t(cn, {}, "i"), "Checks running"];
  return /* @__PURE__ */ c("span", { className: a.fact, "data-tone": s, children: [
    r,
    /* @__PURE__ */ t("span", { children: l })
  ] });
}
function Rn({ task: e, reduced: s }) {
  const r = [...e.steps ?? []].reverse().find((o) => o.state === "active")?.text, l = e.status === "setting-up" ? e.step ?? K["setting-up"] : e.step ?? r ?? K.running;
  return /* @__PURE__ */ c("span", { className: a.status, "data-status": e.status, children: [
    /* @__PURE__ */ t(ke, { className: a.spin }),
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      K[e.status],
      ": "
    ] }),
    /* @__PURE__ */ t(
      Be,
      {
        k: l,
        reduced: s,
        rise: "live",
        className: a.live,
        itemClassName: `${a.liveText} ${a.shimmer}`,
        title: l,
        children: l
      }
    )
  ] });
}
const On = {
  queued: () => /* @__PURE__ */ t(tn, {}),
  ready: () => /* @__PURE__ */ t(Ja, {}),
  merged: () => /* @__PURE__ */ t(an, {}),
  failed: () => /* @__PURE__ */ t(Re, {}),
  cancelled: () => /* @__PURE__ */ t(en, {})
};
function Fn({ task: e, reduced: s }) {
  if (e.status === "running" || e.status === "setting-up")
    return /* @__PURE__ */ t("span", { className: a.stateLine, children: /* @__PURE__ */ t(Rn, { task: e, reduced: s }) });
  const r = e.files ?? [], l = e.status === "ready" || e.status === "merged";
  return /* @__PURE__ */ c("span", { className: a.stateLine, children: [
    /* @__PURE__ */ c("span", { className: a.status, "data-status": e.status, children: [
      On[e.status](),
      /* @__PURE__ */ t("span", { children: K[e.status] })
    ] }),
    e.status === "queued" && /* @__PURE__ */ t("span", { className: a.quietFact, children: "Waiting for a runner" }),
    l && r.length > 0 && /* @__PURE__ */ t(kn, { files: r }),
    l && /* @__PURE__ */ t(In, { task: e }),
    e.status === "failed" && e.error && /* @__PURE__ */ t("span", { className: a.reason, children: e.error })
  ] });
}
function An(e, s) {
  const r = e.state ?? (s.status === "merged" ? "merged" : "open");
  return r === "merged" ? "" : ` ${r}`;
}
const Dn = {
  done: () => /* @__PURE__ */ t(Qa, {}),
  active: () => /* @__PURE__ */ t(ke, { className: a.spin }),
  failed: () => /* @__PURE__ */ t(Re, {}),
  stopped: () => /* @__PURE__ */ t(Ie, {})
};
function Bn({
  step: e,
  appear: s,
  exiting: r,
  open: l,
  reduced: o,
  onExited: i
}) {
  const d = v(null);
  return y(() => {
    const u = d.current;
    !u || !s || o || !l || (u.style.height = "0px", u.style.opacity = "0", I(u, !0, { reduced: o }));
  }, []), y(() => {
    const u = d.current;
    !u || !r || (!l || o ? i() : I(u, !1, { reduced: o, onDone: i }));
  }, [r]), y(() => () => X(d.current), []), /* @__PURE__ */ c(
    "li",
    {
      ref: d,
      className: a.step,
      "data-state": e.state,
      "aria-hidden": r || void 0,
      children: [
        /* @__PURE__ */ c("span", { className: a.stepRow, children: [
          /* @__PURE__ */ t("span", { className: a.stepIcon, children: Dn[e.state]() }),
          /* @__PURE__ */ c("span", { className: a.srOnly, children: [
            _n[e.state],
            ": "
          ] }),
          /* @__PURE__ */ t("span", { className: a.stepText, children: e.text }),
          e.seconds !== void 0 && /* @__PURE__ */ t("span", { className: a.stepTime, children: Fe(e.seconds) })
        ] }),
        e.detail && /* @__PURE__ */ t("span", { className: a.stepDetail, children: e.detail })
      ]
    }
  );
}
function qn({
  steps: e,
  open: s,
  reduced: r
}) {
  const l = le(
    () => e.map((u, f) => ({ ...u, key: `${f}-${u.state}` })),
    [e]
  ), [o, i] = De(l, (u) => u.key), d = v(!1);
  return y(() => {
    d.current = !0;
  }, []), /* @__PURE__ */ t("ol", { className: a.steps, children: o.map((u) => /* @__PURE__ */ t(
    Bn,
    {
      step: u.item,
      appear: d.current,
      exiting: u.exiting,
      open: s,
      reduced: r,
      onExited: () => i(u.key)
    },
    u.key
  )) });
}
const Ln = {
  added: () => /* @__PURE__ */ t(dn, {}),
  modified: () => /* @__PURE__ */ t(un, {}),
  deleted: () => /* @__PURE__ */ t(hn, {})
};
function Pn({ file: e }) {
  const { dir: s, base: r } = xn(e.path);
  return /* @__PURE__ */ c("li", { className: a.file, "data-change": e.change, children: [
    /* @__PURE__ */ t("span", { className: a.fileIcon, children: Ln[e.change]() }),
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      gn[e.change],
      ": "
    ] }),
    /* @__PURE__ */ c("span", { className: a.path, title: e.path, children: [
      s && /* @__PURE__ */ t("span", { className: a.dir, children: s }),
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
function En(e) {
  const {
    task: s,
    model: r,
    now: l,
    detailsId: o,
    expanded: i,
    prPhase: d,
    enter: u,
    exiting: f,
    reduced: _
  } = e, w = v(null), T = v(null), C = Sn(s), b = P(s.status), x = ((b ? l : s.finishedAt ?? l) - s.startedAt) / 1e3, R = s.files ?? [], E = s.steps ?? [];
  y(() => {
    const p = w.current;
    if (!p || u === "none" || _ || (p.style.height = "0px", p.style.opacity = "0", I(p, !0, { reduced: _, fadeMs: 200 }), u !== "fresh")) return;
    p.dataset.fresh = "";
    const O = setTimeout(() => delete p.dataset.fresh, 1800);
    return () => clearTimeout(O);
  }, []);
  const M = v(!1);
  y(() => {
    const p = w.current;
    p && (f ? I(p, !1, { reduced: _, fadeMs: 200, onDone: e.onExited }) : M.current && I(p, !0, { reduced: _, fadeMs: 200 }), M.current = f);
  }, [f]);
  const V = v(!0);
  y(() => {
    const p = T.current;
    if (p) {
      if (V.current) {
        V.current = !1, i || (p.style.height = "0px", p.style.opacity = "0");
        return;
      }
      I(p, i, { reduced: _ });
    }
  }, [i]), y(
    () => () => {
      X(w.current), X(T.current);
    },
    []
  );
  const Z = /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ t("span", { className: a.time, "aria-hidden": "true", children: Fe(x) }),
    /* @__PURE__ */ c("span", { className: a.srOnly, children: [
      ", ",
      b ? "running for" : "took",
      " ",
      vn(x)
    ] })
  ] }), A = e.onArchive && /* @__PURE__ */ t(ft, { content: "Archive", children: /* @__PURE__ */ t(it, { variant: "ghost", size: "sm", className: a.cardButton, "data-focus": "archive", "aria-label": `Archive ${s.title}`, onClick: e.onArchive, children: /* @__PURE__ */ t(ln, {}) }) }), D = {
    cancel: () => e.onCancel && /* @__PURE__ */ c(L, { variant: "secondary", size: "sm", className: a.cardButton, "data-focus": "cancel", "aria-label": `Cancel ${s.title}`, onClick: e.onCancel, children: [
      /* @__PURE__ */ t(Ie, {}),
      "Cancel"
    ] }),
    retry: () => /* @__PURE__ */ c(k, { children: [
      e.onRetry && /* @__PURE__ */ c(L, { variant: "secondary", size: "sm", className: a.cardButton, "data-focus": "retry", "aria-label": `Retry ${s.title}`, onClick: e.onRetry, children: [
        /* @__PURE__ */ t(be, {}),
        "Retry"
      ] }),
      A
    ] }),
    create: () => /* @__PURE__ */ c(k, { children: [
      e.onCreatePullRequest && /* @__PURE__ */ t(L, { size: "sm", className: a.cardButton, "data-focus": "create", loading: d === "creating", onClick: e.onCreatePullRequest, children: d === "error" ? /* @__PURE__ */ c(k, { children: [
        /* @__PURE__ */ t(be, {}),
        "Try again"
      ] }) : /* @__PURE__ */ c(k, { children: [
        /* @__PURE__ */ t(rn, {}),
        "Create pull request"
      ] }) }),
      A
    ] }),
    pr: () => {
      const p = s.pullRequest, O = /* @__PURE__ */ c(k, { children: [
        /* @__PURE__ */ t(oe, {}),
        "PR #",
        p.number,
        An(p, s)
      ] });
      return /* @__PURE__ */ c(k, { children: [
        p.url ? /* @__PURE__ */ t("a", { className: a.prChip, href: p.url, target: "_blank", rel: "noreferrer", "data-focus": "pr", children: O }) : /* @__PURE__ */ t("span", { className: a.prChip, children: O }),
        A
      ] });
    }
  };
  return /* @__PURE__ */ c(
    "li",
    {
      ref: w,
      className: a.card,
      "data-task-id": s.id,
      "data-status": s.status,
      "data-open": i || void 0,
      "data-exiting": f || void 0,
      inert: f || void 0,
      children: [
        /* @__PURE__ */ c("div", { className: a.summary, children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: a.toggle,
              "data-focus": "toggle",
              "aria-expanded": i,
              "aria-controls": o,
              onClick: e.onToggle,
              children: [
                /* @__PURE__ */ c("span", { className: a.titleRow, children: [
                  /* @__PURE__ */ t("span", { className: a.title, children: s.title }),
                  Z,
                  /* @__PURE__ */ t(Te, { className: a.chevron })
                ] }),
                /* @__PURE__ */ c("span", { className: a.meta, children: [
                  /* @__PURE__ */ c("span", { className: a.metaItem, children: [
                    /* @__PURE__ */ t(oe, {}),
                    /* @__PURE__ */ t("span", { className: a.metaText, children: s.repo })
                  ] }),
                  /* @__PURE__ */ c("span", { className: a.metaItem, children: [
                    /* @__PURE__ */ t(Se, { className: a.lucideMark }),
                    /* @__PURE__ */ t("span", { className: a.metaText, children: s.branch })
                  ] }),
                  r && /* @__PURE__ */ c("span", { className: a.metaItem, children: [
                    /* @__PURE__ */ t(Oe, { provider: r.provider }),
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
              "data-actions": C === "cancel" ? "compact" : "wide",
              children: [
                /* @__PURE__ */ t(Be, { k: s.status, reduced: _, className: a.stateFade, children: /* @__PURE__ */ t(Fn, { task: s, reduced: _ }) }),
                /* @__PURE__ */ t(
                  qe,
                  {
                    k: C,
                    reduced: _,
                    align: "end",
                    className: a.actionsSwap,
                    children: /* @__PURE__ */ t("span", { className: a.actions, children: D[C]() })
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: T,
            id: o,
            className: a.clip,
            inert: !i || void 0,
            children: /* @__PURE__ */ c(
              "div",
              {
                className: a.details,
                "data-files": R.length > 0 || void 0,
                children: [
                  /* @__PURE__ */ c(
                    "section",
                    {
                      className: a.section,
                      "aria-labelledby": `${o}-steps`,
                      children: [
                        /* @__PURE__ */ t("span", { id: `${o}-steps`, className: a.sectionTitle, children: "Steps" }),
                        E.length ? /* @__PURE__ */ t(qn, { steps: E, open: i, reduced: _ }) : /* @__PURE__ */ t("p", { className: a.quiet, children: "Waiting for a runner" })
                      ]
                    }
                  ),
                  R.length > 0 && /* @__PURE__ */ c(
                    "section",
                    {
                      className: a.section,
                      "aria-labelledby": `${o}-files`,
                      children: [
                        /* @__PURE__ */ c("span", { id: `${o}-files`, className: a.sectionTitle, children: [
                          "Changed files",
                          /* @__PURE__ */ t("span", { className: a.sectionCount, children: R.length })
                        ] }),
                        /* @__PURE__ */ t("ul", { className: a.files, children: R.map((p) => /* @__PURE__ */ t(Pn, { file: p }, p.path)) })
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
const Vn = 6e3, zn = {
  ready: (e) => `${e} is ready for review.`,
  failed: (e) => `${e} failed.`,
  cancelled: (e) => `Cancelled ${e}.`
};
function ie({ label: e, value: s, options: r, onValueChange: l, reduced: o }) {
  const i = r.find((d) => d.value === s) ?? r[0];
  return i ? /* @__PURE__ */ t(
    lt,
    {
      align: "start",
      items: [{ type: "label", label: e }, { type: "radio", value: s, onValueChange: l, options: r }],
      trigger: /* @__PURE__ */ c("button", { type: "button", className: a.chip, "aria-label": `${e}: ${i.label}`, children: [
        /* @__PURE__ */ t(qe, { k: i.value, reduced: o, children: /* @__PURE__ */ c("span", { className: a.chipValue, children: [
          i.icon,
          /* @__PURE__ */ t("span", { className: a.chipText, children: i.label })
        ] }) }),
        /* @__PURE__ */ t(Te, { className: a.chipChevron })
      ] })
    }
  ) : null;
}
function Un({ task: e, reduced: s, onUndo: r }) {
  const [l, o] = N(e);
  e && e !== l && o(e);
  const i = v(null), d = !!e;
  return y(() => {
    const u = i.current;
    u && (d && u.dataset.state !== "open" && (u.style.height = "0px", u.style.opacity = "0"), u.dataset.state = d ? "open" : "closed", I(u, d, { reduced: s, onDone: d ? void 0 : () => o(null) }));
  }, [d, !!l]), y(() => () => X(i.current), []), l ? /* @__PURE__ */ t("div", { ref: i, className: a.clip, inert: !d || void 0, children: /* @__PURE__ */ c("div", { className: a.undo, children: [
    /* @__PURE__ */ c("span", { className: a.undoText, children: [
      "Archived ",
      /* @__PURE__ */ t("span", { className: a.undoTitle, children: l.title })
    ] }),
    /* @__PURE__ */ c(L, { variant: "secondary", size: "sm", className: a.cardButton, onClick: () => r(l), children: [
      /* @__PURE__ */ t(on, {}),
      "Undo"
    ] })
  ] }) }) : null;
}
function as({
  tasks: e,
  repositories: s,
  models: r,
  onStart: l,
  onCreatePullRequest: o,
  onCancel: i,
  onRetry: d,
  onArchive: u,
  onRestore: f,
  filter: _,
  defaultFilter: w = "all",
  onFilterChange: T,
  className: C
}) {
  const b = Me(), x = ot(), [R, E] = N(w), M = _ ?? R, V = (n) => {
    _ === void 0 && E(n), T?.(n);
  }, [Z, A] = N(() => /* @__PURE__ */ new Set()), [D, p] = N(null), [O, ue] = N({}), [Le, S] = N(""), [z, he] = N(""), [U, Q] = N({ repo: "", branch: "", model: "" }), G = s.find((n) => n.name === U.repo) ?? s[0], F = G?.name ?? "", fe = G?.branches.includes(U.branch) ? U.branch : G?.defaultBranch ?? "", H = (r.find((n) => n.id === U.model) ?? r[0])?.id ?? "", [pe, J] = N(!1), [B, ee] = N(null), me = v(null), te = v(null), $ = v(null), _e = e.some((n) => P(n.status)), [Pe, ge] = N(() => Date.now());
  ne(() => {
    if (!_e) return;
    ge(Date.now());
    const n = setInterval(() => ge(Date.now()), 1e3);
    return () => clearInterval(n);
  }, [_e]);
  const ve = v(new Map(e.map((n) => [n.id, n])));
  ne(() => {
    for (const n of e) {
      const h = ve.current.get(n.id);
      if (!h) continue;
      const g = zn[n.status];
      n.pullRequest && !h.pullRequest ? S(`Opened pull request #${n.pullRequest.number} for ${n.title}.`) : g && h.status !== n.status && P(h.status) && S(g(n.title));
    }
    ve.current = new Map(e.map((n) => [n.id, n]));
  }, [e]), ne(() => {
    if (!D) return;
    const n = setTimeout(() => p(null), Vn);
    return () => clearTimeout(n);
  }, [D]), y(() => {
    const n = $.current;
    if (!n) return;
    if (n === "composer") {
      te.current?.focus(), $.current = null;
      return;
    }
    const h = me.current?.querySelector(
      `li[data-task-id="${CSS.escape(n.id)}"]:not([data-exiting]) [data-focus="${n.target}"]:not([inert] *)`
    );
    h && (h.focus(), $.current = null);
  });
  const q = le(() => e.filter((n) => Ce(n, M)), [e, M]), Ee = le(() => Object.fromEntries(se.map((n) => [n.value, e.filter((h) => Ce(h, n.value)).length])), [e]), [Ve, ze] = De(q, (n) => n.id), j = v(null), Ue = (n) => j.current ? j.current.has(n) ? "grow" : "fresh" : "none";
  y(() => {
    j.current ??= /* @__PURE__ */ new Set();
    for (const n of e) j.current.add(n.id);
  });
  const Ge = (n) => r.find((h) => h.id === n), ye = async () => {
    const n = z.trim();
    if (!(!n || !F || !H || pe)) {
      J(!0);
      try {
        await l({ prompt: n, repo: F, branch: fe, model: H });
      } catch (h) {
        J(!1), ee(h instanceof Error && h.message ? h.message : "The task could not start. Try again.");
        return;
      }
      J(!1), he(""), ee(null), S(`Started ${n} on ${F}.`);
    }
  }, He = (n) => {
    n.preventDefault(), ye();
  }, je = (n) => {
    ct(n) || st(n, "enter") && (n.preventDefault(), ye());
  };
  y(() => {
    const n = te.current;
    n && (n.style.height = "auto", n.style.height = `${n.scrollHeight + (n.offsetHeight - n.clientHeight)}px`);
  }, [z]);
  const ae = (n, h) => ue((g) => ({ ...g, [n]: h })), We = (n) => {
    o && (ae(n.id, "creating"), Promise.resolve().then(() => o(n)).then(
      () => {
        ae(n.id, "idle"), $.current = { id: n.id, target: "toggle" };
      },
      () => {
        ae(n.id, "error"), S(`The pull request for ${n.title} could not be opened.`);
      }
    ));
  }, Ke = (n) => {
    i?.(n), $.current = { id: n.id, target: d ? "retry" : "toggle" };
  }, Ye = (n) => {
    d?.(n), ue(({ [n.id]: h, ...g }) => g), S(`Retrying ${n.title}.`), $.current = { id: n.id, target: i ? "cancel" : "toggle" };
  }, Xe = (n) => {
    u?.(n);
    const h = q.findIndex((nt) => nt.id === n.id), g = q[h + 1] ?? q[h - 1];
    $.current = g ? { id: g.id, target: "toggle" } : "composer", f && p(n), S(`Archived ${n.title}.`);
  }, Ze = (n) => {
    f?.(n), p(null), S(`Restored ${n.title}.`), $.current = { id: n.id, target: "toggle" };
  }, Qe = (n) => A((h) => {
    const g = new Set(h);
    return g.delete(n) || g.add(n), g;
  }), Je = se.map((n) => ({ value: n.value, label: n.label, accessory: /* @__PURE__ */ t(Tn, { value: Ee[n.value], reduced: x }) })), et = s.map((n) => ({ value: n.name, label: n.name, icon: /* @__PURE__ */ t(oe, { className: a.optionMark }) })), tt = (G?.branches ?? []).map((n) => ({ value: n, label: n, icon: /* @__PURE__ */ t(Se, { className: a.optionMark }) })), at = r.map((n) => ({ value: n.id, label: n.short, icon: /* @__PURE__ */ t(Oe, { provider: n.provider, className: a.optionMark }) })), Ne = se.find((n) => n.value === M).empty, xe = `${b}-prompt`, we = `${b}-error`;
  return /* @__PURE__ */ t("div", { ref: me, className: C ? `${a.root} ${C}` : a.root, "data-agent-tasks": "", children: /* @__PURE__ */ c("div", { className: a.panel, children: [
    /* @__PURE__ */ c("form", { className: a.composer, "aria-label": "New task", onSubmit: He, children: [
      /* @__PURE__ */ c("div", { className: a.field, children: [
        /* @__PURE__ */ t("label", { className: a.srOnly, htmlFor: xe, children: "Describe a task" }),
        /* @__PURE__ */ t(
          "textarea",
          {
            ref: te,
            id: xe,
            className: a.textarea,
            rows: 2,
            placeholder: "Describe a task",
            value: z,
            "aria-invalid": B ? !0 : void 0,
            "aria-describedby": B ? we : void 0,
            onChange: (n) => {
              he(n.target.value), B && ee(null);
            },
            onKeyDown: je
          }
        ),
        /* @__PURE__ */ c("div", { className: a.bar, children: [
          /* @__PURE__ */ c("div", { className: a.pickers, children: [
            /* @__PURE__ */ t(ie, { label: "Repository", value: F, options: et, reduced: x, onValueChange: (n) => Q((h) => ({ ...h, repo: n, branch: "" })) }),
            /* @__PURE__ */ t(ie, { label: "Branch", value: fe, options: tt, reduced: x, onValueChange: (n) => Q((h) => ({ ...h, repo: F, branch: n })) }),
            /* @__PURE__ */ t(ie, { label: "Model", value: H, options: at, reduced: x, onValueChange: (n) => Q((h) => ({ ...h, model: n })) })
          ] }),
          /* @__PURE__ */ c("div", { className: a.submit, children: [
            /* @__PURE__ */ c("kbd", { "aria-hidden": "true", className: a.hint, children: [
              /* @__PURE__ */ t("kbd", { className: a.key, children: "⌘" }),
              /* @__PURE__ */ t("kbd", { className: a.key, children: "↵" })
            ] }),
            /* @__PURE__ */ c(L, { type: "submit", size: "sm", className: a.start, disabled: !z.trim() || !F || !H, loading: pe, children: [
              /* @__PURE__ */ t("span", { className: a.startText, children: "Start" }),
              /* @__PURE__ */ t(Za, { className: a.startIcon })
            ] })
          ] })
        ] })
      ] }),
      B && /* @__PURE__ */ t("p", { id: we, className: a.error, role: "alert", children: B })
    ] }),
    /* @__PURE__ */ t("div", { className: a.toolbar, children: /* @__PURE__ */ t(dt, { label: "Filter tasks", options: Je, value: M, onValueChange: V, className: a.filters }) }),
    /* @__PURE__ */ c("ul", { className: a.list, "aria-label": "Tasks", children: [
      Ve.map(({ key: n, item: h, exiting: g }) => /* @__PURE__ */ t(
        En,
        {
          task: h,
          model: Ge(h.model),
          now: Pe,
          detailsId: `${b}-${h.id}-details`,
          expanded: Z.has(h.id),
          prPhase: O[h.id] ?? "idle",
          enter: Ue(h.id),
          exiting: g,
          reduced: x,
          onToggle: () => Qe(h.id),
          onCreatePullRequest: o && (() => We(h)),
          onCancel: i && (() => Ke(h)),
          onRetry: d && (() => Ye(h)),
          onArchive: u && (() => Xe(h)),
          onExited: () => ze(n)
        },
        n
      )),
      q.length === 0 && /* @__PURE__ */ c("li", { className: a.empty, children: [
        /* @__PURE__ */ t("span", { className: a.emptyTitle, children: Ne[0] }),
        /* @__PURE__ */ t("span", { className: a.emptyBody, children: Ne[1] })
      ] }, `empty-${M}`)
    ] }),
    /* @__PURE__ */ t(Un, { task: D, reduced: x, onUndo: Ze }),
    /* @__PURE__ */ t("p", { className: a.srOnly, role: "status", "aria-live": "polite", children: Le })
  ] }) });
}
export {
  as as AgentTasks
};
