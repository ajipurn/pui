import "./agent-orchestrator.css";
import { jsx as n, jsxs as d, Fragment as R } from "react/jsx-runtime";
import { useId as Fe, useState as A, useEffect as re, createContext as it, useContext as ct, useRef as w, useLayoutEffect as S, useMemo as _e } from "react";
const ut = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z", J = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", dt = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";
function be({ className: e }) {
  return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", className: e, "data-mark": "claude", children: /* @__PURE__ */ n("path", { d: ut }) });
}
function ht() {
  const e = Fe();
  return /* @__PURE__ */ d("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", children: [
    /* @__PURE__ */ n("path", { d: J, fill: "#3186FF" }),
    /* @__PURE__ */ n("path", { d: J, fill: `url(#${e}-0)` }),
    /* @__PURE__ */ n("path", { d: J, fill: `url(#${e}-1)` }),
    /* @__PURE__ */ n("path", { d: J, fill: `url(#${e}-2)` }),
    /* @__PURE__ */ d("defs", { children: [
      /* @__PURE__ */ d("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${e}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${e}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${e}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ n("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function pt() {
  return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", children: /* @__PURE__ */ n("path", { d: dt }) });
}
function q({ size: e = 14, children: t, className: s }) {
  return /* @__PURE__ */ n(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: s,
      "aria-hidden": "true",
      children: t
    }
  );
}
const mt = () => /* @__PURE__ */ n(q, { children: /* @__PURE__ */ n("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), gt = () => /* @__PURE__ */ n(q, { children: /* @__PURE__ */ n("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Pe = () => /* @__PURE__ */ d(q, { children: [
  /* @__PURE__ */ n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ n("path", { d: "M3 3v5h5" })
] }), ft = ({ className: e }) => /* @__PURE__ */ n(q, { className: e, children: /* @__PURE__ */ n("path", { d: "m6 9 6 6 6-6" }) }), bt = () => /* @__PURE__ */ n(q, { children: /* @__PURE__ */ n("path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }) }), yt = () => /* @__PURE__ */ d("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ n("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ n("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), _t = () => /* @__PURE__ */ n("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), kt = () => /* @__PURE__ */ d("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "M12 8v4" }),
  /* @__PURE__ */ n("path", { d: "M12 16h.01" })
] }), wt = {
  search: /* @__PURE__ */ d(R, { children: [
    /* @__PURE__ */ n("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ n("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  fetch: /* @__PURE__ */ d(R, { children: [
    /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ n("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ n("path", { d: "M2 12h20" })
  ] }),
  read: /* @__PURE__ */ d(R, { children: [
    /* @__PURE__ */ n("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ n("path", { d: "M10 9H8" }),
    /* @__PURE__ */ n("path", { d: "M16 13H8" }),
    /* @__PURE__ */ n("path", { d: "M16 17H8" })
  ] }),
  write: /* @__PURE__ */ d(R, { children: [
    /* @__PURE__ */ n("path", { d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" }),
    /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ n("path", { d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" })
  ] }),
  tool: /* @__PURE__ */ n("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" })
}, xt = (e) => {
  const t = e.toLowerCase();
  return t.includes("search") ? "search" : t.includes("fetch") || t.includes("browse") || t.includes("page") ? "fetch" : t.includes("read") ? "read" : t.includes("write") || t.includes("edit") ? "write" : "tool";
}, He = ({ tool: e }) => /* @__PURE__ */ n(q, { children: wt[xt(e)] }), ge = 25, Ae = 1 / 240;
class vt {
  constructor(t, s = 0.3) {
    this.x = t, this.eps = s, this.target = t;
  }
  x;
  eps;
  v = 0;
  target;
  snap(t = this.target) {
    this.x = this.target = t, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(t) {
    for (let s = Math.min(t, 0.064); s > 1e-9; s -= Ae) {
      const a = Math.min(Ae, s);
      this.v += (-ge * ge * (this.x - this.target) - 2 * ge * this.v) * a, this.x += this.v * a;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class $t {
  constructor(t) {
    this.frame = t;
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
  run = (t) => {
    const s = Math.max(0, (t - this.last) / 1e3);
    this.last = t, this.raf = 0, this.frame(s) && (this.raf = requestAnimationFrame(this.run));
  };
}
const Te = "(prefers-reduced-motion: reduce)";
function Nt() {
  const [e, t] = A(() => typeof matchMedia == "function" && matchMedia(Te).matches);
  return re(() => {
    const s = matchMedia(Te), a = () => t(s.matches);
    return a(), s.addEventListener("change", a), () => s.removeEventListener("change", a);
  }, []), e;
}
const ze = it(!1), B = () => ct(ze), ie = "cubic-bezier(0.22, 1, 0.36, 1)", Q = "cubic-bezier(0.16, 1, 0.3, 1)", ee = /* @__PURE__ */ new Set();
let te = 0;
function qe(e) {
  return ee.add(e), e(performance.now()), te || (te = window.setInterval(() => ee.forEach((t) => t(performance.now())), 50)), () => {
    ee.delete(e), ee.size || (clearInterval(te), te = 0);
  };
}
const Mt = (e) => ({
  worker: e,
  subtask: null,
  phase: "waiting",
  dispatchedAt: null,
  endedAt: null,
  reached: !1,
  tool: null,
  attempt: 1,
  toolCalls: 0,
  log: [],
  line: null,
  error: null,
  result: null,
  tokens: 0,
  cost: 0
}), Ge = (e) => ({
  run: 0,
  status: "idle",
  simulated: !0,
  startedAt: null,
  endedAt: null,
  plan: [],
  dispatching: !1,
  lanes: e.map(Mt),
  leadTokens: 0,
  leadCost: 0,
  summary: "",
  firstDispatchAt: null,
  lastReturnAt: null,
  nextKey: 1,
  announcement: ""
}), It = ["starting", "working", "error"], Ve = ["done", "failed"], Qe = (e) => It.includes(e.phase), z = (e, t, s = {}) => {
  let a = e.length - 1;
  for (; a >= 0 && !(e[a].kind === "tool" && e[a].end === null); ) a--;
  return a < 0 ? e : e.map((o, i) => i === a && o.kind === "tool" ? { ...o, end: t, ...s } : o);
}, oe = (e) => `${(Math.max(0, e) / 1e3).toFixed(1)}s`, ce = (e) => {
  const t = e.lanes.reduce((l, c) => l + c.tokens, e.leadTokens), s = e.lanes.reduce((l, c) => l + c.cost, e.leadCost), a = e.startedAt !== null && e.endedAt !== null ? e.endedAt - e.startedAt : 0, o = e.lanes.reduce((l, c) => l + (c.dispatchedAt !== null && c.endedAt !== null ? c.endedAt - c.dispatchedAt : 0), 0), i = e.firstDispatchAt !== null && e.lastReturnAt !== null ? e.lastReturnAt - e.firstDispatchAt : 0, u = a - i + o;
  return { tokens: t, cost: s, wallMs: a, sequentialMs: u, speedup: a > 0 ? u / a : 1 };
}, Ue = (e) => {
  const { speedup: t } = ce(e);
  return t < 1.05 ? "About the same as running in sequence" : `${t.toFixed(1)}x faster than running in sequence`;
};
function D(e, t, s) {
  const a = e.lanes.findIndex((i) => i.subtask?.id === t);
  if (a < 0) return e;
  const o = e.lanes.slice();
  return o[a] = s(o[a]), { ...e, lanes: o };
}
const ne = (e, t) => e.lanes.find((s) => s.subtask?.id === t);
function Ce(e, t) {
  return e.lanes.some((a) => a.subtask && !Ve.includes(a.phase)) ? e : { ...e, status: "merging", lastReturnAt: t };
}
function St(e, t, s) {
  switch (t.type) {
    case "plan": {
      if (e.lanes.some((u) => u.subtask?.id === t.subtask.id)) return e;
      const a = e.lanes.findIndex((u) => !u.subtask && u.worker.id === t.subtask.workerId), o = a >= 0 ? a : e.lanes.findIndex((u) => !u.subtask);
      if (o < 0) return e;
      const i = e.lanes.slice();
      return i[o] = { ...i[o], subtask: t.subtask, phase: "planned" }, { ...e, lanes: i, plan: [...e.plan, t.subtask] };
    }
    case "dispatch": {
      const a = !e.dispatching;
      return {
        ...D(e, t.subtaskId, (i) => ({ ...i, phase: "starting", dispatchedAt: s })),
        status: "running",
        dispatching: !0,
        firstDispatchAt: e.firstDispatchAt ?? s,
        announcement: a ? `Plan ready. Dispatching ${e.plan.length} subtasks.` : e.announcement
      };
    }
    case "tool":
      return D(e, t.subtaskId, (a) => ({
        ...a,
        phase: "working",
        reached: !0,
        tool: { name: t.tool, target: t.target, attempt: a.attempt },
        attempt: 1,
        toolCalls: a.toolCalls + 1,
        log: [...z(a.log, s), { kind: "tool", tool: t.tool, target: t.target, start: s, end: null, failed: !1 }]
      }));
    case "toolResult":
      return D(e, t.subtaskId, (a) => ({ ...a, log: z(a.log, s, { detail: t.detail }) }));
    case "output": {
      const a = e.nextKey;
      return { ...D(e, t.subtaskId, (i) => ({
        ...i,
        line: t.newLine || !i.line ? { key: a, text: t.delta } : { key: i.line.key, text: i.line.text + t.delta }
      })), nextKey: a + 1 };
    }
    case "usage":
      return t.subtaskId ? D(e, t.subtaskId, (a) => ({ ...a, tokens: a.tokens + t.tokens, cost: a.cost + t.cost })) : { ...e, leadTokens: e.leadTokens + t.tokens, leadCost: e.leadCost + t.cost };
    case "error": {
      const a = ne(e, t.subtaskId), o = D(e, t.subtaskId, (u) => ({
        ...u,
        phase: "error",
        error: { message: t.message, retryAt: t.retryInMs !== void 0 ? s + t.retryInMs : null },
        log: z(u.log, s, { detail: t.message, failed: !0 })
      })), i = t.retryInMs !== void 0 ? " Retrying." : "";
      return { ...o, announcement: a ? `${a.worker.name} hit an error: ${t.message}.${i}` : e.announcement };
    }
    case "retry": {
      const a = ne(e, t.subtaskId), o = e.nextKey;
      return { ...D(e, t.subtaskId, (u) => {
        const l = u.log.filter((c) => c.kind === "retry").length + 2;
        return {
          ...u,
          phase: "working",
          error: null,
          attempt: l,
          line: u.line ? { key: o, text: u.line.text } : null,
          log: [...u.log, { kind: "retry", attempt: l }]
        };
      }), nextKey: o + 1, announcement: a ? `${a.worker.name} is retrying` : e.announcement };
    }
    case "result": {
      const a = D(e, t.subtaskId, (u) => ({
        ...u,
        phase: "done",
        endedAt: s,
        tool: null,
        error: null,
        result: t.text,
        log: [...z(u.log, s), { kind: "result", text: t.text }]
      })), o = ne(e, t.subtaskId), i = a.lanes.filter((u) => u.phase === "done").length;
      return Ce({ ...a, announcement: o ? `${o.worker.name} returned. ${i} of ${a.plan.length} done.` : e.announcement }, s);
    }
    case "fail": {
      const a = ne(e, t.subtaskId), o = D(e, t.subtaskId, (i) => ({
        ...i,
        phase: "failed",
        endedAt: s,
        tool: null,
        error: { message: t.message, retryAt: null },
        log: [...z(i.log, s, { failed: !0 }), { kind: "fail", message: t.message }]
      }));
      return Ce({ ...o, announcement: a ? `${a.worker.name} gave up: ${t.message}.` : e.announcement }, s);
    }
    case "summary": {
      const a = e.status !== "summarizing";
      return {
        ...e,
        status: "summarizing",
        lastReturnAt: e.lastReturnAt ?? s,
        summary: e.summary + t.delta,
        announcement: a ? "Every subagent returned. Writing the summary." : e.announcement
      };
    }
    case "done": {
      const a = { ...e, status: "done", endedAt: s, lastReturnAt: e.lastReturnAt ?? s };
      return { ...a, announcement: `Done in ${oe(ce(a).wallMs)}, ${Ue(a)}.` };
    }
  }
}
function At(e, t) {
  switch (t.type) {
    case "start":
      return {
        ...Ge(t.workers),
        run: e.run + 1,
        status: "planning",
        simulated: t.simulated,
        startedAt: t.at,
        announcement: t.simulated ? "Planning. This is a simulated run; nothing is sent." : "Planning."
      };
    case "event":
      return e.status === "idle" || e.status === "done" || e.status === "stopped" ? e : St(e, t.event, t.at);
    case "stop": {
      if (e.status === "idle" || e.status === "done" || e.status === "stopped") return e;
      const s = e.lanes.map((a) => !a.subtask || Ve.includes(a.phase) || a.phase === "waiting" ? a : { ...a, phase: "stopped", endedAt: a.dispatchedAt !== null ? t.at : null, tool: null, log: z(a.log, t.at) });
      return { ...e, lanes: s, status: "stopped", endedAt: t.at, announcement: "Stopped" };
    }
  }
}
function Ke(e, t, s) {
  return t.phase !== "planned" || !e.dispatching || e.status !== "running" || e.lanes.filter(Qe).length < s ? null : e.plan.filter((i) => e.lanes.some((u) => u.subtask?.id === i.id && u.phase === "planned")).findIndex((i) => i.id === t.subtask?.id) + 1;
}
const Tt = (e) => {
  if (e === 1) return "next";
  const t = e % 100, s = t >= 11 && t <= 13 ? "th" : ["th", "st", "nd", "rd"][e % 10] ?? "th";
  return `${e}${s}`;
}, je = (e) => e < 1e3 ? String(Math.round(e)) : `${(e / 1e3).toFixed(1)}k`, Ct = (e) => `$${e.toFixed(3)}`, Rt = (e) => `$${e.toFixed(2)}`;
function Lt(e) {
  const t = ce(e);
  return {
    summary: e.summary,
    ...t,
    lanes: e.lanes.flatMap(
      (s) => s.subtask ? [
        {
          subtask: s.subtask,
          worker: s.worker,
          status: s.phase === "done" ? "returned" : s.phase === "failed" ? "failed" : "stopped",
          text: s.result ?? s.error?.message ?? s.line?.text ?? "",
          tokens: s.tokens,
          cost: s.cost,
          ms: s.dispatchedAt !== null && s.endedAt !== null ? s.endedAt - s.dispatchedAt : 0
        }
      ] : []
    )
  };
}
const Dt = "_root_1urbn_1", Bt = "_srOnly_1urbn_56", Et = "_tabular_1urbn_66", Ot = "_header_1urbn_72", Wt = "_goal_1urbn_80", Ft = "_toolbar_1urbn_90", Pt = "_limit_1urbn_98", Ht = "_limitLabel_1urbn_105", zt = "_run_1urbn_110", qt = "_copy_1urbn_156", Gt = "_laneButton_1urbn_163", Vt = "_labelSlot_1urbn_167", Qt = "_labelContent_1urbn_174", Ut = "_labelPhase_1urbn_180", Kt = "_flow_1urbn_197", jt = "_swapBox_1urbn_207", Zt = "_node_1urbn_219", Xt = "_nodeRow_1urbn_225", Yt = "_nodeMark_1urbn_233", Jt = "_laneMark_1urbn_247", en = "_nodeName_1urbn_251", tn = "_nodeRole_1urbn_259", nn = "_nodeStatus_1urbn_265", sn = "_statusInner_1urbn_275", an = "_nodeTime_1urbn_282", rn = "_activityIcon_1urbn_288", on = "_logIcon_1urbn_297", ln = "_nodeBody_1urbn_303", cn = "_hint_1urbn_308", un = "_hintInner_1urbn_313", dn = "_plan_1urbn_317", hn = "_planItem_1urbn_325", pn = "_planInner_1urbn_329", mn = "_planDot_1urbn_338", gn = "_planText_1urbn_346", fn = "_chunk_1urbn_351", bn = "_lanes_1urbn_363", yn = "_lane_1urbn_163", _n = "_laneHead_1urbn_430", kn = "_laneModel_1urbn_454", wn = "_laneTime_1urbn_462", xn = "_laneMetrics_1urbn_469", vn = "_laneTitle_1urbn_473", $n = "_laneTitleText_1urbn_493", Nn = "_activity_1urbn_288", Mn = "_activityLabel_1urbn_510", In = "_output_1urbn_518", Sn = "_clip_1urbn_534", An = "_ticker_1urbn_541", Tn = "_tickerText_1urbn_552", Cn = "_laneFoot_1urbn_568", Rn = "_dot_1urbn_589", Ln = "_chevron_1urbn_597", Dn = "_collapse_1urbn_609", Bn = "_transcript_1urbn_614", En = "_logEmpty_1urbn_620", On = "_log_1urbn_297", Wn = "_logRow_1urbn_635", Fn = "_logMain_1urbn_652", Pn = "_logTitle_1urbn_657", Hn = "_logTarget_1urbn_663", zn = "_logDetail_1urbn_667", qn = "_logTime_1urbn_676", Gn = "_totalsWrap_1urbn_682", Vn = "_summaryBox_1urbn_686", Qn = "_summaryText_1urbn_690", Un = "_totals_1urbn_682", Kn = "_stats_1urbn_719", jn = "_speedRow_1urbn_742", Zn = "_speed_1urbn_742", Xn = "_copyGlyph_1urbn_796", Yn = "_copyLayer_1urbn_805", Jn = "_copyLabel_1urbn_822", es = "_copySizer_1urbn_832", ts = "_copyWord_1urbn_837", ns = "_wires_1urbn_844", ss = "_trunk_1urbn_853", as = "_branch_1urbn_859", rs = "_port_1urbn_872", os = "_pulse_1urbn_886", ls = "_gIdle_1urbn_894", is = "_gTrack_1urbn_900", cs = "_gArc_1urbn_906", us = "_spin_1urbn_913", ds = "_gDone_1urbn_924", hs = "_gError_1urbn_928", ps = "_gInk_1urbn_932", ms = "_gInkDot_1urbn_940", gs = "_gQueued_1urbn_944", fs = "_gHands_1urbn_951", bs = "_gStop_1urbn_959", ys = "_shimmer_1urbn_965", _s = "_shimmerStage_1urbn_971", ks = "_shimmerLabel_1urbn_980", r = {
  root: Dt,
  srOnly: Bt,
  tabular: Et,
  header: Ot,
  goal: Wt,
  toolbar: Ft,
  limit: Pt,
  limitLabel: Ht,
  run: zt,
  copy: qt,
  laneButton: Gt,
  labelSlot: Vt,
  labelContent: Qt,
  labelPhase: Ut,
  flow: Kt,
  swapBox: jt,
  node: Zt,
  nodeRow: Xt,
  nodeMark: Yt,
  laneMark: Jt,
  nodeName: en,
  nodeRole: tn,
  nodeStatus: nn,
  statusInner: sn,
  nodeTime: an,
  activityIcon: rn,
  logIcon: on,
  nodeBody: ln,
  hint: cn,
  hintInner: un,
  plan: dn,
  planItem: hn,
  planInner: pn,
  planDot: mn,
  planText: gn,
  chunk: fn,
  lanes: bn,
  lane: yn,
  laneHead: _n,
  laneModel: kn,
  laneTime: wn,
  laneMetrics: xn,
  laneTitle: vn,
  laneTitleText: $n,
  activity: Nn,
  activityLabel: Mn,
  output: In,
  clip: Sn,
  ticker: An,
  tickerText: Tn,
  laneFoot: Cn,
  dot: Rn,
  chevron: Ln,
  collapse: Dn,
  transcript: Bn,
  logEmpty: En,
  log: On,
  logRow: Wn,
  logMain: Fn,
  logTitle: Pn,
  logTarget: Hn,
  logDetail: zn,
  logTime: qn,
  totalsWrap: Gn,
  summaryBox: Vn,
  summaryText: Qn,
  totals: Un,
  stats: Kn,
  speedRow: jn,
  speed: Zn,
  copyGlyph: Xn,
  copyLayer: Yn,
  copyLabel: Jn,
  copySizer: es,
  copyWord: ts,
  wires: ns,
  trunk: ss,
  branch: as,
  port: rs,
  pulse: os,
  gIdle: ls,
  gTrack: is,
  gArc: cs,
  spin: us,
  gDone: ds,
  gError: hs,
  gInk: ps,
  gInkDot: ms,
  gQueued: gs,
  gHands: fs,
  gStop: bs,
  shimmer: ys,
  shimmerStage: _s,
  shimmerLabel: ks
};
function Re({ layer: e, leaving: t, enter: s, onDone: a, as: o }) {
  const i = w(null);
  return S(() => {
    const u = i.current;
    if (!u) return;
    if (t) {
      const p = u.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: ie, fill: "both" });
      return p.onfinish = () => a?.(), () => p.cancel();
    }
    if (!s) return;
    const l = u.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: Q, fill: "backwards" }), c = u.animate([{ transform: "translateY(2px)" }, { transform: "none" }], { duration: 160, easing: Q, fill: "backwards" });
    return () => {
      l.cancel(), c.cancel();
    };
  }, []), /* @__PURE__ */ n(
    o,
    {
      ref: (u) => {
        i.current = u;
      },
      className: e.className,
      ...e.attrs,
      "aria-hidden": t || void 0,
      "data-leaving": t || void 0,
      children: e.node
    }
  );
}
function F({
  id: e,
  className: t,
  attrs: s,
  as: a = "span",
  children: o
}) {
  const i = B(), u = { id: e, className: t, attrs: s, node: o }, l = w(u), c = w(!1), [p, g] = A(e), [f, h] = A([]);
  if (p !== e) {
    g(e);
    const x = l.current;
    i || h((N) => [...N.filter((b) => b.id !== e && b.id !== x.id), x]);
  }
  return S(() => {
    l.current = u, c.current = !0;
  }), /* @__PURE__ */ d(a, { className: r.swapBox, children: [
    f.map((x) => /* @__PURE__ */ n(Re, { as: a, layer: x, leaving: !0, onDone: () => h((N) => N.filter((b) => b !== x)) }, `out:${x.id}`)),
    /* @__PURE__ */ n(Re, { as: a, layer: u, enter: c.current && !i }, e)
  ] });
}
function le({
  open: e,
  appear: t = !1,
  delay: s = 0,
  unmountClosed: a = !1,
  as: o = "div",
  className: i,
  id: u,
  style: l,
  children: c
}) {
  const p = B(), g = w(null), f = w(null), h = w(!0), _ = w(() => {
  }), [x, N] = A(e || !a);
  e && !x && N(!0);
  const b = w(null), m = w(null);
  return S(() => {
    const y = g.current;
    if (!y) return;
    const $ = h.current;
    if (h.current = !1, m.current === e) return;
    m.current = e;
    const v = () => {
      y.style.height = e ? "auto" : "0px", y.style.opacity = e ? "1" : "0", !e && a && N(!1);
    };
    if (b.current?.cancel(), $ && !(t && e) || p) {
      f.current?.t.stop(), v();
      return;
    }
    const M = $ ? 0 : y.getBoundingClientRect().height;
    y.style.height = "auto";
    const E = e ? y.scrollHeight : 0;
    if (y.style.height = `${M}px`, !f.current) {
      const H = new vt(M), j = new $t((G) => (H.step(G), g.current && (g.current.style.height = `${H.x}px`), H.resting ? (_.current(), !1) : !0));
      f.current = { s: H, t: j };
    }
    const { s: P, t: U } = f.current;
    $ && P.snap(M), P.target = E, _.current = v;
    const K = $ ? 0 : Number(getComputedStyle(y).opacity);
    y.style.opacity = e ? "1" : "0", b.current = y.animate([{ opacity: K }, { opacity: e ? 1 : 0 }], {
      duration: e ? 150 : 100,
      delay: e ? s : 0,
      easing: e ? Q : ie,
      fill: "backwards"
    }), U.kick();
  }, [e, p]), S(
    () => () => {
      f.current?.t.stop(), m.current = null;
    },
    []
  ), x ? /* @__PURE__ */ n(
    o,
    {
      ref: (y) => {
        g.current = y;
      },
      id: u,
      className: i,
      style: { overflow: "hidden", ...l },
      inert: !e || void 0,
      children: c
    }
  ) : null;
}
const Le = [4, 3, 5, 4, 6, 4], ws = 31;
function ke(e) {
  const t = e.match(/\S+\s*/g) ?? [], s = [];
  for (let a = 0, o = 0; o < t.length; a++) {
    const i = Le[a % Le.length];
    s.push(t.slice(o, o + i).join("")), o += i;
  }
  return s;
}
function we(e, t) {
  const s = B(), a = !t || s, [o, i] = A(a ? e : Math.min(1, e)), u = a ? e : o;
  return S(() => {
    if (a || o >= e) return;
    const l = setTimeout(() => i((c) => Math.min(e, c + 1)), ws);
    return () => clearTimeout(l);
  }, [a, o, e]), Math.min(e, a ? u : o);
}
function xs({ text: e, streaming: t }) {
  const s = _e(() => ke(e), [e]), a = we(s.length, t);
  return /* @__PURE__ */ n(R, { children: s.slice(0, a).map((o, i) => /* @__PURE__ */ n("span", { className: r.chunk, children: o }, i)) });
}
function De({ text: e, streaming: t, settled: s }) {
  const a = B(), o = _e(() => ke(e), [e]), i = we(o.length, t && !s), u = w(null), l = w(null), [c, p] = A(0), [g, f] = A(!0);
  return S(() => {
    const h = l.current, _ = u.current;
    if (!h || !_ || s) return;
    const x = Math.max(0, Math.ceil(h.scrollWidth - _.clientWidth));
    x !== c && (f(a), p(x));
  }, [i, s, c, a]), /* @__PURE__ */ n("span", { ref: u, className: r.ticker, "data-settled": s || void 0, "data-shifted": !s && c > 0 ? "" : void 0, children: /* @__PURE__ */ n(
    "span",
    {
      ref: l,
      className: r.tickerText,
      "data-still": g || void 0,
      style: !s && c > 0 ? { transform: `translateX(-${c}px)` } : void 0,
      onTransitionEnd: () => f(!0),
      children: o.slice(0, i).map((h, _) => /* @__PURE__ */ n("span", { children: h }, _))
    }
  ) });
}
function Be({ value: e, format: t, className: s }) {
  const a = B(), o = w(null), i = w({ shown: e, target: e, raf: 0, last: 0 }), u = w(t);
  return u.current = t, S(() => {
    const l = i.current, c = o.current;
    if (!c) return;
    if (l.target = e, a || l.shown === e || e < l.shown) {
      cancelAnimationFrame(l.raf), l.raf = 0, l.shown = e, c.textContent = u.current(e);
      return;
    }
    if (l.raf) return;
    l.last = performance.now();
    const p = (g) => {
      const f = Math.max(0, g - l.last);
      l.last = g, l.shown += (l.target - l.shown) * (1 - Math.exp(-f / 75)), Math.abs(l.target - l.shown) <= Math.max(Math.abs(l.target) * 2e-4, 1e-7) && (l.shown = l.target), c.textContent = u.current(l.shown), l.raf = l.shown === l.target ? 0 : requestAnimationFrame(p);
    };
    l.raf = requestAnimationFrame(p);
  }, [e, a]), S(() => {
    o.current && (o.current.textContent = u.current(i.current.shown));
    const l = i.current;
    return () => cancelAnimationFrame(l.raf);
  }, []), /* @__PURE__ */ n("span", { ref: o, className: s });
}
function xe({ from: e, to: t, className: s }) {
  const a = w(null);
  return S(() => {
    const o = a.current;
    if (!o) return;
    const i = (u) => {
      o.textContent = oe(e === null ? 0 : (t ?? u) - e);
    };
    return e === null || t !== null ? i(performance.now()) : qe(i);
  }, [e, t]), /* @__PURE__ */ n("span", { ref: a, className: s });
}
function vs({ at: e, className: t }) {
  const s = w(null);
  return S(() => {
    const a = s.current;
    if (a)
      return qe((o) => {
        a.textContent = `${Math.max(1, Math.ceil((e - o) / 1e3))}s`;
      });
  }, [e]), /* @__PURE__ */ n("span", { ref: s, className: t });
}
function Ze({ children: e }) {
  return B() ? /* @__PURE__ */ n(R, { children: e }) : /* @__PURE__ */ n("span", { className: r.shimmer, "data-state": "active", "aria-busy": "true", children: /* @__PURE__ */ n("span", { className: r.shimmerStage, children: /* @__PURE__ */ n("span", { className: r.shimmerLabel, children: e }) }) });
}
function $s() {
  const e = B(), t = w(null);
  return S(() => {
    if (e) return;
    const s = t.current?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 260, delay: 60, easing: ie, fill: "backwards" });
    return () => s?.cancel();
  }, []), /* @__PURE__ */ n("path", { ref: t, d: "M5 8.25 7.1 10.3 11 6", className: r.gInk, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" });
}
function ae({ kind: e }) {
  switch (e) {
    case "idle":
      return /* @__PURE__ */ n("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: r.gIdle }) });
    case "spin":
      return /* @__PURE__ */ d("svg", { viewBox: "0 0 16 16", className: r.spin, "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: r.gTrack }),
        /* @__PURE__ */ n("path", { d: "M8 1.75a6.25 6.25 0 0 1 6.25 6.25", className: r.gArc })
      ] });
    case "done":
      return /* @__PURE__ */ d("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "7", className: r.gDone }),
        /* @__PURE__ */ n($s, {})
      ] });
    case "error":
      return /* @__PURE__ */ d("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "7", className: r.gError }),
        /* @__PURE__ */ n("path", { d: "M8 4.9v3.6", className: r.gInk }),
        /* @__PURE__ */ n("circle", { cx: "8", cy: "11.1", r: ".95", className: r.gInkDot })
      ] });
    case "queued":
      return /* @__PURE__ */ d("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: r.gQueued }),
        /* @__PURE__ */ n("path", { d: "M8 5v3.2l2 1.3", className: r.gHands })
      ] });
    case "stop":
      return /* @__PURE__ */ d("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: r.gIdle }),
        /* @__PURE__ */ n("rect", { x: "5.6", y: "5.6", width: "4.8", height: "4.8", rx: "1", className: r.gStop })
      ] });
  }
}
function fe({ id: e, variant: t, icon: s, label: a, onClick: o }) {
  const i = B(), u = w(null), l = w(null), c = w(null);
  return S(() => {
    const p = u.current, g = l.current;
    if (!p || !g) return;
    const f = (g.querySelector("[data-current]") ?? g).getBoundingClientRect().width, h = c.current;
    if (c.current = f, p.style.width = `${f}px`, h === null || h === f || i) return;
    const _ = p.animate([{ width: `${h}px` }, { width: `${f}px` }], { duration: 200, easing: Q });
    return () => _.cancel();
  }, [e, i]), /* @__PURE__ */ n("button", { type: "button", className: r.run, "data-variant": t, onClick: o, children: /* @__PURE__ */ n("span", { ref: u, className: r.labelSlot, children: /* @__PURE__ */ n("span", { ref: l, className: r.labelContent, children: /* @__PURE__ */ d(Ns, { id: e, children: [
    s,
    a
  ] }) }) }) });
}
function Ns({ id: e, children: t }) {
  const s = B(), [a, o] = A([]), [i, u] = A(e), l = w({ id: e, node: t }), c = w(!1);
  if (i !== e) {
    u(e);
    const p = l.current;
    s || o((g) => [...g.filter((f) => f.id !== e && f.id !== p.id), p]);
  }
  return S(() => {
    l.current = { id: e, node: t }, c.current = !0;
  }), /* @__PURE__ */ d(R, { children: [
    a.map((p) => /* @__PURE__ */ n(Ee, { leaving: !0, onDone: () => o((g) => g.filter((f) => f !== p)), children: p.node }, `out:${p.id}`)),
    /* @__PURE__ */ n(Ee, { enter: c.current && !s, children: t }, e)
  ] });
}
function Ee({ leaving: e, enter: t, onDone: s, children: a }) {
  const o = w(null);
  return S(() => {
    const i = o.current;
    if (!i) return;
    if (e) {
      const l = i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: ie, fill: "both" });
      return l.onfinish = () => s?.(), () => l.cancel();
    }
    if (!t) return;
    const u = i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: Q, fill: "backwards" });
    return () => u.cancel();
  }, []), /* @__PURE__ */ n("span", { ref: o, className: r.labelPhase, "aria-hidden": e || void 0, "data-current": e ? void 0 : "", children: a });
}
const Oe = { idle: "Copy summary", copied: "Copied", failed: "Failed" };
function Ms({ text: e }) {
  const [t, s] = A("idle"), a = w(0);
  re(() => () => clearTimeout(a.current), []);
  const o = async () => {
    clearTimeout(a.current);
    try {
      await navigator.clipboard.writeText(e), s("copied");
    } catch {
      s("failed");
    }
    a.current = window.setTimeout(() => s("idle"), 1600);
  };
  return /* @__PURE__ */ d(R, { children: [
    /* @__PURE__ */ d("button", { type: "button", className: r.copy, "aria-label": "Copy summary", "data-copy-state": t, onClick: o, children: [
      /* @__PURE__ */ n("span", { className: r.copyGlyph, "aria-hidden": "true", children: /* @__PURE__ */ n(F, { id: t, className: r.copyLayer, children: t === "copied" ? /* @__PURE__ */ n(_t, {}) : t === "failed" ? /* @__PURE__ */ n(kt, {}) : /* @__PURE__ */ n(yt, {}) }) }),
      /* @__PURE__ */ d("span", { className: r.copyLabel, "aria-hidden": "true", children: [
        Object.values(Oe).map((i) => /* @__PURE__ */ n("span", { className: r.copySizer, children: i }, i)),
        /* @__PURE__ */ n(F, { id: t, className: r.copyWord, children: Oe[t] })
      ] })
    ] }),
    /* @__PURE__ */ n("span", { className: r.srOnly, role: "status", "aria-live": "polite", children: t === "copied" ? "Summary copied" : t === "failed" ? "Copy failed" : "" })
  ] });
}
const Is = "_root_847ow_1", Ss = "_track_847ow_25", As = "_thumb_847ow_36", Ts = "_button_847ow_52", Cs = "_label_847ow_89", V = {
  root: Is,
  track: Ss,
  thumb: As,
  button: Ts,
  label: Cs
};
function Rs({
  label: e,
  options: t,
  value: s,
  onChange: a
}) {
  const o = w(null), i = w(null), u = w(!1);
  S(() => {
    const c = o.current, p = i.current;
    if (!c || !p) return;
    const g = (h) => {
      const _ = c.querySelector('[aria-pressed="true"]');
      _ && (h || (p.style.transition = "none"), p.style.width = `${_.offsetWidth}px`, p.style.transform = `translateX(${_.offsetLeft}px)`, h || (p.offsetWidth, p.style.transition = ""));
    };
    g(u.current), u.current = !0;
    const f = new ResizeObserver(() => g(!1));
    return f.observe(c), () => f.disconnect();
  }, [s]);
  const l = (c) => {
    const p = t.findIndex((h) => h.value === s), g = t.length, f = c.key === "ArrowRight" || c.key === "ArrowDown" ? (p + 1) % g : c.key === "ArrowLeft" || c.key === "ArrowUp" ? (p - 1 + g) % g : c.key === "Home" ? 0 : c.key === "End" ? g - 1 : -1;
    f < 0 || (c.preventDefault(), a(t[f].value), o.current?.querySelectorAll("button")[f]?.focus());
  };
  return /* @__PURE__ */ n("div", { className: V.root, role: "group", "aria-label": e, children: /* @__PURE__ */ d("div", { ref: o, className: V.track, children: [
    /* @__PURE__ */ n("span", { ref: i, className: V.thumb, "aria-hidden": "true" }),
    t.map((c) => /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: V.button,
        "data-value": c.value,
        "aria-pressed": c.value === s,
        tabIndex: c.value === s ? 0 : -1,
        onClick: () => a(c.value),
        onKeyDown: l,
        children: /* @__PURE__ */ n("span", { className: V.label, children: c.label })
      },
      c.value
    ))
  ] }) });
}
const Ls = "Compare our pricing page with four competitors and suggest changes", Ds = { name: "Claude Opus 5.5", mark: /* @__PURE__ */ n(be, {}) }, Bs = [
  { id: "sonnet", name: "Claude Sonnet 5.5", mark: /* @__PURE__ */ n(be, {}) },
  { id: "haiku", name: "Claude Haiku 5.5", mark: /* @__PURE__ */ n(be, {}) },
  { id: "gemini", name: "Gemini 3.8 Flash", mark: /* @__PURE__ */ n(ht, {}) },
  { id: "luna", name: "GPT-6 Luna", mark: /* @__PURE__ */ n(pt, {}) }
], Es = [
  { id: "notewise", title: "Notewise seat pricing", instruction: "Compare Notewise seat pricing and limits with our Team plan", workerId: "sonnet" },
  { id: "paperlane", title: "Paperlane free tier", instruction: "Check what the Paperlane free tier includes and caps", workerId: "haiku" },
  { id: "quillstack", title: "Quillstack discounts", instruction: "Find the Quillstack annual discount and trial terms", workerId: "gemini" },
  { id: "driftboard", title: "Driftboard add-ons", instruction: "Map the Driftboard business tier and its paid add-ons", workerId: "luna" }
], Xe = 460, Os = Xe, Ws = {
  notewise: {
    beats: [
      [0, "tool", "Web search", "notewise pricing per seat 2026"],
      [390, "out", "The pricing page and a September changelog post are the top results"],
      [1500, "res", "6 results"],
      [1500, "tool", "Fetch page", "notewise.io/pricing"],
      [2100, "out", "Team is $10 per seat on yearly billing and includes unlimited guests"],
      [3810, "res", "Read 3,140 words"],
      [3810, "tool", "Read file", "docs/pricing.md"],
      [4230, "out", "Our Team plan is $12 per seat and caps guests at 5 per workspace"],
      [5430, "res", "Read 212 lines"],
      [5430, "tool", "Write findings"],
      [5910, "out", "Notewise undercuts our Team plan by $2 per seat and adds unlimited guests"],
      [7350, "done", "Notewise undercuts our Team plan by $2 per seat and adds unlimited guests."]
    ],
    usage: [
      [420, 873, 2e-3],
      [780, 2100, 5e-3],
      [1200, 2900, 7e-3],
      [1560, 3400, 9e-3],
      [2100, 4e3, 0.01],
      [2130, 7200, 0.017],
      [2670, 8400, 0.02],
      [2700, 11100, 0.026],
      [3240, 11800, 0.027],
      [3270, 15e3, 0.034],
      [3840, 17e3, 0.039],
      [3900, 18700, 0.043],
      [4230, 19200, 0.044],
      [4260, 20900, 0.048],
      [4650, 21800, 0.05],
      [4680, 23100, 0.053],
      [5040, 23800, 0.054],
      [5070, 25500, 0.058],
      [5460, 27700, 0.063],
      [5940, 28700, 0.068],
      [6420, 29800, 0.073],
      [6930, 30300, 0.076],
      [7350, 31200, 0.079]
    ]
  },
  paperlane: {
    beats: [
      [0, "tool", "Fetch page", "paperlane.com/pricing"],
      [480, "out", "The free plan allows 5 members, 2 GB of storage and 30 days of history"],
      [1920, "res", "Read 2,260 words"],
      [1920, "tool", "Web search", "paperlane free plan limits"],
      [2280, "out", "A help article confirms the free plan has no guest seats"],
      [3420, "res", "4 results"],
      [3420, "tool", "Read file", "docs/pricing.md"],
      [3750, "out", "Our free plan stops at 3 members and 1 GB of storage"],
      [4740, "res", "Read 212 lines"],
      [4740, "tool", "Write findings"],
      [5130, "out", "Paperlane fits 5 members on its free plan where ours stops at 3"],
      [6365, "done", "Paperlane fits 5 members on its free plan where ours stops at 3."]
    ],
    usage: [
      [510, 2500, 2e-4],
      [960, 3100, 3e-4],
      [990, 4900, 5e-4],
      [1440, 5700, 6e-4],
      [1470, 7400, 7e-4],
      [1920, 8200, 8e-4],
      [1950, 10100, 1e-3],
      [2340, 10900, 11e-4],
      [2700, 11800, 12e-4],
      [3090, 12600, 13e-4],
      [3480, 13300, 15e-4],
      [3780, 14500, 16e-4],
      [4110, 15700, 17e-4],
      [4440, 16800, 18e-4],
      [4770, 18300, 19e-4],
      [5600, 19e3, 2e-3],
      [6365, 19500, 21e-4]
    ]
  },
  quillstack: {
    beats: [
      [0, "tool", "Web search", "quillstack annual billing discount"],
      [360, "out", "The pricing page and a billing FAQ both cover yearly plans"],
      [1470, "res", "5 results"],
      [1470, "tool", "Fetch page", "quillstack.dev/pricing"],
      [1890, "out", "Annual billing saves 20 percent and the trial runs for 14 days"],
      [2745, "err", "The page returned 503 Service Unavailable", 2e3],
      [4745, "retry"],
      [4745, "tool", "Fetch page", "quillstack.dev/pricing"],
      [5190, "out", "Annual billing saves 20 percent and the trial runs for 14 days"],
      [6480, "res", "Read 1,980 words"],
      [6480, "tool", "Write findings"],
      [6840, "out", "Quillstack leads with a 20 percent yearly saving, and we never show ours"],
      [7925, "done", "Quillstack leads with a 20 percent yearly saving, and we never show ours."]
    ],
    usage: [
      [420, 834, 3e-4],
      [780, 1700, 6e-4],
      [1170, 2500, 1e-3],
      [1500, 3400, 13e-4],
      [1920, 6300, 28e-4],
      [2340, 7500, 33e-4],
      [2370, 9500, 4e-3],
      [2760, 1e4, 43e-4],
      [2790, 13200, 52e-4],
      [5190, 13600, 54e-4],
      [5220, 16400, 61e-4],
      [5610, 17200, 64e-4],
      [5640, 19600, 71e-4],
      [6030, 2e4, 73e-4],
      [6060, 22800, 81e-4],
      [6480, 23800, 87e-4],
      [6510, 27e3, 99e-4],
      [7260, 27700, 0.0106],
      [7650, 28400, 0.0114],
      [7925, 28900, 0.0122]
    ]
  },
  driftboard: {
    beats: [
      [0, "tool", "Web search", "driftboard business plan sso"],
      [364, "out", "Found the pricing page and an add-ons comparison table"],
      [1440, "res", "7 results"],
      [1440, "tool", "Fetch page", "driftboard.app/pricing"],
      [1950, "out", "Business is $18 per seat, and SSO is a $4 add-on per seat"],
      [3540, "res", "Read 2,710 words"],
      [3540, "tool", "Read file", "docs/pricing.md"],
      [3900, "out", "We include SSO only on Enterprise, which has no public price"],
      [4950, "res", "Read 212 lines"],
      [4950, "tool", "Write findings"],
      [5370, "out", "Driftboard sells SSO as a $4 add-on, while ours needs a sales call"],
      [6645, "done", "Driftboard sells SSO as a $4 add-on, while ours needs a sales call."]
    ],
    usage: [
      [390, 961, 4e-4],
      [750, 1600, 7e-4],
      [1110, 2e3, 1e-3],
      [1140, 2500, 12e-4],
      [1470, 3300, 16e-4],
      [1980, 6600, 3e-3],
      [2490, 7100, 33e-4],
      [2520, 1e4, 48e-4],
      [3030, 11400, 53e-4],
      [3060, 13600, 62e-4],
      [3570, 17e3, 78e-4],
      [3930, 18100, 83e-4],
      [4290, 19400, 89e-4],
      [4650, 20800, 96e-4],
      [4980, 22300, 0.0103],
      [5430, 22900, 0.0107],
      [5850, 23500, 0.011],
      [6270, 24300, 0.0116],
      [6645, 24700, 0.0121]
    ]
  }
}, Fs = [
  "We charge more than Notewise and Quillstack for a smaller package, and our free plan is the tightest of the five. ",
  `Three changes would close the gap:
`,
  `- Cut Team to $10 per seat on yearly billing to match Notewise.
`,
  `- Raise the free plan from 3 to 5 members, as Paperlane does.
`,
  "- Show the yearly saving on the page and sell SSO as a paid add-on."
];
function Ps(e, t) {
  const s = e.title.toLowerCase(), a = t % 3 * 180;
  return {
    beats: [
      [0, "tool", "Web search", s],
      [380, "out", `Found sources on ${s}`],
      [1400 + a, "res", `${4 + t % 4} results`],
      [1400 + a, "tool", "Fetch page", `${s.split(" ")[0]}.com`],
      [1900 + a, "out", `Read the main page about ${s}`],
      [3500 + a, "res", "Read 2,400 words"],
      [3500 + a, "tool", "Write findings"],
      [3900 + a, "out", `Summarised what matters about ${s}`],
      [5300 + a, "done", `Wrote up ${s}.`]
    ],
    usage: [
      [400, 1200, 2e-3],
      [1900 + a, 6400, 9e-3],
      [3900 + a, 12800, 0.018],
      [5300 + a, 16e3, 0.022]
    ]
  };
}
function W(e, t) {
  return new Promise((s, a) => {
    if (t.aborted) return a(t.reason);
    if (e <= 0) return s();
    const o = setTimeout(i, Math.max(0, e));
    function i() {
      t.removeEventListener("abort", u), s();
    }
    function u() {
      clearTimeout(o), a(t.reason);
    }
    t.addEventListener("abort", u, { once: !0 });
  });
}
function Hs() {
  const e = [];
  let t = null, s = !1, a = null;
  return {
    push(o) {
      e.push(o), t?.();
    },
    close(o) {
      s = !0, a = o ?? null, t?.();
    },
    async *drain() {
      for (; ; ) {
        for (; e.length; ) yield e.shift();
        if (s) {
          if (a) throw a;
          return;
        }
        await new Promise((o) => t = o), t = null;
      }
    }
  };
}
async function* zs(e) {
  const { plan: t, signal: s, concurrency: a } = e, o = Hs(), i = performance.now(), u = (p) => W(p - (performance.now() - i), s), l = async (p, g) => {
    const f = Ws[p.id] ?? Ps(p, g), h = p.id;
    o.push({ type: "dispatch", subtaskId: h }), await W(Os, s);
    const _ = performance.now(), x = (b) => W(b - (performance.now() - _), s), N = [
      ...f.beats.map((b) => ({ t: b[0], beat: b })),
      ...f.usage.map(([b, m, y], $) => {
        const [, v, M] = f.usage[$ - 1] ?? [0, 0, 0];
        return { t: b, usage: { tokens: m - v, cost: y - M } };
      })
    ].sort((b, m) => b.t - m.t || ("usage" in b ? 1 : 0) - ("usage" in m ? 1 : 0));
    for (const b of N) {
      if (await x(b.t), "usage" in b) {
        o.push({ type: "usage", subtaskId: h, ...b.usage });
        continue;
      }
      const m = b.beat;
      m[1] === "tool" ? o.push({ type: "tool", subtaskId: h, tool: m[2], target: m[3] }) : m[1] === "out" ? o.push({ type: "output", subtaskId: h, delta: m[2], newLine: !0 }) : m[1] === "res" ? o.push({ type: "toolResult", subtaskId: h, detail: m[2] }) : m[1] === "err" ? o.push({ type: "error", subtaskId: h, message: m[2], retryInMs: m[3] }) : m[1] === "retry" ? o.push({ type: "retry", subtaskId: h }) : o.push({ type: "result", subtaskId: h, text: m[2] });
    }
  };
  (async () => {
    for (const [v, M] of t.entries())
      await u(510 + v * 240), o.push({ type: "plan", subtask: M });
    await u(510 + Math.max(0, t.length - 1) * 240 + 330), o.push({ type: "usage", tokens: 6100, cost: 0.034 });
    const p = t.map((v, M) => [v, M]);
    let g = 0, f = t.length, h = -1 / 0, _ = !1, x, N;
    const b = new Promise((v, M) => {
      x = v, N = M;
    });
    b.catch(() => {
    });
    const m = () => Math.max(1, a()), y = () => {
      const v = p.shift();
      v && (g++, h = performance.now(), l(...v).then(() => {
        g--, f--, f ? $() : x();
      }, N));
    }, $ = async () => {
      if (!_) {
        _ = !0;
        try {
          for (; p.length && g < m(); ) {
            const v = h + 120 - performance.now();
            v > 0 && await W(v, s), g < m() && y();
          }
        } catch (v) {
          N(v);
        } finally {
          _ = !1;
        }
      }
    };
    for ($(); f; )
      await Promise.race([b, W(100, s)]), $();
    await b, await W(600, s), o.push({ type: "usage", tokens: 9300, cost: 0.051 });
    for (const [v, M] of Fs.entries())
      v && await W(115, s), o.push({ type: "summary", delta: M });
    await W(110, s), o.push({ type: "done" });
  })().then(
    () => o.close(),
    (p) => o.close(s.aborted ? void 0 : p)
  ), yield* o.drain();
}
const T = 8, se = 18;
function qs(e, t, s, a) {
  if (!a.length) return null;
  const o = e.getBoundingClientRect(), i = (y) => {
    const $ = y.getBoundingClientRect();
    return { left: $.left - o.left, top: $.top - o.top, right: $.right - o.left, bottom: $.bottom - o.top, width: $.width };
  }, u = i(t), l = Math.floor(u.left + u.width / 2) + 0.5, c = u.bottom + 6, p = i(s).top - 6, g = a.map(i);
  if (!(getComputedStyle(e).getPropertyValue("--ao-layout").trim() === "wide"))
    return {
      width: o.width,
      height: o.height,
      trunk: `M${l} ${c}V${p}`,
      lanes: g.map((y) => {
        const $ = y.top + 21.5;
        return {
          top: `M${l} ${$}H${y.left}`,
          bottom: null,
          ports: [[y.left + 0.5, $]],
          down: `M${l} ${c}V${$}H${y.left}`,
          up: `M${y.left} ${$}H${l}V${p}`
        };
      })
    };
  const h = Math.min(...g.map((y) => y.top)) - 19.5, _ = Math.max(...g.map((y) => y.bottom)) + 20.5, x = g.map((y) => Math.floor(y.left + y.width / 2) + 0.5), N = x[x.length - 1], b = `M${l} ${c}V${h - T}Q${l} ${h} ${l + T} ${h}`, m = `H${l + T}Q${l} ${_} ${l} ${_ + T}V${p}`;
  return {
    width: o.width,
    height: o.height,
    trunk: `${b}H${N - T}M${N - T} ${_}${m}`,
    lanes: g.map((y, $) => {
      const v = x[$], M = $ === x.length - 1, E = M ? `H${v - T}Q${v} ${h} ${v} ${h + T}V${y.top}` : `H${v}V${y.top}`, P = M ? `V${_ - T}Q${v} ${_} ${v - T} ${_}` : `V${_}`;
      return {
        top: M ? `M${v - T} ${h}Q${v} ${h} ${v} ${h + T}V${y.top}` : `M${v} ${h}V${y.top}`,
        bottom: `M${v} ${y.bottom}${P}`,
        ports: [
          [v, y.top + 0.5],
          [v, y.bottom - 0.5]
        ],
        down: `${b}${E}`,
        up: `M${v} ${y.bottom}${P}${m}`
      };
    })
  };
}
function Gs({
  mark: e,
  summary: t,
  lanes: s,
  colors: a,
  on: o,
  handle: i,
  reduced: u
}) {
  const l = w(null), [c, p] = A(null), g = w(null), f = w("");
  return S(() => {
    const h = l.current?.parentElement;
    if (!h) return;
    const _ = () => {
      const N = (s.current ?? []).filter((y) => !!y);
      if (!e.current || !t.current) return;
      const b = qs(h, e.current, t.current, N), m = JSON.stringify(b);
      m !== f.current && (f.current = m, g.current = b, p(b));
    };
    _();
    const x = new ResizeObserver(_);
    x.observe(h);
    for (const N of s.current ?? []) N && x.observe(N);
    return e.current && x.observe(e.current), t.current && x.observe(t.current), () => x.disconnect();
  }, [e, t, s, a.length]), S(() => {
    i.current = {
      pulse(h, _) {
        const x = g.current, N = l.current;
        if (u || !x || !N || !x.lanes[h]) return;
        const b = document.createElementNS("http://www.w3.org/2000/svg", "path");
        b.setAttribute("d", _ === "down" ? x.lanes[h].down : x.lanes[h].up), b.setAttribute("class", r.pulse), N.appendChild(b);
        const m = b.getTotalLength();
        b.style.stroke = a[h], b.style.strokeDasharray = `${se}, ${m + se}`, b.style.strokeDashoffset = String(se);
        const y = b.animate([{ strokeDashoffset: se }, { strokeDashoffset: -m }], {
          duration: Xe,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards"
        }), $ = () => b.remove();
        y.onfinish = $, y.oncancel = $;
      }
    };
  }), /* @__PURE__ */ n(
    "svg",
    {
      ref: l,
      className: r.wires,
      width: c?.width ?? 0,
      height: c?.height ?? 0,
      viewBox: c ? `0 0 ${c.width} ${c.height}` : void 0,
      "aria-hidden": "true",
      "data-ao-wires": "",
      children: c && /* @__PURE__ */ d(R, { children: [
        /* @__PURE__ */ n("path", { d: c.trunk, className: r.trunk }),
        c.lanes.map((h, _) => /* @__PURE__ */ d("g", { style: { "--wire": a[_] }, children: [
          /* @__PURE__ */ n("path", { d: h.top, className: r.branch, "data-on": o[_]?.top || void 0 }),
          h.bottom && /* @__PURE__ */ n("path", { d: h.bottom, className: r.branch, "data-on": o[_]?.bottom || void 0 })
        ] }, _)),
        c.lanes.map((h, _) => /* @__PURE__ */ n("g", { style: { "--wire": a[_] }, children: h.ports.map(([x, N], b) => /* @__PURE__ */ n("circle", { cx: x, cy: N, r: 3.5, className: r.port, "data-on": (b === 0 ? o[_]?.top : o[_]?.bottom) || void 0 }, b)) }, _))
      ] })
    }
  );
}
const Vs = 4, ve = (e) => `var(--ao-series-${e % Vs + 1})`;
function ye({ status: e, tool: t, children: s }) {
  return /* @__PURE__ */ d(R, { children: [
    /* @__PURE__ */ n("span", { className: r.activityIcon, children: e.glyph === "tool" ? /* @__PURE__ */ n(He, { tool: t ?? "" }) : /* @__PURE__ */ n(ae, { kind: e.glyph }) }),
    s ?? (e.shimmer ? /* @__PURE__ */ n(Ze, { children: e.text }) : /* @__PURE__ */ n("span", { children: e.text }))
  ] });
}
function Qs(e, t) {
  switch (e.status) {
    case "idle":
      return { glyph: "idle", text: "Ready" };
    case "planning":
      return { glyph: "spin", text: "Planning", shimmer: !0 };
    case "running": {
      const s = e.lanes.filter(Qe).length, a = e.lanes.filter((o) => Ke(e, o, t) !== null).length;
      return { glyph: "spin", text: a ? `${s} working, ${a} queued` : `${s} working` };
    }
    case "merging":
      return { glyph: "spin", text: "Merging results" };
    case "summarizing":
      return { glyph: "spin", text: "Writing summary", shimmer: !0 };
    case "done":
      return { glyph: "done", text: "Done" };
    case "stopped":
      return { glyph: "stop", text: "Stopped" };
  }
}
function Us(e, t) {
  const s = e.dispatching ? e.plan.length : t, a = e.lanes.filter((o) => o.phase === "done").length;
  return e.status === "summarizing" ? { glyph: "spin", text: `Merging ${a} results` } : e.status === "done" ? { glyph: "done", text: `Merged ${a} results` } : e.status === "stopped" ? { glyph: "stop", text: `${a} of ${s} returned` } : e.dispatching ? { glyph: "idle", text: `${a} of ${s} returned` } : { glyph: "idle", text: `Waits for ${s} results` };
}
function Ks(e, t) {
  const s = e.tool;
  switch (e.phase) {
    case "waiting":
      return { key: "waiting", glyph: "idle", text: "Waiting for the plan", label: "Waiting for the plan" };
    case "planned":
      return t !== null ? { key: "queued", glyph: "queued", text: `Queued, ${Tt(t)} in line`, label: "Queued" } : { key: "planned", glyph: "idle", text: "Planned", label: "Planned" };
    case "starting":
      return { key: "starting", glyph: "spin", text: "Starting", shimmer: !0, label: "Starting" };
    case "working": {
      if (!s) return { key: "starting", glyph: "spin", text: "Starting", shimmer: !0, label: "Working" };
      const a = s.attempt > 1 ? `${s.name}, attempt ${s.attempt}` : s.name, o = s.target ? `${a} · ${s.target}` : a;
      return { key: `tool:${e.toolCalls}`, glyph: "tool", text: o, shimmer: !0, label: "Working" };
    }
    case "error":
      return { key: "error", glyph: "error", tone: "danger", text: "Failed", label: e.error?.retryAt != null ? "Failed, retrying" : "Failed" };
    case "done": {
      const a = e.toolCalls;
      return { key: "done", glyph: "done", tone: "success", text: `Returned after ${a} tool ${a === 1 ? "call" : "calls"}`, label: "Returned" };
    }
    case "failed":
      return { key: "failed", glyph: "error", tone: "danger", text: "Gave up", label: "Gave up" };
    case "stopped":
      return { key: "stopped", glyph: "stop", text: e.dispatchedAt === null ? "Not started" : "Stopped", label: "Stopped" };
  }
}
function js(e) {
  const t = (a) => /* @__PURE__ */ n("span", { className: r.clip, children: a });
  if (!e.subtask) return { key: "empty", tone: "muted", node: t(" ") };
  if ((e.phase === "error" || e.phase === "failed") && e.error) return { key: `error:${e.error.message}`, tone: "danger", node: t(e.error.message) };
  if (e.phase === "done" && e.result !== null) return { key: "result", node: /* @__PURE__ */ n(De, { text: e.result, streaming: !1, settled: !0 }) };
  if (e.line) {
    const a = e.phase === "working" || e.phase === "starting";
    return { key: `line:${e.line.key}`, node: /* @__PURE__ */ n(De, { text: e.line.text, streaming: a, settled: !a }) };
  }
  const s = e.subtask.instruction ?? e.subtask.title;
  return { key: `brief:${s}`, tone: "muted", node: t(s) };
}
function Zs({ row: e }) {
  switch (e.kind) {
    case "tool":
      return /* @__PURE__ */ d("li", { className: r.logRow, "data-tone": e.failed ? "danger" : void 0, children: [
        /* @__PURE__ */ n("span", { className: r.logIcon, children: e.failed ? /* @__PURE__ */ n(ae, { kind: "error" }) : /* @__PURE__ */ n(He, { tool: e.tool }) }),
        /* @__PURE__ */ d("span", { className: r.logMain, children: [
          /* @__PURE__ */ d("span", { className: r.logTitle, children: [
            e.failed ? `${e.tool} failed` : e.tool,
            e.target && /* @__PURE__ */ d("span", { className: r.logTarget, children: [
              " ",
              e.target
            ] })
          ] }),
          e.detail && /* @__PURE__ */ n("span", { className: r.logDetail, children: e.detail })
        ] }),
        /* @__PURE__ */ n(xe, { from: e.start, to: e.end, className: `${r.tabular} ${r.logTime}` })
      ] });
    case "retry":
      return /* @__PURE__ */ d("li", { className: r.logRow, children: [
        /* @__PURE__ */ n("span", { className: r.logIcon, children: /* @__PURE__ */ n(Pe, {}) }),
        /* @__PURE__ */ d("span", { className: r.logMain, children: [
          /* @__PURE__ */ n("span", { className: r.logTitle, children: "Retried" }),
          /* @__PURE__ */ d("span", { className: r.logDetail, children: [
            "Attempt ",
            e.attempt
          ] })
        ] })
      ] });
    case "result":
      return /* @__PURE__ */ d("li", { className: r.logRow, "data-tone": "success", children: [
        /* @__PURE__ */ n("span", { className: r.logIcon, children: /* @__PURE__ */ n(ae, { kind: "done" }) }),
        /* @__PURE__ */ d("span", { className: r.logMain, children: [
          /* @__PURE__ */ n("span", { className: r.logTitle, children: "Returned to the lead" }),
          /* @__PURE__ */ n("span", { className: r.logDetail, children: e.text })
        ] })
      ] });
    case "fail":
      return /* @__PURE__ */ d("li", { className: r.logRow, "data-tone": "danger", children: [
        /* @__PURE__ */ n("span", { className: r.logIcon, children: /* @__PURE__ */ n(ae, { kind: "error" }) }),
        /* @__PURE__ */ d("span", { className: r.logMain, children: [
          /* @__PURE__ */ n("span", { className: r.logTitle, children: "Gave up" }),
          /* @__PURE__ */ n("span", { className: r.logDetail, children: e.message })
        ] })
      ] });
  }
}
function Xs({
  lane: e,
  index: t,
  place: s,
  open: a,
  onToggle: o,
  laneRef: i
}) {
  const u = Fe(), l = Ks(e, s), c = js(e), p = e.subtask?.title ?? "Unassigned", g = e.dispatchedAt !== null;
  return /* @__PURE__ */ d("div", { ref: i, className: r.lane, "data-phase": s !== null ? "queued" : e.phase, style: { "--lane": ve(t) }, children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: r.laneButton,
        "aria-expanded": a,
        "aria-controls": u,
        "aria-label": `${p}, ${e.worker.name}. ${l.label}. ${a ? "Hide" : "Show"} transcript`,
        onClick: o,
        children: [
          /* @__PURE__ */ d("span", { className: r.laneHead, children: [
            /* @__PURE__ */ n("span", { className: r.laneMark, "aria-hidden": "true", children: e.worker.mark }),
            /* @__PURE__ */ n("span", { className: r.laneModel, children: e.worker.name }),
            /* @__PURE__ */ n("span", { className: r.laneTime, "data-hidden": !g || void 0, children: /* @__PURE__ */ n(xe, { from: e.dispatchedAt, to: e.endedAt, className: r.tabular }) })
          ] }),
          /* @__PURE__ */ n("span", { className: r.laneTitle, "data-muted": !e.subtask || void 0, children: /* @__PURE__ */ n(F, { id: p, className: r.laneTitleText, children: p }) }),
          /* @__PURE__ */ n(F, { id: l.key, className: r.activity, attrs: { "data-tone": l.tone }, children: /* @__PURE__ */ n(ye, { status: l, tool: e.tool?.name, children: /* @__PURE__ */ n("span", { className: r.activityLabel, children: l.key === "error" && e.error?.retryAt != null ? /* @__PURE__ */ d(R, { children: [
            "Failed, retrying in ",
            /* @__PURE__ */ n(vs, { at: e.error.retryAt, className: r.tabular })
          ] }) : l.shimmer ? /* @__PURE__ */ n(Ze, { children: l.text }) : l.text }) }) }),
          /* @__PURE__ */ n(F, { id: c.key, className: r.output, attrs: { "data-tone": c.tone }, children: c.node }),
          /* @__PURE__ */ d("span", { className: r.laneFoot, children: [
            /* @__PURE__ */ d("span", { className: r.laneMetrics, "data-hidden": !g || void 0, children: [
              /* @__PURE__ */ d("span", { children: [
                /* @__PURE__ */ n(Be, { value: e.tokens, format: je, className: r.tabular }),
                " tokens"
              ] }),
              /* @__PURE__ */ n("span", { className: r.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ n(Be, { value: e.cost, format: Ct, className: r.tabular })
            ] }),
            /* @__PURE__ */ n(ft, { className: r.chevron })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ n(le, { open: a, id: u, className: r.collapse, children: /* @__PURE__ */ n("div", { className: r.transcript, children: e.subtask ? e.log.length ? /* @__PURE__ */ n("ol", { className: r.log, children: e.log.map((f, h) => /* @__PURE__ */ n(Zs, { row: f }, h)) }) : /* @__PURE__ */ n("p", { className: r.logEmpty, children: "No tool calls yet." }) : /* @__PURE__ */ n("p", { className: r.logEmpty, children: "This lane has no subtask yet." }) }) })
  ] });
}
function Ys({ text: e }) {
  const t = _e(() => {
    const l = e.split(`
`).filter((p) => p.trim()), c = [];
    for (const p of l) {
      const g = p.startsWith("- ");
      c.push({ list: g, chunks: ke(g ? p.slice(2) : p) });
    }
    return c;
  }, [e]), s = t.reduce((l, c) => l + c.chunks.length, 0);
  let o = we(s, !0);
  const i = t.map((l) => {
    const c = Math.max(0, Math.min(l.chunks.length, o));
    return o -= c, { ...l, chunks: l.chunks.slice(0, c) };
  }), u = [];
  for (let l = 0; l < i.length; l++) {
    const c = i[l];
    if (!c.chunks.length) continue;
    if (!c.list) {
      u.push(
        /* @__PURE__ */ n("p", { children: c.chunks.map((f, h) => /* @__PURE__ */ n("span", { className: r.chunk, children: f }, h)) }, l)
      );
      continue;
    }
    const p = [];
    let g = l;
    for (; g < i.length && i[g].list; g++)
      i[g].chunks.length && p.push(
        /* @__PURE__ */ n("li", { children: i[g].chunks.map((f, h) => /* @__PURE__ */ n("span", { className: r.chunk, children: f }, h)) }, g)
      );
    u.push(/* @__PURE__ */ n("ul", { children: p }, l)), l = g - 1;
  }
  return /* @__PURE__ */ n("div", { className: r.summaryText, children: u });
}
const We = (e) => e.plan.map((t) => ({ subtask: t, lane: e.lanes.findIndex((s) => s.subtask?.id === t.id) }));
function Js({ subtask: e, lane: t, open: s }) {
  return /* @__PURE__ */ n(le, { open: s, appear: !0, unmountClosed: !0, as: "li", className: r.planItem, children: /* @__PURE__ */ d("span", { className: r.planInner, children: [
    /* @__PURE__ */ n("span", { className: r.planDot, "aria-hidden": "true", style: { "--lane": ve(Math.max(0, t)) } }),
    /* @__PURE__ */ n("span", { className: r.planText, children: /* @__PURE__ */ n(xs, { text: e.instruction ?? e.title, streaming: !0 }) })
  ] }) });
}
const ea = (e) => e.split(`
`).map((t) => t.trim()).filter(Boolean).join(`
`);
function sa({
  goal: e = Ls,
  plan: t = Es,
  workers: s = Bs,
  lead: a = Ds,
  run: o,
  concurrency: i,
  defaultConcurrency: u,
  onConcurrencyChange: l,
  autoStart: c = !0,
  onComplete: p,
  className: g
}) {
  const f = Nt(), h = Math.max(1, Math.min(4, s.length)), [_, x] = A(() => Math.min(h, Math.max(1, u ?? h))), N = Math.min(h, Math.max(1, i ?? _)), b = w(N);
  b.current = N;
  const [m, y] = A(() => Ge(s)), $ = w(m), [v, M] = A(() => s.map(() => !1)), [E, P] = A(null), U = w(null), K = w(null), H = w(null), j = w([]), G = w(null), Z = w(null), $e = w(!1), ue = w({ goal: e, plan: t, workers: s, run: o, onComplete: p });
  ue.current = { goal: e, plan: t, workers: s, run: o, onComplete: p };
  const de = (k) => {
    $.current = At($.current, k), y($.current);
  }, Ne = (k) => $.current.lanes.findIndex((I) => I.subtask?.id === k), Ye = (k) => {
    de({ type: "event", at: performance.now(), event: k }), k.type === "dispatch" && G.current?.pulse(Ne(k.subtaskId), "down"), k.type === "result" && G.current?.pulse(Ne(k.subtaskId), "up"), k.type === "done" && ue.current.onComplete?.(Lt($.current));
  }, he = async () => {
    Z.current?.abort();
    const k = new AbortController();
    Z.current = k, $e.current = !0;
    const { goal: I, plan: C, workers: L, run: Y } = ue.current, pe = $.current;
    P(pe.plan.length ? { run: pe.run, rows: We(pe) } : null), de({ type: "start", at: performance.now(), simulated: !Y, workers: L });
    try {
      const me = (Y ?? zs)({ goal: I, plan: C, workers: L, concurrency: () => b.current, signal: k.signal });
      for await (const lt of me) {
        if (k.signal.aborted) break;
        Ye(lt);
      }
    } catch (me) {
      k.signal.aborted || console.error(me);
    }
  }, Je = () => {
    Z.current?.abort(), de({ type: "stop", at: performance.now() });
  };
  re(() => () => Z.current?.abort(), []);
  const Me = w(f);
  Me.current = f, re(() => {
    const k = U.current;
    if (!k || !c) return;
    const I = new IntersectionObserver((C) => {
      C.some((L) => L.isIntersecting) && (I.disconnect(), !$e.current && !Me.current && !matchMedia("(prefers-reduced-motion: reduce)").matches && he());
    });
    return I.observe(k), () => I.disconnect();
  }, [c]), S(() => {
    M((k) => k.length === s.length ? k : s.map((I, C) => k[C] ?? !1));
  }, [s.length]);
  const et = (k) => {
    i === void 0 && x(k), l?.(k);
  }, tt = m.status === "planning" || m.status === "running" || m.status === "merging" || m.status === "summarizing", nt = m.status === "done" || m.status === "stopped", Ie = Qs(m, N), Se = Us(m, t.length), [O, st] = A(null);
  m.status === "done" && O?.run !== m.run && st({ ...ce(m), run: m.run, speed: Ue(m), summary: ea(m.summary) });
  const at = s.map((k, I) => ve(I)), rt = m.lanes.map((k) => ({ top: k.reached, bottom: k.phase === "done" })), ot = We(m), X = m.summary ? "summary" : m.status === "stopped" ? "stopped" : "hint";
  return /* @__PURE__ */ n(ze.Provider, { value: f, children: /* @__PURE__ */ d(
    "div",
    {
      ref: U,
      className: `${r.root}${g ? ` ${g}` : ""}`,
      "data-lanes": s.length,
      "data-stack": s.length > 4 || void 0,
      "data-ao-root": "",
      children: [
        /* @__PURE__ */ d("header", { className: r.header, children: [
          /* @__PURE__ */ n("h3", { className: r.goal, children: e }),
          /* @__PURE__ */ d("div", { className: r.toolbar, children: [
            /* @__PURE__ */ d("div", { className: r.limit, children: [
              /* @__PURE__ */ n("span", { className: r.limitLabel, "aria-hidden": "true", children: "Concurrency" }),
              /* @__PURE__ */ n(
                Rs,
                {
                  label: "Concurrency limit",
                  options: Array.from({ length: h }, (k, I) => ({ value: I + 1, label: String(I + 1) })),
                  value: N,
                  onChange: et
                }
              )
            ] }),
            tt ? /* @__PURE__ */ n(fe, { id: "stop", variant: "secondary", icon: /* @__PURE__ */ n(gt, {}), label: "Stop", onClick: Je }) : nt ? /* @__PURE__ */ n(fe, { id: "again", variant: "primary", icon: /* @__PURE__ */ n(Pe, {}), label: "Run again", onClick: () => {
              he();
            } }) : /* @__PURE__ */ n(fe, { id: "run", variant: "primary", icon: /* @__PURE__ */ n(mt, {}), label: "Run", onClick: () => {
              he();
            } })
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: r.flow, children: [
          /* @__PURE__ */ d("section", { className: r.node, "aria-label": "Lead agent", children: [
            /* @__PURE__ */ d("div", { className: r.nodeRow, children: [
              /* @__PURE__ */ n("span", { ref: K, className: r.nodeMark, "aria-hidden": "true", children: a.mark }),
              /* @__PURE__ */ d("span", { className: r.nodeName, children: [
                a.name,
                /* @__PURE__ */ n("span", { className: r.nodeRole, children: "Lead" })
              ] }),
              /* @__PURE__ */ d("span", { className: r.nodeStatus, children: [
                /* @__PURE__ */ n(F, { id: Ie.text, className: r.statusInner, children: /* @__PURE__ */ n(ye, { status: Ie }) }),
                m.startedAt !== null && /* @__PURE__ */ n(xe, { from: m.startedAt, to: m.endedAt, className: `${r.tabular} ${r.nodeTime}` })
              ] })
            ] }),
            /* @__PURE__ */ d("div", { className: r.nodeBody, children: [
              /* @__PURE__ */ n(le, { open: m.status === "idle", unmountClosed: !0, as: "p", className: r.hint, children: /* @__PURE__ */ d("span", { className: r.hintInner, children: [
                "Writes a plan, then splits it across ",
                s.length,
                " subagents."
              ] }) }),
              /* @__PURE__ */ n("ol", { className: r.plan, "aria-label": "Plan", children: [
                ...E && E.run !== m.run ? E.rows.map((k) => ({ ...k, run: E.run, open: !1 })) : [],
                ...ot.map((k) => ({ ...k, run: m.run, open: !0 }))
              ].map(({ subtask: k, lane: I, run: C, open: L }) => /* @__PURE__ */ n(Js, { subtask: k, lane: I, open: L }, `${C}:${k.id}`)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: r.lanes, style: { "--count": s.length }, children: m.lanes.map((k, I) => /* @__PURE__ */ n(
            Xs,
            {
              lane: k,
              index: I,
              place: Ke(m, k, N),
              open: v[I] ?? !1,
              onToggle: () => M((C) => C.map((L, Y) => Y === I ? !L : L)),
              laneRef: (C) => {
                j.current[I] = C;
              }
            },
            k.worker.id
          )) }),
          /* @__PURE__ */ d("section", { ref: H, className: r.node, "aria-label": "Summary", children: [
            /* @__PURE__ */ d("div", { className: r.nodeRow, children: [
              /* @__PURE__ */ n("span", { className: r.nodeMark, "aria-hidden": "true", children: a.mark }),
              /* @__PURE__ */ n("span", { className: r.nodeName, children: "Summary" }),
              /* @__PURE__ */ n("span", { className: r.nodeStatus, children: /* @__PURE__ */ n(F, { id: Se.text, className: r.statusInner, children: /* @__PURE__ */ n(ye, { status: Se }) }) })
            ] }),
            /* @__PURE__ */ d("div", { className: r.nodeBody, children: [
              /* @__PURE__ */ n(F, { id: X, as: "div", className: X === "summary" ? r.summaryBox : r.hint, children: X === "summary" ? /* @__PURE__ */ n(Ys, { text: m.summary }) : X === "stopped" ? "Stopped before the lead could merge the results." : "The lead merges what the subagents return here." }),
              O && /* @__PURE__ */ n(le, { open: m.status === "done", appear: !0, unmountClosed: !0, delay: 40, className: r.totalsWrap, children: /* @__PURE__ */ d("div", { className: r.totals, children: [
                /* @__PURE__ */ d("dl", { className: r.stats, children: [
                  /* @__PURE__ */ d("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Tokens" }),
                    /* @__PURE__ */ n("dd", { className: r.tabular, children: je(O.tokens) })
                  ] }),
                  /* @__PURE__ */ d("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Cost" }),
                    /* @__PURE__ */ n("dd", { className: r.tabular, children: Rt(O.cost) })
                  ] }),
                  /* @__PURE__ */ d("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Wall time" }),
                    /* @__PURE__ */ n("dd", { className: r.tabular, children: oe(O.wallMs) })
                  ] }),
                  /* @__PURE__ */ d("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "In sequence" }),
                    /* @__PURE__ */ n("dd", { className: r.tabular, children: oe(O.sequentialMs) })
                  ] })
                ] }),
                /* @__PURE__ */ d("div", { className: r.speedRow, children: [
                  /* @__PURE__ */ d("span", { className: r.speed, children: [
                    /* @__PURE__ */ n(bt, {}),
                    O.speed
                  ] }),
                  /* @__PURE__ */ n(Ms, { text: O.summary })
                ] })
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ n(Gs, { mark: K, summary: H, lanes: j, colors: at, on: rt, handle: G, reduced: f })
        ] }),
        /* @__PURE__ */ n("p", { className: r.srOnly, role: "status", "aria-live": "polite", "data-ao-live": "", children: m.announcement })
      ]
    }
  ) });
}
export {
  sa as AgentOrchestrator,
  Es as samplePlan,
  zs as simulateOrchestration
};
