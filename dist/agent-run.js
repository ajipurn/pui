import "./agent-run.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as c, Fragment as _ } from "react/jsx-runtime";
/* empty css                               */
import { useRef as v, useLayoutEffect as Q, useEffect as H, useId as X, useState as M, useMemo as _e, memo as fe, useCallback as B } from "react";
import { Button as $, IconButton as we } from "./button.js";
import { T as ee } from "./chunks/text-shimmer-2YCom34d.js";
import { Tooltip as ge } from "./tooltip.js";
import { S as te, T as ne } from "./chunks/spring-D7E6BJgv.js";
import { u as V } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as ve } from "@ui-sdk/core";
import { g as Ne } from "./chunks/keyboard-CWo-RCLL.js";
import { Input as ye } from "./input.js";
import { S as be } from "./chunks/swap-HkFMuNJ0.js";
const ke = {
  rotate: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
    /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
  ] }),
  circleCheck: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
  ] }),
  listChecks: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M13 5h8" }),
    /* @__PURE__ */ e("path", { d: "M13 12h8" }),
    /* @__PURE__ */ e("path", { d: "M13 19h8" }),
    /* @__PURE__ */ e("path", { d: "m3 17 2 2 4-4" }),
    /* @__PURE__ */ e("path", { d: "m3 7 2 2 4-4" })
  ] }),
  chevronDown: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) }),
  sparkle: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }) }),
  fileText: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  search: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  fileDiff: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M9 10h6" }),
    /* @__PURE__ */ e("path", { d: "M12 13V7" }),
    /* @__PURE__ */ e("path", { d: "M9 17h6" })
  ] }),
  cornerUpLeft: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M20 20v-7a4 4 0 0 0-4-4H4" }),
    /* @__PURE__ */ e("path", { d: "M9 14 4 9l5-5" })
  ] }),
  filePen: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" })
  ] }),
  fileCode: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "m5 16-3 3 3 3" }),
    /* @__PURE__ */ e("path", { d: "m9 22 3-3-3-3" })
  ] }),
  loader: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }),
  hand: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }),
    /* @__PURE__ */ e("path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }),
    /* @__PURE__ */ e("path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }),
    /* @__PURE__ */ e("path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" })
  ] }),
  circleMinus: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M8 12h8" })
  ] }),
  circleAlert: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 8v4" }),
    /* @__PURE__ */ e("path", { d: "M12 16h.01" })
  ] }),
  check: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }),
  circle: /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  x: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] }),
  terminal: /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("path", { d: "M12 19h8" }),
    /* @__PURE__ */ e("path", { d: "m4 17 6-6-6-6" })
  ] }),
  play: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" })
}, Me = {
  claude: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }),
  github: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }),
  typescript: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" }) }),
  npm: /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e("path", { d: "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" }) })
};
function N({ name: t, size: s = 16, stroke: a = 1.75, className: d }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: s,
      height: s,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: a,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: d,
      "aria-hidden": "true",
      children: ke[t]
    }
  );
}
const Ce = { claude: "Claude", github: "GitHub", typescript: "TypeScript", npm: "npm" };
function se({ name: t, className: s }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": Ce[t], className: s, "data-brand": t, "aria-hidden": "true", children: Me[t] });
}
const Se = {
  think: "sparkle",
  read: "fileText",
  search: "search",
  edit: "filePen",
  terminal: "terminal",
  review: "fileDiff"
};
function xe({ mark: t, brandClass: s }) {
  return t === "npm" || t === "typescript" || t === "github" ? /* @__PURE__ */ e(se, { name: t, className: s }) : /* @__PURE__ */ e(N, { name: Se[t] });
}
function $e({ className: t }) {
  return /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { className: t, d: "M4.5 12.5l5 5L19.5 7", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) });
}
const Re = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Ie = "opacity 100ms ease-out";
function W(t, s = {}) {
  const a = v(null), d = V(), l = v({ open: t, onClosed: s.onClosed });
  l.current = { open: t, onClosed: s.onClosed };
  const o = v(null);
  if (!o.current) {
    const i = new te(0, { omega: 17.4, eps: 0.15 }), r = new ne((u) => {
      const g = a.current;
      return g ? (l.current.open && (i.target = g.scrollHeight), i.step(u), i.resting ? (h(g, l.current.open), !1) : (g.style.height = `${Math.max(0, i.x)}px`, !0)) : !1;
    });
    o.current = { spring: i, ticker: r, mounted: !1 };
  }
  const h = (i, r) => {
    i.style.height = r ? "auto" : "0px", r || l.current.onClosed?.();
  };
  return Q(() => {
    const i = a.current, r = o.current;
    if (!i) return;
    const u = !r.mounted;
    if (r.mounted = !0, u && !(t && s.appear) || d) {
      r.ticker.stop(), i.style.transition = "", i.style.opacity = t ? "1" : "0", r.spring.snap(t ? i.scrollHeight : 0), h(i, t);
      return;
    }
    r.ticker.running || (r.spring.x = u ? 0 : i.getBoundingClientRect().height), r.spring.target = t ? i.scrollHeight : 0, i.style.height = `${r.spring.x}px`, u && (i.style.opacity = "0", i.offsetHeight), i.style.transition = t ? Re : Ie, i.style.opacity = t ? "1" : "0", r.ticker.kick();
  }, [t, d]), H(() => () => o.current?.ticker.stop(), []), a;
}
function Ae(t, s) {
  const a = V(), d = v(a);
  d.current = a, Q(() => {
    const l = t.current, o = s.current;
    if (!l || !o) return;
    const h = new te(o.offsetHeight, { omega: 17.4, eps: 0.15 });
    l.style.height = `${h.x}px`;
    const i = new ne((u) => (h.step(u), l.style.height = `${h.x}px`, !h.resting)), r = new ResizeObserver(() => {
      const u = o.offsetHeight;
      if (!(Math.abs(u - h.target) < 0.5)) {
        if (d.current) {
          h.snap(u), l.style.height = `${u}px`;
          return;
        }
        h.target = u, i.kick();
      }
    });
    return r.observe(o), () => {
      r.disconnect(), i.stop();
    };
  }, [t, s]);
}
const Le = "_root_1d2w9_1", Be = "_srOnly_1d2w9_29", He = "_header_1d2w9_43", Te = "_titleRow_1d2w9_54", De = "_task_1d2w9_61", ze = "_iconButton_1d2w9_71", Oe = "_metaRow_1d2w9_75", je = "_model_1d2w9_85", Fe = "_modelMark_1d2w9_95", Ve = "_statusLine_1d2w9_107", We = "_status_1d2w9_107", Pe = "_statusIcon_1d2w9_123", Ee = "_timer_1d2w9_146", Ke = "_spin_1d2w9_154", Ue = "_swap_1d2w9_166", qe = "_swapItem_1d2w9_174", Ge = "_stepsArea_1d2w9_208", Ye = "_collapse_1d2w9_214", Ze = "_listWrap_1d2w9_215", Je = "_steps_1d2w9_208", Qe = "_step_1d2w9_208", Xe = "_stepHead_1d2w9_234", et = "_fold_1d2w9_264", tt = "_fileTab_1d2w9_271", nt = "_panel_1d2w9_272", st = "_stepIcon_1d2w9_284", at = "_brandMark_1d2w9_307", ct = "_stepLabel_1d2w9_324", rt = "_verb_1d2w9_338", it = "_target_1d2w9_346", ot = "_count_1d2w9_354", lt = "_countValue_1d2w9_360", dt = "_stepTime_1d2w9_365", ut = "_stepState_1d2w9_375", ht = "_checkPath_1d2w9_391", pt = "_chevronSlot_1d2w9_401", mt = "_chevron_1d2w9_401", _t = "_stepBody_1d2w9_419", ft = "_details_1d2w9_424", wt = "_thought_1d2w9_430", gt = "_io_1d2w9_436", vt = "_ioInput_1d2w9_447", Nt = "_ioOutput_1d2w9_456", yt = "_changeBody_1d2w9_470", bt = "_changeSummary_1d2w9_476", kt = "_diffCard_1d2w9_482", Mt = "_fileTabs_1d2w9_489", Ct = "_fileName_1d2w9_531", St = "_diffCount_1d2w9_538", xt = "_add_1d2w9_546", $t = "_del_1d2w9_550", Rt = "_panels_1d2w9_554", It = "_code_1d2w9_576", At = "_line_1d2w9_587", Lt = "_num_1d2w9_601", Bt = "_marker_1d2w9_609", Ht = "_src_1d2w9_622", Tt = "_verdict_1d2w9_630", Dt = "_autoHeight_1d2w9_654", zt = "_decideStage_1d2w9_658", Ot = "_decideSwap_1d2w9_663", jt = "_decide_1d2w9_658", Ft = "_decideNote_1d2w9_683", Vt = "_decideActions_1d2w9_688", Wt = "_reasonForm_1d2w9_694", Pt = "_startRow_1d2w9_732", Et = "_result_1d2w9_737", Kt = "_summary_1d2w9_746", Ut = "_chunk_1d2w9_751", qt = "_failure_1d2w9_756", Gt = "_failureIcon_1d2w9_768", Yt = "_files_1d2w9_778", Zt = "_filesHead_1d2w9_784", Jt = "_fileList_1d2w9_797", Qt = "_fileRow_1d2w9_807", Xt = "_fileIcon_1d2w9_819", en = "_filePath_1d2w9_825", tn = "_diffBar_1d2w9_837", nn = "_checks_1d2w9_859", sn = "_resultActions_1d2w9_881", an = "_ghMark_1d2w9_887", n = {
  root: Le,
  srOnly: Be,
  header: He,
  titleRow: Te,
  task: De,
  iconButton: ze,
  metaRow: Oe,
  model: je,
  modelMark: Fe,
  statusLine: Ve,
  status: We,
  statusIcon: Pe,
  timer: Ee,
  spin: Ke,
  swap: Ue,
  swapItem: qe,
  stepsArea: Ge,
  collapse: Ye,
  listWrap: Ze,
  steps: Je,
  step: Qe,
  stepHead: Xe,
  fold: et,
  fileTab: tt,
  panel: nt,
  stepIcon: st,
  brandMark: at,
  stepLabel: ct,
  verb: rt,
  target: it,
  count: ot,
  countValue: lt,
  stepTime: dt,
  stepState: ut,
  checkPath: ht,
  chevronSlot: pt,
  chevron: mt,
  stepBody: _t,
  details: ft,
  thought: wt,
  io: gt,
  ioInput: vt,
  ioOutput: Nt,
  changeBody: yt,
  changeSummary: bt,
  diffCard: kt,
  fileTabs: Mt,
  fileName: Ct,
  diffCount: St,
  add: xt,
  del: $t,
  panels: Rt,
  code: It,
  line: At,
  num: Lt,
  marker: Bt,
  src: Ht,
  verdict: Tt,
  autoHeight: Dt,
  decideStage: zt,
  decideSwap: Ot,
  decide: jt,
  decideNote: Ft,
  decideActions: Vt,
  reasonForm: Wt,
  startRow: Pt,
  result: Et,
  summary: Kt,
  chunk: Ut,
  failure: qt,
  failureIcon: Gt,
  files: Yt,
  filesHead: Zt,
  fileList: Jt,
  fileRow: Qt,
  fileIcon: Xt,
  filePath: en,
  diffBar: tn,
  checks: nn,
  resultActions: sn,
  ghMark: an
};
function P({ swapKey: t, children: s, className: a }) {
  return /* @__PURE__ */ e(
    be,
    {
      swapKey: t,
      className: a ? `${n.swap} ${a}` : n.swap,
      itemClassName: n.swapItem,
      order: "enter-first",
      width: { omega: 26, eps: 0.15 },
      children: s
    }
  );
}
const cn = (t) => t.slice(t.lastIndexOf("/") + 1);
function j({ additions: t, deletions: s }) {
  return /* @__PURE__ */ c("span", { className: n.diffCount, children: [
    t > 0 && /* @__PURE__ */ c("span", { className: n.add, children: [
      /* @__PURE__ */ c("span", { className: n.srOnly, children: [
        t,
        " added"
      ] }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: [
        "+",
        t
      ] })
    ] }),
    s > 0 && /* @__PURE__ */ c("span", { className: n.del, children: [
      /* @__PURE__ */ c("span", { className: n.srOnly, children: [
        t > 0 ? ", " : "",
        s,
        " removed"
      ] }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: [
        "−",
        s
      ] })
    ] })
  ] });
}
const Z = (t, s) => t.lines.filter((a) => a.type === s).length;
function rn({ change: t, waiting: s, onApprove: a, onReject: d }) {
  const l = X(), [o, h] = M(0), i = v([]), r = t.outcome, u = (f) => {
    const p = t.files.length, m = (f + p) % p;
    h(m), i.current[m]?.focus();
  }, g = (f) => {
    const p = Ne(f, o, t.files.length);
    p < 0 || (f.preventDefault(), u(p));
  };
  return /* @__PURE__ */ c("div", { className: n.changeBody, children: [
    /* @__PURE__ */ e("p", { className: n.changeSummary, children: t.summary }),
    /* @__PURE__ */ c("div", { className: n.diffCard, children: [
      /* @__PURE__ */ c("div", { children: [
        /* @__PURE__ */ e("div", { className: n.fileTabs, role: "tablist", "aria-label": "Changed files", onKeyDown: g, children: t.files.map((f, p) => /* @__PURE__ */ c(
          "button",
          {
            ref: (m) => {
              i.current[p] = m;
            },
            type: "button",
            role: "tab",
            id: `${l}-tab-${p}`,
            className: n.fileTab,
            "aria-selected": p === o,
            "aria-controls": `${l}-panel-${p}`,
            tabIndex: p === o ? 0 : -1,
            title: f.path,
            onClick: () => h(p),
            children: [
              /* @__PURE__ */ e("span", { className: n.fileName, children: cn(f.path) }),
              /* @__PURE__ */ e(j, { additions: Z(f, "add"), deletions: Z(f, "del") })
            ]
          },
          f.path
        )) }),
        /* @__PURE__ */ e("div", { className: n.panels, children: t.files.map((f, p) => /* @__PURE__ */ e(
          "div",
          {
            role: "tabpanel",
            id: `${l}-panel-${p}`,
            "aria-labelledby": `${l}-tab-${p}`,
            "aria-label": f.path,
            className: n.panel,
            "data-active": p === o || void 0,
            tabIndex: p === o ? 0 : -1,
            inert: p !== o || void 0,
            children: /* @__PURE__ */ e("div", { className: n.code, children: f.lines.map((m, b) => /* @__PURE__ */ c("div", { className: n.line, "data-type": m.type, children: [
              /* @__PURE__ */ e("span", { className: n.num, "aria-hidden": "true", children: m.new ?? m.old }),
              /* @__PURE__ */ e("span", { className: n.marker, "aria-hidden": "true", children: m.type === "add" ? "+" : m.type === "del" ? "−" : "" }),
              /* @__PURE__ */ c("code", { className: n.src, children: [
                m.type !== "ctx" && /* @__PURE__ */ e("span", { className: n.srOnly, children: m.type === "add" ? "Added: " : "Removed: " }),
                m.text || " "
              ] })
            ] }, b)) })
          },
          f.path
        )) })
      ] }),
      s && /* @__PURE__ */ e(on, { onApprove: a, onReject: d })
    ] }),
    r && /* @__PURE__ */ e("p", { className: n.verdict, "data-tone": r.decision, children: r.decision === "approved" ? /* @__PURE__ */ c(_, { children: [
      /* @__PURE__ */ e(N, { name: "check", size: 14, stroke: 2 }),
      "Approved by you"
    ] }) : /* @__PURE__ */ c(_, { children: [
      /* @__PURE__ */ e(N, { name: "x", size: 14, stroke: 2 }),
      "Sent back: ",
      /* @__PURE__ */ e("q", { children: r.reason })
    ] }) })
  ] });
}
function on({ onApprove: t, onReject: s }) {
  const [a, d] = M(!1), [l, o] = M(""), h = v(null), i = v(null), r = v(null), u = v(null), g = v(!1);
  Ae(h, i), H(() => {
    a ? r.current?.focus() : g.current && (g.current = !1, u.current?.focus());
  }, [a]);
  const f = () => {
    g.current = !0, d(!1);
  }, p = (m) => {
    m.preventDefault();
    const b = l.trim();
    b && s(b);
  };
  return /* @__PURE__ */ e("div", { ref: h, className: n.autoHeight, children: /* @__PURE__ */ e("div", { ref: i, className: n.decideStage, children: /* @__PURE__ */ e(P, { swapKey: a ? "note" : "decide", className: n.decideSwap, children: a ? /* @__PURE__ */ c("form", { className: n.reasonForm, onSubmit: p, children: [
    /* @__PURE__ */ e(
      ye,
      {
        ref: r,
        label: "What should change?",
        autoComplete: "off",
        placeholder: "For example, make the limit configurable",
        value: l,
        onChange: (m) => o(m.target.value),
        onKeyDown: (m) => {
          ve(m) || m.key === "Escape" && (m.preventDefault(), f());
        }
      }
    ),
    /* @__PURE__ */ c("div", { className: n.decideActions, children: [
      /* @__PURE__ */ e($, { type: "button", variant: "ghost", size: "sm", onClick: f, children: "Cancel" }),
      /* @__PURE__ */ e($, { variant: "primary", size: "sm", type: "submit", disabled: !l.trim(), children: "Send back" })
    ] })
  ] }) : /* @__PURE__ */ c("div", { className: n.decide, children: [
    /* @__PURE__ */ e("p", { className: n.decideNote, children: "Nothing is written until you approve." }),
    /* @__PURE__ */ c("div", { className: n.decideActions, children: [
      /* @__PURE__ */ e($, { ref: u, type: "button", variant: "secondary", size: "sm", onClick: () => d(!0), children: "Reject" }),
      /* @__PURE__ */ e($, { type: "button", variant: "primary", size: "sm", onClick: t, children: "Approve" })
    ] })
  ] }) }) }) });
}
const J = [4, 6, 3, 5, 7, 4, 5, 4, 6, 3, 5, 7], ln = 34, dn = 120, L = 5;
function un(t) {
  const s = t.split(" "), a = [];
  for (let d = 0, l = 0; d < s.length; l++) {
    const o = J[l % J.length], h = s.slice(d, d + o).join(" ");
    d += o, a.push(d < s.length ? `${h} ` : h);
  }
  return a;
}
function hn({ text: t }) {
  const s = _e(() => un(t), [t]), a = V(), d = v(null);
  return H(() => {
    const l = d.current ? [...d.current.children] : [];
    if (a) {
      for (const i of l) i.setAttribute("data-shown", "true");
      return;
    }
    let o = 0, h = window.setTimeout(function i() {
      l[o++]?.setAttribute("data-shown", "true"), o < l.length && (h = window.setTimeout(i, ln));
    }, dn);
    return () => clearTimeout(h);
  }, [s, a]), /* @__PURE__ */ e("p", { ref: d, className: n.summary, children: s.map((l, o) => /* @__PURE__ */ e("span", { className: n.chunk, "data-shown": "false", children: l }, o)) });
}
function pn({ additions: t, deletions: s }) {
  const a = t + s, d = a ? Math.round(t / a * L) : 0, l = a ? Math.max(s ? 1 : 0, L - d) : 0, o = [...Array(d).fill("add"), ...Array(Math.min(l, L - d)).fill("del")];
  for (; o.length < L; ) o.push("none");
  return /* @__PURE__ */ e("span", { className: n.diffBar, "aria-hidden": "true", children: o.map((h, i) => /* @__PURE__ */ e("span", { "data-kind": h }, i)) });
}
function mn({ pr: t, onOpen: s }) {
  const a = t.status === "opened";
  return /* @__PURE__ */ c($, { type: "button", variant: a ? "secondary" : "primary", size: "sm", loading: t.status === "opening", "aria-disabled": a || void 0, onClick: () => !a && s(), children: [
    /* @__PURE__ */ e(se, { name: "github", className: n.ghMark }),
    a ? `PR #${t.pr.number} opened` : "Open pull request"
  ] });
}
function _n({ result: t, ended: s, pr: a, onOpenPullRequest: d, onRunAgain: l }) {
  if (s)
    return /* @__PURE__ */ c("div", { className: n.result, children: [
      s === "failed" ? /* @__PURE__ */ c("p", { className: n.failure, children: [
        /* @__PURE__ */ e(N, { name: "circleAlert", className: n.failureIcon }),
        /* @__PURE__ */ e("span", { children: t.summary })
      ] }) : /* @__PURE__ */ e("p", { className: n.summary, children: t.summary }),
      l && /* @__PURE__ */ e("div", { className: n.resultActions, children: /* @__PURE__ */ c($, { type: "button", variant: "secondary", size: "sm", onClick: l, children: [
        /* @__PURE__ */ e(N, { name: "rotate" }),
        "Run again"
      ] }) })
    ] });
  const o = t.files.reduce((r, u) => r + u.additions, 0), h = t.files.reduce((r, u) => r + u.deletions, 0), i = [...t.tests ? [`${t.tests.passed} of ${t.tests.total} tests passed`] : [], ...t.checks ?? []];
  return /* @__PURE__ */ c("div", { className: n.result, children: [
    /* @__PURE__ */ e(hn, { text: t.summary }),
    t.files.length > 0 && /* @__PURE__ */ c("div", { className: n.files, children: [
      /* @__PURE__ */ c("p", { className: n.filesHead, children: [
        /* @__PURE__ */ c("span", { children: [
          t.files.length,
          " ",
          t.files.length === 1 ? "file" : "files",
          " changed"
        ] }),
        /* @__PURE__ */ e(j, { additions: o, deletions: h })
      ] }),
      /* @__PURE__ */ e("ul", { className: n.fileList, "aria-label": "Files changed", children: t.files.map((r) => /* @__PURE__ */ c("li", { className: n.fileRow, children: [
        /* @__PURE__ */ e(N, { name: "fileCode", className: n.fileIcon }),
        /* @__PURE__ */ e("span", { className: n.filePath, title: r.path, children: r.path }),
        /* @__PURE__ */ e(j, { additions: r.additions, deletions: r.deletions }),
        /* @__PURE__ */ e(pn, { additions: r.additions, deletions: r.deletions })
      ] }, r.path)) })
    ] }),
    i.length > 0 && /* @__PURE__ */ e("ul", { className: n.checks, "aria-label": "Checks", children: i.map((r) => /* @__PURE__ */ c("li", { children: [
      /* @__PURE__ */ e(N, { name: "circleCheck" }),
      r
    ] }, r)) }),
    d && /* @__PURE__ */ e("div", { className: n.resultActions, children: /* @__PURE__ */ e(mn, { pr: a, onOpen: d }) })
  ] });
}
function F({ open: t, children: s, ...a }) {
  const [d, l] = M(t), o = v(s);
  return t && (o.current = s), t && !d && l(!0), d ? /* @__PURE__ */ e(fn, { open: t, onClosed: () => l(!1), ...a, children: o.current }) : null;
}
function fn({ open: t, onClosed: s, children: a, ...d }) {
  const l = W(t, { appear: !0, onClosed: s });
  return /* @__PURE__ */ e("div", { ref: l, ...d, children: a });
}
const wn = (t) => `${(t / 1e3).toFixed(1)}s`;
function gn(t) {
  return t.status === "running" ? { verb: t.verb, target: t.target } : t.status === "waiting" ? { verb: "Review", target: t.doneTarget } : t.status === "rejected" ? { verb: "Sent back", target: void 0 } : { verb: t.doneVerb, target: t.doneTarget };
}
const vn = fe(function({ step: s, baseId: a, open: d, present: l, onToggle: o, onExited: h, onApprove: i, onReject: r }) {
  const u = W(l, { appear: !0, onClosed: () => h(s.id) }), g = `${a}-step-${s.id}`, f = `${g}-details`, p = s.status === "waiting", m = p || d, { verb: b, target: R } = gn(s), x = s.change?.outcome?.decision === "rejected" ? s.change.outcome.reason : null, C = /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("span", { className: n.stepIcon, children: s.icon ?? /* @__PURE__ */ e(xe, { mark: s.mark, brandClass: n.brandMark }) }),
    /* @__PURE__ */ c("span", { className: n.stepLabel, children: [
      /* @__PURE__ */ e(P, { swapKey: `${s.status}:${b}`, className: n.verb, children: s.status === "running" ? /* @__PURE__ */ e(ee, { children: b }) : b }),
      x !== null ? /* @__PURE__ */ e("span", { className: n.target, children: /* @__PURE__ */ e("q", { children: x }) }) : R && /* @__PURE__ */ e("span", { className: n.target, children: R }),
      s.status === "running" && s.progress && /* @__PURE__ */ c("span", { className: n.count, children: [
        /* @__PURE__ */ e("span", { className: n.countValue, style: { minWidth: `${String(s.progress.total).length}ch` }, children: s.progress.value }),
        " ",
        "of ",
        s.progress.total
      ] })
    ] }),
    /* @__PURE__ */ e("span", { className: n.stepTime, children: s.status === "done" && s.elapsedMs !== void 0 ? wn(s.elapsedMs) : null }),
    /* @__PURE__ */ c("span", { className: n.stepState, "aria-hidden": "true", children: [
      s.status === "done" && /* @__PURE__ */ e($e, { className: n.checkPath }),
      s.status === "rejected" && /* @__PURE__ */ e(N, { name: "cornerUpLeft", size: 14, stroke: 2 })
    ] }),
    /* @__PURE__ */ e("span", { className: n.chevronSlot, "aria-hidden": "true", children: !p && /* @__PURE__ */ e(N, { name: "chevronDown", className: n.chevron }) })
  ] });
  return /* @__PURE__ */ c("li", { ref: u, className: n.step, "data-status": s.status, children: [
    p ? /* @__PURE__ */ e("div", { id: g, className: n.stepHead, tabIndex: -1, children: C }) : /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        id: g,
        className: n.stepHead,
        "aria-expanded": d,
        "aria-controls": d ? f : void 0,
        onClick: () => o(s.id),
        children: C
      }
    ),
    /* @__PURE__ */ e(F, { id: f, open: m, className: n.collapse, children: /* @__PURE__ */ e("div", { className: n.stepBody, children: /* @__PURE__ */ e(Nn, { step: s, waiting: p, onApprove: i, onReject: r }) }) })
  ] });
});
function Nn({ step: t, waiting: s, onApprove: a, onReject: d }) {
  return t.change ? /* @__PURE__ */ e(rn, { change: t.change, waiting: s, onApprove: a, onReject: d }) : !t.io && !t.text ? null : /* @__PURE__ */ c("div", { className: n.details, children: [
    t.text && /* @__PURE__ */ e("p", { className: n.thought, children: t.text }),
    t.io && /* @__PURE__ */ c("div", { className: n.io, children: [
      /* @__PURE__ */ e("code", { className: n.ioInput, children: t.io.input }),
      /* @__PURE__ */ e("div", { className: n.ioOutput, children: t.io.output.map((l, o) => /* @__PURE__ */ e("code", { children: l }, o)) })
    ] })
  ] });
}
const yn = {
  idle: { icon: "circle", label: "Ready" },
  working: { icon: "loader", label: "Working" },
  waiting: { icon: "hand", label: "Waiting for you" },
  done: { icon: "circleCheck", label: "Done" },
  stopped: { icon: "circleMinus", label: "Stopped" },
  failed: { icon: "circleAlert", label: "Failed" }
}, bn = (t) => {
  const s = Math.floor(t / 1e3);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}, ae = (t) => Math.round(t / 1e3), ce = (t, s) => `${t} ${s}${t === 1 ? "" : "s"}`;
