import "./agent-tasks.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as o, Fragment as T } from "react/jsx-runtime";
import { c as nt } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as st } from "@ui-sdk/core";
/* empty css                               */
import { useId as we, useState as g, useCallback as at, useRef as v, useLayoutEffect as y, useMemo as oe, useEffect as ne } from "react";
import { IconButton as rt, Button as B } from "./button.js";
import { DropdownMenu as it } from "./dropdown-menu.js";
import { u as ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as ct } from "./segmented-control.js";
import { IconGitBranch as lt, IconArrowUp as dt, IconChevronDown as ut, IconArchive as pt, IconArrowBackUp as ht, IconRotate as mt, IconGitPullRequest as ft, IconSquare as _t, IconLoader2 as vt, IconBan as yt, IconCircleX as gt, IconGitMerge as Nt, IconCircleCheck as zt, IconClockHour3 as bt, IconShieldCheck as wt, IconShieldX as kt, IconShield as Ct, IconFileMinus as xt, IconFileDiff as $t, IconFilePlus as Tt, IconCheck as St } from "@tabler/icons-react";
import { S as It, T as Mt } from "./chunks/spring-COn8k6aB.js";
import { Tooltip as Rt } from "./tooltip.js";
import { S as ke } from "./chunks/swap-BgkkopKK.js";
const Ft = "_root_1yzv4_1", Ot = "_panel_1yzv4_15", At = "_srOnly_1yzv4_28", Dt = "_mark_1yzv4_41", Bt = "_claude_1yzv4_46", qt = "_composer_1yzv4_51", Pt = "_field_1yzv4_57", Wt = "_textarea_1yzv4_66", Lt = "_bar_1yzv4_96", Et = "_pickers_1yzv4_103", Ut = "_tablerMark_1yzv4_113", Gt = "_optionMark_1yzv4_119", Ht = "_chip_1yzv4_127", Vt = "_chipValue_1yzv4_170", jt = "_chipText_1yzv4_183", Kt = "_chipChevron_1yzv4_191", Xt = "_submit_1yzv4_199", Yt = "_hint_1yzv4_206", Zt = "_key_1yzv4_219", Qt = "_startIcon_1yzv4_236", Jt = "_error_1yzv4_243", en = "_toolbar_1yzv4_251", tn = "_filters_1yzv4_258", nn = "_count_1yzv4_262", sn = "_countClip_1yzv4_269", an = "_list_1yzv4_281", rn = "_card_1yzv4_288", on = "_chevron_1yzv4_327", cn = "_summary_1yzv4_350", ln = "_toggle_1yzv4_355", dn = "_titleRow_1yzv4_387", un = "_title_1yzv4_387", pn = "_time_1yzv4_407", hn = "_meta_1yzv4_431", mn = "_metaItem_1yzv4_443", fn = "_metaText_1yzv4_461", _n = "_stateRow_1yzv4_467", vn = "_fade_1yzv4_476", yn = "_fadeItem_1yzv4_481", gn = "_stateFade_1yzv4_488", Nn = "_swapItem_1yzv4_497", zn = "_stateLine_1yzv4_522", bn = "_status_1yzv4_530", wn = "_spin_1yzv4_560", kn = "_live_1yzv4_570", Cn = "_liveText_1yzv4_574", xn = "_shimmer_1yzv4_581", $n = "_quietFact_1yzv4_618", Tn = "_reason_1yzv4_624", Sn = "_diff_1yzv4_630", In = "_diffNumbers_1yzv4_640", Mn = "_add_1yzv4_645", Rn = "_del_1yzv4_649", Fn = "_diffBar_1yzv4_653", On = "_diffAdd_1yzv4_662", An = "_diffDel_1yzv4_663", Dn = "_diffFiles_1yzv4_676", Bn = "_fact_1yzv4_680", qn = "_swap_1yzv4_497", Pn = "_actionsSwap_1yzv4_738", Wn = "_actions_1yzv4_738", Ln = "_cardButton_1yzv4_749", En = "_prChip_1yzv4_755", Un = "_clip_1yzv4_794", Gn = "_details_1yzv4_798", Hn = "_section_1yzv4_806", Vn = "_sectionTitle_1yzv4_812", jn = "_sectionCount_1yzv4_823", Kn = "_quiet_1yzv4_618", Xn = "_steps_1yzv4_836", Yn = "_files_1yzv4_837", Zn = "_step_1yzv4_836", Qn = "_stepRow_1yzv4_848", Jn = "_file_1yzv4_837", es = "_stepIcon_1yzv4_863", ts = "_fileIcon_1yzv4_864", ns = "_stepText_1yzv4_887", ss = "_stepTime_1yzv4_897", as = "_stepDetail_1yzv4_902", rs = "_path_1yzv4_921", is = "_dir_1yzv4_930", os = "_base_1yzv4_938", cs = "_fileStat_1yzv4_945", ls = "_empty_1yzv4_955", ds = "_emptyTitle_1yzv4_964", us = "_emptyBody_1yzv4_970", ps = "_undo_1yzv4_976", hs = "_undoText_1yzv4_986", ms = "_undoTitle_1yzv4_996", fs = "_start_1yzv4_236", _s = "_startText_1yzv4_1037", n = {
  root: Ft,
  panel: Ot,
  srOnly: At,
  mark: Dt,
  claude: Bt,
  composer: qt,
  field: Pt,
  textarea: Wt,
  bar: Lt,
  pickers: Et,
  tablerMark: Ut,
  optionMark: Gt,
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
  chevron: on,
  summary: cn,
  toggle: ln,
  titleRow: dn,
  title: un,
  time: pn,
  meta: hn,
  metaItem: mn,
  metaText: fn,
  stateRow: _n,
  fade: vn,
  fadeItem: yn,
  stateFade: gn,
  swapItem: Nn,
  stateLine: zn,
  status: bn,
  spin: wn,
  live: kn,
  liveText: Cn,
  shimmer: xn,
  quietFact: $n,
  reason: Tn,
  diff: Sn,
  diffNumbers: In,
  add: Mn,
  del: Rn,
  diffBar: Fn,
  diffAdd: On,
  diffDel: An,
  diffFiles: Dn,
  fact: Bn,
  swap: qn,
  actionsSwap: Pn,
  actions: Wn,
  cardButton: Ln,
  prChip: En,
  clip: Un,
  details: Gn,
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
  base: os,
  fileStat: cs,
  empty: ls,
  emptyTitle: ds,
  emptyBody: us,
  undo: ps,
  undoText: hs,
  undoTitle: ms,
  start: fs,
  startText: _s
}, Ce = (e) => /* @__PURE__ */ t(ut, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), xe = (e) => /* @__PURE__ */ t(lt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), vs = (e) => /* @__PURE__ */ t(dt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), $e = (e) => /* @__PURE__ */ t(vt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Te = (e) => /* @__PURE__ */ t(_t, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ys = (e) => /* @__PURE__ */ t(St, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), gs = (e) => /* @__PURE__ */ t(zt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Se = (e) => /* @__PURE__ */ t(gt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ns = (e) => /* @__PURE__ */ t(yt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), zs = (e) => /* @__PURE__ */ t(bt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), bs = (e) => /* @__PURE__ */ t(Nt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ws = (e) => /* @__PURE__ */ t(wt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ks = (e) => /* @__PURE__ */ t(kt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Cs = (e) => /* @__PURE__ */ t(Ct, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), xs = (e) => /* @__PURE__ */ t(ft, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), $s = (e) => /* @__PURE__ */ t(pt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ze = (e) => /* @__PURE__ */ t(mt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ts = (e) => /* @__PURE__ */ t(ht, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ss = (e) => /* @__PURE__ */ t(Tt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Is = (e) => /* @__PURE__ */ t($t, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ms = (e) => /* @__PURE__ */ t(xt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e });
function ce({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "GitHub", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) });
}
function Rs({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: `${n.mark} ${n.claude}${e ? ` ${e}` : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function Fs({ className: e }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
const V = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function Os({ className: e }) {
  const a = we();
  return /* @__PURE__ */ o("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", className: e ? `${n.mark} ${e}` : n.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t("path", { d: V, fill: "#3186FF" }),
    /* @__PURE__ */ t("path", { d: V, fill: `url(#${a}-0)` }),
    /* @__PURE__ */ t("path", { d: V, fill: `url(#${a}-1)` }),
    /* @__PURE__ */ t("path", { d: V, fill: `url(#${a}-2)` }),
    /* @__PURE__ */ o("defs", { children: [
      /* @__PURE__ */ o("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${a}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ o("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${a}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ o("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${a}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ t("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function Ie({ provider: e, className: a }) {
  return e === "anthropic" ? /* @__PURE__ */ t(Rs, { className: a }) : e === "openai" ? /* @__PURE__ */ t(Fs, { className: a }) : /* @__PURE__ */ t(Os, { className: a });
}
const se = [
  { value: "all", label: "All", empty: ["No tasks yet", "Describe a task above. An agent works on it in the background and comes back with a branch to review."] },
  { value: "running", label: "Running", empty: ["Nothing running", "Started tasks show here while an agent works on them."] },
  { value: "review", label: "Ready for review", empty: ["Nothing to review", "Finished runs wait here until you open a pull request."] },
  { value: "merged", label: "Merged", empty: ["Nothing merged yet", "Pull requests from agent runs land here once they merge."] }
], q = (e) => e === "queued" || e === "setting-up" || e === "running";
function be(e, a) {
  return a === "running" ? q(e.status) : a === "review" ? e.status === "ready" : a === "merged" ? e.status === "merged" : !0;
}
const j = {
  queued: "Queued",
  "setting-up": "Setting up environment",
  running: "Running",
  ready: "Ready for review",
  merged: "Merged",
  failed: "Failed",
  cancelled: "Cancelled"
}, As = { done: "Done", active: "In progress", failed: "Failed", stopped: "Stopped" }, Ds = { added: "Added", modified: "Modified", deleted: "Deleted" };
function Me(e) {
  const a = Math.max(0, Math.floor(e));
  if (a < 60) return `${a}s`;
  const r = Math.floor(a / 3600), c = Math.floor(a % 3600 / 60), l = a % 60;
  return r ? c ? `${r}h ${c}m` : `${r}h` : l ? `${c}m ${l}s` : `${c}m`;
}
const ae = (e, a) => `${e} ${a}${e === 1 ? "" : "s"}`;
function Bs(e) {
  const a = Math.max(0, Math.floor(e)), r = Math.floor(a / 3600), c = Math.floor(a % 3600 / 60), l = a % 60;
  return [r && ae(r, "hour"), c && ae(c, "minute"), (l || a === 0) && !r && ae(l, "second")].filter(Boolean).join(" ");
}
function qs(e) {
  return e.reduce((a, r) => ({ additions: a.additions + r.additions, deletions: a.deletions + r.deletions, files: a.files + 1 }), {
    additions: 0,
    deletions: 0,
    files: 0
  });
}
function Ps({ additions: e, deletions: a }) {
  const r = e + a;
  return r ? Math.round(e / r * 100) : 100;
}
function Ws(e) {
  const a = e.lastIndexOf("/");
  return a < 0 ? { dir: "", base: e } : { dir: e.slice(0, a + 1), base: e.slice(a + 1) };
}
const Ls = 16, Es = 24, Us = 25;
function Re(e, a, r, c, l) {
  const i = new It(e, { omega: r, eps: Math.max(0.01, Math.abs(a - e) * 5e-4) });
  i.target = a;
  const d = new Mt((u) => (i.step(u), c(i.x), i.resting ? (l?.(), !1) : !0));
  return c(e), d.kick(), () => d.stop();
}
function Gs(e) {
  if (e <= 0) return 0;
  if (e >= 1) return 1;
  const a = (i) => 3 * 0.22 * i * (1 - i) ** 2 + 3 * 0.36 * i * i * (1 - i) + i ** 3, r = (i) => 3 * i * (1 - i) ** 2 + 3 * i * i * (1 - i) + i ** 3;
  let c = 0, l = 1;
  for (let i = 0; i < 20; i++) {
    const d = (c + l) / 2;
    a(d) < e ? c = d : l = d;
  }
  return r((c + l) / 2);
}
const K = /* @__PURE__ */ new WeakMap();
function S(e, a, { reduced: r, fadeMs: c, onDone: l }) {
  K.get(e)?.();
  const i = () => {
    e.style.height = a ? "" : "0px", e.style.opacity = a ? "" : "0", K.delete(e), l?.();
  };
  if (r) {
    i();
    return;
  }
  const d = e.getBoundingClientRect().height, u = Number(getComputedStyle(e).opacity), h = a ? e.scrollHeight : 0, f = a ? 1 : 0, z = performance.now(), x = Math.abs(h - d) || 1, w = Re(
    d,
    h,
    Ls,
    (b) => {
      e.style.height = `${Math.max(0, b)}px`;
      const N = c ? Gs((performance.now() - z) / c) : Math.min(1, Math.abs(b - d) / x);
      e.style.opacity = String(u + (f - u) * N);
    },
    i
  );
  K.set(e, w);
}
function X(e) {
  e && K.get(e)?.();
}
function Fe(e, a) {
  const [r, c] = g(() => ({ items: e, entries: e.map((d) => ({ key: a(d), item: d, exiting: !1 })) }));
  let l = r.entries;
  r.items !== e && (l = Hs(r.entries, e, a), c({ items: e, entries: l }));
  const i = at(
    (d) => c((u) => ({ ...u, entries: u.entries.filter((h) => !(h.key === d && h.exiting)) })),
    []
  );
  return [l, i];
}
function Hs(e, a, r) {
  const c = a.map((i) => ({ key: r(i), item: i, exiting: !1 })), l = new Set(c.map((i) => i.key));
  return e.forEach((i, d) => {
    if (l.has(i.key)) return;
    let u = 0;
    for (let h = d - 1; h >= 0; h--) {
      const f = c.findIndex((z) => z.key === e[h].key);
      if (f >= 0) {
        u = f + 1;
        break;
      }
    }
    c.splice(u, 0, { ...i, exiting: !0 });
  }), c;
}
function Oe({ k: e, reduced: a, rise: r = "state", className: c, itemClassName: l, title: i, children: d }) {
  return /* @__PURE__ */ t(
    ke,
    {
      swapKey: e,
      reduced: a,
      className: c ? `${n.fade} ${c}` : n.fade,
      "data-rise": r,
      itemClassName: l ? `${n.fadeItem} ${l}` : n.fadeItem,
      itemProps: { title: i },
      children: d
    }
  );
}
function Ae({ k: e, reduced: a, align: r = "start", className: c, children: l }) {
  return /* @__PURE__ */ t(
    ke,
    {
      swapKey: e,
      reduced: a,
      className: c ? `${n.swap} ${c}` : n.swap,
      "data-align": r,
      itemClassName: n.swapItem,
      width: { omega: Es, eps: 0.01 },
      children: l
    }
  );
}
function Vs({ value: e, reduced: a }) {
  const [r, c] = g({ value: e, prev: null });
  r.value !== e && c({ value: e, prev: a ? null : r.value });
  const l = v(null), i = v(null);
  return y(() => {
    const { prev: d } = r;
    if (d === null) return;
    const u = r.value > d ? 1 : -1;
    return Re(
      0,
      1,
      Us,
      (h) => {
        l.current && (l.current.style.transform = `translateY(${(1 - h) * 0.7 * u}em)`, l.current.style.opacity = String(h)), i.current && (i.current.style.transform = `translateY(${-h * 0.7 * u}em)`, i.current.style.opacity = String(1 - h));
      },
      () => c((h) => h.prev === d ? { ...h, prev: null } : h)
    );
  }, [r]), /* @__PURE__ */ o("span", { className: n.count, children: [
    /* @__PURE__ */ t("span", { className: n.srOnly, children: e }),
    /* @__PURE__ */ o("span", { className: n.countClip, "aria-hidden": "true", children: [
      r.prev !== null && /* @__PURE__ */ t("span", { ref: i, children: r.prev }, `was-${r.prev}`),
      /* @__PURE__ */ t("span", { ref: l, children: r.value }, r.value)
    ] })
  ] });
}
function js(e) {
  return q(e.status) ? "cancel" : e.status === "failed" || e.status === "cancelled" ? "retry" : e.pullRequest ? "pr" : "create";
}
const re = (e, a) => `${e} ${a}${e === 1 ? "" : "s"}`;
function Ks({ files: e }) {
  const a = qs(e), r = Ps(a);
  return /* @__PURE__ */ o("span", { className: n.diff, children: [
    /* @__PURE__ */ o("span", { className: n.srOnly, children: [
      re(a.additions, "line"),
      " added, ",
      a.deletions,
      " removed,",
      " ",
      re(a.files, "file"),
      " changed"
    ] }),
    /* @__PURE__ */ o("span", { className: n.diffNumbers, "aria-hidden": "true", children: [
      /* @__PURE__ */ o("span", { className: n.add, children: [
        "+",
        a.additions
      ] }),
      /* @__PURE__ */ o("span", { className: n.del, children: [
        "−",
        a.deletions
      ] })
    ] }),
    /* @__PURE__ */ o("span", { className: n.diffBar, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: n.diffAdd, style: { flexGrow: r } }),
      /* @__PURE__ */ t("span", { className: n.diffDel, style: { flexGrow: 100 - r } })
    ] }),
    /* @__PURE__ */ t("span", { className: n.diffFiles, "aria-hidden": "true", children: re(a.files, "file") })
  ] });
}
function Xs({ task: e }) {
  if (!e.checks) return null;
  const [a, r, c] = e.checks === "passed" ? ["success", /* @__PURE__ */ t(ws, {}, "i"), "Checks passed"] : e.checks === "failed" ? ["danger", /* @__PURE__ */ t(ks, {}, "i"), "Checks failed"] : ["quiet", /* @__PURE__ */ t(Cs, {}, "i"), "Checks running"];
  return /* @__PURE__ */ o("span", { className: n.fact, "data-tone": a, children: [
    r,
    /* @__PURE__ */ t("span", { children: c })
  ] });
}
function Ys({ task: e, reduced: a }) {
  const r = [...e.steps ?? []].reverse().find((l) => l.state === "active")?.text, c = e.status === "setting-up" ? e.step ?? j["setting-up"] : e.step ?? r ?? j.running;
  return /* @__PURE__ */ o("span", { className: n.status, "data-status": e.status, children: [
    /* @__PURE__ */ t($e, { className: n.spin }),
    /* @__PURE__ */ o("span", { className: n.srOnly, children: [
      j[e.status],
      ": "
    ] }),
    /* @__PURE__ */ t(
      Oe,
      {
        k: c,
        reduced: a,
        rise: "live",
        className: n.live,
        itemClassName: `${n.liveText} ${n.shimmer}`,
        title: c,
        children: c
      }
    )
  ] });
}
const Zs = {
  queued: () => /* @__PURE__ */ t(zs, {}),
  ready: () => /* @__PURE__ */ t(gs, {}),
  merged: () => /* @__PURE__ */ t(bs, {}),
  failed: () => /* @__PURE__ */ t(Se, {}),
  cancelled: () => /* @__PURE__ */ t(Ns, {})
};
function Qs({ task: e, reduced: a }) {
  if (e.status === "running" || e.status === "setting-up")
    return /* @__PURE__ */ t("span", { className: n.stateLine, children: /* @__PURE__ */ t(Ys, { task: e, reduced: a }) });
  const r = e.files ?? [], c = e.status === "ready" || e.status === "merged";
  return /* @__PURE__ */ o("span", { className: n.stateLine, children: [
    /* @__PURE__ */ o("span", { className: n.status, "data-status": e.status, children: [
      Zs[e.status](),
      /* @__PURE__ */ t("span", { children: j[e.status] })
    ] }),
    e.status === "queued" && /* @__PURE__ */ t("span", { className: n.quietFact, children: "Waiting for a runner" }),
    c && r.length > 0 && /* @__PURE__ */ t(Ks, { files: r }),
    c && /* @__PURE__ */ t(Xs, { task: e }),
    e.status === "failed" && e.error && /* @__PURE__ */ t("span", { className: n.reason, children: e.error })
  ] });
}
function Js(e, a) {
  const r = e.state ?? (a.status === "merged" ? "merged" : "open");
  return r === "merged" ? "" : ` ${r}`;
}
const ea = {
  done: () => /* @__PURE__ */ t(ys, {}),
  active: () => /* @__PURE__ */ t($e, { className: n.spin }),
  failed: () => /* @__PURE__ */ t(Se, {}),
  stopped: () => /* @__PURE__ */ t(Te, {})
};
function ta({
  step: e,
  appear: a,
  exiting: r,
  open: c,
  reduced: l,
  onExited: i
}) {
  const d = v(null);
  return y(() => {
    const u = d.current;
    !u || !a || l || !c || (u.style.height = "0px", u.style.opacity = "0", S(u, !0, { reduced: l }));
  }, []), y(() => {
    const u = d.current;
    !u || !r || (!c || l ? i() : S(u, !1, { reduced: l, onDone: i }));
  }, [r]), y(() => () => X(d.current), []), /* @__PURE__ */ o(
    "li",
    {
      ref: d,
      className: n.step,
      "data-state": e.state,
      "aria-hidden": r || void 0,
      children: [
        /* @__PURE__ */ o("span", { className: n.stepRow, children: [
          /* @__PURE__ */ t("span", { className: n.stepIcon, children: ea[e.state]() }),
          /* @__PURE__ */ o("span", { className: n.srOnly, children: [
            As[e.state],
            ": "
          ] }),
          /* @__PURE__ */ t("span", { className: n.stepText, children: e.text }),
          e.seconds !== void 0 && /* @__PURE__ */ t("span", { className: n.stepTime, children: Me(e.seconds) })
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
  const c = oe(
    () => e.map((u, h) => ({ ...u, key: `${h}-${u.state}` })),
    [e]
  ), [l, i] = Fe(c, (u) => u.key), d = v(!1);
  return y(() => {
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
  added: () => /* @__PURE__ */ t(Ss, {}),
  modified: () => /* @__PURE__ */ t(Is, {}),
  deleted: () => /* @__PURE__ */ t(Ms, {})
};
function aa({ file: e }) {
  const { dir: a, base: r } = Ws(e.path);
  return /* @__PURE__ */ o("li", { className: n.file, "data-change": e.change, children: [
    /* @__PURE__ */ t("span", { className: n.fileIcon, children: sa[e.change]() }),
    /* @__PURE__ */ o("span", { className: n.srOnly, children: [
      Ds[e.change],
      ": "
    ] }),
    /* @__PURE__ */ o("span", { className: n.path, title: e.path, children: [
      a && /* @__PURE__ */ t("span", { className: n.dir, children: a }),
      /* @__PURE__ */ t("span", { className: n.base, children: r })
    ] }),
    /* @__PURE__ */ o("span", { className: n.fileStat, children: [
      /* @__PURE__ */ o("span", { className: n.add, children: [
        "+",
        e.additions
      ] }),
      /* @__PURE__ */ o("span", { className: n.del, children: [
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
    now: c,
    detailsId: l,
    expanded: i,
    prPhase: d,
    enter: u,
    exiting: h,
    reduced: f
  } = e, z = v(null), x = v(null), w = js(a), b = q(a.status), N = ((b ? c : a.finishedAt ?? c) - a.startedAt) / 1e3, I = a.files ?? [], P = a.steps ?? [];
  y(() => {
    const m = z.current;
    if (!m || u === "none" || f || (m.style.height = "0px", m.style.opacity = "0", S(m, !0, { reduced: f, fadeMs: 200 }), u !== "fresh")) return;
    m.dataset.fresh = "";
    const M = setTimeout(() => delete m.dataset.fresh, 1800);
    return () => clearTimeout(M);
  }, []);
  const k = v(!1);
  y(() => {
    const m = z.current;
    m && (h ? S(m, !1, { reduced: f, fadeMs: 200, onDone: e.onExited }) : k.current && S(m, !0, { reduced: f, fadeMs: 200 }), k.current = h);
  }, [h]);
  const W = v(!0);
  y(() => {
    const m = x.current;
    if (m) {
      if (W.current) {
        W.current = !1, i || (m.style.height = "0px", m.style.opacity = "0");
        return;
      }
      S(m, i, { reduced: f });
    }
  }, [i]), y(
    () => () => {
      X(z.current), X(x.current);
    },
    []
  );
  const Y = /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ t("span", { className: n.time, "aria-hidden": "true", children: Me(N) }),
    /* @__PURE__ */ o("span", { className: n.srOnly, children: [
      ", ",
      b ? "running for" : "took",
      " ",
      Bs(N)
    ] })
  ] }), F = e.onArchive && /* @__PURE__ */ t(Rt, { content: "Archive", children: /* @__PURE__ */ t(rt, { variant: "ghost", size: "sm", className: n.cardButton, "data-focus": "archive", "aria-label": `Archive ${a.title}`, onClick: e.onArchive, children: /* @__PURE__ */ t($s, {}) }) }), O = {
    cancel: () => e.onCancel && /* @__PURE__ */ o(B, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "cancel", "aria-label": `Cancel ${a.title}`, onClick: e.onCancel, children: [
      /* @__PURE__ */ t(Te, {}),
      "Cancel"
    ] }),
    retry: () => /* @__PURE__ */ o(T, { children: [
      e.onRetry && /* @__PURE__ */ o(B, { variant: "secondary", size: "sm", className: n.cardButton, "data-focus": "retry", "aria-label": `Retry ${a.title}`, onClick: e.onRetry, children: [
        /* @__PURE__ */ t(ze, {}),
        "Retry"
      ] }),
      F
    ] }),
    create: () => /* @__PURE__ */ o(T, { children: [
      e.onCreatePullRequest && /* @__PURE__ */ t(B, { size: "sm", className: n.cardButton, "data-focus": "create", loading: d === "creating", onClick: e.onCreatePullRequest, children: d === "error" ? /* @__PURE__ */ o(T, { children: [
        /* @__PURE__ */ t(ze, {}),
        "Try again"
      ] }) : /* @__PURE__ */ o(T, { children: [
        /* @__PURE__ */ t(xs, {}),
        "Create pull request"
      ] }) }),
      F
    ] }),
    pr: () => {
      const m = a.pullRequest, M = /* @__PURE__ */ o(T, { children: [
        /* @__PURE__ */ t(ce, {}),
        "PR #",
        m.number,
        Js(m, a)
      ] });
      return /* @__PURE__ */ o(T, { children: [
        m.url ? /* @__PURE__ */ t("a", { className: n.prChip, href: m.url, target: "_blank", rel: "noreferrer", "data-focus": "pr", children: M }) : /* @__PURE__ */ t("span", { className: n.prChip, children: M }),
        F
      ] });
    }
  };
  return /* @__PURE__ */ o(
    "li",
    {
      ref: z,
      className: n.card,
      "data-task-id": a.id,
      "data-status": a.status,
      "data-open": i || void 0,
      "data-exiting": h || void 0,
      inert: h || void 0,
      children: [
        /* @__PURE__ */ o("div", { className: n.summary, children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: n.toggle,
              "data-focus": "toggle",
              "aria-expanded": i,
              "aria-controls": l,
              onClick: e.onToggle,
              children: [
                /* @__PURE__ */ o("span", { className: n.titleRow, children: [
                  /* @__PURE__ */ t("span", { className: n.title, children: a.title }),
                  Y,
                  /* @__PURE__ */ t(Ce, { className: n.chevron })
                ] }),
                /* @__PURE__ */ o("span", { className: n.meta, children: [
                  /* @__PURE__ */ o("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(ce, {}),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: a.repo })
                  ] }),
                  /* @__PURE__ */ o("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(xe, { className: n.tablerMark }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: a.branch })
                  ] }),
                  r && /* @__PURE__ */ o("span", { className: n.metaItem, children: [
                    /* @__PURE__ */ t(Ie, { provider: r.provider }),
                    /* @__PURE__ */ t("span", { className: n.metaText, children: r.short })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ o(
            "div",
            {
              className: n.stateRow,
              "data-actions": w === "cancel" ? "compact" : "wide",
              children: [
                /* @__PURE__ */ t(Oe, { k: a.status, reduced: f, className: n.stateFade, children: /* @__PURE__ */ t(Qs, { task: a, reduced: f }) }),
                /* @__PURE__ */ t(
                  Ae,
                  {
                    k: w,
                    reduced: f,
                    align: "end",
                    className: n.actionsSwap,
                    children: /* @__PURE__ */ t("span", { className: n.actions, children: O[w]() })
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
            className: n.clip,
            inert: !i || void 0,
            children: /* @__PURE__ */ o(
              "div",
              {
                className: n.details,
                "data-files": I.length > 0 || void 0,
                children: [
                  /* @__PURE__ */ o(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${l}-steps`,
                      children: [
                        /* @__PURE__ */ t("span", { id: `${l}-steps`, className: n.sectionTitle, children: "Steps" }),
                        P.length ? /* @__PURE__ */ t(na, { steps: P, open: i, reduced: f }) : /* @__PURE__ */ t("p", { className: n.quiet, children: "Waiting for a runner" })
                      ]
                    }
                  ),
                  I.length > 0 && /* @__PURE__ */ o(
                    "section",
                    {
                      className: n.section,
                      "aria-labelledby": `${l}-files`,
                      children: [
                        /* @__PURE__ */ o("span", { id: `${l}-files`, className: n.sectionTitle, children: [
                          "Changed files",
                          /* @__PURE__ */ t("span", { className: n.sectionCount, children: I.length })
                        ] }),
                        /* @__PURE__ */ t("ul", { className: n.files, children: I.map((m) => /* @__PURE__ */ t(aa, { file: m }, m.path)) })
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
const ia = 6e3, oa = {
  ready: (e) => `${e} is ready for review.`,
  failed: (e) => `${e} failed.`,
  cancelled: (e) => `Cancelled ${e}.`
};
function ie({ label: e, value: a, options: r, onValueChange: c, reduced: l }) {
  const i = r.find((d) => d.value === a) ?? r[0];
  return i ? /* @__PURE__ */ t(
    it,
    {
      align: "start",
      items: [{ type: "label", label: e }, { type: "radio", value: a, onValueChange: c, options: r }],
      trigger: /* @__PURE__ */ o("button", { type: "button", className: n.chip, "aria-label": `${e}: ${i.label}`, children: [
        /* @__PURE__ */ t(Ae, { k: i.value, reduced: l, children: /* @__PURE__ */ o("span", { className: n.chipValue, children: [
          i.icon,
          /* @__PURE__ */ t("span", { className: n.chipText, children: i.label })
        ] }) }),
        /* @__PURE__ */ t(Ce, { className: n.chipChevron })
      ] })
    }
  ) : null;
}
function ca({ task: e, reduced: a, onUndo: r }) {
  const [c, l] = g(e);
  e && e !== c && l(e);
  const i = v(null), d = !!e;
  return y(() => {
    const u = i.current;
    u && (d && u.dataset.state !== "open" && (u.style.height = "0px", u.style.opacity = "0"), u.dataset.state = d ? "open" : "closed", S(u, d, { reduced: a, onDone: d ? void 0 : () => l(null) }));
  }, [d, !!c]), y(() => () => X(i.current), []), c ? /* @__PURE__ */ t("div", { ref: i, className: n.clip, inert: !d || void 0, children: /* @__PURE__ */ o("div", { className: n.undo, children: [
    /* @__PURE__ */ o("span", { className: n.undoText, children: [
      "Archived ",
      /* @__PURE__ */ t("span", { className: n.undoTitle, children: c.title })
    ] }),
    /* @__PURE__ */ o(B, { variant: "secondary", size: "sm", className: n.cardButton, onClick: () => r(c), children: [
      /* @__PURE__ */ t(Ts, {}),
      "Undo"
    ] })
  ] }) }) : null;
}
function ba({
  tasks: e,
  repositories: a,
  models: r,
  onStart: c,
  onCreatePullRequest: l,
  onCancel: i,
  onRetry: d,
  onArchive: u,
  onRestore: h,
  filter: f,
  defaultFilter: z = "all",
  onFilterChange: x,
  className: w
}) {
  const b = we(), N = ot(), [I, P] = g(z), k = f ?? I, W = (s) => {
    f === void 0 && P(s), x?.(s);
  }, [Y, F] = g(() => /* @__PURE__ */ new Set()), [O, m] = g(null), [M, le] = g({}), [De, $] = g(""), [L, de] = g(""), [E, Z] = g({ repo: "", branch: "", model: "" }), U = a.find((s) => s.name === E.repo) ?? a[0], R = U?.name ?? "", ue = U?.branches.includes(E.branch) ? E.branch : U?.defaultBranch ?? "", G = (r.find((s) => s.id === E.model) ?? r[0])?.id ?? "", [pe, Q] = g(!1), [A, J] = g(null), he = v(null), ee = v(null), C = v(null), me = e.some((s) => q(s.status)), [Be, fe] = g(() => Date.now());
  ne(() => {
    if (!me) return;
    fe(Date.now());
    const s = setInterval(() => fe(Date.now()), 1e3);
    return () => clearInterval(s);
  }, [me]);
  const _e = v(new Map(e.map((s) => [s.id, s])));
  ne(() => {
    for (const s of e) {
      const p = _e.current.get(s.id);
      if (!p) continue;
      const _ = oa[s.status];
      s.pullRequest && !p.pullRequest ? $(`Opened pull request #${s.pullRequest.number} for ${s.title}.`) : _ && p.status !== s.status && q(p.status) && $(_(s.title));
    }
    _e.current = new Map(e.map((s) => [s.id, s]));
  }, [e]), ne(() => {
    if (!O) return;
    const s = setTimeout(() => m(null), ia);
    return () => clearTimeout(s);
  }, [O]), y(() => {
    const s = C.current;
    if (!s) return;
    if (s === "composer") {
      ee.current?.focus(), C.current = null;
      return;
    }
    const p = he.current?.querySelector(
      `li[data-task-id="${CSS.escape(s.id)}"]:not([data-exiting]) [data-focus="${s.target}"]:not([inert] *)`
    );
    p && (p.focus(), C.current = null);
  });
  const D = oe(() => e.filter((s) => be(s, k)), [e, k]), qe = oe(() => Object.fromEntries(se.map((s) => [s.value, e.filter((p) => be(p, s.value)).length])), [e]), [Pe, We] = Fe(D, (s) => s.id), H = v(null), Le = (s) => H.current ? H.current.has(s) ? "grow" : "fresh" : "none";
  y(() => {
    H.current ??= /* @__PURE__ */ new Set();
    for (const s of e) H.current.add(s.id);
  });
  const Ee = (s) => r.find((p) => p.id === s), ve = async () => {
    const s = L.trim();
    if (!(!s || !R || !G || pe)) {
      Q(!0);
      try {
        await c({ prompt: s, repo: R, branch: ue, model: G });
      } catch (p) {
        Q(!1), J(p instanceof Error && p.message ? p.message : "The task could not start. Try again.");
        return;
      }
      Q(!1), de(""), J(null), $(`Started ${s} on ${R}.`);
    }
  }, Ue = (s) => {
    s.preventDefault(), ve();
  }, Ge = (s) => {
    st(s) || nt(s, "enter") && (s.preventDefault(), ve());
  };
  y(() => {
    const s = ee.current;
    s && (s.style.height = "auto", s.style.height = `${s.scrollHeight + (s.offsetHeight - s.clientHeight)}px`);
  }, [L]);
  const te = (s, p) => le((_) => ({ ..._, [s]: p })), He = (s) => {
    l && (te(s.id, "creating"), Promise.resolve().then(() => l(s)).then(
      () => {
        te(s.id, "idle"), C.current = { id: s.id, target: "toggle" };
      },
      () => {
        te(s.id, "error"), $(`The pull request for ${s.title} could not be opened.`);
      }
    ));
  }, Ve = (s) => {
    i?.(s), C.current = { id: s.id, target: d ? "retry" : "toggle" };
  }, je = (s) => {
    d?.(s), le(({ [s.id]: p, ..._ }) => _), $(`Retrying ${s.title}.`), C.current = { id: s.id, target: i ? "cancel" : "toggle" };
  }, Ke = (s) => {
    u?.(s);
    const p = D.findIndex((tt) => tt.id === s.id), _ = D[p + 1] ?? D[p - 1];
    C.current = _ ? { id: _.id, target: "toggle" } : "composer", h && m(s), $(`Archived ${s.title}.`);
  }, Xe = (s) => {
    h?.(s), m(null), $(`Restored ${s.title}.`), C.current = { id: s.id, target: "toggle" };
  }, Ye = (s) => F((p) => {
    const _ = new Set(p);
    return _.delete(s) || _.add(s), _;
  }), Ze = se.map((s) => ({ value: s.value, label: s.label, accessory: /* @__PURE__ */ t(Vs, { value: qe[s.value], reduced: N }) })), Qe = a.map((s) => ({ value: s.name, label: s.name, icon: /* @__PURE__ */ t(ce, { className: n.optionMark }) })), Je = (U?.branches ?? []).map((s) => ({ value: s, label: s, icon: /* @__PURE__ */ t(xe, { className: n.optionMark }) })), et = r.map((s) => ({ value: s.id, label: s.short, icon: /* @__PURE__ */ t(Ie, { provider: s.provider, className: n.optionMark }) })), ye = se.find((s) => s.value === k).empty, ge = `${b}-prompt`, Ne = `${b}-error`;
  return /* @__PURE__ */ t("div", { ref: he, className: w ? `${n.root} ${w}` : n.root, "data-agent-tasks": "", children: /* @__PURE__ */ o("div", { className: n.panel, children: [
    /* @__PURE__ */ o("form", { className: n.composer, "aria-label": "New task", onSubmit: Ue, children: [
      /* @__PURE__ */ o("div", { className: n.field, children: [
        /* @__PURE__ */ t("label", { className: n.srOnly, htmlFor: ge, children: "Describe a task" }),
        /* @__PURE__ */ t(
          "textarea",
          {
            ref: ee,
            id: ge,
            className: n.textarea,
            rows: 2,
            placeholder: "Describe a task",
            value: L,
            "aria-invalid": A ? !0 : void 0,
            "aria-describedby": A ? Ne : void 0,
            onChange: (s) => {
              de(s.target.value), A && J(null);
            },
            onKeyDown: Ge
          }
        ),
        /* @__PURE__ */ o("div", { className: n.bar, children: [
          /* @__PURE__ */ o("div", { className: n.pickers, children: [
            /* @__PURE__ */ t(ie, { label: "Repository", value: R, options: Qe, reduced: N, onValueChange: (s) => Z((p) => ({ ...p, repo: s, branch: "" })) }),
            /* @__PURE__ */ t(ie, { label: "Branch", value: ue, options: Je, reduced: N, onValueChange: (s) => Z((p) => ({ ...p, repo: R, branch: s })) }),
            /* @__PURE__ */ t(ie, { label: "Model", value: G, options: et, reduced: N, onValueChange: (s) => Z((p) => ({ ...p, model: s })) })
          ] }),
          /* @__PURE__ */ o("div", { className: n.submit, children: [
            /* @__PURE__ */ o("kbd", { "aria-hidden": "true", className: n.hint, children: [
              /* @__PURE__ */ t("kbd", { className: n.key, children: "⌘" }),
              /* @__PURE__ */ t("kbd", { className: n.key, children: "↵" })
            ] }),
            /* @__PURE__ */ o(B, { type: "submit", size: "sm", className: n.start, disabled: !L.trim() || !R || !G, loading: pe, children: [
              /* @__PURE__ */ t("span", { className: n.startText, children: "Start" }),
              /* @__PURE__ */ t(vs, { className: n.startIcon })
            ] })
          ] })
        ] })
      ] }),
      A && /* @__PURE__ */ t("p", { id: Ne, className: n.error, role: "alert", children: A })
    ] }),
    /* @__PURE__ */ t("div", { className: n.toolbar, children: /* @__PURE__ */ t(ct, { label: "Filter tasks", options: Ze, value: k, onValueChange: W, className: n.filters }) }),
    /* @__PURE__ */ o("ul", { className: n.list, "aria-label": "Tasks", children: [
      Pe.map(({ key: s, item: p, exiting: _ }) => /* @__PURE__ */ t(
        ra,
        {
          task: p,
          model: Ee(p.model),
          now: Be,
          detailsId: `${b}-${p.id}-details`,
          expanded: Y.has(p.id),
          prPhase: M[p.id] ?? "idle",
          enter: Le(p.id),
          exiting: _,
          reduced: N,
          onToggle: () => Ye(p.id),
          onCreatePullRequest: l && (() => He(p)),
          onCancel: i && (() => Ve(p)),
          onRetry: d && (() => je(p)),
          onArchive: u && (() => Ke(p)),
          onExited: () => We(s)
        },
        s
      )),
      D.length === 0 && /* @__PURE__ */ o("li", { className: n.empty, children: [
        /* @__PURE__ */ t("span", { className: n.emptyTitle, children: ye[0] }),
        /* @__PURE__ */ t("span", { className: n.emptyBody, children: ye[1] })
      ] }, `empty-${k}`)
    ] }),
    /* @__PURE__ */ t(ca, { task: O, reduced: N, onUndo: Xe }),
    /* @__PURE__ */ t("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: De })
  ] }) });
}
export {
  ba as AgentTasks
};
