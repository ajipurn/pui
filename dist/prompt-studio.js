import "./prompt-studio.css";
import { jsx as o, jsxs as m, Fragment as st } from "react/jsx-runtime";
import { useId as Ft, useState as P, useEffect as ct, useRef as A, useLayoutEffect as tt, Fragment as Pe } from "react";
import { createPortal as he } from "react-dom";
const pt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": !0
}, te = (t) => /* @__PURE__ */ o("svg", { ...pt, ...t, children: /* @__PURE__ */ o("path", { d: "m6 9 6 6 6-6" }) }), He = (t) => /* @__PURE__ */ o("svg", { ...pt, ...t, children: /* @__PURE__ */ o("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), me = (t) => /* @__PURE__ */ o("svg", { ...pt, ...t, children: /* @__PURE__ */ o("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Bt = (t) => /* @__PURE__ */ o("svg", { ...pt, ...t, children: /* @__PURE__ */ o("path", { d: "M20 6 9 17l-5-5" }) }), Ke = (t) => /* @__PURE__ */ m("svg", { ...pt, ...t, children: [
  /* @__PURE__ */ o("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ o("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ o("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Ve = (t) => /* @__PURE__ */ m("svg", { ...pt, ...t, children: [
  /* @__PURE__ */ o("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ o("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" }),
  /* @__PURE__ */ o("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ o("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ o("path", { d: "M12 18H7a2 2 0 0 1-2-2V9" }),
  /* @__PURE__ */ o("path", { d: "m9 15 3 3-3 3" })
] }), We = (t) => /* @__PURE__ */ m("svg", { ...pt, ...t, children: [
  /* @__PURE__ */ o("path", { d: "m18 9-6-6-6 6" }),
  /* @__PURE__ */ o("path", { d: "M12 3v14" }),
  /* @__PURE__ */ o("path", { d: "M5 21h14" })
] }), ze = (t) => /* @__PURE__ */ m("svg", { ...pt, ...t, children: [
  /* @__PURE__ */ o("path", { d: "M5 12h14" }),
  /* @__PURE__ */ o("path", { d: "M12 5v14" })
] }), qe = (t) => /* @__PURE__ */ m("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...t, children: [
  /* @__PURE__ */ o("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ o("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), Ze = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z", Ye = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", xt = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function ye({ mark: t, className: s }) {
  const e = Ft();
  return t === "claude" ? /* @__PURE__ */ o("svg", { viewBox: "0 0 24 24", fill: "currentColor", className: s, role: "img", "aria-label": "", "aria-hidden": "true", "data-brand": "claude", children: /* @__PURE__ */ o("path", { d: Ze }) }) : t === "openai" ? /* @__PURE__ */ o("svg", { viewBox: "0 0 24 24", fill: "currentColor", className: s, role: "img", "aria-label": "", "aria-hidden": "true", "data-brand": "openai", children: /* @__PURE__ */ o("path", { d: Ye }) }) : /* @__PURE__ */ m("svg", { viewBox: "0 0 24 24", className: s, role: "img", "aria-label": "", "aria-hidden": "true", "data-brand": "gemini", children: [
    /* @__PURE__ */ o("path", { d: xt, fill: "#3186FF" }),
    /* @__PURE__ */ o("path", { d: xt, fill: `url(#${e}g0)` }),
    /* @__PURE__ */ o("path", { d: xt, fill: `url(#${e}g1)` }),
    /* @__PURE__ */ o("path", { d: xt, fill: `url(#${e}g2)` }),
    /* @__PURE__ */ m("defs", { children: [
      /* @__PURE__ */ m("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${e}g0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ o("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ o("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ m("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${e}g1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ o("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ o("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ m("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${e}g2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ o("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ o("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const ee = 1 / 240, Pt = 17.5, je = 22, Xe = 25;
class Qe {
  constructor(s, e = Pt, n = 0.01) {
    this.x = s, this.omega = e, this.eps = n, this.target = s;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(s = this.target) {
    this.x = this.target = s, this.v = 0;
  }
  step(s) {
    const e = this.omega * this.omega, n = 2 * this.omega;
    for (let i = Math.min(s, 0.064); i > 1e-9; i -= ee) {
      const h = Math.min(ee, i);
      this.v += (-e * (this.x - this.target) - n * this.v) * h, this.x += this.v * h;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class ge {
  constructor(s) {
    this.frame = s;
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
  run = (s) => {
    const e = Math.max(0, (s - this.last) / 1e3);
    this.last = s, this.raf = 0, this.frame(e) && (this.raf = requestAnimationFrame(this.run));
  };
}
const oe = "(prefers-reduced-motion: reduce)";
function Je() {
  const [t, s] = P(() => typeof matchMedia == "function" && matchMedia(oe).matches);
  return ct(() => {
    const e = matchMedia(oe), n = () => s(e.matches);
    return n(), e.addEventListener("change", n), () => e.removeEventListener("change", n);
  }, []), t;
}
function kt(t, s, e) {
  const n = A(null), i = A(e);
  if (i.current = e, !n.current) {
    const f = Array.from({ length: t }, () => new Qe(0, s, 0.01)), u = new ge((g) => {
      for (const p of f) p.step(g);
      return i.current(f.map((p) => p.x)), !f.every((p) => p.resting);
    });
    n.current = { springs: f, ticker: u };
  }
  ct(() => () => n.current?.ticker.stop(), []);
  const h = n.current;
  return {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(f, u) {
      f.forEach((g, p) => u ? h.springs[p].target = g : h.springs[p].snap(g)), u ? h.ticker.kick() : (h.ticker.stop(), i.current(h.springs.map((g) => g.x)));
    },
    get value() {
      return h.springs.map((f) => f.x);
    },
    get target() {
      return h.springs.map((f) => f.target);
    }
  };
}
function _e(t, s, e, n, i) {
  const h = A(!1), f = A({ selected: n, reduced: i });
  f.current = { selected: n, reduced: i };
  const u = kt(2, je, ([p, d]) => {
    const l = s.current;
    l && (l.style.width = `${d}px`, l.style.transform = p ? `translateX(${p}px)` : "none");
  }), g = (p) => {
    const d = t.current?.querySelectorAll(e)[f.current.selected];
    d && (u.set([d.offsetLeft, d.offsetWidth], p && h.current && !f.current.reduced), h.current = !0);
  };
  tt(() => g(!0)), tt(() => {
    const p = t.current;
    if (!p) return;
    const d = new ResizeObserver(() => g(!1));
    d.observe(p);
    for (const l of p.querySelectorAll(e)) d.observe(l);
    return () => d.disconnect();
  }, [t, e]);
}
const to = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='63.7'%20cy='76.3'%20r='96.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2321f4eb'/%3e%3cstop%20offset='0.15'%20stop-color='%2321f4eb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2321f4eb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2321f4eb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2321f4eb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2321f4eb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2321f4eb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2321f4eb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='50.9'%20cy='45'%20r='91.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%234ac5f8'/%3e%3cstop%20offset='0.15'%20stop-color='%234ac5f8'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%234ac5f8'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%234ac5f8'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%234ac5f8'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%234ac5f8'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%234ac5f8'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%234ac5f8'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='3.3'%20cy='72'%20r='89.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%234ac5f8'/%3e%3cstop%20offset='0.15'%20stop-color='%234ac5f8'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%234ac5f8'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%234ac5f8'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%234ac5f8'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%234ac5f8'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%234ac5f8'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%234ac5f8'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='32.6'%20cy='7.5'%20r='86.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ed9773'/%3e%3cstop%20offset='0.15'%20stop-color='%23ed9773'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ed9773'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ed9773'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ed9773'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ed9773'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ed9773'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ed9773'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='36'%20cy='76.3'%20r='85.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f8444b'/%3e%3cstop%20offset='0.15'%20stop-color='%23f8444b'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f8444b'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f8444b'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f8444b'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f8444b'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f8444b'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f8444b'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='52.1'%20cy='32.6'%20r='71.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ed9773'/%3e%3cstop%20offset='0.15'%20stop-color='%23ed9773'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ed9773'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ed9773'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ed9773'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ed9773'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ed9773'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ed9773'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='58'%20cy='60.3'%20r='68.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2321f4eb'/%3e%3cstop%20offset='0.15'%20stop-color='%2321f4eb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2321f4eb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2321f4eb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2321f4eb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2321f4eb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2321f4eb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2321f4eb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='84.5'%20cy='96'%20r='57.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f8444b'/%3e%3cstop%20offset='0.15'%20stop-color='%23f8444b'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f8444b'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f8444b'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f8444b'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f8444b'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f8444b'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f8444b'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='68.7'%20cy='41.1'%20r='48.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2321f4eb'/%3e%3cstop%20offset='0.15'%20stop-color='%2321f4eb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2321f4eb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2321f4eb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2321f4eb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2321f4eb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2321f4eb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2321f4eb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='27.6'%20cy='21.7'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%2321f4eb'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", eo = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='49.5'%20cy='54.6'%20r='98'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236a5cfb'/%3e%3cstop%20offset='0.15'%20stop-color='%236a5cfb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236a5cfb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236a5cfb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236a5cfb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236a5cfb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236a5cfb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236a5cfb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='31.9'%20cy='33.1'%20r='90.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236a5cfb'/%3e%3cstop%20offset='0.15'%20stop-color='%236a5cfb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236a5cfb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236a5cfb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236a5cfb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236a5cfb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236a5cfb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236a5cfb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='81.6'%20cy='83.2'%20r='80.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fa4837'/%3e%3cstop%20offset='0.15'%20stop-color='%23fa4837'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fa4837'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fa4837'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fa4837'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fa4837'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fa4837'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fa4837'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='30.5'%20cy='65.8'%20r='76.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236bee76'/%3e%3cstop%20offset='0.15'%20stop-color='%236bee76'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236bee76'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236bee76'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236bee76'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236bee76'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236bee76'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236bee76'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='24.1'%20cy='55.8'%20r='76.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236a5cfb'/%3e%3cstop%20offset='0.15'%20stop-color='%236a5cfb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236a5cfb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236a5cfb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236a5cfb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236a5cfb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236a5cfb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236a5cfb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='36.7'%20cy='90.5'%20r='67.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236bee76'/%3e%3cstop%20offset='0.15'%20stop-color='%236bee76'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236bee76'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236bee76'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236bee76'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236bee76'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236bee76'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236bee76'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='39.1'%20cy='18.9'%20r='57.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fa4837'/%3e%3cstop%20offset='0.15'%20stop-color='%23fa4837'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fa4837'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fa4837'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fa4837'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fa4837'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fa4837'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fa4837'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='29.2'%20cy='64.2'%20r='52.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236bee76'/%3e%3cstop%20offset='0.15'%20stop-color='%236bee76'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236bee76'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236bee76'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236bee76'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236bee76'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236bee76'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236bee76'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='92.2'%20cy='107.1'%20r='44.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fa4837'/%3e%3cstop%20offset='0.15'%20stop-color='%23fa4837'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fa4837'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fa4837'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fa4837'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fa4837'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fa4837'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fa4837'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='34'%20cy='44.8'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%236bee76'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", oo = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='91.7'%20cy='2.9'%20r='97.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f028bd'/%3e%3cstop%20offset='0.15'%20stop-color='%23f028bd'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f028bd'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f028bd'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f028bd'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f028bd'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f028bd'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f028bd'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='24.6'%20cy='62.7'%20r='91.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2383f15f'/%3e%3cstop%20offset='0.15'%20stop-color='%2383f15f'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2383f15f'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2383f15f'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2383f15f'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2383f15f'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2383f15f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2383f15f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='83'%20cy='14.5'%20r='82.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2376edcf'/%3e%3cstop%20offset='0.15'%20stop-color='%2376edcf'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2376edcf'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2376edcf'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2376edcf'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2376edcf'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2376edcf'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2376edcf'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='64.1'%20cy='60'%20r='71.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2383f15f'/%3e%3cstop%20offset='0.15'%20stop-color='%2383f15f'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2383f15f'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2383f15f'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2383f15f'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2383f15f'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2383f15f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2383f15f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='60.4'%20cy='72.5'%20r='68.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2383f15f'/%3e%3cstop%20offset='0.15'%20stop-color='%2383f15f'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2383f15f'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2383f15f'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2383f15f'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2383f15f'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2383f15f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2383f15f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='58.6'%20cy='99.7'%20r='66.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2376edcf'/%3e%3cstop%20offset='0.15'%20stop-color='%2376edcf'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2376edcf'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2376edcf'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2376edcf'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2376edcf'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2376edcf'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2376edcf'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='57.3'%20cy='63.2'%20r='63.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2376edcf'/%3e%3cstop%20offset='0.15'%20stop-color='%2376edcf'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2376edcf'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2376edcf'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2376edcf'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2376edcf'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2376edcf'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2376edcf'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='63.4'%20cy='39.3'%20r='60.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f028bd'/%3e%3cstop%20offset='0.15'%20stop-color='%23f028bd'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f028bd'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f028bd'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f028bd'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f028bd'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f028bd'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f028bd'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='24.4'%20cy='43'%20r='59'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f028bd'/%3e%3cstop%20offset='0.15'%20stop-color='%23f028bd'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f028bd'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f028bd'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f028bd'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f028bd'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f028bd'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f028bd'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='29.6'%20cy='48.1'%20r='43.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f028bd'/%3e%3cstop%20offset='0.15'%20stop-color='%23f028bd'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f028bd'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f028bd'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f028bd'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f028bd'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f028bd'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f028bd'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='49.2'%20cy='33'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23f028bd'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", Ut = [
  { id: "low", short: "Low", long: "Low" },
  { id: "medium", short: "Med", long: "Medium" },
  { id: "high", short: "High", long: "High" },
  { id: "xhigh", short: "XHigh", long: "Extra high" },
  { id: "max", short: "Max", long: "Max" }
], so = { low: 500, medium: 640, high: 800, xhigh: 980, max: 1180 }, ro = `You are a support agent for Fernwood, an online home goods store. Write a warm, specific reply in under 120 words.

Follow this policy exactly: {{policy}}

- Greet {{customer_name}} by first name, once.
- Quote order {{order_id}} so they can find it.
- Never promise a date the carrier has not confirmed.
- If the policy does not cover the request, offer to escalate to a team lead.`, no = `You are a support agent for Fernwood, an online home goods store. Write a warm, specific reply in under 150 words.

Follow this policy exactly: {{policy}}

- Greet {{customer_name}} by first name, once.
- Quote order {{order_id}} so they can find it.
- Never promise a date the carrier has not confirmed.`, ao = `You are a support agent for Fernwood, an online home goods store. Reply politely and help with the order.

Follow this policy exactly: {{policy}}

- Greet {{customer_name}} by first name, once.
- Never promise a date the carrier has not confirmed.`, co = `You are a support agent for Fernwood, an online home goods store. Answer the customer politely.

Refund policy: {{policy}}`, se = { name: "Hannah Walsh", avatar: eo }, Tt = [
  {
    id: "v4",
    label: "v4",
    message: "Escalate when the policy falls short",
    author: se,
    createdAt: "2026-10-16T15:20:00Z",
    system: ro,
    user: "Reply to the latest message from {{customer_name}} about order {{order_id}}. Sign off as Fernwood Support."
  },
  {
    id: "v3",
    label: "v3",
    message: "Shorter replies that quote the order",
    author: { name: "Jordan Reyes", avatar: oo },
    createdAt: "2026-10-11T10:05:00Z",
    system: no,
    user: "Reply to the latest message from {{customer_name}} about order {{order_id}}."
  },
  {
    id: "v2",
    label: "v2",
    message: "Greet by name, no promised dates",
    author: { name: "Daniel Kim", avatar: to },
    createdAt: "2026-10-04T09:40:00Z",
    system: ao,
    user: "Reply to the latest message from {{customer_name}} about order {{order_id}}."
  },
  {
    id: "v1",
    label: "v1",
    message: "First draft from the support macros",
    author: se,
    createdAt: "2026-09-28T16:00:00Z",
    system: co,
    user: "Reply to {{customer_name}}."
  }
], io = ["customer_name", "order_id", "policy"], lo = "2026-10-20T12:00:00Z", re = [
  {
    id: "late-order",
    label: "Late order",
    values: {
      customer_name: "Priya Raman",
      order_id: "FW-48213",
      policy: "Orders more than 5 business days late get their shipping fee refunded."
    }
  },
  {
    id: "damaged",
    label: "Damaged",
    values: {
      customer_name: "Lukas Brandt",
      order_id: "FW-48377",
      policy: "Damaged items are replaced or refunded, whichever the customer prefers."
    }
  },
  {
    id: "past-window",
    label: "Past window",
    values: {
      customer_name: "Ana Souza",
      order_id: "FW-46902",
      policy: "Returns are accepted within 30 days of delivery."
    }
  }
], po = [
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", short: "Sonnet 5.5", mark: "claude", input: 2, output: 10, defaultEffort: "high" },
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", short: "Opus 5.5", mark: "claude", input: 4, output: 20, defaultEffort: "medium" },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", short: "Haiku 5.5", mark: "claude", input: 0.1, output: 0.5, defaultEffort: "medium" },
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", short: "GPT-6.1 Sol", mark: "openai", input: 5, output: 30, sample: !0, defaultEffort: "medium" },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", short: "Gemini 4 Argon", mark: "gemini", input: 3.5, output: 21, sample: !0, defaultEffort: "medium" }
], fo = "past-window", uo = {
  "late-order": (t, s) => `Hi ${t},

Thanks for flagging this, and I'm sorry the wait has dragged on. I checked order ${s}: it left our warehouse on time, but the carrier hasn't posted a scan since Tuesday. I've opened a trace and will email you as soon as they confirm where it is.

Because the order is now more than 5 business days late, I've refunded your shipping fee. It should reach your card within 3 to 5 days.

Fernwood Support`,
  damaged: (t, s) => `Hi ${t},

I'm sorry your order arrived damaged. That's not how anything from Fernwood should reach you. I've set up a free replacement for order ${s}, and it ships as soon as the carrier collects it.

There's no need to send the damaged item back. If you'd rather have a refund instead, reply to this email and I'll switch it over today.

Fernwood Support`,
  "past-window": (t, s) => `Hi ${t},

Thanks for getting in touch about order ${s}. Our policy accepts returns within 30 days of delivery, and this order arrived in August, so it falls outside the standard window.

I don't want to leave you without options, so I've asked a team lead to review your request. You'll hear back from them within one business day.

Fernwood Support`
};
function ho(t, s) {
  const e = (s.customer_name ?? "").trim().split(/\s+/)[0] || "there", n = s.order_id?.trim() || "{{order_id}}", i = uo[t.id];
  return i ? i(e, n) : `This is a simulated reply for the ${t.label} case.

Pass onRun to send the rendered prompt to your model and stream its reply here.`;
}
const ve = "[A-Za-z_][\\w.-]*", St = new RegExp(`\\{\\{\\s*(${ve})\\s*\\}\\}`, "g");
function ne(t) {
  return t.replace(St, "{{$1}}");
}
function be(t) {
  const s = [];
  let e = 0;
  for (const n of t.matchAll(St))
    n.index > e && s.push({ kind: "text", text: t.slice(e, n.index) }), s.push({ kind: "var", name: n[1] }), e = n.index + n[0].length;
  return e < t.length && s.push({ kind: "text", text: t.slice(e) }), s;
}
function ae(...t) {
  const s = /* @__PURE__ */ new Set();
  for (const e of t) for (const n of e.matchAll(St)) s.add(n[1]);
  return [...s];
}
function Dt(t, s) {
  return t.replace(St, (e, n) => s[n] || e);
}
function Ot(t) {
  if (!t) return 0;
  const s = t.match(/\S+/g)?.length ?? 0, e = t.match(/\n/g)?.length ?? 0;
  return Math.max(1, Math.round((t.length + s / 2 + e / 16) / 4.2));
}
function mo(t) {
  return t < 1e-4 ? "<$0.0001" : t < 0.01 ? `$${t.toFixed(4)}` : t < 1 ? `$${t.toFixed(3)}` : `$${t.toFixed(2)}`;
}
function Nt(t) {
  return Number.isInteger(t) ? `$${t}` : `$${t.toFixed(2)}`;
}
function yo(t) {
  return `${(t / 1e3).toFixed(2)} s`;
}
const go = 864e5;
function _o(t, s) {
  const e = Math.floor((s - Date.parse(t)) / go);
  return e < 1 ? "today" : e === 1 ? "yesterday" : e < 7 ? `${e} days ago` : e < 14 ? "last week" : e < 30 ? `${Math.floor(e / 7)} weeks ago` : e < 60 ? "last month" : e < 365 ? `${Math.floor(e / 30)} months ago` : e < 730 ? "last year" : `${Math.floor(e / 365)} years ago`;
}
const _t = (t) => /^\s/.test(t);
function ce(t) {
  const s = { words: [], gaps: [] };
  let e = "";
  for (const n of t.matchAll(new RegExp(`\\{\\{${ve}\\}\\}|\\s+|[^\\s{]+|\\{`, "g"))) {
    if (_t(n[0]) && !/\n[^\S\n]*\n/.test(n[0])) {
      e += n[0];
      continue;
    }
    s.words.push(n[0]), s.gaps.push(e), e = "";
  }
  return s.gaps.push(e), s;
}
function vo(t, s) {
  let e = 0;
  for (; e < t.length && e < s.length && t[e] === s[e]; ) e++;
  let n = 0;
  for (; n < t.length - e && n < s.length - e && t[t.length - 1 - n] === s[s.length - 1 - n]; ) n++;
  const i = t.length - e - n, h = s.length - e - n, f = Array.from({ length: i + 1 }, () => new Uint16Array(h + 1));
  for (let d = i - 1; d >= 0; d--)
    for (let l = h - 1; l >= 0; l--)
      f[d][l] = t[e + d] === s[e + l] ? f[d + 1][l + 1] + 1 : Math.max(f[d + 1][l], f[d][l + 1]);
  const u = [];
  for (let d = 0; d < e; d++) u.push({ kind: "same", i: d, j: d });
  let g = 0, p = 0;
  for (; g < i || p < h; )
    g < i && p < h && t[e + g] === s[e + p] ? u.push({ kind: "same", i: e + g++, j: e + p++ }) : p >= h || g < i && f[g + 1][p] >= f[g][p + 1] ? u.push({ kind: "del", i: e + g++, j: e + p }) : u.push({ kind: "add", i: e + g, j: e + p++ });
  for (let d = n; d > 0; d--) u.push({ kind: "same", i: t.length - d, j: s.length - d });
  return u;
}
function ie(t, s) {
  let e = 0, n = t.length;
  for (; e < n && _t(s[t[e]]); ) e++;
  for (; n > e && _t(s[t[n - 1]]); ) n--;
  return [t.slice(0, e), t.slice(e, n), t.slice(n)];
}
function bo(t, s) {
  const e = ce(t), n = ce(s), i = vo(e.words, n.words), h = [], f = (p, d) => {
    if (!d) return;
    const l = h[h.length - 1];
    l && l.kind === p ? l.text += d : h.push({ kind: p, text: d });
  };
  let u = 0, g = 0;
  for (let p = 0; p < i.length; ) {
    const d = i[p];
    if (d.kind === "same") {
      f("same", n.gaps[d.j] + n.words[d.j]), p++;
      continue;
    }
    const l = [], w = [];
    for (; p < i.length && i[p].kind !== "same"; p++)
      i[p].kind === "del" ? l.push(i[p].i) : w.push(i[p].j);
    f("same", w.length ? n.gaps[w[0]] : e.gaps[l[0]]);
    const [T, E, x] = ie(w, n.words), [, y] = ie(l, e.words);
    for (const b of T) f("same", n.words[b]);
    y.length && f("del", y.map((b, O) => (O ? e.gaps[b] : "") + e.words[b]).join("")), E.length && f("add", E.map((b, O) => (O ? n.gaps[b] : "") + n.words[b]).join(""));
    for (const b of x) f("same", n.gaps[b] + n.words[b]);
    g += y.filter((b) => !_t(e.words[b])).length, u += E.filter((b) => !_t(n.words[b])).length;
  }
  return f("same", n.gaps[n.words.length]), { runs: h, added: u, removed: g };
}
const wo = "_root_43ddf_2", xo = "_layer_43ddf_3", No = "_card_43ddf_72", ko = "_srOnly_43ddf_81", So = "_header_43ddf_94", Co = "_titleGroup_43ddf_104", Mo = "_title_43ddf_104", Ao = "_chip_43ddf_123", Eo = "_modelChip_43ddf_142", $o = "_chipVersion_43ddf_157", Lo = "_chipState_43ddf_162", To = "_liveDot_43ddf_166", Do = "_chevron_43ddf_174", Ro = "_mark_43ddf_183", Io = "_swap_43ddf_196", Uo = "_swapMeasure_43ddf_204", Oo = "_swapItem_43ddf_205", Go = "_editor_43ddf_249", Fo = "_editorBar_43ddf_254", Bo = "_tabs_43ddf_262", Po = "_seg_43ddf_263", Ho = "_tab_43ddf_262", Ko = "_segOption_43ddf_278", Vo = "_highlight_43ddf_308", Wo = "_segLabel_43ddf_323", zo = "_tabDot_43ddf_330", qo = "_corner_43ddf_338", Zo = "_cornerItem_43ddf_343", Yo = "_tokens_43ddf_358", jo = "_roll_43ddf_369", Xo = "_rollDigits_43ddf_374", Qo = "_rollCol_43ddf_379", Jo = "_rollStrip_43ddf_384", ts = "_diffStats_43ddf_391", es = "_statAdd_43ddf_398", os = "_statRemove_43ddf_402", ss = "_button_43ddf_406", rs = "_autoHeight_43ddf_441", ns = "_editorStack_43ddf_445", as = "_pane_43ddf_451", cs = "_diffPane_43ddf_452", is = "_editable_43ddf_472", ls = "_diffText_43ddf_473", ds = "_varChip_43ddf_493", ps = "_added_43ddf_536", fs = "_removed_43ddf_537", us = "_diffLead_43ddf_555", hs = "_diffSign_43ddf_559", ms = "_hint_43ddf_574", ys = "_hintKey_43ddf_581", gs = "_hintVersions_43ddf_591", _s = "_legendAdd_43ddf_596", vs = "_legendRemove_43ddf_597", bs = "_vars_43ddf_614", ws = "_fields_43ddf_618", xs = "_field_43ddf_618", Ns = "_fieldLabel_43ddf_636", ks = "_fieldDot_43ddf_646", Ss = "_suggestDot_43ddf_647", Cs = "_input_43ddf_655", Ms = "_runRow_43ddf_687", As = "_run_43ddf_687", Es = "_runIcon_43ddf_731", $s = "_runLabel_43ddf_732", Ls = "_runKeys_43ddf_761", Ts = "_outputFrame_43ddf_772", Ds = "_output_43ddf_772", Rs = "_outputIdle_43ddf_786", Is = "_idleCase_43ddf_794", Us = "_outputHead_43ddf_798", Os = "_outputStatus_43ddf_807", Gs = "_outputStatusInner_43ddf_811", Fs = "_statusIcon_43ddf_817", Bs = "_shimmer_43ddf_840", Ps = "_outputCase_43ddf_858", Hs = "_outputCopy_43ddf_867", Ks = "_copy_43ddf_882", Vs = "_outputBody_43ddf_919", Ws = "_reply_43ddf_929", zs = "_replyParagraph_43ddf_939", qs = "_chunk_43ddf_945", Zs = "_errorBox_43ddf_949", Ys = "_errorText_43ddf_958", js = "_outputFoot_43ddf_964", Xs = "_outputFootText_43ddf_972", Qs = "_popper_43ddf_983", Js = "_menu_43ddf_991", tr = "_versionMenu_43ddf_1031", er = "_modelMenu_43ddf_1035", or = "_versionList_43ddf_1039", sr = "_modelList_43ddf_1040", rr = "_menuActions_43ddf_1041", nr = "_versionRow_43ddf_1046", ar = "_modelRow_43ddf_1047", cr = "_menuAction_43ddf_1041", ir = "_avatar_43ddf_1088", lr = "_versionText_43ddf_1110", dr = "_versionMessage_43ddf_1116", pr = "_versionMeta_43ddf_1122", fr = "_versionMetaText_43ddf_1132", ur = "_versionLabel_43ddf_1139", hr = "_versionSlot_43ddf_1144", mr = "_prodMarker_43ddf_1149", yr = "_menuStatus_43ddf_1202", gr = "_menuUndo_43ddf_1215", _r = "_modelRowName_43ddf_1228", vr = "_modelPrice_43ddf_1234", br = "_modelCheck_43ddf_1241", wr = "_effortRow_43ddf_1254", xr = "_effortLabel_43ddf_1262", Nr = "_effortSeg_43ddf_1268", kr = "_menuNote_43ddf_1277", Sr = "_suggest_43ddf_647", Cr = "_suggestList_43ddf_1302", Mr = "_suggestOption_43ddf_1309", Ar = "_suggestIcon_43ddf_1328", Er = "_suggestName_43ddf_1336", $r = "_suggestNew_43ddf_1340", Lr = "_cases_43ddf_1398", r = {
  root: wo,
  layer: xo,
  card: No,
  srOnly: ko,
  header: So,
  titleGroup: Co,
  title: Mo,
  chip: Ao,
  modelChip: Eo,
  chipVersion: $o,
  chipState: Lo,
  liveDot: To,
  chevron: Do,
  mark: Ro,
  swap: Io,
  swapMeasure: Uo,
  swapItem: Oo,
  editor: Go,
  editorBar: Fo,
  tabs: Bo,
  seg: Po,
  tab: Ho,
  segOption: Ko,
  highlight: Vo,
  segLabel: Wo,
  tabDot: zo,
  corner: qo,
  cornerItem: Zo,
  tokens: Yo,
  roll: jo,
  rollDigits: Xo,
  rollCol: Qo,
  rollStrip: Jo,
  diffStats: ts,
  statAdd: es,
  statRemove: os,
  button: ss,
  autoHeight: rs,
  editorStack: ns,
  pane: as,
  diffPane: cs,
  editable: is,
  diffText: ls,
  varChip: ds,
  added: ps,
  removed: fs,
  diffLead: us,
  diffSign: hs,
  hint: ms,
  hintKey: ys,
  hintVersions: gs,
  legendAdd: _s,
  legendRemove: vs,
  vars: bs,
  fields: ws,
  field: xs,
  fieldLabel: Ns,
  fieldDot: ks,
  suggestDot: Ss,
  input: Cs,
  runRow: Ms,
  run: As,
  runIcon: Es,
  runLabel: $s,
  runKeys: Ls,
  outputFrame: Ts,
  output: Ds,
  outputIdle: Rs,
  idleCase: Is,
  outputHead: Us,
  outputStatus: Os,
  outputStatusInner: Gs,
  statusIcon: Fs,
  shimmer: Bs,
  outputCase: Ps,
  outputCopy: Hs,
  copy: Ks,
  outputBody: Vs,
  reply: Ws,
  replyParagraph: zs,
  chunk: qs,
  errorBox: Zs,
  errorText: Ys,
  outputFoot: js,
  outputFootText: Xs,
  popper: Qs,
  menu: Js,
  versionMenu: tr,
  modelMenu: er,
  versionList: or,
  modelList: sr,
  menuActions: rr,
  versionRow: nr,
  modelRow: ar,
  menuAction: cr,
  avatar: ir,
  versionText: lr,
  versionMessage: dr,
  versionMeta: pr,
  versionMetaText: fr,
  versionLabel: ur,
  versionSlot: hr,
  prodMarker: mr,
  menuStatus: yr,
  menuUndo: gr,
  modelRowName: _r,
  modelPrice: vr,
  modelCheck: br,
  effortRow: wr,
  effortLabel: xr,
  effortSeg: Nr,
  menuNote: kr,
  suggest: Sr,
  suggestList: Cr,
  suggestOption: Mr,
  suggestIcon: Ar,
  suggestName: Er,
  suggestNew: $r,
  cases: Lr
}, dt = (...t) => t.filter(Boolean).join(" ");
function ft({ value: t, children: s, className: e, reduced: n }) {
  const [i, h] = P({ value: t, prev: null, n: 0, node: s });
  i.value !== t ? h({ value: t, prev: i.node, n: i.n + 1, node: s }) : i.node !== s && h({ ...i, node: s });
  const f = A(null), u = A(null), g = A(!1), p = kt(1, Xe, ([l]) => {
    f.current && (f.current.style.width = `${l}px`);
  }), d = () => Math.ceil(u.current?.getBoundingClientRect().width ?? 0);
  return tt(() => {
    p.set([d()], g.current && !n), g.current = !0;
  }, [i.n]), tt(() => {
    const l = u.current;
    if (!l) return;
    const w = new ResizeObserver(() => {
      const T = d();
      Math.abs(T - p.target[0]) > 0.5 && p.set([T], !1);
    });
    return w.observe(l), () => w.disconnect();
  }, []), ct(() => {
    if (i.prev === null) return;
    const l = setTimeout(() => h((w) => w.n === i.n ? { ...w, prev: null } : w), 110);
    return () => clearTimeout(l);
  }, [i.n, i.prev]), /* @__PURE__ */ m("span", { ref: f, className: dt(r.swap, e), children: [
    /* @__PURE__ */ o("span", { ref: u, className: r.swapMeasure, "aria-hidden": "true", children: s }),
    i.prev !== null && !n && /* @__PURE__ */ o("span", { className: r.swapItem, "data-phase": "out", "aria-hidden": "true", children: i.prev }, `out-${i.n}`),
    /* @__PURE__ */ o("span", { className: r.swapItem, "data-phase": i.n && !n ? "in" : void 0, children: s }, i.n)
  ] });
}
const Tr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Dr({ value: t }) {
  const s = [...String(t)];
  return /* @__PURE__ */ m("span", { className: r.roll, children: [
    /* @__PURE__ */ o("span", { className: r.srOnly, children: t }),
    /* @__PURE__ */ o("span", { className: r.rollDigits, "aria-hidden": "true", children: s.map((e, n) => /* @__PURE__ */ o("span", { className: r.rollCol, children: /* @__PURE__ */ o("span", { className: r.rollStrip, style: { "--d": e }, children: Tr.map((i) => /* @__PURE__ */ o("span", { children: i }, i)) }) }, s.length - n)) })
  ] });
}
function Rt({ children: t, className: s, hold: e = !1, reduced: n }) {
  const i = A(null), h = A(null), f = A(!1), u = A(null), g = A({ reduced: n });
  g.current = { reduced: n };
  const p = kt(1, Pt, ([l]) => {
    i.current && (i.current.style.height = `${l}px`);
  }), d = (l) => {
    const w = h.current;
    if (!w) return;
    const T = Math.max(Math.ceil(w.getBoundingClientRect().height), u.current ?? 0);
    p.set([T], f.current && !g.current.reduced), f.current = !0;
  };
  return tt(() => {
    u.current = e ? i.current?.getBoundingClientRect().height ?? 0 : null, d();
  }, [e]), tt(() => {
    const l = h.current;
    if (!l) return;
    const w = new ResizeObserver(() => d());
    return w.observe(l), () => w.disconnect();
  }, []), /* @__PURE__ */ o("div", { ref: i, className: dt(r.autoHeight, s), children: /* @__PURE__ */ o("div", { ref: h, children: t }) });
}
function Ht(t, s, e) {
  return t === "ArrowRight" || t === "ArrowDown" ? (s + 1) % e : t === "ArrowLeft" || t === "ArrowUp" ? (s - 1 + e) % e : t === "Home" ? 0 : t === "End" ? e - 1 : null;
}
function we({
  label: t,
  options: s,
  value: e,
  onChange: n,
  className: i,
  reduced: h
}) {
  const f = A(null), u = A(null), g = Math.max(0, s.findIndex((d) => d.value === e));
  _e(f, u, '[role="radio"]', g, h);
  const p = (d) => {
    const l = Ht(d.key, g, s.length);
    l !== null && (d.preventDefault(), n(s[l].value), f.current?.querySelectorAll('[role="radio"]')[l]?.focus());
  };
  return /* @__PURE__ */ m("div", { ref: f, className: dt(r.seg, i), role: "radiogroup", "aria-label": t, children: [
    /* @__PURE__ */ o("span", { ref: u, className: r.highlight, "aria-hidden": "true" }),
    s.map((d, l) => /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: r.segOption,
        role: "radio",
        "aria-checked": l === g,
        tabIndex: l === g ? 0 : -1,
        "data-on": l === g || void 0,
        onClick: () => n(d.value),
        onKeyDown: p,
        children: /* @__PURE__ */ o("span", { className: r.segLabel, children: d.label })
      },
      d.value
    ))
  ] });
}
function le({
  open: t,
  anchor: s,
  align: e,
  label: n,
  className: i,
  onClose: h,
  initialFocus: f,
  reduced: u,
  children: g
}) {
  const [p, d] = P(t);
  t && !p && d(!0);
  const l = A(null), w = A(null), T = A(h);
  return T.current = h, ct(() => {
    if (t || !p) return;
    const E = setTimeout(() => d(!1), u ? 0 : 160);
    return () => clearTimeout(E);
  }, [t, p, u]), tt(() => {
    if (!p) return;
    const E = () => {
      const x = s.current?.getBoundingClientRect(), y = l.current;
      if (!x || !y) return;
      const b = y.offsetWidth, O = y.offsetHeight, _ = Math.min(Math.max(8, e === "start" ? x.left : x.right - b), innerWidth - b - 8), D = x.bottom + 6, R = D + O > innerHeight - 8 && x.top - 6 - O >= 8 ? x.top - 6 - O : D, G = (U) => Math.round(U * devicePixelRatio) / devicePixelRatio;
      y.style.transform = `translate(${G(_)}px, ${G(R)}px)`;
    };
    return E(), addEventListener("resize", E), addEventListener("scroll", E, !0), () => {
      removeEventListener("resize", E), removeEventListener("scroll", E, !0);
    };
  }, [p, s, e]), tt(() => {
    t && f()?.focus({ preventScroll: !0 });
  }, [t]), ct(() => {
    if (!t) return;
    const E = (x) => {
      const y = x.target;
      w.current?.contains(y) || s.current?.contains(y) || T.current();
    };
    return document.addEventListener("pointerdown", E, !0), () => document.removeEventListener("pointerdown", E, !0);
  }, [t, s]), p ? he(
    /* @__PURE__ */ o("div", { className: r.layer, children: /* @__PURE__ */ o("div", { ref: l, className: r.popper, children: /* @__PURE__ */ o(
      "div",
      {
        ref: w,
        role: "dialog",
        "aria-label": n,
        tabIndex: -1,
        className: dt(r.menu, i),
        "data-state": t ? "open" : "closed",
        style: { transformOrigin: e === "start" ? "0 0" : "100% 0" },
        onKeyDown: (E) => {
          E.key === "Escape" && (E.preventDefault(), E.stopPropagation(), T.current(), s.current?.focus());
        },
        onBlur: (E) => {
          const x = E.relatedTarget;
          t && x && !w.current?.contains(x) && !s.current?.contains(x) && T.current();
        },
        children: g
      }
    ) }) }),
    document.body
  ) : null;
}
function xe(t, s, e, n) {
  if (t.key === "ArrowLeft" || t.key === "ArrowRight") return;
  const i = Ht(t.key, e, s.length);
  if (i === null) return;
  t.preventDefault(), n(s[i]), t.currentTarget.parentElement?.querySelectorAll('[role="radio"]')?.[i]?.focus();
}
const Rr = (t) => t.split(/\s+/).map((s) => s[0]).slice(0, 2).join("");
function Ir({
  versions: t,
  openId: s,
  productionId: e,
  pickId: n,
  canUndo: i,
  now: h,
  reduced: f,
  listRef: u,
  onPick: g,
  onCompare: p,
  onPromote: d,
  onUndo: l
}) {
  const w = Math.max(0, t.findIndex((_) => _.id === n)), T = t[w], E = t.find((_) => _.id === e), x = E ? i ? `${E.label} is in production` : `Production serves ${E.label}` : "No version is in production", y = A(null), b = A(null), O = kt(2, Pt, ([_, D]) => {
    y.current && (y.current.style.transform = _ || D ? `translate(${_}px, ${D}px)` : "");
  });
  return tt(() => {
    const _ = y.current;
    if (!_) {
      b.current = null;
      return;
    }
    const [D, R] = O.value, G = _.getBoundingClientRect(), U = { id: e, x: G.left - D, y: G.top - R }, Z = b.current;
    b.current = U, !(!Z || Z.id === U.id || f) && (O.set([Z.x - U.x + D, Z.y - U.y + R], !1), O.set([0, 0], !0));
  }, [e, f]), /* @__PURE__ */ m(st, { children: [
    /* @__PURE__ */ o("div", { ref: u, className: r.versionList, role: "radiogroup", "aria-label": "Pick a version to compare or promote", children: t.map((_, D) => /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": D === w,
        tabIndex: D === w ? 0 : -1,
        className: r.versionRow,
        "data-on": D === w || void 0,
        onClick: () => g(_.id),
        onKeyDown: (R) => xe(R, t, w, (G) => g(G.id)),
        children: [
          /* @__PURE__ */ o("span", { className: r.avatar, role: "img", "aria-label": _.author.name, children: _.author.avatar ? /* @__PURE__ */ o("img", { alt: "", src: _.author.avatar, decoding: "async" }) : Rr(_.author.name) }),
          /* @__PURE__ */ m("span", { className: r.versionText, children: [
            /* @__PURE__ */ o("span", { className: r.versionMessage, children: _.message }),
            /* @__PURE__ */ m("span", { className: r.versionMeta, children: [
              /* @__PURE__ */ m("span", { className: r.versionMetaText, children: [
                /* @__PURE__ */ o("span", { className: r.versionLabel, children: _.label }),
                " · ",
                _.author.name,
                " · ",
                _o(_.createdAt, h)
              ] }),
              /* @__PURE__ */ o("span", { className: r.versionSlot, children: _.id === e && /* @__PURE__ */ m("span", { ref: y, className: r.prodMarker, children: [
                /* @__PURE__ */ o("span", { className: r.liveDot, "aria-hidden": "true" }),
                "Production"
              ] }) })
            ] })
          ] })
        ]
      },
      _.id
    )) }),
    /* @__PURE__ */ m("div", { className: r.menuActions, children: [
      /* @__PURE__ */ m("button", { type: "button", className: r.menuAction, disabled: T.id === s, onClick: p, children: [
        /* @__PURE__ */ o(Ve, {}),
        "Compare with ",
        T.label
      ] }),
      /* @__PURE__ */ m("button", { type: "button", className: r.menuAction, disabled: T.id === e, onClick: d, children: [
        /* @__PURE__ */ o(We, {}),
        "Promote to production"
      ] })
    ] }),
    /* @__PURE__ */ m("div", { className: r.menuStatus, role: "status", children: [
      /* @__PURE__ */ o(ft, { value: x, reduced: f, children: x }),
      i && /* @__PURE__ */ o("span", { className: r.menuUndo, children: /* @__PURE__ */ o("button", { type: "button", className: r.button, onClick: l, children: "Undo" }) })
    ] })
  ] });
}
const Ur = { claude: "Claude", openai: "GPT", gemini: "Gemini" }, Or = Ut.map((t) => ({ value: t.id, label: t.short }));
function Gr({
  models: t,
  modelId: s,
  effort: e,
  reduced: n,
  listRef: i,
  onModel: h,
  onEffort: f
}) {
  const u = Math.max(0, t.findIndex((d) => d.id === s)), g = [...new Set(t.filter((d) => d.sample).map((d) => Ur[d.mark]))], p = `Input · output per 1M tokens.${g.length ? ` ${g.join(" and ")} prices are samples.` : ""}`;
  return /* @__PURE__ */ m(st, { children: [
    /* @__PURE__ */ o("div", { ref: i, className: r.modelList, role: "radiogroup", "aria-label": "Model", children: t.map((d, l) => /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": l === u,
        tabIndex: l === u ? 0 : -1,
        className: r.modelRow,
        "data-on": l === u || void 0,
        onClick: () => h(d.id),
        onKeyDown: (w) => xe(w, t, u, (T) => h(T.id)),
        children: [
          /* @__PURE__ */ o(ye, { mark: d.mark, className: r.mark }),
          /* @__PURE__ */ o("span", { className: r.modelRowName, children: d.name }),
          /* @__PURE__ */ m(
            "span",
            {
              className: r.modelPrice,
              "aria-label": `${Nt(d.input)} input, ${Nt(d.output)} output per million tokens${d.sample ? ", sample price" : ""}`,
              children: [
                Nt(d.input),
                " · ",
                Nt(d.output)
              ]
            }
          ),
          /* @__PURE__ */ o(Bt, { className: r.modelCheck })
        ]
      },
      d.id
    )) }),
    /* @__PURE__ */ m("div", { className: r.effortRow, children: [
      /* @__PURE__ */ o("span", { className: r.effortLabel, children: "Effort" }),
      /* @__PURE__ */ o(we, { label: "Effort", options: Or, value: e, onChange: f, className: r.effortSeg, reduced: n })
    ] }),
    /* @__PURE__ */ o("p", { className: r.menuNote, children: p })
  ] });
}
const lt = "​", Fr = /\{\{[A-Za-z_][\w.-]*\}\}$/, Br = /^\{\{[A-Za-z_][\w.-]*\}\}/, Pr = /\{\{\s*([A-Za-z_][\w.-]*)?$/, Hr = 600, Kt = (t) => t instanceof HTMLElement && t.dataset.var !== void 0;
function gt(t) {
  return t.nodeType === Node.TEXT_NODE ? t.data.replaceAll(lt, "").length : Kt(t) ? t.dataset.var.length + 4 : t.nodeName === "BR" ? 1 : [...t.childNodes].reduce((s, e) => s + gt(e), 0);
}
function Ne(t) {
  return t.nodeType === Node.TEXT_NODE ? t.data.replaceAll(lt, "") : Kt(t) ? `{{${t.dataset.var}}}` : t.nodeName === "BR" ? `
` : [...t.childNodes].map(Ne).join("");
}
function Gt(t, s, e) {
  if (s === t) return [...t.childNodes].slice(0, e).reduce((i, h) => i + gt(h), 0);
  let n = 0;
  for (const i of t.childNodes) {
    if (i === s || i.contains(s))
      return i.nodeType === Node.TEXT_NODE ? n + i.data.slice(0, e).replaceAll(lt, "").length : Kt(i) ? n + gt(i) : n + Gt(i, s, e);
    n += gt(i);
  }
  return n;
}
function Kr(t, s) {
  let e = s;
  for (const n of t.childNodes) {
    const i = gt(n);
    if (n.nodeType === Node.TEXT_NODE && e <= i) {
      const h = n.data;
      let f = 0, u = 0;
      for (; u < h.length && (f < e || h[u] === lt); )
        h[u] !== lt && f++, u++;
      return [n, u];
    }
    if (n.nodeType !== Node.TEXT_NODE && e < i) return [t, [...t.childNodes].indexOf(n) + 1];
    e -= i;
  }
  return [t, t.childNodes.length];
}
function de(t, s) {
  const e = be(s), n = [];
  e.forEach((u, g) => {
    if (u.kind === "text") return n.push(u.text);
    const p = e[g - 1], d = e[g + 1];
    (!p || p.kind === "var" || p.text.endsWith(`
`)) && n.push(lt), n.push({ name: u.name }), (!d || d.kind === "text" && d.text.startsWith(`
`)) && n.push(lt);
  }), s.endsWith(`
`) && n.push(lt);
  const i = document.createDocumentFragment();
  let h = "";
  const f = () => {
    h && i.append(h), h = "";
  };
  for (const u of n) {
    if (typeof u == "string") {
      h += u;
      continue;
    }
    f();
    const g = document.createElement("span");
    g.contentEditable = "false", g.dataset.var = u.name, g.className = r.varChip, g.textContent = u.name, i.append(g);
  }
  f(), t.replaceChildren(i), t.dataset.empty = String(s === "");
}
function Vr({
  value: t,
  onChange: s,
  variables: e,
  toneOf: n,
  label: i,
  missing: h,
  activeVariable: f = null,
  flash: u = null,
  onChipClick: g,
  onSubmit: p,
  placeholder: d,
  className: l,
  onKeyDown: w,
  ...T
}) {
  const E = Ft(), x = A(null), y = A(t), b = A({ past: [], future: [], typedAt: 0 }), O = A(null), [_, D] = P(null), R = A({ onChange: s, variables: e, toneOf: n, missing: h, activeVariable: f });
  R.current = { onChange: s, variables: e, toneOf: n, missing: h, activeVariable: f };
  const G = () => {
    const { toneOf: a, missing: v, activeVariable: N } = R.current;
    for (const k of x.current?.querySelectorAll("[data-var]") ?? []) {
      const L = k.dataset.var;
      k.dataset.tone = String(a(L)), k.toggleAttribute("data-missing", !!v?.includes(L)), k.toggleAttribute("data-active", N === L);
    }
  }, U = () => {
    const a = x.current, v = getSelection();
    if (!a || !v?.rangeCount || !a.contains(v.anchorNode)) return [y.current.length, y.current.length];
    const N = Gt(a, v.anchorNode, v.anchorOffset), k = Gt(a, v.focusNode, v.focusOffset);
    return [Math.min(N, k), Math.max(N, k)];
  }, Z = (a) => {
    const v = x.current;
    if (!v || document.activeElement !== v) return;
    const [N, k] = Kr(v, a);
    getSelection()?.setBaseAndExtent(N, k, N, k);
  }, z = () => {
    const a = x.current;
    if (!a || document.activeElement !== a) return D(null);
    const [v, N] = U(), k = v === N ? y.current.slice(0, v).match(Pr) : null;
    if (!k || O.current === k.index) return D(null);
    O.current = null;
    const L = k[1] ?? "", ot = R.current.variables, V = ot.filter((C) => C.toLowerCase().startsWith(L.toLowerCase())).map((C) => ({ name: C }));
    if (L && !ot.includes(L) && V.push({ name: L, add: !0 }), !V.length) return D(null);
    const $ = getSelection().getRangeAt(0), S = $.getClientRects()[0] ?? $.getBoundingClientRect();
    D((C) => ({ from: k.index, items: V, active: C && C.from === k.index ? Math.min(C.active, V.length - 1) : 0, x: S.left - 10, y: S.bottom + 6 }));
  }, et = (a, v, N, k) => {
    const L = b.current, ot = performance.now();
    (!N || ot - L.typedAt > Hr) && L.past.push({ value: y.current, caret: k }), L.past.length > 200 && L.past.shift(), L.future = [], L.typedAt = N ? ot : 0;
    const V = ne(a);
    F(V, ne(a.slice(0, v)).length);
  }, F = (a, v) => {
    y.current = a, x.current && de(x.current, a), G(), Z(v), R.current.onChange(a), z();
  }, Y = (a, v) => {
    const N = a.pop();
    N && (v.push({ value: y.current, caret: U()[0] }), b.current.typedAt = 0, F(N.value, N.caret));
  }, W = () => Y(b.current.past, b.current.future), H = () => Y(b.current.future, b.current.past), rt = (a, v = !1) => {
    const [N, k] = U(), L = y.current;
    et(L.slice(0, N) + a + L.slice(k), N + a.length, v, N);
  }, I = (a, v, N) => {
    if (a === v) return;
    const k = y.current;
    et(k.slice(0, a) + k.slice(v), a, !1, N);
  }, mt = () => {
    const [a, v] = U();
    if (a !== v) return I(a, v, a);
    const N = y.current.slice(0, a).match(/(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?\s*$/);
    I(a - N[0].length, a, a);
  }, j = (a) => {
    if (!_) return;
    const [v] = U(), N = y.current, k = `{{${a}}}`;
    et(N.slice(0, _.from) + k + N.slice(v), _.from + k.length, !1, v), D(null);
  };
  tt(() => {
    if (t === y.current && x.current?.dataset.empty !== void 0) return;
    const a = Math.min(U()[0], t.length);
    y.current = t, x.current && de(x.current, t), G(), Z(a);
  }, [t]), tt(G, [h, f, n]), ct(() => {
    if (u)
      for (const a of x.current?.querySelectorAll(`[data-var="${CSS.escape(u.name)}"]`) ?? [])
        a.removeAttribute("data-flash"), a.offsetWidth, a.setAttribute("data-flash", "");
  }, [u?.at]), ct(() => {
    const a = x.current;
    if (!a) return;
    const v = ($) => {
      const [S, C] = U(), Q = y.current, nt = S === C;
      switch ($.inputType) {
        case "insertText":
        case "insertReplacementText":
        case "insertFromPaste":
        case "insertFromDrop":
        case "insertFromYank": {
          $.preventDefault();
          const B = ($.data ?? $.dataTransfer?.getData("text/plain") ?? "").replace(/\r\n?/g, `
`);
          B && rt(B, $.inputType === "insertText");
          return;
        }
        case "insertParagraph":
        case "insertLineBreak":
          return $.preventDefault(), rt(`
`);
        case "deleteContentBackward": {
          if ($.preventDefault(), !nt) return I(S, C, S);
          const B = Q.slice(0, S).match(Fr), ut = B ? B[0].length : Q.codePointAt(S - 2) > 65535 ? 2 : 1;
          return I(Math.max(0, S - ut), S, S);
        }
        case "deleteContentForward": {
          if ($.preventDefault(), !nt) return I(S, C, S);
          const B = Q.slice(C).match(Br), ut = B ? B[0].length : (Q.codePointAt(C) ?? 0) > 65535 ? 2 : 1;
          return I(C, Math.min(Q.length, C + ut), C);
        }
        case "deleteWordBackward":
          return $.preventDefault(), mt();
        case "deleteWordForward": {
          if ($.preventDefault(), !nt) return I(S, C, S);
          const B = Q.slice(C).match(/^\s*(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?/);
          return I(C, C + B[0].length, C);
        }
        case "deleteSoftLineBackward":
        case "deleteHardLineBackward": {
          if ($.preventDefault(), !nt) return I(S, C, S);
          const B = Q.lastIndexOf(`
`, S - 1) + 1;
          return I(B === S ? Math.max(0, S - 1) : B, S, S);
        }
        case "deleteSoftLineForward":
        case "deleteHardLineForward": {
          if ($.preventDefault(), !nt) return I(S, C, S);
          const B = Q.indexOf(`
`, C);
          return I(C, B < 0 ? Q.length : B === C ? C + 1 : B, C);
        }
        case "deleteByCut":
        case "deleteByDrag":
        case "deleteContent":
          return $.preventDefault(), I(S, C, S);
        case "historyUndo":
          return $.preventDefault(), W();
        case "historyRedo":
          return $.preventDefault(), H();
        case "insertCompositionText":
          return;
        default:
          $.preventDefault();
      }
    }, N = ($) => {
      if ($.isComposing) return;
      const S = Ne(a);
      if (S === y.current) return;
      const C = U()[0];
      et(S, C, !0, C);
    }, k = () => N(new InputEvent("input")), L = ($) => {
      const [S, C] = U();
      S !== C && ($.preventDefault(), $.clipboardData?.setData("text/plain", y.current.slice(S, C)), $.type === "cut" && I(S, C, S));
    }, ot = ($) => {
      $.preventDefault();
      const S = $.clipboardData?.getData("text/plain").replace(/\r\n?/g, `
`);
      S && rt(S);
    }, V = () => {
      document.activeElement === a && z();
    };
    return a.addEventListener("beforeinput", v), a.addEventListener("input", N), a.addEventListener("compositionend", k), a.addEventListener("copy", L), a.addEventListener("cut", L), a.addEventListener("paste", ot), document.addEventListener("selectionchange", V), () => {
      a.removeEventListener("beforeinput", v), a.removeEventListener("input", N), a.removeEventListener("compositionend", k), a.removeEventListener("copy", L), a.removeEventListener("cut", L), a.removeEventListener("paste", ot), document.removeEventListener("selectionchange", V);
    };
  }, []);
  const vt = (a) => {
    if (w?.(a), a.defaultPrevented) return;
    const v = a.metaKey || a.ctrlKey;
    if (_ && !v) {
      const N = _.items.length;
      if (a.key === "ArrowDown" || a.key === "ArrowUp") {
        a.preventDefault();
        const k = (_.active + (a.key === "ArrowDown" ? 1 : N - 1)) % N;
        return D({ ..._, active: k });
      }
      if (a.key === "Enter" || a.key === "Tab")
        return a.preventDefault(), j(_.items[_.active].name);
      if (a.key === "Escape")
        return a.preventDefault(), a.stopPropagation(), O.current = _.from, D(null);
    }
    if (a.key === "Backspace" && a.ctrlKey && !a.metaKey)
      return a.preventDefault(), mt();
    if (v && a.key === "Enter")
      return a.preventDefault(), a.stopPropagation(), p?.();
    if (v && a.key.toLowerCase() === "z")
      return a.preventDefault(), a.shiftKey ? H() : W();
    a.ctrlKey && a.key.toLowerCase() === "y" && (a.preventDefault(), H());
  }, X = _ !== null;
  return /* @__PURE__ */ m(st, { children: [
    /* @__PURE__ */ o(
      "div",
      {
        ref: x,
        className: dt(r.editable, l),
        contentEditable: !0,
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": i,
        "aria-autocomplete": "list",
        "aria-controls": X ? E : void 0,
        "aria-activedescendant": X ? `${E}-${_.active}` : void 0,
        tabIndex: 0,
        spellCheck: !1,
        "data-placeholder": d,
        onKeyDown: vt,
        onBlur: () => D(null),
        onClick: (a) => {
          const v = a.target.closest?.("[data-var]");
          v instanceof HTMLElement && v.dataset.var && g?.(v.dataset.var);
        },
        ...T
      }
    ),
    X && he(
      /* @__PURE__ */ o("div", { className: dt(r.layer, r.suggest), style: { top: _.y, left: _.x }, children: /* @__PURE__ */ o("ul", { id: E, role: "listbox", "aria-label": "Variables", className: r.suggestList, children: _.items.map(({ name: a, add: v }, N) => /* @__PURE__ */ m(
        "li",
        {
          id: `${E}-${N}`,
          role: "option",
          "aria-selected": N === _.active,
          className: r.suggestOption,
          "data-tone": v ? void 0 : n(a),
          onMouseDown: (k) => k.preventDefault(),
          onMouseMove: () => N !== _.active && D({ ..._, active: N }),
          onClick: () => j(a),
          children: [
            v ? /* @__PURE__ */ o(ze, { className: r.suggestIcon }) : /* @__PURE__ */ o("span", { className: r.suggestDot, "aria-hidden": "true" }),
            /* @__PURE__ */ o("span", { className: r.suggestName, children: v ? /* @__PURE__ */ m(st, { children: [
              "Add ",
              /* @__PURE__ */ o("span", { className: r.suggestNew, children: a })
            ] }) : a })
          ]
        },
        v ? `+${a}` : a
      )) }) }),
      document.body
    )
  ] });
}
const pe = 0.04, Wr = 160, fe = /\n[^\S\n]*\n/;
class zr {
  text = "";
  ended = !1;
  shown = 0;
  paragraph = null;
  /** Up to `n` whole words after what is shown, stopping at a blank line. */
  next(s) {
    const e = this.text, n = /^\s*/.exec(e.slice(this.shown))[0], i = this.shown > 0 && fe.test(n), h = this.shown === 0 || i ? this.shown + n.length : this.shown, f = /(\S+)(\s*)/g;
    f.lastIndex = this.shown + n.length;
    let u = -1;
    for (let g = 0; g < s; g++) {
      const p = f.exec(e);
      if (!p) break;
      const d = p.index + p[1].length, l = !this.ended && p.index + p[0].length === e.length;
      if (l && !p[2]) break;
      const w = fe.test(p[2]) || l && p[2].includes(`
`);
      if (u = w ? d : p.index + p[0].length, w) break;
    }
    return u < 0 ? null : { text: e.slice(h, u), fresh: i, end: u };
  }
  backlog() {
    return this.text.slice(this.shown).match(/\S+/g)?.length ?? 0;
  }
}
function qr(t, s) {
  const [e, n] = P(null), i = A(0), h = A(null), f = A(null), u = (l) => {
    f.current = l, n(l);
  }, g = () => {
    const l = h.current;
    l && (l.abort.abort(), l.ticker.stop(), clearTimeout(l.timer), h.current = null);
  };
  return ct(() => g, []), { run: e, start: (l) => {
    g();
    const w = ++i.current, T = !l.onRun, E = performance.now(), x = new AbortController(), y = new zr();
    t.current?.replaceChildren();
    const b = { id: w, status: "thinking", caseLabel: l.caseLabel, model: l.model, effort: l.effort, simulated: T, text: "" };
    u(b), s(`Running ${l.caseLabel} on ${l.model.name}${T ? ", simulated" : ""}`);
    const O = (F) => {
      g(), u({ ...b, status: "error", error: F }), s(`Run failed. ${F}`);
    }, _ = () => {
      g();
      const F = y.text.trim(), Y = Ot(F), W = l.inputTokens + Y, H = {
        seconds: yo(performance.now() - E),
        tokens: W,
        cost: mo((l.inputTokens * l.model.input + Y * l.model.output) / 1e6)
      };
      u({ ...b, status: "done", text: F, stats: H }), s(`Reply ready, ${T ? "simulated, " : ""}${H.seconds}, ${W} tokens, ${H.cost}`);
    };
    let D = 0, R = 0, G = null, U = 0;
    const Z = (F) => {
      if (G) {
        const I = Math.floor((performance.now() - R) / 1e3 * Wr) + 1;
        for (; U < Math.min(I, G.length); ) y.text += G[U++];
        y.ended = U === G.length;
      }
      if (D += F, D < pe) return !0;
      D %= pe;
      const Y = y.backlog(), W = 3 + Math.floor(Math.random() * 4) + Math.max(0, Math.floor((Y - 12) / 4)), H = y.next(W);
      if (!H)
        return y.ended ? (_(), !1) : !0;
      const rt = t.current;
      if (rt && H.text) {
        (!y.paragraph || H.fresh) && (y.paragraph = document.createElement("p"), y.paragraph.className = r.replyParagraph, rt.append(y.paragraph));
        const I = document.createElement("span");
        I.className = r.chunk, I.textContent = H.text, y.paragraph.append(I);
      }
      return y.shown = H.end, f.current?.id === w && f.current.status === "thinking" && u({ ...b, status: "streaming" }), !0;
    }, z = new ge(Z), et = { abort: x, ticker: z, timer: 0, stream: y };
    if (h.current = et, T) {
      et.timer = window.setTimeout(() => {
        if (l.simulated.fail) return O(`${l.model.name} is overloaded right now (529). Nothing was billed, so it is safe to retry.`);
        G = l.simulated.text.match(/\S+\s*/g) ?? [], R = performance.now(), z.kick();
      }, so[l.effort]);
      return;
    }
    z.kick(), (async () => {
      try {
        const F = await l.onRun(l.request, x.signal);
        if (typeof F == "string") y.text = F;
        else for await (const Y of F) {
          if (x.signal.aborted) return;
          y.text += Y;
        }
        y.ended = !0;
      } catch (F) {
        if (x.signal.aborted) return;
        O(F instanceof Error ? F.message : String(F));
      }
    })();
  }, stop: () => {
    const l = h.current, w = f.current;
    if (!l || !w || w.status !== "thinking" && w.status !== "streaming") return;
    const T = l.stream.text.slice(0, l.stream.shown).trim();
    g(), u({ ...w, status: "stopped", text: T }), s("Run stopped");
  } };
}
const ht = [
  { id: "system", tab: "System", label: "System prompt", placeholder: "Describe how the model should behave" },
  { id: "user", tab: "User", label: "User prompt", placeholder: "Write the message, with {{variables}}" }
], Zr = 28, ke = (t) => Ut.find((s) => s.id === t) ?? Ut[2];
function It({ text: t, toneOf: s }) {
  return /* @__PURE__ */ o(st, { children: be(t).map(
    (e, n) => e.kind === "text" ? /* @__PURE__ */ o(Pe, { children: e.text }, n) : /* @__PURE__ */ o("span", { className: r.varChip, "data-tone": s(e.name), "data-static": "", children: e.name }, n)
  ) });
}
function Yr({ run: t, toneOf: s }) {
  if (t.kind === "same") return /* @__PURE__ */ o(It, { text: t.text, toneOf: s });
  const e = t.kind === "add", n = t.text.match(/^(\{\{[A-Za-z_][\w.-]*\}\}|\S+)/)?.[0] ?? "";
  return /* @__PURE__ */ m(e ? "ins" : "del", { className: e ? r.added : r.removed, children: [
    /* @__PURE__ */ o("span", { className: r.srOnly, children: e ? "Added: " : "Removed: " }),
    /* @__PURE__ */ m("span", { className: r.diffLead, children: [
      /* @__PURE__ */ o("span", { className: r.diffSign, "aria-hidden": "true", children: e ? "+" : "−" }),
      /* @__PURE__ */ o(It, { text: n, toneOf: s })
    ] }),
    /* @__PURE__ */ o(It, { text: t.text.slice(n.length), toneOf: s })
  ] });
}
function jr({ text: t, disabled: s }) {
  const [e, n] = P(!1);
  return ct(() => {
    if (!e) return;
    const i = setTimeout(() => n(!1), 1400);
    return () => clearTimeout(i);
  }, [e]), /* @__PURE__ */ m(st, { children: [
    /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: r.copy,
        "aria-label": "Copy reply",
        "data-copy-state": e ? "copied" : "idle",
        disabled: s,
        onClick: () => navigator.clipboard?.writeText(t).then(() => n(!0), () => {
        }),
        children: e ? /* @__PURE__ */ o(Bt, { width: 16, height: 16 }, "done") : /* @__PURE__ */ o(qe, {}, "copy")
      }
    ),
    /* @__PURE__ */ o("span", { className: r.srOnly, role: "status", "aria-live": "polite", children: e ? "Copy reply: Copied" : "" })
  ] });
}
const Xr = {
  thinking: { label: "Thinking", shimmer: !0 },
  streaming: { label: "Writing", shimmer: !0 },
  done: { label: "Reply", icon: /* @__PURE__ */ o(Bt, { className: r.statusIcon }) },
  stopped: { label: "Stopped", icon: /* @__PURE__ */ o(me, { className: r.statusIcon }) },
  error: { label: "Run failed", icon: /* @__PURE__ */ o(Ke, { className: r.statusIcon }) }
};
function ue(t) {
  const s = t.simulated ? "Simulated · " : "";
  return t.status === "done" && t.stats ? `${s}${t.stats.seconds} · ${t.stats.tokens} tokens · ${t.stats.cost}` : t.status === "error" ? `${t.simulated ? "Simulated error" : "Error"} · ${t.model.name}` : `${s}${t.model.name} · ${ke(t.effort).long} effort`;
}
function en({
  name: t = "Support reply",
  versions: s = Tt,
  versionId: e,
  productionId: n,
  template: i,
  variables: h,
  testCases: f = re,
  models: u = po,
  defaultModel: g = "claude-sonnet-5-5",
  defaultEffort: p,
  now: d,
  onRun: l,
  onPromote: w,
  onTemplateChange: T,
  className: E
}) {
  const x = Ft(), y = Je(), b = s.find((c) => c.id === e) ?? s[0], O = d !== void 0 ? new Date(d).getTime() : s === Tt ? Date.parse(lo) : Date.now(), [_, D] = P(() => i ?? { system: b.system, user: b.user }), [R, G] = P("system"), [U, Z] = P(f[0]?.id ?? ""), [z, et] = P(() => ({ ...f[0]?.values })), [F, Y] = P(g), W = u.find((c) => c.id === F) ?? u[0], [H, rt] = P(p ?? W.defaultEffort), [I, mt] = P(n === void 0 ? b.id : n), [j, vt] = P(null), [X, a] = P(() => (s.find((c) => c.id !== b.id) ?? b).id), [v, N] = P(null), [k, L] = P(null), [ot, V] = P(""), [$, S] = P(null), [C, Q] = P(null), nt = A(null), B = A(null), ut = A(null), Vt = A(null), Ct = A(null), Wt = A(null), zt = A(null), qt = A(/* @__PURE__ */ new Set()), { run: K, start: Se, stop: Ce } = qr(zt, V);
  _e(Ct, Wt, '[role="tab"]', ht.findIndex((c) => c.id === R), y);
  const it = f.find((c) => c.id === U) ?? f[0], Zt = h ?? (s === Tt ? io : ae(b.system, b.user)), Yt = ae(_.system, _.user), Mt = [...Zt, ...Yt.filter((c) => !Zt.includes(c))], At = (c) => Math.max(0, Mt.indexOf(c)) % 4 + 1, jt = Mt.filter((c) => Yt.includes(c)), Me = jt.filter((c) => !z[c]), Ae = (c) => Math.max((z[c] ?? "").length, ...f.map((M) => (M.values[c] ?? "").length)) > Zr, J = v ? s.find((c) => c.id === v) : void 0, yt = J ? bo(J[R], _[R]) : null, at = K?.status === "thinking" || K?.status === "streaming", Xt = ke(H), Et = (c) => s.find((M) => M.id === c)?.label ?? "", Ee = (c, M) => {
    if (_[c] === M) return;
    const q = { ..._, [c]: M };
    D(q), T?.(q);
  }, bt = () => {
    if (!it) return;
    const c = { system: Dt(_.system, z), user: Dt(_.user, z) }, M = !l && f === re && it.id === fo && !qt.current.has(it.id);
    M && qt.current.add(it.id), Se({
      request: { template: _, rendered: c, values: { ...z }, model: W.id, effort: H, testCaseId: it.id, versionId: b.id },
      caseLabel: it.label,
      model: W,
      effort: H,
      inputTokens: Ot(`${c.system} ${c.user}`),
      onRun: l,
      simulated: { text: ho(it, z), fail: M }
    });
  }, $e = (c) => {
    const M = f.find((q) => q.id === c);
    M && (Z(c), et({ ...M.values }), V(`${M.label} test case loaded`));
  }, Le = (c) => {
    const M = u.find((q) => q.id === c);
    M && (Y(c), rt(M.defaultEffort), V(`${M.name} selected, ${M.defaultEffort} effort`));
  }, Te = (c) => {
    rt(c), V(`${c} effort`);
  }, De = () => {
    N(X), L(null), V(`Comparing ${Et(X)} with ${b.label}`), nt.current?.focus();
  }, Qt = () => {
    N(null), V("Back to editing");
  }, Re = () => {
    const c = I;
    mt(X), vt({ from: c, to: X }), w?.(X, c), V(`${Et(X)} promoted to production. Undo is available.`);
  }, Ie = () => {
    j && (mt(j.from), vt(null), j.from && w?.(j.from, j.to), V(`Promotion undone. ${j.from ? `Production serves ${Et(j.from)}.` : "No version is in production."}`));
  }, Ue = (c) => document.getElementById(`${x}-field-${c}`)?.focus(), Oe = (c) => {
    (c.metaKey || c.ctrlKey) && c.key === "Enter" ? (c.preventDefault(), bt()) : c.key === "Escape" && v && (c.preventDefault(), Qt());
  }, Ge = (c) => {
    if (c.key === "ArrowUp" || c.key === "ArrowDown") return;
    const M = Ht(c.key, ht.findIndex((q) => q.id === R), ht.length);
    M !== null && (c.preventDefault(), G(ht[M].id), Ct.current?.querySelectorAll('[role="tab"]')[M]?.focus());
  }, $t = I === b.id, Lt = $t ? "Production" : b.id === s[0].id ? "Latest" : "", Fe = Ot(Dt(_[R], z)), wt = K ? Xr[K.status] : null, Jt = !!K && (K.status === "done" || K.status === "stopped") && K.text.length > 0;
  return /* @__PURE__ */ m("div", { className: dt(r.root, E), children: [
    /* @__PURE__ */ m("section", { className: r.card, "aria-label": `${t} prompt`, onKeyDown: Oe, children: [
      /* @__PURE__ */ m("header", { className: r.header, children: [
        /* @__PURE__ */ m("div", { className: r.titleGroup, children: [
          /* @__PURE__ */ o("h2", { className: r.title, children: t }),
          /* @__PURE__ */ m(
            "button",
            {
              ref: nt,
              type: "button",
              "aria-haspopup": "dialog",
              "aria-expanded": k === "version",
              "data-state": k === "version" ? "open" : "closed",
              "aria-label": `Version ${b.label}${$t ? ", in production" : ""}. Open versions`,
              className: r.chip,
              onClick: () => L((c) => c === "version" ? null : "version"),
              children: [
                /* @__PURE__ */ o("span", { className: r.chipVersion, children: b.label }),
                Lt && /* @__PURE__ */ m(ft, { value: Lt, className: r.chipState, reduced: y, children: [
                  $t && /* @__PURE__ */ o("span", { className: r.liveDot, "aria-hidden": "true" }),
                  Lt
                ] }),
                /* @__PURE__ */ o(te, { className: r.chevron })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ m(
          "button",
          {
            ref: B,
            type: "button",
            "aria-haspopup": "dialog",
            "aria-expanded": k === "model",
            "data-state": k === "model" ? "open" : "closed",
            "aria-label": `Model ${W.name}, ${Xt.long} effort. Change model`,
            className: dt(r.chip, r.modelChip),
            onClick: () => L((c) => c === "model" ? null : "model"),
            children: [
              /* @__PURE__ */ m(ft, { value: W.id, reduced: y, children: [
                /* @__PURE__ */ o(ye, { mark: W.mark, className: r.mark }),
                /* @__PURE__ */ o("span", { children: W.short })
              ] }),
              /* @__PURE__ */ o(ft, { value: H, className: r.chipState, reduced: y, children: Xt.short }),
              /* @__PURE__ */ o(te, { className: r.chevron })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ m("div", { className: r.editor, children: [
        /* @__PURE__ */ m("div", { className: r.editorBar, children: [
          /* @__PURE__ */ m("div", { ref: Ct, className: r.tabs, role: "tablist", "aria-label": "Prompt part", children: [
            /* @__PURE__ */ o("span", { ref: Wt, className: r.highlight, "aria-hidden": "true" }),
            ht.map((c) => {
              const M = !!J && J[c.id] !== _[c.id];
              return /* @__PURE__ */ o(
                "button",
                {
                  id: `${x}-tab-${c.id}`,
                  type: "button",
                  className: r.tab,
                  role: "tab",
                  "aria-selected": R === c.id,
                  "aria-controls": `${x}-${c.id}`,
                  tabIndex: R === c.id ? 0 : -1,
                  "data-on": R === c.id || void 0,
                  onClick: () => G(c.id),
                  onKeyDown: Ge,
                  children: /* @__PURE__ */ m("span", { className: r.segLabel, children: [
                    c.tab,
                    M && /* @__PURE__ */ m(st, { children: [
                      /* @__PURE__ */ o("span", { className: r.tabDot, "aria-hidden": "true" }),
                      /* @__PURE__ */ o("span", { className: r.srOnly, children: ", changed" })
                    ] })
                  ] })
                },
                c.id
              );
            })
          ] }),
          /* @__PURE__ */ o("div", { className: r.corner, children: yt ? /* @__PURE__ */ m("div", { className: r.cornerItem, children: [
            /* @__PURE__ */ m("span", { className: r.diffStats, children: [
              /* @__PURE__ */ m("span", { className: r.statAdd, children: [
                /* @__PURE__ */ o("span", { "aria-hidden": "true", children: "+" }),
                yt.added,
                /* @__PURE__ */ o("span", { className: r.srOnly, children: " words added" })
              ] }),
              /* @__PURE__ */ m("span", { className: r.statRemove, children: [
                /* @__PURE__ */ o("span", { "aria-hidden": "true", children: "−" }),
                yt.removed,
                /* @__PURE__ */ o("span", { className: r.srOnly, children: " words removed" })
              ] })
            ] }),
            /* @__PURE__ */ o("button", { type: "button", className: r.button, onClick: Qt, children: "Back to editing" })
          ] }, "diff") : /* @__PURE__ */ o("div", { className: r.cornerItem, children: /* @__PURE__ */ m("span", { className: r.tokens, children: [
            /* @__PURE__ */ o(Dr, { value: Fe }),
            /* @__PURE__ */ o("span", { children: "tokens" })
          ] }) }, "tokens") })
        ] }),
        /* @__PURE__ */ o(Rt, { reduced: y, children: /* @__PURE__ */ m("div", { className: r.editorStack, children: [
          ht.map((c) => {
            const M = !!J || R !== c.id;
            return /* @__PURE__ */ o(
              "div",
              {
                id: `${x}-${c.id}`,
                role: "tabpanel",
                "aria-labelledby": `${x}-tab-${c.id}`,
                className: r.pane,
                "data-hidden": M || void 0,
                inert: M,
                children: /* @__PURE__ */ o(
                  Vr,
                  {
                    value: _[c.id],
                    onChange: (q) => Ee(c.id, q),
                    variables: Mt,
                    toneOf: At,
                    label: c.label,
                    missing: Me,
                    activeVariable: $,
                    flash: C,
                    onChipClick: Ue,
                    onSubmit: bt,
                    placeholder: c.placeholder,
                    "aria-describedby": `${x}-hint`,
                    contentEditable: !M,
                    tabIndex: M ? -1 : 0
                  }
                )
              },
              c.id
            );
          }),
          J && yt && /* @__PURE__ */ o("div", { className: r.diffPane, role: "region", "aria-label": `Changes from ${J.label} to ${b.label}, ${R} prompt`, children: /* @__PURE__ */ o("div", { className: r.diffText, children: yt.runs.map((c, M) => /* @__PURE__ */ o(Yr, { run: c, toneOf: At }, M)) }) })
        ] }) }),
        /* @__PURE__ */ o("div", { className: r.hint, id: `${x}-hint`, children: /* @__PURE__ */ o(ft, { value: J ? `compare-${J.id}` : "edit", reduced: y, children: J ? /* @__PURE__ */ m(st, { children: [
          /* @__PURE__ */ m("span", { className: r.hintVersions, children: [
            J.label,
            " to ",
            b.label
          ] }),
          /* @__PURE__ */ o("span", { className: r.legendAdd, children: "+ added" }),
          /* @__PURE__ */ o("span", { className: r.legendRemove, children: "− removed" })
        ] }) : /* @__PURE__ */ m(st, { children: [
          "Type ",
          /* @__PURE__ */ o("span", { className: r.hintKey, children: "{{" }),
          " to add a variable"
        ] }) }) })
      ] }),
      /* @__PURE__ */ m("div", { className: r.vars, children: [
        /* @__PURE__ */ o(Rt, { reduced: y, children: /* @__PURE__ */ o("div", { className: r.fields, children: jt.map((c) => /* @__PURE__ */ m("label", { className: r.field, "data-tone": At(c), "data-wide": Ae(c) || void 0, children: [
          /* @__PURE__ */ m("span", { className: r.fieldLabel, children: [
            /* @__PURE__ */ o("span", { className: r.fieldDot, "aria-hidden": "true" }),
            c
          ] }),
          /* @__PURE__ */ o(
            "input",
            {
              id: `${x}-field-${c}`,
              className: r.input,
              spellCheck: !1,
              autoComplete: "off",
              placeholder: "Empty",
              value: z[c] ?? "",
              onChange: (M) => {
                const q = M.target.value;
                et((Be) => ({ ...Be, [c]: q })), Q({ name: c, at: performance.now() });
              },
              onFocus: () => S(c),
              onBlur: () => S((M) => M === c ? null : M)
            }
          )
        ] }, c)) }) }),
        /* @__PURE__ */ m("div", { className: r.runRow, children: [
          /* @__PURE__ */ o(
            we,
            {
              label: "Test case",
              options: f.map((c) => ({ value: c.id, label: c.label })),
              value: U,
              onChange: $e,
              className: r.cases,
              reduced: y
            }
          ),
          /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              className: r.run,
              "aria-label": at ? "Stop run" : "Run prompt",
              "aria-keyshortcuts": "Meta+Enter Control+Enter",
              "data-running": at || void 0,
              onClick: at ? Ce : bt,
              children: [
                /* @__PURE__ */ m("span", { className: r.runIcon, "aria-hidden": "true", children: [
                  /* @__PURE__ */ o(He, { "data-on": !at || void 0 }),
                  /* @__PURE__ */ o(me, { "data-on": at || void 0 })
                ] }),
                /* @__PURE__ */ m("span", { className: r.runLabel, "aria-hidden": "true", children: [
                  /* @__PURE__ */ o("span", { "data-on": !at || void 0, children: "Run" }),
                  /* @__PURE__ */ o("span", { "data-on": at || void 0, children: "Stop" })
                ] }),
                /* @__PURE__ */ o("span", { className: r.runKeys, "aria-hidden": "true", children: "⌘↵" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o(Rt, { className: r.outputFrame, hold: at, reduced: y, children: /* @__PURE__ */ o("div", { className: r.output, "data-state": K?.status ?? "idle", children: !K || !wt ? /* @__PURE__ */ o("div", { className: r.outputIdle, children: /* @__PURE__ */ m("span", { children: [
        "Run ",
        /* @__PURE__ */ o("span", { className: r.idleCase, children: it?.label }),
        " to see the reply here.",
        l ? "" : " Runs are simulated."
      ] }) }) : /* @__PURE__ */ m(st, { children: [
        /* @__PURE__ */ m("div", { className: r.outputHead, children: [
          /* @__PURE__ */ o(ft, { value: `${K.status}:${K.caseLabel}`, className: r.outputStatus, reduced: y, children: /* @__PURE__ */ m("span", { className: r.outputStatusInner, "data-status": K.status, children: [
            wt.icon,
            /* @__PURE__ */ o("span", { className: wt.shimmer ? r.shimmer : void 0, children: wt.label }),
            /* @__PURE__ */ o("span", { className: r.outputCase, children: K.caseLabel })
          ] }) }),
          /* @__PURE__ */ o("span", { className: r.outputCopy, "data-on": Jt || void 0, children: /* @__PURE__ */ o(jr, { text: K.text, disabled: !Jt }) })
        ] }),
        /* @__PURE__ */ o("div", { className: r.outputBody, children: /* @__PURE__ */ o("div", { className: r.outputRun, children: K.status === "error" ? /* @__PURE__ */ m("div", { className: r.errorBox, role: "alert", children: [
          /* @__PURE__ */ o("p", { className: r.errorText, children: K.error }),
          /* @__PURE__ */ o("button", { type: "button", className: r.button, "data-variant": "secondary", onClick: bt, children: "Retry" })
        ] }) : /* @__PURE__ */ o("div", { ref: zt, className: r.reply, "aria-busy": at || void 0 }) }) }),
        /* @__PURE__ */ o("div", { className: r.outputFoot, children: /* @__PURE__ */ o(ft, { value: ue(K), className: r.outputFootText, reduced: y, children: ue(K) }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ o("div", { className: r.srOnly, role: "status", "aria-live": "polite", children: ot }),
    /* @__PURE__ */ o(
      le,
      {
        open: k === "version",
        anchor: nt,
        align: "start",
        label: "Versions",
        className: r.versionMenu,
        onClose: () => L(null),
        initialFocus: () => ut.current?.querySelector('[aria-checked="true"]'),
        reduced: y,
        children: /* @__PURE__ */ o(
          Ir,
          {
            versions: s,
            openId: b.id,
            productionId: I,
            pickId: X,
            canUndo: !!j,
            now: O,
            reduced: y,
            listRef: ut,
            onPick: a,
            onCompare: De,
            onPromote: Re,
            onUndo: Ie
          }
        )
      }
    ),
    /* @__PURE__ */ o(
      le,
      {
        open: k === "model",
        anchor: B,
        align: "end",
        label: "Model and effort",
        className: r.modelMenu,
        onClose: () => L(null),
        initialFocus: () => Vt.current?.querySelector('[aria-checked="true"]'),
        reduced: y,
        children: /* @__PURE__ */ o(
          Gr,
          {
            models: u,
            modelId: W.id,
            effort: H,
            reduced: y,
            listRef: Vt,
            onModel: Le,
            onEffort: Te
          }
        )
      }
    )
  ] });
}
export {
  en as PromptStudio,
  re as sampleCases,
  Tt as sampleVersions,
  po as studioModels
};