function kn(t) {
  const s = t.steps.at(-1);
  switch (t.status) {
    case "working":
      return s?.status === "running" ? [s.verb, s.target].filter(Boolean).join(" ") : "";
    case "waiting":
      return `Waiting for you. Review the changes to ${ce(s?.change?.files.length ?? 0, "file")}, then approve or reject.`;
    case "done": {
      const a = t.result?.tests;
      return `Done in ${ae(t.elapsedMs)}s.${a ? ` ${a.passed} of ${a.total} tests passed.` : ""}`;
    }
    case "stopped":
      return "Stopped. No files were written.";
    case "failed":
      return `Failed. ${t.result?.summary ?? ""}`.trim();
    default:
      return "";
  }
}
function Mn(t) {
  const [s, a] = M(() => t.map((i) => ({ step: i, present: !0 }))), [d, l] = M(t);
  let o = s;
  if (d !== t) {
    const i = new Map(t.map((r) => [r.id, r]));
    o = s.map((r) => {
      const u = i.get(r.step.id);
      return i.delete(r.step.id), u ? { step: u, present: !0 } : r.present ? { step: r.step, present: !1 } : r;
    });
    for (const r of i.values()) o.push({ step: r, present: !0 });
    l(t), a(o);
  }
  const h = B((i) => a((r) => r.filter((u) => u.present || u.step.id !== i)), []);
  return [o, h];
}
function zn({ task: t, model: s, run: a, onStart: d, onApprove: l, onReject: o, onOpenPullRequest: h, onRestart: i, className: r }) {
  const u = X(), [g, f] = Mn(a.steps), [p, m] = M(/* @__PURE__ */ new Set()), [b, R] = M(!1), x = v(null), C = a.status === "done" || a.status === "stopped" || a.status === "failed", T = a.status === "stopped" || a.status === "failed" ? a.status : void 0, [D, re] = M(0), [ie, oe] = M(C);
  ie !== C && (oe(C), C || re(D + 1));
  const [E, K] = M({ round: 0, state: { status: "idle" } }), I = E.round === D ? E.state : { status: "idle" }, U = !C || b, le = W(U), q = () => {
    m(/* @__PURE__ */ new Set()), R(!1), i?.();
  }, z = v({ steps: a.steps, onApprove: l, onReject: o });
  z.current = { steps: a.steps, onApprove: l, onReject: o };
  const de = B(() => {
    const { steps: w, onApprove: k } = z.current, y = w.find((S) => S.status === "waiting");
    y?.change && (x.current = y.id, k?.(y.change));
  }, []), ue = B((w) => {
    const { steps: k, onReject: y } = z.current, S = k.find((A) => A.status === "waiting");
    S?.change && (x.current = S.id, y?.(S.change, w));
  }, []);
  H(() => {
    const w = x.current;
    w && (x.current = null, document.getElementById(`${u}-step-${w}`)?.focus());
  }, [a, u]);
  const he = B((w) => {
    m((k) => {
      const y = new Set(k);
      return y.delete(w) || y.add(w), y;
    });
  }, []), pe = async () => {
    const w = a.result;
    if (!w || !h) return;
    const k = D, y = (S) => K((A) => A.round === k ? { round: k, state: S } : A);
    K({ round: k, state: { status: "opening" } });
    try {
      const S = await h(w);
      y(S ? { status: "opened", pr: S } : { status: "idle" });
    } catch {
      y({ status: "failed" });
    }
  }, me = I.status === "opened" ? `Pull request #${I.pr.number} opened.` : I.status === "failed" ? "Could not open the pull request." : "", O = yn[a.status], G = bn(a.elapsedMs), Y = `${u}-steps`;
  return /* @__PURE__ */ c("section", { className: r ? `${n.root} ${r}` : n.root, "aria-labelledby": `${u}-task`, children: [
    /* @__PURE__ */ c("header", { className: n.header, children: [
      /* @__PURE__ */ c("div", { className: n.titleRow, children: [
        /* @__PURE__ */ e("h3", { id: `${u}-task`, className: n.task, children: t }),
        i && /* @__PURE__ */ e(ge, { content: "Restart run", children: /* @__PURE__ */ e(we, { type: "button", variant: "ghost", size: "sm", className: n.iconButton, "aria-label": "Restart run", onClick: q, children: /* @__PURE__ */ e(N, { name: "rotate" }) }) })
      ] }),
      /* @__PURE__ */ c("div", { className: n.metaRow, children: [
        /* @__PURE__ */ c("span", { className: n.model, children: [
          s.mark && /* @__PURE__ */ e("span", { className: n.modelMark, children: s.mark }),
          s.name
        ] }),
        /* @__PURE__ */ c("span", { className: n.statusLine, children: [
          /* @__PURE__ */ e("span", { className: n.status, "data-status": a.status, children: /* @__PURE__ */ c(P, { swapKey: a.status, children: [
            /* @__PURE__ */ e(N, { name: O.icon, size: 14, stroke: 2, className: a.status === "working" ? `${n.statusIcon} ${n.spin}` : n.statusIcon }),
            a.status === "working" ? /* @__PURE__ */ e(ee, { children: O.label }) : O.label
          ] }) }),
          /* @__PURE__ */ e("span", { className: n.timer, role: "timer", "aria-label": `Worked for ${G}`, children: G })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c("div", { className: n.stepsArea, children: [
      /* @__PURE__ */ e(F, { open: C, className: n.collapse, children: /* @__PURE__ */ c("button", { type: "button", className: n.fold, "aria-expanded": b, "aria-controls": Y, onClick: () => R((w) => !w), children: [
        /* @__PURE__ */ e(N, { name: "listChecks", className: n.stepIcon }),
        /* @__PURE__ */ c("span", { children: [
          ce(a.steps.length, "step"),
          " · ",
          ae(a.elapsedMs),
          "s"
        ] }),
        /* @__PURE__ */ e(N, { name: "chevronDown", className: n.chevron })
      ] }) }),
      /* @__PURE__ */ e("div", { ref: le, id: Y, className: n.listWrap, inert: !U || void 0, children: /* @__PURE__ */ e("ol", { className: n.steps, "aria-label": "Steps", children: g.map(({ step: w, present: k }) => /* @__PURE__ */ e(
        vn,
        {
          step: w,
          baseId: u,
          open: p.has(w.id),
          present: k,
          onToggle: he,
          onExited: f,
          onApprove: de,
          onReject: ue
        },
        w.id
      )) }) }),
      a.status === "idle" && d && /* @__PURE__ */ e("div", { className: n.startRow, children: /* @__PURE__ */ c($, { type: "button", variant: "secondary", size: "sm", onClick: () => d(), children: [
        /* @__PURE__ */ e(N, { name: "play" }),
        "Start run"
      ] }) })
    ] }),
    /* @__PURE__ */ e(F, { open: C && !!a.result, className: n.collapse, role: "region", "aria-label": T ? `Run ${T}` : "Result", children: a.result && /* @__PURE__ */ e(
      _n,
      {
        result: a.result,
        ended: T,
        pr: I,
        onOpenPullRequest: h && pe,
        onRunAgain: i && q
      }
    ) }),
    /* @__PURE__ */ e("p", { className: n.srOnly, "aria-live": "polite", children: kn(a) }),
    /* @__PURE__ */ e("p", { className: n.srOnly, "aria-live": "polite", children: me })
  ] });
}
export {
  zn as AgentRun
};
