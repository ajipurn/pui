import "./agent-run.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as c, Fragment as k } from "react/jsx-runtime";
/* empty css                               */
import { useRef as v, useLayoutEffect as J, useEffect as H, useId as Q, useState as M, useMemo as me, memo as ke, useCallback as B } from "react";
import { Button as $, IconButton as _e } from "./button.js";
import { T as X } from "./chunks/text-shimmer-2YCom34d.js";
import { Tooltip as fe } from "./tooltip.js";
import { S as ee, T as te } from "./chunks/spring-D7E6BJgv.js";
import { u as V } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as ge } from "@ui-sdk/core";
import { g as ve } from "./chunks/keyboard-CWo-RCLL.js";
import { Input as Ne } from "./input.js";
import { S as ye } from "./chunks/swap-HkFMuNJ0.js";
const be = {
  rotate: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
    /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
  ] }),
  circleCheck: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
  ] }),
  listChecks: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M13 5h8" }),
    /* @__PURE__ */ e("path", { d: "M13 12h8" }),
    /* @__PURE__ */ e("path", { d: "M13 19h8" }),
    /* @__PURE__ */ e("path", { d: "m3 17 2 2 4-4" }),
    /* @__PURE__ */ e("path", { d: "m3 7 2 2 4-4" })
  ] }),
  chevronDown: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) }),
  sparkle: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }) }),
  fileText: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  search: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  fileDiff: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M9 10h6" }),
    /* @__PURE__ */ e("path", { d: "M12 13V7" }),
    /* @__PURE__ */ e("path", { d: "M9 17h6" })
  ] }),
  cornerUpLeft: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M20 20v-7a4 4 0 0 0-4-4H4" }),
    /* @__PURE__ */ e("path", { d: "M9 14 4 9l5-5" })
  ] }),
  filePen: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" })
  ] }),
  fileCode: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "m5 16-3 3 3 3" }),
    /* @__PURE__ */ e("path", { d: "m9 22 3-3-3-3" })
  ] }),
  loader: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }),
  hand: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }),
    /* @__PURE__ */ e("path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }),
    /* @__PURE__ */ e("path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }),
    /* @__PURE__ */ e("path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" })
  ] }),
  circleMinus: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M8 12h8" })
  ] }),
  check: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }),
  circle: /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  x: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] }),
  terminal: /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("path", { d: "M12 19h8" }),
    /* @__PURE__ */ e("path", { d: "m4 17 6-6-6-6" })
  ] }),
  play: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" })
}, we = {
  claude: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }),
  github: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }),
  typescript: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" }) }),
  npm: /* @__PURE__ */ e(k, { children: /* @__PURE__ */ e("path", { d: "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" }) })
};
function N({ name: t, size: n = 16, stroke: a = 1.75, className: d }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: n,
      height: n,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: a,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: d,
      "aria-hidden": "true",
      children: be[t]
    }
  );
}
const Me = { claude: "Claude", github: "GitHub", typescript: "TypeScript", npm: "npm" };
function se({ name: t, className: n }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": Me[t], className: n, "data-brand": t, "aria-hidden": "true", children: we[t] });
}
const Ce = {
  think: "sparkle",
  read: "fileText",
  search: "search",
  edit: "filePen",
  terminal: "terminal",
  review: "fileDiff"
};
function Se({ mark: t, brandClass: n }) {
  return t === "npm" || t === "typescript" || t === "github" ? /* @__PURE__ */ e(se, { name: t, className: n }) : /* @__PURE__ */ e(N, { name: Ce[t] });
}
function xe({ className: t }) {
  return /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { className: t, d: "M4.5 12.5l5 5L19.5 7", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) });
}
const $e = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Re = "opacity 100ms ease-out";
function W(t, n = {}) {
  const a = v(null), d = V(), l = v({ open: t, onClosed: n.onClosed });
  l.current = { open: t, onClosed: n.onClosed };
  const i = v(null);
  if (!i.current) {
    const o = new ee(0, { omega: 17.4, eps: 0.15 }), r = new te((u) => {
      const g = a.current;
      return g ? (l.current.open && (o.target = g.scrollHeight), o.step(u), o.resting ? (h(g, l.current.open), !1) : (g.style.height = `${Math.max(0, o.x)}px`, !0)) : !1;
    });
    i.current = { spring: o, ticker: r, mounted: !1 };
  }
  const h = (o, r) => {
    o.style.height = r ? "auto" : "0px", r || l.current.onClosed?.();
  };
  return J(() => {
    const o = a.current, r = i.current;
    if (!o) return;
    const u = !r.mounted;
    if (r.mounted = !0, u && !(t && n.appear) || d) {
      r.ticker.stop(), o.style.transition = "", o.style.opacity = t ? "1" : "0", r.spring.snap(t ? o.scrollHeight : 0), h(o, t);
      return;
    }
    r.ticker.running || (r.spring.x = u ? 0 : o.getBoundingClientRect().height), r.spring.target = t ? o.scrollHeight : 0, o.style.height = `${r.spring.x}px`, u && (o.style.opacity = "0", o.offsetHeight), o.style.transition = t ? $e : Re, o.style.opacity = t ? "1" : "0", r.ticker.kick();
  }, [t, d]), H(() => () => i.current?.ticker.stop(), []), a;
}
function Ie(t, n) {
  const a = V(), d = v(a);
  d.current = a, J(() => {
    const l = t.current, i = n.current;
    if (!l || !i) return;
    const h = new ee(i.offsetHeight, { omega: 17.4, eps: 0.15 });
    l.style.height = `${h.x}px`;
    const o = new te((u) => (h.step(u), l.style.height = `${h.x}px`, !h.resting)), r = new ResizeObserver(() => {
      const u = i.offsetHeight;
      if (!(Math.abs(u - h.target) < 0.5)) {
        if (d.current) {
          h.snap(u), l.style.height = `${u}px`;
          return;
        }
        h.target = u, o.kick();
      }
    });
    return r.observe(i), () => {
      r.disconnect(), o.stop();
    };
  }, [t, n]);
}
const Ae = "_root_kk09s_1", Le = "_srOnly_kk09s_36", Be = "_header_kk09s_50", He = "_titleRow_kk09s_61", Te = "_task_kk09s_68", De = "_iconButton_kk09s_78", ze = "_metaRow_kk09s_82", Oe = "_model_kk09s_92", je = "_modelMark_kk09s_102", Ve = "_statusLine_kk09s_114", We = "_status_kk09s_114", Fe = "_statusIcon_kk09s_130", Pe = "_timer_kk09s_148", Ee = "_spin_kk09s_156", Ke = "_swap_kk09s_168", Ue = "_swapItem_kk09s_176", qe = "_stepsArea_kk09s_210", Ge = "_collapse_kk09s_216", Ye = "_listWrap_kk09s_217", Ze = "_steps_kk09s_210", Je = "_step_kk09s_210", Qe = "_stepHead_kk09s_236", Xe = "_fold_kk09s_266", et = "_fileTab_kk09s_273", tt = "_panel_kk09s_274", st = "_stepIcon_kk09s_286", nt = "_brandMark_kk09s_309", at = "_stepLabel_kk09s_326", ct = "_verb_kk09s_340", rt = "_target_kk09s_348", ot = "_count_kk09s_356", it = "_countValue_kk09s_362", lt = "_stepTime_kk09s_367", dt = "_stepState_kk09s_377", ut = "_checkPath_kk09s_393", ht = "_chevronSlot_kk09s_403", pt = "_chevron_kk09s_403", mt = "_stepBody_kk09s_421", kt = "_details_kk09s_426", _t = "_thought_kk09s_432", ft = "_io_kk09s_438", gt = "_ioInput_kk09s_449", vt = "_ioOutput_kk09s_458", Nt = "_changeBody_kk09s_472", yt = "_changeSummary_kk09s_478", bt = "_diffCard_kk09s_484", wt = "_fileTabs_kk09s_491", Mt = "_fileName_kk09s_533", Ct = "_diffCount_kk09s_540", St = "_add_kk09s_548", xt = "_del_kk09s_552", $t = "_panels_kk09s_556", Rt = "_code_kk09s_578", It = "_line_kk09s_589", At = "_num_kk09s_603", Lt = "_marker_kk09s_611", Bt = "_src_kk09s_624", Ht = "_verdict_kk09s_632", Tt = "_autoHeight_kk09s_656", Dt = "_decideStage_kk09s_660", zt = "_decideSwap_kk09s_665", Ot = "_decide_kk09s_660", jt = "_decideNote_kk09s_685", Vt = "_decideActions_kk09s_690", Wt = "_reasonForm_kk09s_696", Ft = "_startRow_kk09s_734", Pt = "_result_kk09s_739", Et = "_summary_kk09s_748", Kt = "_chunk_kk09s_753", Ut = "_files_kk09s_761", qt = "_filesHead_kk09s_767", Gt = "_fileList_kk09s_780", Yt = "_fileRow_kk09s_790", Zt = "_fileIcon_kk09s_802", Jt = "_filePath_kk09s_808", Qt = "_diffBar_kk09s_820", Xt = "_checks_kk09s_842", es = "_resultActions_kk09s_864", ts = "_ghMark_kk09s_870", s = {
  root: Ae,
  srOnly: Le,
  header: Be,
  titleRow: He,
  task: Te,
  iconButton: De,
  metaRow: ze,
  model: Oe,
  modelMark: je,
  statusLine: Ve,
  status: We,
  statusIcon: Fe,
  timer: Pe,
  spin: Ee,
  swap: Ke,
  swapItem: Ue,
  stepsArea: qe,
  collapse: Ge,
  listWrap: Ye,
  steps: Ze,
  step: Je,
  stepHead: Qe,
  fold: Xe,
  fileTab: et,
  panel: tt,
  stepIcon: st,
  brandMark: nt,
  stepLabel: at,
  verb: ct,
  target: rt,
  count: ot,
  countValue: it,
  stepTime: lt,
  stepState: dt,
  checkPath: ut,
  chevronSlot: ht,
  chevron: pt,
  stepBody: mt,
  details: kt,
  thought: _t,
  io: ft,
  ioInput: gt,
  ioOutput: vt,
  changeBody: Nt,
  changeSummary: yt,
  diffCard: bt,
  fileTabs: wt,
  fileName: Mt,
  diffCount: Ct,
  add: St,
  del: xt,
  panels: $t,
  code: Rt,
  line: It,
  num: At,
  marker: Lt,
  src: Bt,
  verdict: Ht,
  autoHeight: Tt,
  decideStage: Dt,
  decideSwap: zt,
  decide: Ot,
  decideNote: jt,
  decideActions: Vt,
  reasonForm: Wt,
  startRow: Ft,
  result: Pt,
  summary: Et,
  chunk: Kt,
  files: Ut,
  filesHead: qt,
  fileList: Gt,
  fileRow: Yt,
  fileIcon: Zt,
  filePath: Jt,
  diffBar: Qt,
  checks: Xt,
  resultActions: es,
  ghMark: ts
};
function F({ swapKey: t, children: n, className: a }) {
  return /* @__PURE__ */ e(
    ye,
    {
      swapKey: t,
      className: a ? `${s.swap} ${a}` : s.swap,
      itemClassName: s.swapItem,
      order: "enter-first",
      width: { omega: 26, eps: 0.15 },
      children: n
    }
  );
}
const ss = (t) => t.slice(t.lastIndexOf("/") + 1);
function O({ additions: t, deletions: n }) {
  return /* @__PURE__ */ c("span", { className: s.diffCount, children: [
    t > 0 && /* @__PURE__ */ c("span", { className: s.add, children: [
      /* @__PURE__ */ c("span", { className: s.srOnly, children: [
        t,
        " added"
      ] }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: [
        "+",
        t
      ] })
    ] }),
    n > 0 && /* @__PURE__ */ c("span", { className: s.del, children: [
      /* @__PURE__ */ c("span", { className: s.srOnly, children: [
        t > 0 ? ", " : "",
        n,
        " removed"
      ] }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: [
        "−",
        n
      ] })
    ] })
  ] });
}
const Y = (t, n) => t.lines.filter((a) => a.type === n).length;
function ns({ change: t, waiting: n, onApprove: a, onReject: d }) {
  const l = Q(), [i, h] = M(0), o = v([]), r = t.outcome, u = (_) => {
    const p = t.files.length, m = (_ + p) % p;
    h(m), o.current[m]?.focus();
  }, g = (_) => {
    const p = ve(_, i, t.files.length);
    p < 0 || (_.preventDefault(), u(p));
  };
  return /* @__PURE__ */ c("div", { className: s.changeBody, children: [
    /* @__PURE__ */ e("p", { className: s.changeSummary, children: t.summary }),
    /* @__PURE__ */ c("div", { className: s.diffCard, children: [
      /* @__PURE__ */ c("div", { children: [
        /* @__PURE__ */ e("div", { className: s.fileTabs, role: "tablist", "aria-label": "Changed files", onKeyDown: g, children: t.files.map((_, p) => /* @__PURE__ */ c(
          "button",
          {
            ref: (m) => {
              o.current[p] = m;
            },
            type: "button",
            role: "tab",
            id: `${l}-tab-${p}`,
            className: s.fileTab,
            "aria-selected": p === i,
            "aria-controls": `${l}-panel-${p}`,
            tabIndex: p === i ? 0 : -1,
            title: _.path,
            onClick: () => h(p),
            children: [
              /* @__PURE__ */ e("span", { className: s.fileName, children: ss(_.path) }),
              /* @__PURE__ */ e(O, { additions: Y(_, "add"), deletions: Y(_, "del") })
            ]
          },
          _.path
        )) }),
        /* @__PURE__ */ e("div", { className: s.panels, children: t.files.map((_, p) => /* @__PURE__ */ e(
          "div",
          {
            role: "tabpanel",
            id: `${l}-panel-${p}`,
            "aria-labelledby": `${l}-tab-${p}`,
            "aria-label": _.path,
            className: s.panel,
            "data-active": p === i || void 0,
            tabIndex: p === i ? 0 : -1,
            inert: p !== i || void 0,
            children: /* @__PURE__ */ e("div", { className: s.code, children: _.lines.map((m, b) => /* @__PURE__ */ c("div", { className: s.line, "data-type": m.type, children: [
              /* @__PURE__ */ e("span", { className: s.num, "aria-hidden": "true", children: m.new ?? m.old }),
              /* @__PURE__ */ e("span", { className: s.marker, "aria-hidden": "true", children: m.type === "add" ? "+" : m.type === "del" ? "−" : "" }),
              /* @__PURE__ */ c("code", { className: s.src, children: [
                m.type !== "ctx" && /* @__PURE__ */ e("span", { className: s.srOnly, children: m.type === "add" ? "Added: " : "Removed: " }),
                m.text || " "
              ] })
            ] }, b)) })
          },
          _.path
        )) })
      ] }),
      n && /* @__PURE__ */ e(as, { onApprove: a, onReject: d })
    ] }),
    r && /* @__PURE__ */ e("p", { className: s.verdict, "data-tone": r.decision, children: r.decision === "approved" ? /* @__PURE__ */ c(k, { children: [
      /* @__PURE__ */ e(N, { name: "check", size: 14, stroke: 2 }),
      "Approved by you"
    ] }) : /* @__PURE__ */ c(k, { children: [
      /* @__PURE__ */ e(N, { name: "x", size: 14, stroke: 2 }),
      "Sent back: ",
      /* @__PURE__ */ e("q", { children: r.reason })
    ] }) })
  ] });
}
function as({ onApprove: t, onReject: n }) {
  const [a, d] = M(!1), [l, i] = M(""), h = v(null), o = v(null), r = v(null), u = v(null), g = v(!1);
  Ie(h, o), H(() => {
    a ? r.current?.focus() : g.current && (g.current = !1, u.current?.focus());
  }, [a]);
  const _ = () => {
    g.current = !0, d(!1);
  }, p = (m) => {
    m.preventDefault();
    const b = l.trim();
    b && n(b);
  };
  return /* @__PURE__ */ e("div", { ref: h, className: s.autoHeight, children: /* @__PURE__ */ e("div", { ref: o, className: s.decideStage, children: /* @__PURE__ */ e(F, { swapKey: a ? "note" : "decide", className: s.decideSwap, children: a ? /* @__PURE__ */ c("form", { className: s.reasonForm, onSubmit: p, children: [
    /* @__PURE__ */ e(
      Ne,
      {
        ref: r,
        label: "What should change?",
        autoComplete: "off",
        placeholder: "For example, make the limit configurable",
        value: l,
        onChange: (m) => i(m.target.value),
        onKeyDown: (m) => {
          ge(m) || m.key === "Escape" && (m.preventDefault(), _());
        }
      }
    ),
    /* @__PURE__ */ c("div", { className: s.decideActions, children: [
      /* @__PURE__ */ e($, { type: "button", variant: "ghost", size: "sm", onClick: _, children: "Cancel" }),
      /* @__PURE__ */ e($, { variant: "primary", size: "sm", type: "submit", disabled: !l.trim(), children: "Send back" })
    ] })
  ] }) : /* @__PURE__ */ c("div", { className: s.decide, children: [
    /* @__PURE__ */ e("p", { className: s.decideNote, children: "Nothing is written until you approve." }),
    /* @__PURE__ */ c("div", { className: s.decideActions, children: [
      /* @__PURE__ */ e($, { ref: u, type: "button", variant: "secondary", size: "sm", onClick: () => d(!0), children: "Reject" }),
      /* @__PURE__ */ e($, { type: "button", variant: "primary", size: "sm", onClick: t, children: "Approve" })
    ] })
  ] }) }) }) });
}
const Z = [4, 6, 3, 5, 7, 4, 5, 4, 6, 3, 5, 7], cs = 34, rs = 120, L = 5;
function os(t) {
  const n = t.split(" "), a = [];
  for (let d = 0, l = 0; d < n.length; l++) {
    const i = Z[l % Z.length], h = n.slice(d, d + i).join(" ");
    d += i, a.push(d < n.length ? `${h} ` : h);
  }
  return a;
}
function is({ text: t }) {
  const n = me(() => os(t), [t]), a = V(), d = v(null);
  return H(() => {
    const l = d.current ? [...d.current.children] : [];
    if (a) {
      for (const o of l) o.setAttribute("data-shown", "true");
      return;
    }
    let i = 0, h = window.setTimeout(function o() {
      l[i++]?.setAttribute("data-shown", "true"), i < l.length && (h = window.setTimeout(o, cs));
    }, rs);
    return () => clearTimeout(h);
  }, [n, a]), /* @__PURE__ */ e("p", { ref: d, className: s.summary, children: n.map((l, i) => /* @__PURE__ */ e("span", { className: s.chunk, "data-shown": "false", children: l }, i)) });
}
function ls({ additions: t, deletions: n }) {
  const a = t + n, d = a ? Math.round(t / a * L) : 0, l = a ? Math.max(n ? 1 : 0, L - d) : 0, i = [...Array(d).fill("add"), ...Array(Math.min(l, L - d)).fill("del")];
  for (; i.length < L; ) i.push("none");
  return /* @__PURE__ */ e("span", { className: s.diffBar, "aria-hidden": "true", children: i.map((h, o) => /* @__PURE__ */ e("span", { "data-kind": h }, o)) });
}
function ds({ pr: t, onOpen: n }) {
  const a = t.status === "opened";
  return /* @__PURE__ */ c($, { type: "button", variant: a ? "secondary" : "primary", size: "sm", loading: t.status === "opening", "aria-disabled": a || void 0, onClick: () => !a && n(), children: [
    /* @__PURE__ */ e(se, { name: "github", className: s.ghMark }),
    a ? `PR #${t.pr.number} opened` : "Open pull request"
  ] });
}
function us({ result: t, stopped: n, pr: a, onOpenPullRequest: d, onRunAgain: l }) {
  if (n)
    return /* @__PURE__ */ c("div", { className: s.result, children: [
      /* @__PURE__ */ e("p", { className: s.summary, children: t.summary }),
      l && /* @__PURE__ */ e("div", { className: s.resultActions, children: /* @__PURE__ */ c($, { type: "button", variant: "secondary", size: "sm", onClick: l, children: [
        /* @__PURE__ */ e(N, { name: "rotate" }),
        "Run again"
      ] }) })
    ] });
  const i = t.files.reduce((r, u) => r + u.additions, 0), h = t.files.reduce((r, u) => r + u.deletions, 0), o = [...t.tests ? [`${t.tests.passed} of ${t.tests.total} tests passed`] : [], ...t.checks ?? []];
  return /* @__PURE__ */ c("div", { className: s.result, children: [
    /* @__PURE__ */ e(is, { text: t.summary }),
    t.files.length > 0 && /* @__PURE__ */ c("div", { className: s.files, children: [
      /* @__PURE__ */ c("p", { className: s.filesHead, children: [
        /* @__PURE__ */ c("span", { children: [
          t.files.length,
          " ",
          t.files.length === 1 ? "file" : "files",
          " changed"
        ] }),
        /* @__PURE__ */ e(O, { additions: i, deletions: h })
      ] }),
      /* @__PURE__ */ e("ul", { className: s.fileList, "aria-label": "Files changed", children: t.files.map((r) => /* @__PURE__ */ c("li", { className: s.fileRow, children: [
        /* @__PURE__ */ e(N, { name: "fileCode", className: s.fileIcon }),
        /* @__PURE__ */ e("span", { className: s.filePath, title: r.path, children: r.path }),
        /* @__PURE__ */ e(O, { additions: r.additions, deletions: r.deletions }),
        /* @__PURE__ */ e(ls, { additions: r.additions, deletions: r.deletions })
      ] }, r.path)) })
    ] }),
    o.length > 0 && /* @__PURE__ */ e("ul", { className: s.checks, "aria-label": "Checks", children: o.map((r) => /* @__PURE__ */ c("li", { children: [
      /* @__PURE__ */ e(N, { name: "circleCheck" }),
      r
    ] }, r)) }),
    d && /* @__PURE__ */ e("div", { className: s.resultActions, children: /* @__PURE__ */ e(ds, { pr: a, onOpen: d }) })
  ] });
}
function j({ open: t, children: n, ...a }) {
  const [d, l] = M(t), i = v(n);
  return t && (i.current = n), t && !d && l(!0), d ? /* @__PURE__ */ e(hs, { open: t, onClosed: () => l(!1), ...a, children: i.current }) : null;
}
function hs({ open: t, onClosed: n, children: a, ...d }) {
  const l = W(t, { appear: !0, onClosed: n });
  return /* @__PURE__ */ e("div", { ref: l, ...d, children: a });
}
const ps = (t) => `${(t / 1e3).toFixed(1)}s`;
function ms(t) {
  return t.status === "running" ? { verb: t.verb, target: t.target } : t.status === "waiting" ? { verb: "Review", target: t.doneTarget } : t.status === "rejected" ? { verb: "Sent back", target: void 0 } : { verb: t.doneVerb, target: t.doneTarget };
}
const ks = ke(function({ step: n, baseId: a, open: d, present: l, onToggle: i, onExited: h, onApprove: o, onReject: r }) {
  const u = W(l, { appear: !0, onClosed: () => h(n.id) }), g = `${a}-step-${n.id}`, _ = `${g}-details`, p = n.status === "waiting", m = p || d, { verb: b, target: R } = ms(n), x = n.change?.outcome?.decision === "rejected" ? n.change.outcome.reason : null, C = /* @__PURE__ */ c(k, { children: [
    /* @__PURE__ */ e("span", { className: s.stepIcon, children: n.icon ?? /* @__PURE__ */ e(Se, { mark: n.mark, brandClass: s.brandMark }) }),
    /* @__PURE__ */ c("span", { className: s.stepLabel, children: [
      /* @__PURE__ */ e(F, { swapKey: `${n.status}:${b}`, className: s.verb, children: n.status === "running" ? /* @__PURE__ */ e(X, { children: b }) : b }),
      x !== null ? /* @__PURE__ */ e("span", { className: s.target, children: /* @__PURE__ */ e("q", { children: x }) }) : R && /* @__PURE__ */ e("span", { className: s.target, children: R }),
      n.status === "running" && n.progress && /* @__PURE__ */ c("span", { className: s.count, children: [
        /* @__PURE__ */ e("span", { className: s.countValue, style: { minWidth: `${String(n.progress.total).length}ch` }, children: n.progress.value }),
        " ",
        "of ",
        n.progress.total
      ] })
    ] }),
    /* @__PURE__ */ e("span", { className: s.stepTime, children: n.status === "done" && n.elapsedMs !== void 0 ? ps(n.elapsedMs) : null }),
    /* @__PURE__ */ c("span", { className: s.stepState, "aria-hidden": "true", children: [
      n.status === "done" && /* @__PURE__ */ e(xe, { className: s.checkPath }),
      n.status === "rejected" && /* @__PURE__ */ e(N, { name: "cornerUpLeft", size: 14, stroke: 2 })
    ] }),
    /* @__PURE__ */ e("span", { className: s.chevronSlot, "aria-hidden": "true", children: !p && /* @__PURE__ */ e(N, { name: "chevronDown", className: s.chevron }) })
  ] });
  return /* @__PURE__ */ c("li", { ref: u, className: s.step, "data-status": n.status, children: [
    p ? /* @__PURE__ */ e("div", { id: g, className: s.stepHead, tabIndex: -1, children: C }) : /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        id: g,
        className: s.stepHead,
        "aria-expanded": d,
        "aria-controls": d ? _ : void 0,
        onClick: () => i(n.id),
        children: C
      }
    ),
    /* @__PURE__ */ e(j, { id: _, open: m, className: s.collapse, children: /* @__PURE__ */ e("div", { className: s.stepBody, children: /* @__PURE__ */ e(_s, { step: n, waiting: p, onApprove: o, onReject: r }) }) })
  ] });
});
function _s({ step: t, waiting: n, onApprove: a, onReject: d }) {
  return t.change ? /* @__PURE__ */ e(ns, { change: t.change, waiting: n, onApprove: a, onReject: d }) : !t.io && !t.text ? null : /* @__PURE__ */ c("div", { className: s.details, children: [
    t.text && /* @__PURE__ */ e("p", { className: s.thought, children: t.text }),
    t.io && /* @__PURE__ */ c("div", { className: s.io, children: [
      /* @__PURE__ */ e("code", { className: s.ioInput, children: t.io.input }),
      /* @__PURE__ */ e("div", { className: s.ioOutput, children: t.io.output.map((l, i) => /* @__PURE__ */ e("code", { children: l }, i)) })
    ] })
  ] });
}
const fs = {
  idle: { icon: "circle", label: "Ready" },
  working: { icon: "loader", label: "Working" },
  waiting: { icon: "hand", label: "Waiting for you" },
  done: { icon: "circleCheck", label: "Done" },
  stopped: { icon: "circleMinus", label: "Stopped" }
}, gs = (t) => {
  const n = Math.floor(t / 1e3);
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
}, ne = (t) => Math.round(t / 1e3), ae = (t, n) => `${t} ${n}${t === 1 ? "" : "s"}`;
function vs(t) {
  const n = t.steps.at(-1);
  switch (t.status) {
    case "working":
      return n?.status === "running" ? [n.verb, n.target].filter(Boolean).join(" ") : "";
    case "waiting":
      return `Waiting for you. Review the changes to ${ae(n?.change?.files.length ?? 0, "file")}, then approve or reject.`;
    case "done": {
      const a = t.result?.tests;
      return `Done in ${ne(t.elapsedMs)}s.${a ? ` ${a.passed} of ${a.total} tests passed.` : ""}`;
    }
    case "stopped":
      return "Stopped. No files were written.";
    default:
      return "";
  }
}
function Ns(t) {
  const [n, a] = M(() => t.map((o) => ({ step: o, present: !0 }))), [d, l] = M(t);
  let i = n;
  if (d !== t) {
    const o = new Map(t.map((r) => [r.id, r]));
    i = n.map((r) => {
      const u = o.get(r.step.id);
      return o.delete(r.step.id), u ? { step: u, present: !0 } : r.present ? { step: r.step, present: !1 } : r;
    });
    for (const r of o.values()) i.push({ step: r, present: !0 });
    l(t), a(i);
  }
  const h = B((o) => a((r) => r.filter((u) => u.present || u.step.id !== o)), []);
  return [i, h];
}
function Bs({ task: t, model: n, run: a, onStart: d, onApprove: l, onReject: i, onOpenPullRequest: h, onRestart: o, className: r }) {
  const u = Q(), [g, _] = Ns(a.steps), [p, m] = M(/* @__PURE__ */ new Set()), [b, R] = M(!1), x = v(null), C = a.status === "done" || a.status === "stopped", [T, ce] = M(0), [re, oe] = M(C);
  re !== C && (oe(C), C || ce(T + 1));
  const [P, E] = M({ round: 0, state: { status: "idle" } }), I = P.round === T ? P.state : { status: "idle" }, K = !C || b, ie = W(K), U = () => {
    m(/* @__PURE__ */ new Set()), R(!1), o?.();
  }, D = v({ steps: a.steps, onApprove: l, onReject: i });
  D.current = { steps: a.steps, onApprove: l, onReject: i };
  const le = B(() => {
    const { steps: f, onApprove: w } = D.current, y = f.find((S) => S.status === "waiting");
    y?.change && (x.current = y.id, w?.(y.change));
  }, []), de = B((f) => {
    const { steps: w, onReject: y } = D.current, S = w.find((A) => A.status === "waiting");
    S?.change && (x.current = S.id, y?.(S.change, f));
  }, []);
  H(() => {
    const f = x.current;
    f && (x.current = null, document.getElementById(`${u}-step-${f}`)?.focus());
  }, [a, u]);
  const ue = B((f) => {
    m((w) => {
      const y = new Set(w);
      return y.delete(f) || y.add(f), y;
    });
  }, []), he = async () => {
    const f = a.result;
    if (!f || !h) return;
    const w = T, y = (S) => E((A) => A.round === w ? { round: w, state: S } : A);
    E({ round: w, state: { status: "opening" } });
    try {
      const S = await h(f);
      y(S ? { status: "opened", pr: S } : { status: "idle" });
    } catch {
      y({ status: "failed" });
    }
  }, pe = I.status === "opened" ? `Pull request #${I.pr.number} opened.` : I.status === "failed" ? "Could not open the pull request." : "", z = fs[a.status], q = gs(a.elapsedMs), G = `${u}-steps`;
  return /* @__PURE__ */ c("section", { className: r ? `${s.root} ${r}` : s.root, "aria-labelledby": `${u}-task`, children: [
    /* @__PURE__ */ c("header", { className: s.header, children: [
      /* @__PURE__ */ c("div", { className: s.titleRow, children: [
        /* @__PURE__ */ e("h3", { id: `${u}-task`, className: s.task, children: t }),
        o && /* @__PURE__ */ e(fe, { content: "Restart run", children: /* @__PURE__ */ e(_e, { type: "button", variant: "ghost", size: "sm", className: s.iconButton, "aria-label": "Restart run", onClick: U, children: /* @__PURE__ */ e(N, { name: "rotate" }) }) })
      ] }),
      /* @__PURE__ */ c("div", { className: s.metaRow, children: [
        /* @__PURE__ */ c("span", { className: s.model, children: [
          n.mark && /* @__PURE__ */ e("span", { className: s.modelMark, children: n.mark }),
          n.name
        ] }),
        /* @__PURE__ */ c("span", { className: s.statusLine, children: [
          /* @__PURE__ */ e("span", { className: s.status, "data-status": a.status, children: /* @__PURE__ */ c(F, { swapKey: a.status, children: [
            /* @__PURE__ */ e(N, { name: z.icon, size: 14, stroke: 2, className: a.status === "working" ? `${s.statusIcon} ${s.spin}` : s.statusIcon }),
            a.status === "working" ? /* @__PURE__ */ e(X, { children: z.label }) : z.label
          ] }) }),
          /* @__PURE__ */ e("span", { className: s.timer, role: "timer", "aria-label": `Worked for ${q}`, children: q })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c("div", { className: s.stepsArea, children: [
      /* @__PURE__ */ e(j, { open: C, className: s.collapse, children: /* @__PURE__ */ c("button", { type: "button", className: s.fold, "aria-expanded": b, "aria-controls": G, onClick: () => R((f) => !f), children: [
        /* @__PURE__ */ e(N, { name: "listChecks", className: s.stepIcon }),
        /* @__PURE__ */ c("span", { children: [
          ae(a.steps.length, "step"),
          " · ",
          ne(a.elapsedMs),
          "s"
        ] }),
        /* @__PURE__ */ e(N, { name: "chevronDown", className: s.chevron })
      ] }) }),
      /* @__PURE__ */ e("div", { ref: ie, id: G, className: s.listWrap, inert: !K || void 0, children: /* @__PURE__ */ e("ol", { className: s.steps, "aria-label": "Steps", children: g.map(({ step: f, present: w }) => /* @__PURE__ */ e(
        ks,
        {
          step: f,
          baseId: u,
          open: p.has(f.id),
          present: w,
          onToggle: ue,
          onExited: _,
          onApprove: le,
          onReject: de
        },
        f.id
      )) }) }),
      a.status === "idle" && d && /* @__PURE__ */ e("div", { className: s.startRow, children: /* @__PURE__ */ c($, { type: "button", variant: "secondary", size: "sm", onClick: () => d(), children: [
        /* @__PURE__ */ e(N, { name: "play" }),
        "Start run"
      ] }) })
    ] }),
    /* @__PURE__ */ e(j, { open: C && !!a.result, className: s.collapse, role: "region", "aria-label": a.status === "stopped" ? "Run stopped" : "Result", children: a.result && /* @__PURE__ */ e(
      us,
      {
        result: a.result,
        stopped: a.status === "stopped",
        pr: I,
        onOpenPullRequest: h && he,
        onRunAgain: o && U
      }
    ) }),
    /* @__PURE__ */ e("p", { className: s.srOnly, "aria-live": "polite", children: vs(a) }),
    /* @__PURE__ */ e("p", { className: s.srOnly, "aria-live": "polite", children: pe })
  ] });
}
export {
  Bs as AgentRun
};
