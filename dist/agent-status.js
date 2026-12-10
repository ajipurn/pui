import "./agent-status.css";
import { jsx as n, jsxs as u, Fragment as Me } from "react/jsx-runtime";
import { useRef as k, useId as Be, useState as O, useEffect as L, useCallback as ke, createElement as Le, useLayoutEffect as Z } from "react";
const Xe = "_button_1lpdi_2", Ye = "_primary_1lpdi_30", Ze = "_secondary_1lpdi_36", Je = "_ghost_1lpdi_42", Qe = "_label_1lpdi_92", ne = {
  button: Xe,
  primary: Ye,
  secondary: Ze,
  ghost: Je,
  label: Qe,
  "label-in": "_label-in_1lpdi_1"
};
function ie({ variant: e, labelKey: t, className: s, children: a, ref: r, ...c }) {
  const _ = k(t);
  return /* @__PURE__ */ n("button", { ref: r, type: "button", className: [ne.button, ne[e], s].filter(Boolean).join(" "), ...c, children: /* @__PURE__ */ n("span", { className: ne.label, "data-morph": t !== _.current || void 0, children: a }, t) });
}
function et(e) {
  return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", ...e, children: /* @__PURE__ */ n("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function tt(e) {
  const t = Be();
  return /* @__PURE__ */ u("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", ...e, children: [
    /* @__PURE__ */ n("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: "#3186FF" }),
    /* @__PURE__ */ n("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-0-${t})` }),
    /* @__PURE__ */ n("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-1-${t})` }),
    /* @__PURE__ */ n("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-2-${t})` }),
    /* @__PURE__ */ u("defs", { children: [
      /* @__PURE__ */ u("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-0-${t}`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ u("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-1-${t}`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ u("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-2-${t}`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ n("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const w = ({ children: e, ...t }) => /* @__PURE__ */ n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...t, children: e }), nt = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
  /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ n("circle", { cx: "11.5", cy: "14.5", r: "2.5" }),
  /* @__PURE__ */ n("path", { d: "M13.3 16.3 15 18" })
] }), st = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "m21 21-4.34-4.34" }),
  /* @__PURE__ */ n("circle", { cx: "11", cy: "11", r: "8" })
] }), at = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" }),
  /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ n("path", { d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" })
] }), rt = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ n("path", { d: "M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" }),
  /* @__PURE__ */ n("path", { d: "M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" })
] }), ot = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" }),
  /* @__PURE__ */ n("path", { d: "M6.453 15h11.094" }),
  /* @__PURE__ */ n("path", { d: "M8.5 2h7" })
] }), De = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "m7 11 2-2-2-2" }),
  /* @__PURE__ */ n("path", { d: "M11 13h4" }),
  /* @__PURE__ */ n("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" })
] }), ct = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M13 5h8" }),
  /* @__PURE__ */ n("path", { d: "M13 12h8" }),
  /* @__PURE__ */ n("path", { d: "M13 19h8" }),
  /* @__PURE__ */ n("path", { d: "m3 17 2 2 4-4" }),
  /* @__PURE__ */ n("path", { d: "m3 7 2 2 4-4" })
] }), it = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
  /* @__PURE__ */ n("path", { d: "M2 12h20" })
] }), lt = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M12 5v16" }),
  /* @__PURE__ */ n("path", { d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" })
] }), dt = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M12 3v18" }),
  /* @__PURE__ */ n("path", { d: "m19 8 3 8a5 5 0 0 1-6 0zV7" }),
  /* @__PURE__ */ n("path", { d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" }),
  /* @__PURE__ */ n("path", { d: "m5 8 3 8a5 5 0 0 1-6 0zV7" }),
  /* @__PURE__ */ n("path", { d: "M7 21h10" })
] }), ut = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" }),
  /* @__PURE__ */ n("path", { d: "M2 6h4" }),
  /* @__PURE__ */ n("path", { d: "M2 10h4" }),
  /* @__PURE__ */ n("path", { d: "M2 14h4" }),
  /* @__PURE__ */ n("path", { d: "M2 18h4" }),
  /* @__PURE__ */ n("path", { d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" })
] }), Fe = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ n("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), pt = (e) => /* @__PURE__ */ n(w, { ...e, children: /* @__PURE__ */ n("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), ht = (e) => /* @__PURE__ */ n(w, { ...e, children: /* @__PURE__ */ n("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), le = (e) => /* @__PURE__ */ n(w, { ...e, children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), Ne = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ n("path", { d: "m6 6 12 12" })
] }), Se = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ n("path", { d: "M3 3v5h5" })
] }), mt = (e) => /* @__PURE__ */ u(w, { ...e, children: [
  /* @__PURE__ */ n("path", { d: "M7 7h10v10" }),
  /* @__PURE__ */ n("path", { d: "M7 17 17 7" })
] }), J = (e) => Math.max(0, Math.floor(e / 1e3));
function de(e) {
  const t = J(e);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function ue(e) {
  const t = J(e);
  return t < 60 ? `${t}s` : `${Math.floor(t / 60)}m ${t % 60}s`;
}
function $e(e) {
  const t = J(e), s = (a, r) => `${a} ${r}${a === 1 ? "" : "s"}`;
  return t < 60 ? s(t, "second") : `${s(Math.floor(t / 60), "minute")} ${s(t % 60, "second")}`;
}
function Te(e, t) {
  if (t) return `${J(e)}s`;
  const s = e / 1e3;
  return s < 60 ? `${s.toFixed(1)}s` : ue(e);
}
const Ae = (e) => e?.progress ? ` ${e.progress.value} of ${e.progress.total}` : void 0;
function ft(e, t, s, a) {
  if (s || e === "idle") return { state: "idle", tone: "quiet", text: "Ready", timer: !1, glyph: "mark" };
  switch (e) {
    case "working":
      return { state: e, tone: "live", icon: t?.icon, text: t?.label ?? "Working", count: Ae(t), timer: !0, glyph: "mark" };
    case "paused":
      return { state: e, tone: "quiet", icon: Fe, text: "Paused", timer: !0, glyph: "mark" };
    case "needs-input":
      return { state: e, tone: "plain", icon: t?.icon, text: t?.label ?? "Needs your approval", count: Ae(t), timer: !0, glyph: "mark" };
    case "done":
      return { state: e, tone: "plain", text: `Done in ${ue(a)}${t?.label ? ` · ${t.label}` : ""}`, timer: !1, glyph: "check" };
    case "failed":
      return { state: e, tone: "plain", text: t?.label ?? "Failed", timer: !1, glyph: "cross" };
    case "stopped":
      return { state: e, tone: "quiet", text: `Stopped after ${ue(a)}`, timer: !1, glyph: "stop" };
  }
}
function gt(e, t, s, a) {
  const r = a ? `, ${de(s)} elapsed` : "";
  return `${e}: ${t.text}${t.count ?? ""}${r}`;
}
function _t(e, t, s, a, r) {
  const c = t.state === "done" ? `${e}: done in ${$e(a)}${s?.label ? `, ${s.label}` : ""}` : t.state === "stopped" ? `${e}: stopped after ${$e(a)}` : `${e}: ${t.text}`;
  return r ? `${c}. ${r}` : c;
}
const yt = (e) => e.filter((t) => t.status === "done" || t.status === "skipped").length;
function vt(e, t) {
  const s = e.length, a = yt(e), r = e.findIndex((c) => c.status === "active" || c.status === "waiting" || c.status === "failed");
  return {
    total: s,
    done: a,
    meta: t && r >= 0 ? `Step ${r + 1} of ${s}` : `${a} of ${s} steps`,
    valueText: `${a} of ${s} steps finished`
  };
}
function bt(e, t) {
  return e.status === "done" || e.status === "skipped" || e.status === "failed" ? 1 : e.status === "active" && t?.progress ? t.progress.value / t.progress.total : 0;
}
const pe = (e) => e == null ? void 0 : typeof e == "number" ? e : e.getTime(), wt = 250, xt = /* @__PURE__ */ new Set(["working", "needs-input"]), se = /* @__PURE__ */ new Set(["paused", "failed"]), Mt = /* @__PURE__ */ new Set(["done", "stopped"]);
function kt(e, t, s) {
  const a = pe(t), [r, c] = O(() => Date.now()), o = k({ start: a, held: 0, heldSince: null, endedAt: null, changedAt: 0, status: e }).current;
  if (o.start !== a && Object.assign(o, { start: a, held: 0, heldSince: null, endedAt: null }), o.status !== e) {
    const l = Date.now();
    se.has(o.status) && o.heldSince != null && !se.has(e) && (o.held += l - o.heldSince, o.heldSince = null), se.has(e) && o.heldSince == null && (o.heldSince = l), o.endedAt = Mt.has(e) ? l : null, o.changedAt = l, o.status = e;
  }
  L(() => {
    if (!xt.has(e)) return;
    c(Date.now());
    const l = setInterval(() => c(Date.now()), wt);
    return () => clearInterval(l);
  }, [e]);
  const m = pe(s) ?? o.endedAt ?? o.heldSince ?? Math.max(r, o.changedAt);
  return { runMs: o.start == null ? 0 : Math.max(0, m - o.start - o.held), at: m };
}
const Ie = 1 / 240, ae = 26.5, Ee = 17.4;
class re {
  constructor(t, s, a = 0.3) {
    this.x = t, this.omega = s, this.eps = a, this.target = t;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(t = this.target) {
    this.x = this.target = t, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(t) {
    const s = this.omega * this.omega, a = 2 * this.omega;
    for (let r = Math.min(t, 0.064); r > 1e-9; r -= Ie) {
      const c = Math.min(Ie, r);
      this.v += (-s * (this.x - this.target) - a * this.v) * c, this.x += this.v * c;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class Nt {
  constructor(t) {
    this.frame = t;
  }
  frame;
  raf = 0;
  last = 0;
  get running() {
    return this.raf !== 0;
  }
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = () => {
    const t = performance.now(), s = Math.max(0, (t - this.last) / 1e3);
    this.last = t, this.raf = 0, this.frame(s) && (this.raf = requestAnimationFrame(this.run));
  };
}
const Ce = "(prefers-reduced-motion: reduce)";
function St() {
  const [e, t] = O(() => typeof matchMedia == "function" && matchMedia(Ce).matches);
  return L(() => {
    const s = matchMedia(Ce), a = () => t(s.matches);
    return a(), s.addEventListener("change", a), () => s.removeEventListener("change", a);
  }, []), e;
}
function j(e, t, s) {
  const [a, r] = O(() => [{ id: 0, key: e, value: t, phase: "rest" }]), c = k(t), _ = a[a.length - 1];
  if (_.key !== e) {
    const m = { id: _.id + 1, key: e, value: t, phase: s ? "rest" : "enter" }, l = a.filter((f) => f.phase !== "exit").map((f) => ({ ...f, value: f === _ ? c.current : f.value, phase: "exit" }));
    r(s ? [m] : [...l, m]);
  }
  c.current = t;
  const o = (m) => r((l) => l.filter((f) => f.id !== m));
  return { items: a.map((m) => m === _ && _.key === e ? { ...m, value: t } : m), drop: o };
}
const $t = "_root_n2tmu_1", Tt = "_surface_n2tmu_72", At = "_row_n2tmu_109", It = "_head_n2tmu_113", Et = "_orbSpace_n2tmu_168", Ct = "_orb_n2tmu_168", Ot = "_ring_n2tmu_178", Bt = "_track_n2tmu_187", Lt = "_spinner_n2tmu_193", Dt = "_arc_n2tmu_200", Ft = "_closed_n2tmu_210", Rt = "_glyph_n2tmu_258", Pt = "_stopGlyph_n2tmu_307", Ut = "_dot_n2tmu_314", Wt = "_labelSlot_n2tmu_345", zt = "_labelUnit_n2tmu_365", Ht = "_labelIcon_n2tmu_385", Gt = "_labelText_n2tmu_390", jt = "_shimmer_n2tmu_402", qt = "_count_n2tmu_419", Vt = "_timer_n2tmu_423", Kt = "_actions_n2tmu_443", Xt = "_inlineButton_n2tmu_459", Yt = "_iconButton_n2tmu_467", Zt = "_accentButton_n2tmu_472", Jt = "_body_n2tmu_479", Qt = "_progress_n2tmu_505", en = "_meta_n2tmu_511", tn = "_agentName_n2tmu_523", nn = "_segments_n2tmu_528", sn = "_segment_n2tmu_528", an = "_segmentFill_n2tmu_547", rn = "_steps_n2tmu_566", on = "_step_n2tmu_566", cn = "_stepIcon_n2tmu_586", ln = "_stepText_n2tmu_593", dn = "_stepLabel_n2tmu_601", un = "_stepTime_n2tmu_606", pn = "_empty_n2tmu_641", hn = "_footer_n2tmu_648", mn = "_slot_n2tmu_655", fn = "_open_n2tmu_659", gn = "_openIcon_n2tmu_663", _n = "_ghosts_n2tmu_669", yn = "_ghost_n2tmu_669", vn = "_srOnly_n2tmu_703", i = {
  root: $t,
  surface: Tt,
  row: At,
  head: It,
  orbSpace: Et,
  orb: Ct,
  ring: Ot,
  track: Bt,
  spinner: Lt,
  arc: Dt,
  closed: Ft,
  glyph: Rt,
  stopGlyph: Pt,
  dot: Ut,
  labelSlot: Wt,
  labelUnit: zt,
  labelIcon: Ht,
  labelText: Gt,
  shimmer: jt,
  count: qt,
  timer: Vt,
  actions: Kt,
  inlineButton: Xt,
  iconButton: Yt,
  accentButton: Zt,
  body: Jt,
  progress: Qt,
  meta: en,
  agentName: tn,
  segments: nn,
  segment: sn,
  segmentFill: an,
  steps: rn,
  step: on,
  stepIcon: cn,
  stepText: ln,
  stepLabel: dn,
  stepTime: un,
  empty: pn,
  footer: hn,
  slot: mn,
  open: fn,
  openIcon: gn,
  ghosts: _n,
  ghost: yn,
  srOnly: vn
};
function bn({ glyph: e, mark: t }) {
  switch (e) {
    case "mark":
      return t;
    case "check":
      return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ n(
        "path",
        {
          d: "M5.5 12.5l4.25 4.25L18.5 7.75",
          pathLength: "1",
          strokeDashoffset: "0",
          strokeDasharray: "1 1"
        }
      ) });
    case "cross":
      return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ n(
        "path",
        {
          d: "M7.5 7.5l9 9M16.5 7.5l-9 9",
          pathLength: "1",
          strokeDashoffset: "0",
          strokeDasharray: "1 1"
        }
      ) });
    case "stop":
      return /* @__PURE__ */ n("span", { className: i.stopGlyph });
  }
}
function wn({
  state: e,
  glyph: t,
  mark: s,
  reduced: a
}) {
  const r = j(t, t, a), c = j(
    e === "needs-input" ? "dot" : "none",
    e === "needs-input",
    a
  ), _ = t === "check" || t === "cross";
  return /* @__PURE__ */ u("span", { className: i.orb, "data-state": e, "aria-hidden": "true", children: [
    /* @__PURE__ */ u("svg", { className: i.ring, viewBox: "0 0 24 24", fill: "none", children: [
      /* @__PURE__ */ n("circle", { className: i.track, cx: "12", cy: "12", r: "10.75" }),
      /* @__PURE__ */ n("g", { className: i.spinner, children: /* @__PURE__ */ n(
        "circle",
        {
          className: i.arc,
          cx: "12",
          cy: "12",
          r: "10.75",
          pathLength: "100",
          strokeDasharray: "24 76"
        }
      ) }),
      /* @__PURE__ */ n(
        "circle",
        {
          className: i.closed,
          "data-on": _ || void 0,
          "data-tone": t,
          cx: "12",
          cy: "12",
          r: "10.75",
          pathLength: "1",
          strokeDasharray: "1 1"
        }
      )
    ] }),
    r.items.map((o) => /* @__PURE__ */ n(
      "span",
      {
        className: i.glyph,
        "data-glyph": o.key,
        "data-phase": o.phase,
        onAnimationEnd: (m) => {
          m.target === m.currentTarget && o.phase === "exit" && r.drop(o.id);
        },
        children: /* @__PURE__ */ n(bn, { glyph: o.key, mark: s })
      },
      o.id
    )),
    c.items.filter((o) => o.value).map((o) => /* @__PURE__ */ n(
      "span",
      {
        className: i.dot,
        "data-phase": o.phase,
        onAnimationEnd: (m) => {
          m.target === m.currentTarget && o.phase === "exit" && c.drop(o.id);
        }
      },
      o.id
    ))
  ] });
}
const xn = 1600;
function Mn({ id: e, open: t, name: s, steps: a, activity: r, live: c, working: _, at: o, maxSteps: m, primary: l, secondary: f, onOpenRun: v, compact: g, ref: b }) {
  const T = vt(a, c), A = a.filter((h) => h.status !== "pending").slice(-m), N = k(null);
  N.current || (N.current = new Set(A.map((h) => h.id))), L(() => {
    for (const h of A) N.current.add(h.id);
  });
  const [S, D] = O(!1);
  L(() => {
    if (!S) return;
    const h = setTimeout(() => D(!1), xn);
    return () => clearTimeout(h);
  }, [S]);
  const U = () => {
    v?.(), D(!0);
  };
  return /* @__PURE__ */ u("div", { ref: b, id: e, role: "region", "aria-label": `${s} run details`, className: i.body, "data-open": t, children: [
    a.length > 0 && /* @__PURE__ */ u("div", { className: i.progress, children: [
      /* @__PURE__ */ u("div", { className: i.meta, children: [
        /* @__PURE__ */ n("span", { className: i.agentName, children: s }),
        /* @__PURE__ */ n("span", { children: T.meta })
      ] }),
      /* @__PURE__ */ n(
        "div",
        {
          className: i.segments,
          role: "progressbar",
          "aria-label": "Run progress",
          "aria-valuemin": 0,
          "aria-valuemax": T.total,
          "aria-valuenow": T.done,
          "aria-valuetext": T.valueText,
          children: a.map((h) => /* @__PURE__ */ n("span", { className: i.segment, "data-status": h.status, children: /* @__PURE__ */ n("span", { className: i.segmentFill, style: { transform: `scaleX(${bt(h, r)})` } }) }, h.id))
        }
      )
    ] }),
    A.length > 0 ? /* @__PURE__ */ n("ol", { className: i.steps, children: A.map((h) => {
      const p = h.icon, I = !N.current.has(h.id), x = h.status === "active" || h.status === "waiting", M = pe(h.startedAt), B = h.durationMs != null && !x ? Te(h.durationMs, !1) : x && M != null ? Te(o - M, !0) : "";
      return /* @__PURE__ */ u("li", { className: i.step, "data-status": h.status, "data-new": I || void 0, children: [
        /* @__PURE__ */ n("span", { className: i.stepIcon, children: p && /* @__PURE__ */ n(p, {}) }),
        /* @__PURE__ */ n("span", { className: i.stepText, children: /* @__PURE__ */ u("span", { className: h.status === "active" && _ ? `${i.stepLabel} ${i.shimmer}` : i.stepLabel, children: [
          h.label,
          h.status === "active" && r?.progress && /* @__PURE__ */ n("span", { className: i.count, children: ` ${r.progress.value} of ${r.progress.total}` })
        ] }) }),
        /* @__PURE__ */ n("span", { className: i.stepTime, children: B })
      ] }, h.id);
    }) }) : /* @__PURE__ */ n("p", { className: i.empty, children: "No steps yet." }),
    /* @__PURE__ */ u("div", { className: i.footer, children: [
      [l, f].map(
        (h, p) => h && /* @__PURE__ */ n("span", { className: i.slot, children: /* @__PURE__ */ u(ie, { variant: h.variant, labelKey: h.key, className: h.variant === "primary" ? i.accentButton : void 0, onClick: h.run, children: [
          h.icon,
          h.label
        ] }) }, p ? "secondary" : "primary")
      ),
      v && /* @__PURE__ */ n(ie, { variant: "ghost", labelKey: S ? "opened" : "open", className: g ? `${i.open} ${i.openIcon}` : i.open, "aria-label": g ? S ? "Opened" : "Open run" : void 0, onClick: U, children: S ? /* @__PURE__ */ u(Me, { children: [
        /* @__PURE__ */ n(le, {}),
        !g && "Opened"
      ] }) : /* @__PURE__ */ u(Me, { children: [
        !g && "Open run",
        /* @__PURE__ */ n(mt, {})
      ] }) })
    ] })
  ] });
}
const z = (e, t, s) => ({ ...e, steps: e.steps.map((a, r) => r === t ? { ...a, ...s } : a) });
function Re(e, t, s) {
  return { agent: e, steps: t, ...s({
    activate: (r, c) => (_) => ({
      ...z(_, r, { status: "active", label: t[r].active, startedAt: Date.now(), durationMs: void 0 }),
      status: "working",
      activity: { label: t[r].active, icon: t[r].icon, progress: c },
      stepMs: 0
    }),
    finish: (r) => (c) => z(c, r, { status: "done", label: t[r].done, durationMs: c.stepMs, startedAt: void 0 }),
    tick: (r) => r.activity?.progress ? { ...r, activity: { ...r.activity, progress: { ...r.activity.progress, value: r.activity.progress.value + 1 } } } : r,
    complete: (r) => (c) => ({ ...c, status: "done", activity: { label: r } })
  }) };
}
const C = (...e) => (t) => e.reduce((s, a) => a(s), t), kn = [
  { id: "read", icon: nt, active: "Reading 12 files", done: "Read 12 files" },
  { id: "search", icon: st, active: "Searching for prorateInvoice", done: "Found 4 call sites" },
  { id: "edit", icon: at, active: "Editing src/billing/invoice.ts", done: "Edited src/billing/invoice.ts" },
  { id: "tests-update", icon: rt, active: "Updating 5 test files", done: "Updated 5 test files" },
  { id: "tests", icon: ot, active: "Running tests", done: "Passed 12 of 12 tests" },
  { id: "push", icon: De, active: "Pushing fix/proration-rounding", done: "Pushed fix/proration-rounding" }
], Nn = [300, 300, 250, 300, 235, 300, 250, 300, 300, 235, 300], Sn = Re({ name: "Claude Sonnet 5.5", mark: Le(et, { style: { color: "#D97757" } }) }, kn, ({ activate: e, finish: t, tick: s, complete: a }) => {
  const r = [
    { delay: 0, run: e(0) },
    { delay: 1900, run: C(t(0), e(1)) },
    { delay: 1500, run: C(t(1), e(2)) },
    { delay: 2500, run: C(t(2), e(3)) },
    { delay: 1900, run: C(t(3), e(4, { value: 1, total: 12 })) },
    ...Nn.map((c) => ({ delay: c, run: s })),
    {
      delay: 250,
      run: C(t(4), (c) => ({
        ...z(c, 5, { status: "waiting", label: "Waiting for approval to run git push", startedAt: Date.now() }),
        status: "needs-input",
        activity: { label: "Needs your approval to run git push", icon: De }
      }))
    },
    { delay: 1450, run: C(t(5), a("6 files changed")) }
  ];
  return {
    beats: r,
    gate: {
      at: r.length - 1,
      approve: e(5),
      deny: (c) => ({ ...z(c, 5, { status: "skipped", label: "Skipped git push", startedAt: void 0 }), status: "done", activity: { label: "6 files changed, not pushed" } }),
      approveNotice: "Approved. The push is simulated in this preview.",
      denyNotice: "Denied. Nothing was pushed."
    }
  };
}), Y = [
  { id: "plan", icon: ct, active: "Planning 4 research questions", done: "Planned 4 questions" },
  { id: "search", icon: it, active: "Searching the web", done: "Found 18 results" },
  { id: "read", icon: lt, active: "Reading sources", done: "Read 9 sources" },
  { id: "compare", icon: dt, active: "Comparing pricing across 5 vendors", done: "Compared 5 vendors" },
  { id: "write", icon: ut, active: "Writing the brief", done: "Wrote a 640 word brief" }
], $n = Re({ name: "Gemini 4 Argon", mark: Le(tt) }, Y, ({ activate: e, finish: t, tick: s, complete: a }) => ({
  beats: [
    { delay: 0, run: e(0) },
    { delay: 1400, run: C(t(0), e(1)) },
    { delay: 1900, run: C(t(1), e(2, { value: 1, total: 9 })) },
    ...[366, 397, 334, 337].map((c) => ({ delay: c, run: s })),
    {
      delay: 399,
      run: (c) => ({ ...z(c, 2, { status: "failed", label: "2 sources timed out" }), status: "failed", activity: { label: "Fetch failed · 2 sources timed out" } })
    },
    ...[69, 337, 332, 336].map((c) => ({ delay: c, run: s })),
    { delay: 334, run: C(t(2), e(3)) },
    { delay: 2200, run: C(t(3), e(4)) },
    { delay: 2300, run: C(t(4), a("9 sources cited")) }
  ],
  failure: {
    at: 7,
    retry: (c) => ({
      ...z(c, 2, { status: "active", label: Y[2].active, startedAt: Date.now() - c.stepMs }),
      status: "working",
      activity: { label: Y[2].active, icon: Y[2].icon, progress: { value: 5, total: 9 } }
    }),
    notice: "Retrying the sources that timed out."
  }
})), Tn = { coding: Sn, research: $n }, oe = (e) => ({ status: "idle", steps: e.steps.map((t) => ({ id: t.id, label: t.active, icon: t.icon, status: "pending" })), stepMs: 0 });
function An({ scenarioId: e = "coding", startDelay: t = 900 } = {}) {
  const s = Tn[e], [a, r] = O(() => oe(s)), [c, _] = O(e);
  c !== e && (_(e), r(oe(s)));
  const o = k(a);
  o.current = a;
  const m = k({ next: 0, due: 0 }), l = (p) => {
    o.current = p, r(p);
  }, f = ke(
    (p, I) => {
      const x = m.current;
      clearTimeout(x.id), Object.assign(x, { next: p, due: performance.now() + I, left: void 0, pausedAt: void 0 }), !(p >= s.beats.length) && (x.id = setTimeout(() => {
        const M = s.beats[p], B = M.run({ ...o.current, stepMs: o.current.stepMs + M.delay, notice: void 0 });
        l(B), !(B.status === "needs-input" || B.status === "failed" || B.status === "done") && p + 1 < s.beats.length && f(p + 1, s.beats[p + 1].delay);
      }, I));
    },
    [s]
  ), v = ke(
    (p) => {
      clearTimeout(m.current.id), l(oe(s)), m.current = { next: 0, due: 0 }, m.current.id = setTimeout(() => {
        l({ ...o.current, startedAt: Date.now() }), f(0, 0);
      }, p);
    },
    [s, f]
  );
  L(() => (v(t), () => clearTimeout(m.current.id)), [v, t]);
  const g = () => {
    const p = m.current;
    o.current.status === "working" && (clearTimeout(p.id), p.left = Math.max(0, p.due - performance.now()), p.pausedAt = Date.now(), l({ ...o.current, status: "paused", notice: "Paused. The simulated run waits where it stopped." }));
  }, b = () => {
    const p = m.current;
    if (o.current.status !== "paused") return;
    const I = Date.now() - (p.pausedAt ?? Date.now()), x = o.current.steps.map((M) => M.status === "active" && typeof M.startedAt == "number" ? { ...M, startedAt: M.startedAt + I } : M);
    l({ ...o.current, status: "working", steps: x, notice: "Resumed." }), f(p.next, p.left ?? 0);
  }, T = () => {
    const p = o.current;
    if (p.status !== "working" && p.status !== "paused") return;
    clearTimeout(m.current.id);
    const I = p.steps.map((x) => x.status === "active" ? { ...x, status: "skipped", label: "Stopped by you", startedAt: void 0 } : x);
    l({ ...p, status: "stopped", steps: I, notice: "Run stopped. Nothing else runs in this simulation." });
  }, A = () => {
    o.current.status !== "needs-input" || !s.gate || (l({ ...s.gate.approve(o.current), notice: s.gate.approveNotice }), f(s.gate.at, s.beats[s.gate.at].delay));
  }, N = () => {
    o.current.status !== "needs-input" || !s.gate || l({ ...s.gate.deny(o.current), notice: s.gate.denyNotice });
  }, S = () => {
    o.current.status !== "failed" || !s.failure || (l({ ...s.failure.retry(o.current), notice: s.failure.notice }), f(s.failure.at + 1, s.beats[s.failure.at + 1].delay));
  }, D = () => l({ ...o.current, notice: "Opening the run log is simulated in this preview." }), { stepMs: U, ...h } = a;
  return {
    ...h,
    agent: s.agent,
    onPause: g,
    onResume: b,
    onStop: T,
    onApprove: A,
    onDeny: N,
    onRetry: S,
    onOpenRun: D,
    /** Starts the run over after a short Ready. */
    replay: () => v(t / 2)
  };
}
const ce = 40, Pe = 384, In = 400, En = "24px", Cn = 120;
function Un(e) {
  return e.status === void 0 ? /* @__PURE__ */ n(On, { ...e }) : /* @__PURE__ */ n(Ue, { ...e, status: e.status });
}
function On(e) {
  const { replay: t, ...s } = An();
  return /* @__PURE__ */ n(Ue, { ...s, ...Bn(e), status: s.status });
}
const Bn = (e) => Object.fromEntries(Object.entries(e).filter(([, t]) => t !== void 0));
function Ln(e, t) {
  const [s, a] = O({ status: e, done: !1 });
  return s.status !== e && a({ status: e, done: !1 }), L(() => {
    if (e !== "done" && e !== "stopped" || t == null) return;
    const r = setTimeout(() => a({ status: e, done: !0 }), t);
    return () => clearTimeout(r);
  }, [e, t]), s.status === e && s.done;
}
function Dn(e) {
  const [t, s] = O(1 / 0);
  return Z(() => {
    const a = e.current?.parentElement;
    if (!a) return;
    const r = () => {
      const _ = getComputedStyle(a);
      s(a.clientWidth - parseFloat(_.paddingLeft) - parseFloat(_.paddingRight));
    };
    r();
    const c = new ResizeObserver(r);
    return c.observe(a), () => c.disconnect();
  }, [e]), t;
}
function Fn(e, t, s, a) {
  const r = k({ expanded: t, available: s, reduced: a });
  r.current = { expanded: t, available: s, reduced: a };
  const c = k(null);
  if (!c.current) {
    const l = new re(0, ae), f = new re(ce, Ee), v = new re(0, ae), g = new Nt((b) => (l.step(b), f.step(b), v.step(b), _(), !(l.resting && f.resting && v.resting)));
    c.current = { w: l, h: f, r: v, ticker: g, placed: !1, expanded: t };
  }
  const _ = () => {
    const { surface: l, root: f, slot: v } = e, g = c.current;
    if (!l.current || !f.current) return;
    l.current.style.width = `${g.w.x}px`, l.current.style.height = `${g.h.x}px`, f.current.style.width = `${g.r.x}px`;
    const b = v.current;
    l.current.style.setProperty("--fade", b && b.scrollWidth > b.clientWidth + 0.5 ? En : "0px");
  }, o = () => {
    const { ghost: l, body: f, surface: v } = e, g = c.current, { expanded: b, available: T, reduced: A } = r.current;
    if (!l.current || !v.current) return;
    const N = Math.min(l.current.offsetWidth, T), S = Math.max(Math.min(Pe, T), N);
    v.current.style.setProperty("--panel-w", `${S - 2}px`);
    const D = ce + (f.current?.offsetHeight ?? 0), U = g.expanded !== b;
    if (g.expanded = b, g.w.omega = U || b ? Ee : ae, g.w.target = b ? S : N, g.h.target = b && f.current ? D : ce, g.r.target = N, !g.placed || A) {
      g.placed = !0, g.w.snap(), g.h.snap(), g.r.snap(), _();
      return;
    }
    g.ticker.kick();
  };
  Z(o), Z(() => {
    const l = new ResizeObserver(() => o());
    return e.ghost.current && l.observe(e.ghost.current), e.body.current && l.observe(e.body.current), () => l.disconnect();
  }, [t]), L(() => () => c.current?.ticker.stop(), []);
}
function Oe({ view: e, phase: t, onExit: s }) {
  const a = e.icon;
  return /* @__PURE__ */ u(
    "span",
    {
      className: i.labelUnit,
      "data-tone": e.tone,
      "data-phase": t,
      onAnimationEnd: (r) => {
        r.target === r.currentTarget && t === "exit" && s?.();
      },
      children: [
        a && /* @__PURE__ */ n(a, { className: i.labelIcon }),
        /* @__PURE__ */ u("span", { className: i.labelText, children: [
          e.text,
          e.count && /* @__PURE__ */ n("span", { className: i.count, children: e.count })
        ] })
      ]
    }
  );
}
function Ue({
  status: e,
  activity: t,
  steps: s = [],
  startedAt: a,
  endedAt: r,
  agent: c = { name: "Agent" },
  onPause: _,
  onResume: o,
  onStop: m,
  onApprove: l,
  onDeny: f,
  onRetry: v,
  onOpenRun: g,
  settleAfter: b = 4e3,
  align: T = "center",
  expanded: A,
  defaultExpanded: N = !1,
  onExpandedChange: S,
  maxSteps: D = 5,
  notice: U,
  className: h
}) {
  const p = St(), I = Be(), x = k(null), M = k(null), B = k(null), he = k(null), me = k(null), q = k(null), fe = k(null), [We, ze] = O(N), $ = A ?? We, Q = (d) => {
    A === void 0 && ze(d), S?.(d);
  }, [W, ge] = O($);
  $ && !W && ge(!0);
  const He = Ln(e, b), { runMs: H, at: Ge } = kt(e, a, r), y = ft(e, t, He, H), _e = Dn(x), R = _e < In, ee = c.name, je = c.mark ?? /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "5" }) }), P = [];
  y.state === "needs-input" ? (f && P.push({ key: "deny", label: "Deny", icon: /* @__PURE__ */ n(Ne, {}), accent: !1, run: f }), l && P.push({ key: "approve", label: "Approve", icon: /* @__PURE__ */ n(le, {}), accent: !0, run: l })) : y.state === "failed" && v && P.push({ key: "retry", label: "Retry", icon: /* @__PURE__ */ n(Se, {}), accent: !0, run: v });
  const V = P.length > 0, K = !$ && V, te = y.timer && !(R && K), qe = y.timer && !(R && V);
  Fn({ root: x, surface: M, ghost: B, body: he, slot: me }, $ && W, _e, p), L(() => {
    if ($ || !W) return;
    const d = setTimeout(() => ge(!1), p ? 0 : Cn);
    return () => clearTimeout(d);
  }, [$, W, p]);
  const ye = j(`${y.state}|${y.text}|${y.icon?.name ?? ""}`, y, p), ve = j(te ? "on" : "off", te, p), be = j(K ? P.map((d) => d.key).join() : "", K ? P : [], p);
  Z(() => {
    const d = fe.current;
    if (!d || d === q.current) return;
    (d.isConnected ? document.activeElement === d && d.closest('[data-phase="exit"]') : document.activeElement === document.body || document.activeElement === null) && q.current?.focus({ preventScroll: !0 });
  }), L(() => {
    if (!$) return;
    const d = (E) => {
      M.current?.contains(E.target) || Q(!1);
    };
    return document.addEventListener("pointerdown", d), () => document.removeEventListener("pointerdown", d);
  });
  const Ve = (d) => {
    d.key === "Escape" && $ && (d.preventDefault(), Q(!1), q.current?.focus());
  }, Ke = y.state === "working" || y.state === "paused" || y.state === "needs-input" || y.state === "failed";
  let G, X;
  const we = m && { key: "stop", label: "Stop", icon: /* @__PURE__ */ n(ht, {}), variant: "secondary", run: m };
  y.state === "working" ? (G = _ && { key: "pause", label: "Pause", icon: /* @__PURE__ */ n(Fe, {}), variant: "secondary", run: _ }, X = we) : y.state === "paused" ? (G = o && { key: "resume", label: "Resume", icon: /* @__PURE__ */ n(pt, {}), variant: "primary", run: o }, X = we) : y.state === "needs-input" ? (G = l && { key: "approve", label: "Approve", icon: /* @__PURE__ */ n(le, {}), variant: "primary", run: l }, X = f && { key: "deny", label: "Deny", icon: /* @__PURE__ */ n(Ne, {}), variant: "secondary", run: f }) : y.state === "failed" && (G = v && { key: "retry", label: "Retry", icon: /* @__PURE__ */ n(Se, {}), variant: "primary", run: v });
  const xe = (d, E) => d.map((F) => /* @__PURE__ */ u(
    ie,
    {
      variant: F.accent ? "primary" : "secondary",
      className: [i.inlineButton, R && i.iconButton, F.accent && i.accentButton].filter(Boolean).join(" "),
      "aria-label": R ? F.label : void 0,
      tabIndex: E ? -1 : void 0,
      onClick: E ? void 0 : F.run,
      children: [
        (R || F.key === "retry") && F.icon,
        !R && F.label
      ]
    },
    F.key
  ));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: x,
      className: [i.root, h].filter(Boolean).join(" "),
      "data-align": T,
      onFocusCapture: (d) => {
        fe.current = d.target;
      },
      onKeyDown: Ve,
      children: [
        /* @__PURE__ */ u("div", { ref: M, className: i.surface, "data-expanded": $, "data-state": y.state, style: { "--panel-w": `${Pe - 2}px` }, children: [
          /* @__PURE__ */ u("div", { className: i.row, children: [
            /* @__PURE__ */ u(
              "button",
              {
                ref: q,
                type: "button",
                className: i.head,
                "aria-expanded": $,
                "aria-controls": W ? I : void 0,
                "aria-label": gt(ee, y, H, te),
                "data-actions": K ? "" : void 0,
                onClick: () => Q(!$),
                children: [
                  /* @__PURE__ */ n(wn, { state: y.state, glyph: y.glyph, mark: je, reduced: p }),
                  /* @__PURE__ */ n("span", { ref: me, className: i.labelSlot, children: ye.items.map((d) => /* @__PURE__ */ n(Oe, { view: d.value, phase: d.phase, onExit: () => ye.drop(d.id) }, d.id)) }),
                  ve.items.filter((d) => d.value).map((d) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: i.timer,
                      "data-phase": d.phase,
                      onAnimationEnd: (E) => {
                        E.target === E.currentTarget && d.phase === "exit" && ve.drop(d.id);
                      },
                      children: de(H)
                    },
                    d.id
                  ))
                ]
              }
            ),
            be.items.filter((d) => d.value.length > 0).map((d) => /* @__PURE__ */ n(
              "span",
              {
                className: i.actions,
                "data-phase": d.phase,
                onAnimationEnd: (E) => {
                  E.target === E.currentTarget && d.phase === "exit" && be.drop(d.id);
                },
                children: xe(d.value, !1)
              },
              d.id
            ))
          ] }),
          W && /* @__PURE__ */ n(
            Mn,
            {
              ref: he,
              id: I,
              open: $,
              name: ee,
              steps: s,
              activity: t,
              live: Ke,
              working: y.state === "working",
              at: Ge,
              maxSteps: D,
              primary: G,
              secondary: X,
              onOpenRun: g,
              compact: R
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: i.ghosts, "aria-hidden": "true", inert: !0, children: /* @__PURE__ */ u("div", { ref: B, className: i.ghost, children: [
          /* @__PURE__ */ u("span", { className: i.head, "data-actions": V ? "" : void 0, children: [
            /* @__PURE__ */ n("span", { className: i.orbSpace }),
            /* @__PURE__ */ n("span", { className: i.labelSlot, children: /* @__PURE__ */ n(Oe, { view: y }) }),
            qe && /* @__PURE__ */ n("span", { className: i.timer, children: de(H) })
          ] }),
          V && /* @__PURE__ */ n("span", { className: i.actions, children: xe(P, !0) })
        ] }) }),
        /* @__PURE__ */ n("span", { className: i.srOnly, role: "status", children: _t(ee, y, t, H, U) })
      ]
    }
  );
}
export {
  Un as AgentStatus,
  An as useAgentRunSimulation
};
