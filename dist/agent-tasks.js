import "./agent-tasks.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as c, Fragment as S } from "react/jsx-runtime";
import { c as nt } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as st } from "@ui-sdk/core";
/* empty css                               */
import { useId as ke, useState as v, useCallback as at, useRef as b, useLayoutEffect as g, useMemo as ce, useEffect as ne } from "react";
import { IconButton as rt, Button as q } from "./button.js";
import { DropdownMenu as it } from "./dropdown-menu.js";
import { u as ct } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as ot } from "./segmented-control.js";
import { IconGitBranch as lt, IconArrowUp as dt, IconChevronDown as ut, IconArchive as pt, IconArrowBackUp as ht, IconRotate as mt, IconGitPullRequest as ft, IconSquare as _t, IconLoader2 as bt, IconBan as gt, IconCircleX as vt, IconGitMerge as yt, IconCircleCheck as Nt, IconClockHour3 as wt, IconShieldCheck as kt, IconShieldX as Ct, IconShield as xt, IconFileMinus as $t, IconFileDiff as Tt, IconFilePlus as St, IconCheck as It } from "@tabler/icons-react";
import { S as Mt, T as Rt } from "./chunks/spring-D7E6BJgv.js";
import { Tooltip as Ft } from "./tooltip.js";
import { S as Ce } from "./chunks/swap-HkFMuNJ0.js";
const Ot = "_root_1cpbh_1", At = "_panel_1cpbh_15", Dt = "_srOnly_1cpbh_28", Bt = "_mark_1cpbh_41", qt = "_claude_1cpbh_46", Pt = "_composer_1cpbh_51", Wt = "_field_1cpbh_56", Lt = "_textarea_1cpbh_65", Et = "_bar_1cpbh_95", Ut = "_pickers_1cpbh_102", Gt = "_tablerMark_1cpbh_112", zt = "_optionMark_1cpbh_118", Ht = "_chip_1cpbh_126", Vt = "_chipValue_1cpbh_169", jt = "_chipText_1cpbh_182", Kt = "_chipChevron_1cpbh_189", Xt = "_submit_1cpbh_197", Yt = "_hint_1cpbh_204", Zt = "_key_1cpbh_217", Qt = "_startIcon_1cpbh_234", Jt = "_error_1cpbh_241", en = "_toolbar_1cpbh_249", tn = "_filters_1cpbh_256", nn = "_count_1cpbh_260", sn = "_countClip_1cpbh_267", an = "_list_1cpbh_279", rn = "_card_1cpbh_286", cn = "_chevron_1cpbh_325", on = "_summary_1cpbh_348", ln = "_toggle_1cpbh_353", dn = "_titleRow_1cpbh_385", un = "_title_1cpbh_385", pn = "_time_1cpbh_405", hn = "_meta_1cpbh_429", mn = "_metaItem_1cpbh_441", fn = "_metaText_1cpbh_459", _n = "_stateRow_1cpbh_465", bn = "_fade_1cpbh_474", gn = "_fadeItem_1cpbh_479", vn = "_stateFade_1cpbh_486", yn = "_swapItem_1cpbh_495", Nn = "_stateLine_1cpbh_520", wn = "_status_1cpbh_528", kn = "_spin_1cpbh_558", Cn = "_live_1cpbh_568", xn = "_liveText_1cpbh_572", $n = "_shimmer_1cpbh_579", Tn = "_quietFact_1cpbh_616", Sn = "_reason_1cpbh_622", In = "_diff_1cpbh_628", Mn = "_diffNumbers_1cpbh_638", Rn = "_add_1cpbh_643", Fn = "_del_1cpbh_647", On = "_diffBar_1cpbh_651", An = "_diffAdd_1cpbh_660", Dn = "_diffDel_1cpbh_661", Bn = "_diffFiles_1cpbh_674", qn = "_fact_1cpbh_678", Pn = "_swap_1cpbh_495", Wn = "_actionsSwap_1cpbh_736", Ln = "_actions_1cpbh_736", En = "_cardButton_1cpbh_747", Un = "_prChip_1cpbh_753", Gn = "_clip_1cpbh_792", zn = "_details_1cpbh_796", Hn = "_section_1cpbh_804", Vn = "_sectionTitle_1cpbh_810", jn = "_sectionCount_1cpbh_821", Kn = "_quiet_1cpbh_616", Xn = "_steps_1cpbh_834", Yn = "_files_1cpbh_835", Zn = "_step_1cpbh_834", Qn = "_stepRow_1cpbh_846", Jn = "_file_1cpbh_835", es = "_stepIcon_1cpbh_861", ts = "_fileIcon_1cpbh_862", ns = "_stepText_1cpbh_885", ss = "_stepTime_1cpbh_895", as = "_stepDetail_1cpbh_900", rs = "_path_1cpbh_919", is = "_dir_1cpbh_928", cs = "_base_1cpbh_936", os = "_fileStat_1cpbh_943", ls = "_empty_1cpbh_953", ds = "_emptyTitle_1cpbh_962", us = "_emptyBody_1cpbh_968", ps = "_undo_1cpbh_974", hs = "_undoText_1cpbh_984", ms = "_undoTitle_1cpbh_994", fs = "_start_1cpbh_234", _s = "_startText_1cpbh_1035", n = {
  root: Ot,
  panel: At,
  srOnly: Dt,
  mark: Bt,
  claude: qt,
  composer: Pt,
  field: Wt,
  textarea: Lt,
  bar: Et,
  pickers: Ut,
  tablerMark: Gt,
  optionMark: zt,
  chip: Ht,
  chipValue: Vt,
  chipText: jt,
  chipChevron: Kt,
  submit: Xt,
  hint: Yt,
  key: Zt,
  startIcon: Qt,
  error: Jt,
  toolbar: en,
  filters: tn,
  count: nn,
  countClip: sn,
  list: an,
  card: rn,
  chevron: cn,
  summary: on,
  toggle: ln,
  titleRow: dn,
  title: un,
  time: pn,
  meta: hn,
  metaItem: mn,
  metaText: fn,
  stateRow: _n,
  fade: bn,
  fadeItem: gn,
  stateFade: vn,
  swapItem: yn,
  stateLine: Nn,
  status: wn,
  spin: kn,
  live: Cn,
  liveText: xn,
  shimmer: $n,
  quietFact: Tn,
  reason: Sn,
  diff: In,
  diffNumbers: Mn,
  add: Rn,
  del: Fn,
  diffBar: On,
  diffAdd: An,
  diffDel: Dn,
  diffFiles: Bn,
  fact: qn,
  swap: Pn,
  actionsSwap: Wn,
  actions: Ln,
  cardButton: En,
  prChip: Un,
  clip: Gn,
  details: zn,
  section: Hn,
  sectionTitle: Vn,
  sectionCount: jn,
  quiet: Kn,
  steps: Xn,
  files: Yn,
  step: Zn,
  stepRow: Qn,
  file: Jn,
  stepIcon: es,
  fileIcon: ts,
  stepText: ns,
  stepTime: ss,
  stepDetail: as,
  path: rs,
  dir: is,
  base: cs,
  fileStat: os,
  empty: ls,
  emptyTitle: ds,
  emptyBody: us,
  undo: ps,
  undoText: hs,
  undoTitle: ms,
  start: fs,
  startText: _s
}, xe = (e) => /* @__PURE__ */ t(ut, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), $e = (e) => /* @__PURE__ */ t(lt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), bs = (e) => /* @__PURE__ */ t(dt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Te = (e) => /* @__PURE__ */ t(bt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Se = (e) => /* @__PURE__ */ t(_t, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), gs = (e) => /* @__PURE__ */ t(It, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), vs = (e) => /* @__PURE__ */ t(Nt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ie = (e) => /* @__PURE__ */ t(vt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ys = (e) => /* @__PURE__ */ t(gt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ns = (e) => /* @__PURE__ */ t(wt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ws = (e) => /* @__PURE__ */ t(yt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ks = (e) => /* @__PURE__ */ t(kt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Cs = (e) => /* @__PURE__ */ t(Ct, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), xs = (e) => /* @__PURE__ */ t(xt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), $s = (e) => /* @__PURE__ */ t(ft, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ts = (e) => /* @__PURE__ */ t(pt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ne = (e) => /* @__PURE__ */ t(mt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ss = (e) => /* @__PURE__ */ t(ht, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Is = (e) => /* @__PURE__ */ t(St, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ms = (e) => /* @__PURE__ */ t(Tt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Rs = (e) => /* @__PURE__ */ t($t, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e });
function oe({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "GitHub", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) });
}
function Fs({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: `${n.mark} ${n.claude}${e ? ` ${e}` : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function Os({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
const V = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function As({ className: e }) {
  const a = ke();
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t("path", { d: V, fill: "#3186FF" }),
    /* @__PURE__ */ t("path", { d: V, fill: `url(#${a}-0)` }),
    /* @__PURE__ */ t("path", { d: V, fill: `url(#${a}-1)` }),
    /* @__PURE__ */ t("path", { d: V, fill: `url(#${a}-2)` }),
    /* @__PURE__ */ c("defs", { children: [
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${a}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${a}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${a}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ t("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function Me({ provider: e, className: a }) {
  return e === "anthropic" ? /* @__PURE__ */ t(Fs, { className: a }) : e === "openai" ? /* @__PURE__ */ t(Os, { className: a }) : /* @__PURE__ */ t(As, { className: a });
}
const se = [
  { value: "all", label: "All", empty: ["No tasks yet", "Describe a task above. An agent works on it in the background and comes back with a branch to review."] },
  { value: "running", label: "Running", empty: ["Nothing running", "Started tasks show here while an agent works on them."] },
  { value: "review", label: "Ready for review", empty: ["Nothing to review", "Finished runs wait here until you open a pull request."] },
  { value: "merged", label: "Merged", empty: ["Nothing merged yet", "Pull requests from agent runs land here once they merge."] }
], P = (e) => e === "queued" || e === "setting-up" || e === "running";
function we(e, a) {
  return a === "running" ? P(e.status) : a === "review" ? e.status === "ready" : a === "merged" ? e.status === "merged" : !0;
}
const j = {
  queued: "Queued",
  "setting-up": "Setting up environment",
  running: "Running",
  ready: "Ready for review",
  merged: "Merged",
  failed: "Failed",
  cancelled: "Cancelled"
}, Ds = { done: "Done", active: "In progress", failed: "Failed", stopped: "Stopped" }, Bs = { added: "Added", modified: "Modified", deleted: "Deleted" };
function Re(e) {
  const a = Math.max(0, Math.floor(e));
  if (a < 60) return `${a}s`;
  const r = Math.floor(a / 3600), o = Math.floor(a % 3600 / 60), l = a % 60;
  return r ? o ? `${r}h ${o}m` : `${r}h` : l ? `${o}m ${l}s` : `${o}m`;
}
const ae = (e, a) => `${e} ${a}${e === 1 ? "" : "s"}`;
function qs(e) {
  const a = Math.max(0, Math.floor(e)), r = Math.floor(a / 3600), o = Math.floor(a % 3600 / 60), l = a % 60;
  return [r && ae(r, "hour"), o && ae(o, "minute"), (l || a === 0) && !r && ae(l, "second")].filter(Boolean).join(" ");
}
function Ps(e) {
  return e.reduce((a, r) => ({ additions: a.additions + r.additions, deletions: a.deletions + r.deletions, files: a.files + 1 }), {
    additions: 0,
    deletions: 0,
    files: 0
  });
}
function Ws({ additions: e, deletions: a }) {
  const r = e + a;
  return r ? Math.round(e / r * 100) : 100;
}
function Ls(e) {
  const a = e.lastIndexOf("/");
  return a < 0 ? { dir: "", base: e } : { dir: e.slice(0, a + 1), base: e.slice(a + 1) };
}
const Es = 16, Us = 24, Gs = 25;
function Fe(e, a, r, o, l) {
  const i = new Mt(e, { omega: r, eps: Math.max(0.01, Math.abs(a - e) * 5e-4) });
  i.target = a;
  const d = new Rt((u) => (i.step(u), o(i.x), i.resting ? (l?.(), !1) : !0));
  return o(e), d.kick(), () => d.stop();
}
function zs(e) {
  if (e <= 0) return 0;
  if (e >= 1) return 1;
  const a = (i) => 3 * 0.22 * i * (1 - i) ** 2 + 3 * 0.36 * i * i * (1 - i) + i ** 3, r = (i) => 3 * i * (1 - i) ** 2 + 3 * i * i * (1 - i) + i ** 3;
  let o = 0, l = 1;
  for (let i = 0; i < 20; i++) {
    const d = (o + l) / 2;
    a(d) < e ? o = d : l = d;
  }
  return r((o + l) / 2);
}
const K = /* @__PURE__ */ new WeakMap();
function I(e, a, { reduced: r, fadeMs: o, onDone: l }) {
  K.get(e)?.();
  const i = () => {
    e.style.height = a ? "" : "0px", e.style.opacity = a ? "" : "0", K.delete(e), l?.();
  };
  if (r) {
    i();
    return;
  }
  const d = e.getBoundingClientRect().height, u = Number(getComputedStyle(e).opacity), h = a ? e.scrollHeight : 0, f = a ? 1 : 0, N = performance.now(), $ = Math.abs(h - d) || 1, k = Fe(
    d,
    h,
    Es,
    (w) => {
      e.style.height = `${Math.max(0, w)}px`;
      const y = o ? zs((performance.now() - N) / o) : Math.min(1, Math.abs(w - d) / $);
      e.style.opacity = String(u + (f - u) * y);
    },
    i
  );
  K.set(e, k);
}
function X(e) {
  e && K.get(e)?.();
}
function Oe(e, a) {
  const [r, o] = v(() => ({ items: e, entries: e.map((d) => ({ key: a(d), item: d, exiting: !1 })) }));
  let l = r.entries;
  r.items !== e && (l = Hs(r.entries, e, a), o({ items: e, entries: l }));
  const i = at(
    (d) => o((u) => ({ ...u, entries: u.entries.filter((h) => !(h.key === d && h.exiting)) })),
    []
  );
  return [l, i];
}
function Hs(e, a, r) {
  const o = a.map((i) => ({ key: r(i), item: i, exiting: !1 })), l = new Set(o.map((i) => i.key));
  return e.forEach((i, d) => {
    if (l.has(i.key)) return;
    let u = 0;
    for (let h = d - 1; h >= 0; h--) {
      const f = o.findIndex((N) => N.key === e[h].key);
      if (f >= 0) {
        u = f + 1;
        break;
      }
    }
    o.splice(u, 0, { ...i, exiting: !0 });
  }), o;
}
function Ae({ k: e, reduced: a, rise: r = "state", className: o, itemClassName: l, title: i, children: d }) {
  return /* @__PURE__ */ t(
    Ce,
    {
      swapKey: e,
      reduced: a,
      className: o ? `${n.fade} ${o}` : n.fade,
      "data-rise": r,
      itemClassName: l ? `${n.fadeItem} ${l}` : n.fadeItem,
      itemProps: { title: i },
      children: d
    }
  );
}
function De({ k: e, reduced: a, align: r = "start", className: o, children: l }) {
  return /* @__PURE__ */ t(
    Ce,
    {
      swapKey: e,
      reduced: a,
      className: o ? `${n.swap} ${o}` : n.swap,
      "data-align": r,
      itemClassName: n.swapItem,
      width: { omega: Us, eps: 0.01 },
      children: l
    }
  );
}
function Vs({ value: e, reduced: a }) {
  const [r, o] = v({ value: e, prev: null });
  r.value !== e && o({ value: e, prev: a ? null : r.value });
  const l = b(null), i = b(null);
  return g(() => {
    const { prev: d } = r;
    if (d === null) return;
    const u = r.value > d ? 1 : -1;
    return Fe(
      0,
      1,
      Gs,
      (h) => {
        l.current && (l.current.style.transform = `translateY(${(1 - h) * 0.7 * u}em)`, l.current.style.opacity = String(h)), i.current && (i.current.style.transform = `translateY(${-h * 0.7 * u}em)`, i.current.style.opacity = String(1 - h));
      },
      () => o((h) => h.prev === d ? { ...h, prev: null } : h)
    );
  }, [r]), /* @__PURE__ */ c("span", { className: n.count, children: [
    /* @__PURE__ */ t("span", { className: n.srOnly, children: e }),
    /* @__PURE__ */ c("span", { className: n.countClip, "aria-hidden": "true", children: [
      r.prev !== null && /* @__PURE__ */ t("span", { ref: i, children: r.prev }, `was-${r.prev}`),
      /* @__PURE__ */ t("span", { ref: l, children: r.value }, r.value)
    ] })
  ] });
}
function js(e) {
  return P(e.status) ? "cancel" : e.status === "failed" || e.status === "cancelled" ? "retry" : e.pullRequest ? "pr" : "create";
}
const re = (e, a) => `${e} ${a}${e === 1 ? "" : "s"}`;
function Ks({ files: e }) {
  const a = Ps(e), r = Ws(a);
  return /* @__PURE__ */ c("span", { className: n.diff, children: [
    /* @__PURE__ */ c("span", { className: n.srOnly, children: [
      re(a.additions, "line"),
      " added, ",
      a.deletions,
      " removed,",
      " ",
      re(a.files, "file"),
      " changed"
    ] }),
    /* @__PURE__ */ c("span", { className: n.diffNumbers, "aria-hidden": "true", children: [
      /* @__PURE__ */ c("span", { className: n.add, children: [
        "+",
        a.additions
      ] }),
      /* @__PURE__ */ c("span", { className: n.del, children: [
        "−",
        a.deletions
      ] })
    ] }),
    /* @__PURE__ */ c("span", { className: n.diffBar, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: n.diffAdd, style: { flexGrow: r } }),
      /* @__PURE__ */ t("span", { className: n.diffDel, style: { flexGrow: 100 - r } })
    ] }),
    /* @__PURE__ */ t("span", { className: n.diffFiles, "aria-hidden": "true", children: re(a.files, "file") })
  ] });
}
function Xs({ task: e }) {
  if (!e.checks) return null;
  const [a, r, o] = e.checks === "passed" ? ["success", /* @__PURE__ */ t(ks, {}, "i"), "Checks passed"] : e.checks === "failed" ? ["danger", /* @__PURE__ */ t(Cs, {}, "i"), "Checks failed"] : ["quiet", /* @__PURE__ */ t(xs, {}, "i"), "Checks running"];
  return /* @__PURE__ */ c("span", { className: n.fact, "data-tone": a, children: [
    r,
    /* @__PURE__ */ t("span", { children: o })
  ] });
}
function Ys({ task: e, reduced: a }) {
  const r = [...e.steps ?? []].reverse().find((l) => l.state === "active")?.text, o = e.status === "setting-up" ? e.step ?? j["setting-up"] : e.step ?? r ?? j.running;
  return /* @__PURE__ */ c("span", { className: n.status, "data-status": e.status, children: [
    /* @__PURE__ */ t(Te, { className: n.spin }),
    /* @__PURE__ */ c("span", { className: n.srOnly, children: [
      j[e.status],
      ": "
    ] }),
    /* @__PURE__ */ t(
      Ae,
      {
        k: o,
        reduced: a,
        rise: "live",
        className: n.live,
        itemClassName: `${n.liveText} ${n.shimmer}`,
        title: o,
        children: o
      }
    )
  ] });
}
const Zs = {
  queued: () => /* @__PURE__ */ t(Ns, {}),
  ready: () => /* @__PURE__ */ t(vs, {}),
  merged: () => /* @__PURE__ */ t(ws, {}),
  failed: () => /* @__PURE__ */ t(Ie, {}),
  cancelled: () => /* @__PURE__ */ t(ys, {})
};
function Qs({ task: e, reduced: a }) {
  if (e.status === "running" || e.status === "setting-up")
    return /* @__PURE__ */ t("span", { className: n.stateLine, children: /* @__PURE__ */ t(Ys, { task: e, reduced: a }) });
  const r = e.files ?? [], o = e.status === "ready" || e.status === "merged";
  return /* @__PURE__ */ c("span", { className: n.stateLine, children: [
    /* @__PURE__ */ c("span", { className: n.status, "data-status": e.status, children: [
      Zs[e.status](),
      /* @__PURE__ */ t("span", { children: j[e.status] })
    ] }),
    e.status === "queued" && /* @__PURE__ */ t("span", { className: n.quietFact, children: "Waiting for a runner" }),
    o && r.length > 0 && /* @__PURE__ */ t(Ks, { files: r }),
    o && /* @__PURE__ */ t(Xs, { task: e }),
    e.status === "failed" && e.error && /* @__PURE__ */ t("span", { className: n.reason, children: e.error })
  ] });
}
function Js(e, a) {
  const r = e.state ?? (a.status === "merged" ? "merged" : "open");
  return r === "merged" ? "" : ` ${r}`;
}
const ea = {
  done: () => /* @__PURE__ */ t(gs, {}),
  active: () => /* @__PURE__ */ t(Te, { className: n.spin }),
  failed: () => /* @__PURE__ */ t(Ie, {}),
  stopped: () => /* @__PURE__ */ t(Se, {})
};
function ta({
  step: e,
  appear: a,
  exiting: r,
  open: o,
  reduced: l,
  onExited: i
}) {
  const d = b(null);
  return g(() => {
    const u = d.current;
    !u || !a || l || !o || (u.style.height = "0px", u.style.opacity = "0", I(u, !0, { reduced: l }));
  }, []), g(() => {
    const u = d.current;
    !u || !r || (!o || l ? i() : I(u, !1, { reduced: l, onDone: i }));
  }, [r]), g(() => () => X(d.current), []), /* @__PURE__ */ c(
    "li",
    {
      ref: d,
      className: n.step,
      "data-state": e.state,
      "aria-hidden": r || void 0,
      children: [
        /* @__PURE__ */ c("span", { className: n.stepRow, children: [
          /* @__PURE__ */ t("span", { className: n.stepIcon, children: ea[e.state]() }),
          /* @__PURE__ */ c("span", { className: n.srOnly, children: [
            Ds[e.state],
            ": "
          ] }),
          /* @__PURE__ */ t("span", { className: n.stepText, children: e.text }),
          e.seconds !== void 0 && /* @__PURE__ */ t("span", { className: n.stepTime, children: Re(e.seconds) })
        ] }),
        e.detail && /* @__PURE__ */ t("span", { className: n.stepDetail, children: e.detail })
      ]
    }
  );
}
function na({
  steps: e,
  open: a,
  reduced: r
}) {
  const o = ce(
    () => e.map((u, h) => ({ ...u, key: `${h}-${u.state}` })),
    [e]
  ), [l, i] = Oe(o, (u) => u.key), d = b(!1);
  return g(() => {
    d.current = !0;
  }, []), /* @__PURE__ */ t("ol", { className: n.steps, children: l.map((u) => /* @__PURE__ */ t(
    ta,
    {
      step: u.item,
      appear: d.current,
      exiting: u.exiting,
      open: a,
      reduced: r,
      onExited: () => i(u.key)
    },
    u.key
  )) });
}
const sa = {
  added: () => /* @__PURE__ */ t(Is, {}),
  modified: () => /* @__PURE__ */ t(Ms, {}),
  deleted: () => /* @__PURE__ */ t(Rs, {})
};
function aa({ file: e }) {
  const { dir: a, base: r } = Ls(e.path);
  return /* @__PURE__ */ c("li", { className: n.file, "data-change": e.change, children: [
    /* @__PURE__ */ t("span", { className: n.fileIcon, children: sa[e.change]() }),
    /* @__PURE__ */ c("span", { className: n.srOnly, children: [
      Bs[e.change],
      ": "
    ] }),
    /* @__PURE__ */ c("span", { className: n.path, title: e.path, children: [
      a && /* @__PURE__ */ t("span", { className: n.dir, children: a }),
      /* @__PURE__ */ t("span", { className: n.base, children: r })
    ] }),
    /* @__PURE__ */ c("span", { className: n.fileStat, children: [
      /* @__PURE__ */ c("span", { className: n.add, children: [
        "+",
        e.additions
      ] }),
      /* @__PURE__ */ c("span", { className: n.del, children: [
        "−",
        e.deletions
      ] })
    ] })
  ] });
}
function ra(e) {
  const {
    task: a,
    model: r,
    now: o,
    detailsId: l,
    expanded: i,
    prPhase: d,
    enter: u,
    exiting: h,
    reduced: f
  } = e, N = b(null), $ = b(null), k = js(a), w = P(a.status), y = ((w ? o : a.finishedAt ?? o) - a.startedAt) / 1e3, M = a.files ?? [], W = a.steps ?? [];
  g(() => {
    const m = N.current;
    if (!m || u === "none" || f || (m.style.height = "0px", m.style.opacity = "0", I(m, !0, { reduced: f, fadeMs: 200 }), u !== "fresh")) return;
    m.dataset.fresh = "";
    const R = setTimeout(() => delete m.dataset.fresh, 1800);
    return () => clearTimeout(R);
  }, []);
  const C = b(!1);
  g(() => {
    const m = N.current;
    m && (h ? I(m, !1, { reduced: f, fadeMs: 200, onDone: e.onExited }) : C.current && I(m, !0, { reduced: f, fadeMs: 200 }), C.current = h);
  }, [h]);
  const L = b(!0);
  g(() => {
    const m = $.current;
    if (m) {
      if (L.current) {
        L.current = !1, i || (m.style.height = "0px", m.style.opacity = "0");
        return;
      }
      I(m, i, { reduced: f });
    }
  }, [i]), g(
    () => () => {
      X(N.current), X($.current);
    },
    []
  );
  const Y = /* @__PURE__ */ c(S, { children: [
    /* @__PURE__ */ t("span", { className: n.time, "aria-hidden": "true", children: Re(y) }),
    /* @__PURE__ */ c("span", { className: n.srOnly, children: [
      ", ",
      w ? "running for" : "took",
      " ",
      qs(y)
    ] })
  ] }), O = e.onArchive && /* @__PURE__ */ t(Ft, { content: "Archive", children: /* @__PURE__ */ t(rt, { variant: "ghost", size: "sm", className: n.cardButton, "data-focus": "archive", "aria-label": `Archive ${a.title}`, onClick: e.onArchive, children: /* @__PURE__ */ t(Ts, {}) }) }), A = {
    cancel: () => e.onCancel && /* @__PURE__ */ c(q, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "cancel", "aria-label": `Cancel ${a.title}`, onClick: e.onCancel, children: [
      /* @__PURE__ */ t(Se, {}),
      "Cancel"
    ] }),
    retry: () => /* @__PURE__ */ c(S, { children: [
      e.onRetry && /* @__PURE__ */ c(q, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "retry", "aria-label": `Retry ${a.title}`, onClick: e.onRetry, children: [
        /* @__PURE__ */ t(Ne, {}),
        "Retry"
      ] }),
      O
    ] }),
    create: () => /* @__PURE__ */ c(S, { children: [
      e.onCreatePullRequest && /* @__PURE__ */ t(q, { size: "sm", className: n.cardButton, "data-focus": "create", loading: d === "creating", onClick: e.onCreatePullRequest, children: d === "error" ? /* @__PURE__ */ c(S, { children: [
        /* @__PURE__ */ t(Ne, {}),
        "Try again"
      ] }) : /* @__PURE__ */ c(S, { children: [
        /* @__PURE__ */ t($s, {}),
        "Create pull request"
      ] }) }),
      O
    ] }),
    pr: () => {
      const m = a.pullRequest, R = /* @__PURE__ */ c(S, { children: [
        /* @__PURE__ */ t(oe, {}),
        "PR #",
        m.number,
        Js(m, a)
      ] });
      return /* @__PURE__ */ c(S, { children: [
        m.url ? /* @__PURE__ */ t("a", { className: n.prChip, href: m.url, target: "_blank", rel: "noreferrer", "data-focus": "pr", children: R }) : /* @__PURE__ */ t("span", { className: n.prChip, children: R }),
        O
      ] });
    }
  };
  return /* @__PURE__ */ c(
    "li",
    {
      ref: N,
      className: n.card,
      "data-task-id": a.id,
      "data-status": a.status,
      "data-open": i || void 0,
      "data-exiting": h || void 0,
      inert: h || void 0,
      children: [
        /* @__PURE__ */ c("div", { className: n.summary, children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: n.toggle,
              "data-focus": "toggle",
              "aria-expanded": i,
              "aria-controls": l,
              onClick: e.onToggle,
              children: [
                /* @__PURE__ */ c("span", { className: n.titleRow, children: [
                  /* @__PURE__ */ t("span", { className: n.title, children: a.title }),
                  Y,
                  /* @__PURE__ */ t(xe, { className: n.chevron })
                ] }),
                /* @__PURE__ */ c("span", { className: n.meta, children: [
                  /* @__PURE__ */ c("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(oe, {}),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: a.repo })
                  ] }),
                  /* @__PURE__ */ c("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t($e, { className: n.tablerMark }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: a.branch })
                  ] }),
                  r && /* @__PURE__ */ c("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(Me, { provider: r.provider }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: r.short })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ c(
            "div",
            {
              className: n.stateRow,
              "data-actions": k === "cancel" ? "compact" : "wide",
              children: [
                /* @__PURE__ */ t(Ae, { k: a.status, reduced: f, className: n.stateFade, children: /* @__PURE__ */ t(Qs, { task: a, reduced: f }) }),
                /* @__PURE__ */ t(
                  De,
                  {
                    k,
                    reduced: f,
                    align: "end",
                    className: n.actionsSwap,
                    children: /* @__PURE__ */ t("span", { className: n.actions, children: A[k]() })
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
            id: l,
            className: n.clip,
            inert: !i || void 0,
            children: /* @__PURE__ */ c(
              "div",
              {
                className: n.details,
                "data-files": M.length > 0 || void 0,
                children: [
                  /* @__PURE__ */ c(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${l}-steps`,
                      children: [
                        /* @__PURE__ */ t("span", { id: `${l}-steps`, className: n.sectionTitle, children: "Steps" }),
                        W.length ? /* @__PURE__ */ t(na, { steps: W, open: i, reduced: f }) : /* @__PURE__ */ t("p", { className: n.quiet, children: "Waiting for a runner" })
                      ]
                    }
                  ),
                  M.length > 0 && /* @__PURE__ */ c(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${l}-files`,
                      children: [
                        /* @__PURE__ */ c("span", { id: `${l}-files`, className: n.sectionTitle, children: [
                          "Changed files",
                          /* @__PURE__ */ t("span", { className: n.sectionCount, children: M.length })
                        ] }),
                        /* @__PURE__ */ t("ul", { className: n.files, children: M.map((m) => /* @__PURE__ */ t(aa, { file: m }, m.path)) })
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
const ia = 6e3, ca = {
  ready: (e) => `${e} is ready for review.`,
  failed: (e) => `${e} failed.`,
  cancelled: (e) => `Cancelled ${e}.`
};
function ie({ label: e, value: a, options: r, onValueChange: o, reduced: l }) {
  const i = r.find((d) => d.value === a) ?? r[0];
  return i ? /* @__PURE__ */ t(
    it,
    {
      align: "start",
      items: [{ type: "label", label: e }, { type: "radio", value: a, onValueChange: o, options: r }],
      trigger: /* @__PURE__ */ c("button", { type: "button", className: n.chip, "aria-label": `${e}: ${i.label}`, children: [
        /* @__PURE__ */ t(De, { k: i.value, reduced: l, children: /* @__PURE__ */ c("span", { className: n.chipValue, children: [
          i.icon,
          /* @__PURE__ */ t("span", { className: n.chipText, children: i.label })
        ] }) }),
        /* @__PURE__ */ t(xe, { className: n.chipChevron })
      ] })
    }
  ) : null;
}
function oa({ task: e, reduced: a, onUndo: r }) {
  const [o, l] = v(e);
  e && e !== o && l(e);
  const i = b(null), d = !!e;
  return g(() => {
    const u = i.current;
    u && (d && u.dataset.state !== "open" && (u.style.height = "0px", u.style.opacity = "0"), u.dataset.state = d ? "open" : "closed", I(u, d, { reduced: a, onDone: d ? void 0 : () => l(null) }));
  }, [d, !!o]), g(() => () => X(i.current), []), o ? /* @__PURE__ */ t("div", { ref: i, className: n.clip, inert: !d || void 0, children: /* @__PURE__ */ c("div", { className: n.undo, children: [
    /* @__PURE__ */ c("span", { className: n.undoText, children: [
      "Archived ",
      /* @__PURE__ */ t("span", { className: n.undoTitle, children: o.title })
    ] }),
    /* @__PURE__ */ c(q, { variant: "secondary", size: "sm", className: n.cardButton, onClick: () => r(o), children: [
      /* @__PURE__ */ t(Ss, {}),
      "Undo"
    ] })
  ] }) }) : null;
}
function wa({
  tasks: e,
  repositories: a,
  models: r,
  onStart: o,
  onCreatePullRequest: l,
  onCancel: i,
  onRetry: d,
  onArchive: u,
  onRestore: h,
  filter: f,
  defaultFilter: N = "all",
  onFilterChange: $,
  className: k
}) {
  const w = ke(), y = ct(), [M, W] = v(N), C = f ?? M, L = (s) => {
    f === void 0 && W(s), $?.(s);
  }, [Y, O] = v(() => /* @__PURE__ */ new Set()), [A, m] = v(null), [R, le] = v({}), [Be, T] = v(""), [E, de] = v(""), [U, Z] = v({ repo: "", branch: "", model: "" }), G = a.find((s) => s.name === U.repo) ?? a[0], F = G?.name ?? "", ue = G?.branches.includes(U.branch) ? U.branch : G?.defaultBranch ?? "", z = (r.find((s) => s.id === U.model) ?? r[0])?.id ?? "", [pe, Q] = v(!1), [D, J] = v(null), he = b(null), ee = b(null), x = b(null), me = e.some((s) => P(s.status)), [qe, fe] = v(() => Date.now());
  ne(() => {
    if (!me) return;
    fe(Date.now());
    const s = setInterval(() => fe(Date.now()), 1e3);
    return () => clearInterval(s);
  }, [me]);
  const _e = b(new Map(e.map((s) => [s.id, s])));
  ne(() => {
    for (const s of e) {
      const p = _e.current.get(s.id);
      if (!p) continue;
      const _ = ca[s.status];
      s.pullRequest && !p.pullRequest ? T(`Opened pull request #${s.pullRequest.number} for ${s.title}.`) : _ && p.status !== s.status && P(p.status) && T(_(s.title));
    }
    _e.current = new Map(e.map((s) => [s.id, s]));
  }, [e]), ne(() => {
    if (!A) return;
    const s = setTimeout(() => m(null), ia);
    return () => clearTimeout(s);
  }, [A]), g(() => {
    const s = x.current;
    if (!s) return;
    if (s === "composer") {
      ee.current?.focus(), x.current = null;
      return;
    }
    const p = he.current?.querySelector(
      `li[data-task-id="${CSS.escape(s.id)}"]:not([data-exiting]) [data-focus="${s.target}"]:not([inert] *)`
    );
    p && (p.focus(), x.current = null);
  });
  const B = ce(() => e.filter((s) => we(s, C)), [e, C]), Pe = ce(() => Object.fromEntries(se.map((s) => [s.value, e.filter((p) => we(p, s.value)).length])), [e]), [We, Le] = Oe(B, (s) => s.id), H = b(null), Ee = (s) => H.current ? H.current.has(s) ? "grow" : "fresh" : "none";
  g(() => {
    H.current ??= /* @__PURE__ */ new Set();
    for (const s of e) H.current.add(s.id);
  });
  const Ue = (s) => r.find((p) => p.id === s), be = async () => {
    const s = E.trim();
    if (!(!s || !F || !z || pe)) {
      Q(!0);
      try {
        await o({ prompt: s, repo: F, branch: ue, model: z });
      } catch (p) {
        Q(!1), J(p instanceof Error && p.message ? p.message : "The task could not start. Try again.");
        return;
      }
      Q(!1), de(""), J(null), T(`Started ${s} on ${F}.`);
    }
  }, Ge = (s) => {
    s.preventDefault(), be();
  }, ze = (s) => {
    st(s) || nt(s, "enter") && (s.preventDefault(), be());
  };
  g(() => {
    const s = ee.current;
    s && (s.style.height = "auto", s.style.height = `${s.scrollHeight + (s.offsetHeight - s.clientHeight)}px`);
  }, [E]);
  const te = (s, p) => le((_) => ({ ..._, [s]: p })), He = (s) => {
    l && (te(s.id, "creating"), Promise.resolve().then(() => l(s)).then(
      () => {
        te(s.id, "idle"), x.current = { id: s.id, target: "toggle" };
      },
      () => {
        te(s.id, "error"), T(`The pull request for ${s.title} could not be opened.`);
      }
    ));
  }, Ve = (s) => {
    i?.(s), x.current = { id: s.id, target: d ? "retry" : "toggle" };
  }, je = (s) => {
    d?.(s), le(({ [s.id]: p, ..._ }) => _), T(`Retrying ${s.title}.`), x.current = { id: s.id, target: i ? "cancel" : "toggle" };
  }, Ke = (s) => {
    u?.(s);
    const p = B.findIndex((tt) => tt.id === s.id), _ = B[p + 1] ?? B[p - 1];
    x.current = _ ? { id: _.id, target: "toggle" } : "composer", h && m(s), T(`Archived ${s.title}.`);
  }, Xe = (s) => {
    h?.(s), m(null), T(`Restored ${s.title}.`), x.current = { id: s.id, target: "toggle" };
  }, Ye = (s) => O((p) => {
    const _ = new Set(p);
    return _.delete(s) || _.add(s), _;
  }), Ze = se.map((s) => ({ value: s.value, label: s.label, accessory: /* @__PURE__ */ t(Vs, { value: Pe[s.value], reduced: y }) })), Qe = a.map((s) => ({ value: s.name, label: s.name, icon: /* @__PURE__ */ t(oe, { className: n.optionMark }) })), Je = (G?.branches ?? []).map((s) => ({ value: s, label: s, icon: /* @__PURE__ */ t($e, { className: n.optionMark }) })), et = r.map((s) => ({ value: s.id, label: s.short, icon: /* @__PURE__ */ t(Me, { provider: s.provider, className: n.optionMark }) })), ge = se.find((s) => s.value === C).empty, ve = `${w}-prompt`, ye = `${w}-error`;
  return /* @__PURE__ */ t("div", { ref: he, className: k ? `${n.root} ${k}` : n.root, "data-agent-tasks": "", children: /* @__PURE__ */ c("div", { className: n.panel, children: [
    /* @__PURE__ */ c("form", { className: n.composer, "aria-label": "New task", onSubmit: Ge, children: [
      /* @__PURE__ */ c("div", { className: n.field, children: [
        /* @__PURE__ */ t("label", { className: n.srOnly, htmlFor: ve, children: "Describe a task" }),
        /* @__PURE__ */ t(
          "textarea",
          {
            ref: ee,
            id: ve,
            className: n.textarea,
            rows: 2,
            placeholder: "Describe a task",
            value: E,
            "aria-invalid": D ? !0 : void 0,
            "aria-describedby": D ? ye : void 0,
            onChange: (s) => {
              de(s.target.value), D && J(null);
            },
            onKeyDown: ze
          }
        ),
        /* @__PURE__ */ c("div", { className: n.bar, children: [
          /* @__PURE__ */ c("div", { className: n.pickers, children: [
            /* @__PURE__ */ t(ie, { label: "Repository", value: F, options: Qe, reduced: y, onValueChange: (s) => Z((p) => ({ ...p, repo: s, branch: "" })) }),
            /* @__PURE__ */ t(ie, { label: "Branch", value: ue, options: Je, reduced: y, onValueChange: (s) => Z((p) => ({ ...p, repo: F, branch: s })) }),
            /* @__PURE__ */ t(ie, { label: "Model", value: z, options: et, reduced: y, onValueChange: (s) => Z((p) => ({ ...p, model: s })) })
          ] }),
          /* @__PURE__ */ c("div", { className: n.submit, children: [
            /* @__PURE__ */ c("kbd", { "aria-hidden": "true", className: n.hint, children: [
              /* @__PURE__ */ t("kbd", { className: n.key, children: "⌘" }),
              /* @__PURE__ */ t("kbd", { className: n.key, children: "↵" })
            ] }),
            /* @__PURE__ */ c(q, { type: "submit", size: "sm", className: n.start, disabled: !E.trim() || !F || !z, loading: pe, children: [
              /* @__PURE__ */ t("span", { className: n.startText, children: "Start" }),
              /* @__PURE__ */ t(bs, { className: n.startIcon })
            ] })
          ] })
        ] })
      ] }),
      D && /* @__PURE__ */ t("p", { id: ye, className: n.error, role: "alert", children: D })
    ] }),
    /* @__PURE__ */ t("div", { className: n.toolbar, children: /* @__PURE__ */ t(ot, { label: "Filter tasks", options: Ze, value: C, onValueChange: L, className: n.filters }) }),
    /* @__PURE__ */ c("ul", { className: n.list, "aria-label": "Tasks", children: [
      We.map(({ key: s, item: p, exiting: _ }) => /* @__PURE__ */ t(
        ra,
        {
          task: p,
          model: Ue(p.model),
          now: qe,
          detailsId: `${w}-${p.id}-details`,
          expanded: Y.has(p.id),
          prPhase: R[p.id] ?? "idle",
          enter: Ee(p.id),
          exiting: _,
          reduced: y,
          onToggle: () => Ye(p.id),
          onCreatePullRequest: l && (() => He(p)),
          onCancel: i && (() => Ve(p)),
          onRetry: d && (() => je(p)),
          onArchive: u && (() => Ke(p)),
          onExited: () => Le(s)
        },
        s
      )),
      B.length === 0 && /* @__PURE__ */ c("li", { className: n.empty, children: [
        /* @__PURE__ */ t("span", { className: n.emptyTitle, children: ge[0] }),
        /* @__PURE__ */ t("span", { className: n.emptyBody, children: ge[1] })
      ] }, `empty-${C}`)
    ] }),
    /* @__PURE__ */ t(oa, { task: A, reduced: y, onUndo: Xe }),
    /* @__PURE__ */ t("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: Be })
  ] }) });
}
export {
  wa as AgentTasks
};
