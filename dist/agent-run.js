import "./agent-run.css";
import "./pui-foundation.css";
import { jsx as t, Fragment as I, jsxs as l } from "react/jsx-runtime";
/* empty css                               */
import { useRef as x, useLayoutEffect as J, useEffect as B, useId as Q, useState as b, useMemo as fe, memo as _e, useCallback as T } from "react";
import { Button as S, IconButton as ge } from "./button.js";
import { T as ee } from "./chunks/text-shimmer-2YCom34d.js";
import { Tooltip as xe } from "./tooltip.js";
import { IconPlayerPlay as ve, IconTerminal as Ne, IconX as ye, IconCircle as ke, IconCheck as be, IconAlertCircle as we, IconCircleMinus as qe, IconHandStop as Ce, IconLoader2 as Ie, IconFileCode as Se, IconFilePencil as $e, IconCornerUpLeft as Re, IconFileDiff as Me, IconSearch as Ae, IconFileText as Te, IconSparkle as Be, IconChevronDown as Le, IconListCheck as He, IconCircleCheck as De, IconRotate as ze } from "@tabler/icons-react";
import { S as te, T as ne } from "./chunks/spring-D7E6BJgv.js";
import { u as P } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as Fe } from "@ui-sdk/core";
import { g as Oe } from "./chunks/keyboard-CWo-RCLL.js";
import { Input as Pe } from "./input.js";
import { S as je } from "./chunks/swap-HkFMuNJ0.js";
const We = {
  claude: /* @__PURE__ */ t(I, { children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }),
  github: /* @__PURE__ */ t(I, { children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }),
  typescript: /* @__PURE__ */ t(I, { children: /* @__PURE__ */ t("path", { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" }) }),
  npm: /* @__PURE__ */ t(I, { children: /* @__PURE__ */ t("path", { d: "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" }) })
}, Ee = {
  rotate: ze,
  circleCheck: De,
  listChecks: He,
  chevronDown: Le,
  sparkle: Be,
  fileText: Te,
  search: Ae,
  fileDiff: Me,
  cornerUpLeft: Re,
  filePen: $e,
  fileCode: Se,
  loader: Ie,
  hand: Ce,
  circleMinus: qe,
  circleAlert: we,
  check: be,
  circle: ke,
  x: ye,
  terminal: Ne,
  play: ve
};
function v({ name: e, size: s = 16, stroke: c, className: d }) {
  const o = Ee[e];
  return /* @__PURE__ */ t(o, { size: s, strokeWidth: c ?? "var(--pui-icon-stroke, 2)", className: d, "aria-hidden": "true" });
}
const Ke = { claude: "Claude", github: "GitHub", typescript: "TypeScript", npm: "npm" };
function se({ name: e, className: s }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": Ke[e], className: s, "data-brand": e, "aria-hidden": "true", children: We[e] });
}
const Ue = {
  think: "sparkle",
  read: "fileText",
  search: "search",
  edit: "filePen",
  terminal: "terminal",
  review: "fileDiff"
};
function Ve({ mark: e, brandClass: s }) {
  return e === "npm" || e === "typescript" || e === "github" ? /* @__PURE__ */ t(se, { name: e, className: s }) : /* @__PURE__ */ t(v, { name: Ue[e] });
}
function Ge({ className: e }) {
  return /* @__PURE__ */ t("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { className: e, d: "M4.5 12.5l5 5L19.5 7", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) });
}
const Xe = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Ye = "opacity 100ms ease-out";
function j(e, s = {}) {
  const c = x(null), d = P(), o = x({ open: e, onClosed: s.onClosed });
  o.current = { open: e, onClosed: s.onClosed };
  const i = x(null);
  if (!i.current) {
    const r = new te(0, { omega: 17.4, eps: 0.15 }), a = new ne((u) => {
      const g = c.current;
      return g ? (o.current.open && (r.target = g.scrollHeight), r.step(u), r.resting ? (h(g, o.current.open), !1) : (g.style.height = `${Math.max(0, r.x)}px`, !0)) : !1;
    });
    i.current = { spring: r, ticker: a, mounted: !1 };
  }
  const h = (r, a) => {
    r.style.height = a ? "auto" : "0px", a || o.current.onClosed?.();
  };
  return J(() => {
    const r = c.current, a = i.current;
    if (!r) return;
    const u = !a.mounted;
    if (a.mounted = !0, u && !(e && s.appear) || d) {
      a.ticker.stop(), r.style.transition = "", r.style.opacity = e ? "1" : "0", a.spring.snap(e ? r.scrollHeight : 0), h(r, e);
      return;
    }
    a.ticker.running || (a.spring.x = u ? 0 : r.getBoundingClientRect().height), a.spring.target = e ? r.scrollHeight : 0, r.style.height = `${a.spring.x}px`, u && (r.style.opacity = "0", r.offsetHeight), r.style.transition = e ? Xe : Ye, r.style.opacity = e ? "1" : "0", a.ticker.kick();
  }, [e, d]), B(() => () => i.current?.ticker.stop(), []), c;
}
function Ze(e, s) {
  const c = P(), d = x(c);
  d.current = c, J(() => {
    const o = e.current, i = s.current;
    if (!o || !i) return;
    const h = new te(i.offsetHeight, { omega: 17.4, eps: 0.15 });
    o.style.height = `${h.x}px`;
    const r = new ne((u) => (h.step(u), o.style.height = `${h.x}px`, !h.resting)), a = new ResizeObserver(() => {
      const u = i.offsetHeight;
      if (!(Math.abs(u - h.target) < 0.5)) {
        if (d.current) {
          h.snap(u), o.style.height = `${u}px`;
          return;
        }
        h.target = u, r.kick();
      }
    });
    return a.observe(i), () => {
      a.disconnect(), r.stop();
    };
  }, [e, s]);
}
const Je = "_root_xceqg_1", Qe = "_srOnly_xceqg_29", et = "_header_xceqg_43", tt = "_titleRow_xceqg_54", nt = "_task_xceqg_61", st = "_iconButton_xceqg_71", ct = "_metaRow_xceqg_75", at = "_model_xceqg_85", rt = "_modelMark_xceqg_95", ot = "_statusLine_xceqg_107", it = "_status_xceqg_107", lt = "_statusIcon_xceqg_123", dt = "_timer_xceqg_146", ut = "_spin_xceqg_154", ht = "_swap_xceqg_166", pt = "_swapItem_xceqg_174", mt = "_stepsArea_xceqg_208", ft = "_collapse_xceqg_214", _t = "_listWrap_xceqg_215", gt = "_steps_xceqg_208", xt = "_step_xceqg_208", vt = "_stepHead_xceqg_234", Nt = "_fold_xceqg_264", yt = "_fileTab_xceqg_271", kt = "_panel_xceqg_272", bt = "_stepIcon_xceqg_284", wt = "_brandMark_xceqg_307", qt = "_stepLabel_xceqg_324", Ct = "_verb_xceqg_338", It = "_target_xceqg_346", St = "_count_xceqg_354", $t = "_countValue_xceqg_360", Rt = "_stepTime_xceqg_365", Mt = "_stepState_xceqg_375", At = "_checkPath_xceqg_391", Tt = "_chevronSlot_xceqg_401", Bt = "_chevron_xceqg_401", Lt = "_stepBody_xceqg_419", Ht = "_details_xceqg_424", Dt = "_thought_xceqg_430", zt = "_io_xceqg_436", Ft = "_ioInput_xceqg_447", Ot = "_ioOutput_xceqg_456", Pt = "_changeBody_xceqg_470", jt = "_changeSummary_xceqg_476", Wt = "_diffCard_xceqg_482", Et = "_fileTabs_xceqg_489", Kt = "_fileName_xceqg_531", Ut = "_diffCount_xceqg_538", Vt = "_add_xceqg_546", Gt = "_del_xceqg_550", Xt = "_panels_xceqg_554", Yt = "_code_xceqg_576", Zt = "_line_xceqg_587", Jt = "_num_xceqg_601", Qt = "_marker_xceqg_609", en = "_src_xceqg_622", tn = "_verdict_xceqg_630", nn = "_autoHeight_xceqg_654", sn = "_decideStage_xceqg_658", cn = "_decideSwap_xceqg_663", an = "_decide_xceqg_658", rn = "_decideNote_xceqg_683", on = "_decideActions_xceqg_688", ln = "_reasonForm_xceqg_694", dn = "_startRow_xceqg_732", un = "_result_xceqg_737", hn = "_summary_xceqg_746", pn = "_chunk_xceqg_751", mn = "_failure_xceqg_756", fn = "_failureIcon_xceqg_768", _n = "_files_xceqg_778", gn = "_filesHead_xceqg_784", xn = "_fileList_xceqg_797", vn = "_fileRow_xceqg_807", Nn = "_fileIcon_xceqg_819", yn = "_filePath_xceqg_825", kn = "_diffBar_xceqg_837", bn = "_checks_xceqg_859", wn = "_resultActions_xceqg_881", qn = "_ghMark_xceqg_887", n = {
  root: Je,
  srOnly: Qe,
  header: et,
  titleRow: tt,
  task: nt,
  iconButton: st,
  metaRow: ct,
  model: at,
  modelMark: rt,
  statusLine: ot,
  status: it,
  statusIcon: lt,
  timer: dt,
  spin: ut,
  swap: ht,
  swapItem: pt,
  stepsArea: mt,
  collapse: ft,
  listWrap: _t,
  steps: gt,
  step: xt,
  stepHead: vt,
  fold: Nt,
  fileTab: yt,
  panel: kt,
  stepIcon: bt,
  brandMark: wt,
  stepLabel: qt,
  verb: Ct,
  target: It,
  count: St,
  countValue: $t,
  stepTime: Rt,
  stepState: Mt,
  checkPath: At,
  chevronSlot: Tt,
  chevron: Bt,
  stepBody: Lt,
  details: Ht,
  thought: Dt,
  io: zt,
  ioInput: Ft,
  ioOutput: Ot,
  changeBody: Pt,
  changeSummary: jt,
  diffCard: Wt,
  fileTabs: Et,
  fileName: Kt,
  diffCount: Ut,
  add: Vt,
  del: Gt,
  panels: Xt,
  code: Yt,
  line: Zt,
  num: Jt,
  marker: Qt,
  src: en,
  verdict: tn,
  autoHeight: nn,
  decideStage: sn,
  decideSwap: cn,
  decide: an,
  decideNote: rn,
  decideActions: on,
  reasonForm: ln,
  startRow: dn,
  result: un,
  summary: hn,
  chunk: pn,
  failure: mn,
  failureIcon: fn,
  files: _n,
  filesHead: gn,
  fileList: xn,
  fileRow: vn,
  fileIcon: Nn,
  filePath: yn,
  diffBar: kn,
  checks: bn,
  resultActions: wn,
  ghMark: qn
};
function W({ swapKey: e, children: s, className: c }) {
  return /* @__PURE__ */ t(
    je,
    {
      swapKey: e,
      className: c ? `${n.swap} ${c}` : n.swap,
      itemClassName: n.swapItem,
      order: "enter-first",
      width: { omega: 26, eps: 0.15 },
      children: s
    }
  );
}
const Cn = (e) => e.slice(e.lastIndexOf("/") + 1);
function F({ additions: e, deletions: s }) {
  return /* @__PURE__ */ l("span", { className: n.diffCount, children: [
    e > 0 && /* @__PURE__ */ l("span", { className: n.add, children: [
      /* @__PURE__ */ l("span", { className: n.srOnly, children: [
        e,
        " added"
      ] }),
      /* @__PURE__ */ l("span", { "aria-hidden": "true", children: [
        "+",
        e
      ] })
    ] }),
    s > 0 && /* @__PURE__ */ l("span", { className: n.del, children: [
      /* @__PURE__ */ l("span", { className: n.srOnly, children: [
        e > 0 ? ", " : "",
        s,
        " removed"
      ] }),
      /* @__PURE__ */ l("span", { "aria-hidden": "true", children: [
        "−",
        s
      ] })
    ] })
  ] });
}
const Y = (e, s) => e.lines.filter((c) => c.type === s).length;
function In({ change: e, waiting: s, onApprove: c, onReject: d }) {
  const o = Q(), [i, h] = b(0), r = x([]), a = e.outcome, u = (f) => {
    const p = e.files.length, m = (f + p) % p;
    h(m), r.current[m]?.focus();
  }, g = (f) => {
    const p = Oe(f, i, e.files.length);
    p < 0 || (f.preventDefault(), u(p));
  };
  return /* @__PURE__ */ l("div", { className: n.changeBody, children: [
    /* @__PURE__ */ t("p", { className: n.changeSummary, children: e.summary }),
    /* @__PURE__ */ l("div", { className: n.diffCard, children: [
      /* @__PURE__ */ l("div", { children: [
        /* @__PURE__ */ t("div", { className: n.fileTabs, role: "tablist", "aria-label": "Changed files", onKeyDown: g, children: e.files.map((f, p) => /* @__PURE__ */ l(
          "button",
          {
            ref: (m) => {
              r.current[p] = m;
            },
            type: "button",
            role: "tab",
            id: `${o}-tab-${p}`,
            className: n.fileTab,
            "aria-selected": p === i,
            "aria-controls": `${o}-panel-${p}`,
            tabIndex: p === i ? 0 : -1,
            title: f.path,
            onClick: () => h(p),
            children: [
              /* @__PURE__ */ t("span", { className: n.fileName, children: Cn(f.path) }),
              /* @__PURE__ */ t(F, { additions: Y(f, "add"), deletions: Y(f, "del") })
            ]
          },
          f.path
        )) }),
        /* @__PURE__ */ t("div", { className: n.panels, children: e.files.map((f, p) => /* @__PURE__ */ t(
          "div",
          {
            role: "tabpanel",
            id: `${o}-panel-${p}`,
            "aria-labelledby": `${o}-tab-${p}`,
            "aria-label": f.path,
            className: n.panel,
            "data-active": p === i || void 0,
            tabIndex: p === i ? 0 : -1,
            inert: p !== i || void 0,
            children: /* @__PURE__ */ t("div", { className: n.code, children: f.lines.map((m, y) => /* @__PURE__ */ l("div", { className: n.line, "data-type": m.type, children: [
              /* @__PURE__ */ t("span", { className: n.num, "aria-hidden": "true", children: m.new ?? m.old }),
              /* @__PURE__ */ t("span", { className: n.marker, "aria-hidden": "true", children: m.type === "add" ? "+" : m.type === "del" ? "−" : "" }),
              /* @__PURE__ */ l("code", { className: n.src, children: [
                m.type !== "ctx" && /* @__PURE__ */ t("span", { className: n.srOnly, children: m.type === "add" ? "Added: " : "Removed: " }),
                m.text || " "
              ] })
            ] }, y)) })
          },
          f.path
        )) })
      ] }),
      s && /* @__PURE__ */ t(Sn, { onApprove: c, onReject: d })
    ] }),
    a && /* @__PURE__ */ t("p", { className: n.verdict, "data-tone": a.decision, children: a.decision === "approved" ? /* @__PURE__ */ l(I, { children: [
      /* @__PURE__ */ t(v, { name: "check", size: 14, stroke: 2 }),
      "Approved by you"
    ] }) : /* @__PURE__ */ l(I, { children: [
      /* @__PURE__ */ t(v, { name: "x", size: 14, stroke: 2 }),
      "Sent back: ",
      /* @__PURE__ */ t("q", { children: a.reason })
    ] }) })
  ] });
}
function Sn({ onApprove: e, onReject: s }) {
  const [c, d] = b(!1), [o, i] = b(""), h = x(null), r = x(null), a = x(null), u = x(null), g = x(!1);
  Ze(h, r), B(() => {
    c ? a.current?.focus() : g.current && (g.current = !1, u.current?.focus());
  }, [c]);
  const f = () => {
    g.current = !0, d(!1);
  }, p = (m) => {
    m.preventDefault();
    const y = o.trim();
    y && s(y);
  };
  return /* @__PURE__ */ t("div", { ref: h, className: n.autoHeight, children: /* @__PURE__ */ t("div", { ref: r, className: n.decideStage, children: /* @__PURE__ */ t(W, { swapKey: c ? "note" : "decide", className: n.decideSwap, children: c ? /* @__PURE__ */ l("form", { className: n.reasonForm, onSubmit: p, children: [
    /* @__PURE__ */ t(
      Pe,
      {
        ref: a,
        label: "What should change?",
        autoComplete: "off",
        placeholder: "For example, make the limit configurable",
        value: o,
        onChange: (m) => i(m.target.value),
        onKeyDown: (m) => {
          Fe(m) || m.key === "Escape" && (m.preventDefault(), f());
        }
      }
    ),
    /* @__PURE__ */ l("div", { className: n.decideActions, children: [
      /* @__PURE__ */ t(S, { type: "button", variant: "ghost", size: "sm", onClick: f, children: "Cancel" }),
      /* @__PURE__ */ t(S, { variant: "primary", size: "sm", type: "submit", disabled: !o.trim(), children: "Send back" })
    ] })
  ] }) : /* @__PURE__ */ l("div", { className: n.decide, children: [
    /* @__PURE__ */ t("p", { className: n.decideNote, children: "Nothing is written until you approve." }),
    /* @__PURE__ */ l("div", { className: n.decideActions, children: [
      /* @__PURE__ */ t(S, { ref: u, type: "button", variant: "secondary", size: "sm", onClick: () => d(!0), children: "Reject" }),
      /* @__PURE__ */ t(S, { type: "button", variant: "primary", size: "sm", onClick: e, children: "Approve" })
    ] })
  ] }) }) }) });
}
const Z = [4, 6, 3, 5, 7, 4, 5, 4, 6, 3, 5, 7], $n = 34, Rn = 120, A = 5;
function Mn(e) {
  const s = e.split(" "), c = [];
  for (let d = 0, o = 0; d < s.length; o++) {
    const i = Z[o % Z.length], h = s.slice(d, d + i).join(" ");
    d += i, c.push(d < s.length ? `${h} ` : h);
  }
  return c;
}
function An({ text: e }) {
  const s = fe(() => Mn(e), [e]), c = P(), d = x(null);
  return B(() => {
    const o = d.current ? [...d.current.children] : [];
    if (c) {
      for (const r of o) r.setAttribute("data-shown", "true");
      return;
    }
    let i = 0, h = window.setTimeout(function r() {
      o[i++]?.setAttribute("data-shown", "true"), i < o.length && (h = window.setTimeout(r, $n));
    }, Rn);
    return () => clearTimeout(h);
  }, [s, c]), /* @__PURE__ */ t("p", { ref: d, className: n.summary, children: s.map((o, i) => /* @__PURE__ */ t("span", { className: n.chunk, "data-shown": "false", children: o }, i)) });
}
function Tn({ additions: e, deletions: s }) {
  const c = e + s, d = c ? Math.round(e / c * A) : 0, o = c ? Math.max(s ? 1 : 0, A - d) : 0, i = [...Array(d).fill("add"), ...Array(Math.min(o, A - d)).fill("del")];
  for (; i.length < A; ) i.push("none");
  return /* @__PURE__ */ t("span", { className: n.diffBar, "aria-hidden": "true", children: i.map((h, r) => /* @__PURE__ */ t("span", { "data-kind": h }, r)) });
}
function Bn({ pr: e, onOpen: s }) {
  const c = e.status === "opened";
  return /* @__PURE__ */ l(S, { type: "button", variant: c ? "secondary" : "primary", size: "sm", loading: e.status === "opening", "aria-disabled": c || void 0, onClick: () => !c && s(), children: [
    /* @__PURE__ */ t(se, { name: "github", className: n.ghMark }),
    c ? `PR #${e.pr.number} opened` : "Open pull request"
  ] });
}
function Ln({ result: e, ended: s, pr: c, onOpenPullRequest: d, onRunAgain: o }) {
  if (s)
    return /* @__PURE__ */ l("div", { className: n.result, children: [
      s === "failed" ? /* @__PURE__ */ l("p", { className: n.failure, children: [
        /* @__PURE__ */ t(v, { name: "circleAlert", className: n.failureIcon }),
        /* @__PURE__ */ t("span", { children: e.summary })
      ] }) : /* @__PURE__ */ t("p", { className: n.summary, children: e.summary }),
      o && /* @__PURE__ */ t("div", { className: n.resultActions, children: /* @__PURE__ */ l(S, { type: "button", variant: "secondary", size: "sm", onClick: o, children: [
        /* @__PURE__ */ t(v, { name: "rotate" }),
        "Run again"
      ] }) })
    ] });
  const i = e.files.reduce((a, u) => a + u.additions, 0), h = e.files.reduce((a, u) => a + u.deletions, 0), r = [...e.tests ? [`${e.tests.passed} of ${e.tests.total} tests passed`] : [], ...e.checks ?? []];
  return /* @__PURE__ */ l("div", { className: n.result, children: [
    /* @__PURE__ */ t(An, { text: e.summary }),
    e.files.length > 0 && /* @__PURE__ */ l("div", { className: n.files, children: [
      /* @__PURE__ */ l("p", { className: n.filesHead, children: [
        /* @__PURE__ */ l("span", { children: [
          e.files.length,
          " ",
          e.files.length === 1 ? "file" : "files",
          " changed"
        ] }),
        /* @__PURE__ */ t(F, { additions: i, deletions: h })
      ] }),
      /* @__PURE__ */ t("ul", { className: n.fileList, "aria-label": "Files changed", children: e.files.map((a) => /* @__PURE__ */ l("li", { className: n.fileRow, children: [
        /* @__PURE__ */ t(v, { name: "fileCode", className: n.fileIcon }),
        /* @__PURE__ */ t("span", { className: n.filePath, title: a.path, children: a.path }),
        /* @__PURE__ */ t(F, { additions: a.additions, deletions: a.deletions }),
        /* @__PURE__ */ t(Tn, { additions: a.additions, deletions: a.deletions })
      ] }, a.path)) })
    ] }),
    r.length > 0 && /* @__PURE__ */ t("ul", { className: n.checks, "aria-label": "Checks", children: r.map((a) => /* @__PURE__ */ l("li", { children: [
      /* @__PURE__ */ t(v, { name: "circleCheck" }),
      a
    ] }, a)) }),
    d && /* @__PURE__ */ t("div", { className: n.resultActions, children: /* @__PURE__ */ t(Bn, { pr: c, onOpen: d }) })
  ] });
}
function O({ open: e, children: s, ...c }) {
  const [d, o] = b(e), i = x(s);
  return e && (i.current = s), e && !d && o(!0), d ? /* @__PURE__ */ t(Hn, { open: e, onClosed: () => o(!1), ...c, children: i.current }) : null;
}
function Hn({ open: e, onClosed: s, children: c, ...d }) {
  const o = j(e, { appear: !0, onClosed: s });
  return /* @__PURE__ */ t("div", { ref: o, ...d, children: c });
}
const Dn = (e) => `${(e / 1e3).toFixed(1)}s`;
function zn(e) {
  return e.status === "running" ? { verb: e.verb, target: e.target } : e.status === "waiting" ? { verb: "Review", target: e.doneTarget } : e.status === "rejected" ? { verb: "Sent back", target: void 0 } : { verb: e.doneVerb, target: e.doneTarget };
}
const Fn = _e(function({ step: s, baseId: c, open: d, present: o, onToggle: i, onExited: h, onApprove: r, onReject: a }) {
  const u = j(o, { appear: !0, onClosed: () => h(s.id) }), g = `${c}-step-${s.id}`, f = `${g}-details`, p = s.status === "waiting", m = p || d, { verb: y, target: $ } = zn(s), C = s.change?.outcome?.decision === "rejected" ? s.change.outcome.reason : null, w = /* @__PURE__ */ l(I, { children: [
    /* @__PURE__ */ t("span", { className: n.stepIcon, children: s.icon ?? /* @__PURE__ */ t(Ve, { mark: s.mark, brandClass: n.brandMark }) }),
    /* @__PURE__ */ l("span", { className: n.stepLabel, children: [
      /* @__PURE__ */ t(W, { swapKey: `${s.status}:${y}`, className: n.verb, children: s.status === "running" ? /* @__PURE__ */ t(ee, { children: y }) : y }),
      C !== null ? /* @__PURE__ */ t("span", { className: n.target, children: /* @__PURE__ */ t("q", { children: C }) }) : $ && /* @__PURE__ */ t("span", { className: n.target, children: $ }),
      s.status === "running" && s.progress && /* @__PURE__ */ l("span", { className: n.count, children: [
        /* @__PURE__ */ t("span", { className: n.countValue, style: { minWidth: `${String(s.progress.total).length}ch` }, children: s.progress.value }),
        " ",
        "of ",
        s.progress.total
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: n.stepTime, children: s.status === "done" && s.elapsedMs !== void 0 ? Dn(s.elapsedMs) : null }),
    /* @__PURE__ */ l("span", { className: n.stepState, "aria-hidden": "true", children: [
      s.status === "done" && /* @__PURE__ */ t(Ge, { className: n.checkPath }),
      s.status === "rejected" && /* @__PURE__ */ t(v, { name: "cornerUpLeft", size: 14, stroke: 2 })
    ] }),
    /* @__PURE__ */ t("span", { className: n.chevronSlot, "aria-hidden": "true", children: !p && /* @__PURE__ */ t(v, { name: "chevronDown", className: n.chevron }) })
  ] });
  return /* @__PURE__ */ l("li", { ref: u, className: n.step, "data-status": s.status, children: [
    p ? /* @__PURE__ */ t("div", { id: g, className: n.stepHead, tabIndex: -1, children: w }) : /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        id: g,
        className: n.stepHead,
        "aria-expanded": d,
        "aria-controls": d ? f : void 0,
        onClick: () => i(s.id),
        children: w
      }
    ),
    /* @__PURE__ */ t(O, { id: f, open: m, className: n.collapse, children: /* @__PURE__ */ t("div", { className: n.stepBody, children: /* @__PURE__ */ t(On, { step: s, waiting: p, onApprove: r, onReject: a }) }) })
  ] });
});
function On({ step: e, waiting: s, onApprove: c, onReject: d }) {
  return e.change ? /* @__PURE__ */ t(In, { change: e.change, waiting: s, onApprove: c, onReject: d }) : !e.io && !e.text ? null : /* @__PURE__ */ l("div", { className: n.details, children: [
    e.text && /* @__PURE__ */ t("p", { className: n.thought, children: e.text }),
    e.io && /* @__PURE__ */ l("div", { className: n.io, children: [
      /* @__PURE__ */ t("code", { className: n.ioInput, children: e.io.input }),
      /* @__PURE__ */ t("div", { className: n.ioOutput, children: e.io.output.map((o, i) => /* @__PURE__ */ t("code", { children: o }, i)) })
    ] })
  ] });
}
const Pn = {
  idle: { icon: "circle", label: "Ready" },
  working: { icon: "loader", label: "Working" },
  waiting: { icon: "hand", label: "Waiting for you" },
  done: { icon: "circleCheck", label: "Done" },
  stopped: { icon: "circleMinus", label: "Stopped" },
  failed: { icon: "circleAlert", label: "Failed" }
}, jn = (e) => {
  const s = Math.floor(e / 1e3);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}, ce = (e) => Math.round(e / 1e3), ae = (e, s) => `${e} ${s}${e === 1 ? "" : "s"}`;
function Wn(e) {
  const s = e.steps.at(-1);
  switch (e.status) {
    case "working":
      return s?.status === "running" ? [s.verb, s.target].filter(Boolean).join(" ") : "";
    case "waiting":
      return `Waiting for you. Review the changes to ${ae(s?.change?.files.length ?? 0, "file")}, then approve or reject.`;
    case "done": {
      const c = e.result?.tests;
      return `Done in ${ce(e.elapsedMs)}s.${c ? ` ${c.passed} of ${c.total} tests passed.` : ""}`;
    }
    case "stopped":
      return "Stopped. No files were written.";
    case "failed":
      return `Failed. ${e.result?.summary ?? ""}`.trim();
    default:
      return "";
  }
}
function En(e) {
  const [s, c] = b(() => e.map((r) => ({ step: r, present: !0 }))), [d, o] = b(e);
  let i = s;
  if (d !== e) {
    const r = new Map(e.map((a) => [a.id, a]));
    i = s.map((a) => {
      const u = r.get(a.step.id);
      return r.delete(a.step.id), u ? { step: u, present: !0 } : a.present ? { step: a.step, present: !1 } : a;
    });
    for (const a of r.values()) i.push({ step: a, present: !0 });
    o(e), c(i);
  }
  const h = T((r) => c((a) => a.filter((u) => u.present || u.step.id !== r)), []);
  return [i, h];
}
function cs({ task: e, model: s, run: c, onStart: d, onApprove: o, onReject: i, onOpenPullRequest: h, onRestart: r, className: a }) {
  const u = Q(), [g, f] = En(c.steps), [p, m] = b(/* @__PURE__ */ new Set()), [y, $] = b(!1), C = x(null), w = c.status === "done" || c.status === "stopped" || c.status === "failed", L = c.status === "stopped" || c.status === "failed" ? c.status : void 0, [H, re] = b(0), [oe, ie] = b(w);
  oe !== w && (ie(w), w || re(H + 1));
  const [E, K] = b({ round: 0, state: { status: "idle" } }), R = E.round === H ? E.state : { status: "idle" }, U = !w || y, le = j(U), V = () => {
    m(/* @__PURE__ */ new Set()), $(!1), r?.();
  }, D = x({ steps: c.steps, onApprove: o, onReject: i });
  D.current = { steps: c.steps, onApprove: o, onReject: i };
  const de = T(() => {
    const { steps: _, onApprove: k } = D.current, N = _.find((q) => q.status === "waiting");
    N?.change && (C.current = N.id, k?.(N.change));
  }, []), ue = T((_) => {
    const { steps: k, onReject: N } = D.current, q = k.find((M) => M.status === "waiting");
    q?.change && (C.current = q.id, N?.(q.change, _));
  }, []);
  B(() => {
    const _ = C.current;
    _ && (C.current = null, document.getElementById(`${u}-step-${_}`)?.focus());
  }, [c, u]);
  const he = T((_) => {
    m((k) => {
      const N = new Set(k);
      return N.delete(_) || N.add(_), N;
    });
  }, []), pe = async () => {
    const _ = c.result;
    if (!_ || !h) return;
    const k = H, N = (q) => K((M) => M.round === k ? { round: k, state: q } : M);
    K({ round: k, state: { status: "opening" } });
    try {
      const q = await h(_);
      N(q ? { status: "opened", pr: q } : { status: "idle" });
    } catch {
      N({ status: "failed" });
    }
  }, me = R.status === "opened" ? `Pull request #${R.pr.number} opened.` : R.status === "failed" ? "Could not open the pull request." : "", z = Pn[c.status], G = jn(c.elapsedMs), X = `${u}-steps`;
  return /* @__PURE__ */ l("section", { className: a ? `${n.root} ${a}` : n.root, "aria-labelledby": `${u}-task`, children: [
    /* @__PURE__ */ l("header", { className: n.header, children: [
      /* @__PURE__ */ l("div", { className: n.titleRow, children: [
        /* @__PURE__ */ t("h3", { id: `${u}-task`, className: n.task, children: e }),
        r && /* @__PURE__ */ t(xe, { content: "Restart run", children: /* @__PURE__ */ t(ge, { type: "button", variant: "ghost", size: "sm", className: n.iconButton, "aria-label": "Restart run", onClick: V, children: /* @__PURE__ */ t(v, { name: "rotate" }) }) })
      ] }),
      /* @__PURE__ */ l("div", { className: n.metaRow, children: [
        /* @__PURE__ */ l("span", { className: n.model, children: [
          s.mark && /* @__PURE__ */ t("span", { className: n.modelMark, children: s.mark }),
          s.name
        ] }),
        /* @__PURE__ */ l("span", { className: n.statusLine, children: [
          /* @__PURE__ */ t("span", { className: n.status, "data-status": c.status, children: /* @__PURE__ */ l(W, { swapKey: c.status, children: [
            /* @__PURE__ */ t(v, { name: z.icon, size: 14, stroke: 2, className: c.status === "working" ? `${n.statusIcon} ${n.spin}` : n.statusIcon }),
            c.status === "working" ? /* @__PURE__ */ t(ee, { children: z.label }) : z.label
          ] }) }),
          /* @__PURE__ */ t("span", { className: n.timer, role: "timer", "aria-label": `Worked for ${G}`, children: G })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: n.stepsArea, children: [
      /* @__PURE__ */ t(O, { open: w, className: n.collapse, children: /* @__PURE__ */ l("button", { type: "button", className: n.fold, "aria-expanded": y, "aria-controls": X, onClick: () => $((_) => !_), children: [
        /* @__PURE__ */ t(v, { name: "listChecks", className: n.stepIcon }),
        /* @__PURE__ */ l("span", { children: [
          ae(c.steps.length, "step"),
          " · ",
          ce(c.elapsedMs),
          "s"
        ] }),
        /* @__PURE__ */ t(v, { name: "chevronDown", className: n.chevron })
      ] }) }),
      /* @__PURE__ */ t("div", { ref: le, id: X, className: n.listWrap, inert: !U || void 0, children: /* @__PURE__ */ t("ol", { className: n.steps, "aria-label": "Steps", children: g.map(({ step: _, present: k }) => /* @__PURE__ */ t(
        Fn,
        {
          step: _,
          baseId: u,
          open: p.has(_.id),
          present: k,
          onToggle: he,
          onExited: f,
          onApprove: de,
          onReject: ue
        },
        _.id
      )) }) }),
      c.status === "idle" && d && /* @__PURE__ */ t("div", { className: n.startRow, children: /* @__PURE__ */ l(S, { type: "button", variant: "secondary", size: "sm", onClick: () => d(), children: [
        /* @__PURE__ */ t(v, { name: "play" }),
        "Start run"
      ] }) })
    ] }),
    /* @__PURE__ */ t(O, { open: w && !!c.result, className: n.collapse, role: "region", "aria-label": L ? `Run ${L}` : "Result", children: c.result && /* @__PURE__ */ t(
      Ln,
      {
        result: c.result,
        ended: L,
        pr: R,
        onOpenPullRequest: h && pe,
        onRunAgain: r && V
      }
    ) }),
    /* @__PURE__ */ t("p", { className: n.srOnly, "aria-live": "polite", children: Wn(c) }),
    /* @__PURE__ */ t("p", { className: n.srOnly, "aria-live": "polite", children: me })
  ] });
}
export {
  cs as AgentRun
};
