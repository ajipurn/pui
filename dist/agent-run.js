import "./agent-run.css";
import { jsx as e, jsxs as p, Fragment as y } from "react/jsx-runtime";
import { useRef as _, useLayoutEffect as P, useEffect as S, useState as x, forwardRef as Me, useId as j, useMemo as De, useCallback as C, memo as Oe } from "react";
import { createPortal as He } from "react-dom";
const fe = 1 / 240;
class K {
  constructor(s, n = 17.4, r = 0.15) {
    this.x = s, this.omega = n, this.eps = r, this.target = s;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(s = this.target) {
    this.x = this.target = s, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(s) {
    const n = this.omega * this.omega, r = 2 * this.omega;
    for (let i = Math.min(s, 0.064); i > 1e-9; i -= fe) {
      const c = Math.min(fe, i);
      this.v += (-n * (this.x - this.target) - r * this.v) * c, this.x += this.v * c;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class U {
  constructor(s) {
    this.frame = s;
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
  // performance.now(), not the frame timestamp: a loop kicked mid-frame would otherwise lose its first step.
  run = () => {
    const s = performance.now(), n = Math.max(0, (s - this.last) / 1e3);
    this.last = s, this.raf = 0, this.frame(n) && (this.raf = requestAnimationFrame(this.run));
  };
}
const ve = "(prefers-reduced-motion: reduce)";
function E() {
  const [t, s] = x(() => typeof matchMedia == "function" && matchMedia(ve).matches);
  return S(() => {
    const n = matchMedia(ve), r = () => s(n.matches);
    return r(), n.addEventListener("change", r), () => n.removeEventListener("change", r);
  }, []), t;
}
const qe = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Ve = "opacity 100ms ease-out";
function ie(t, s = {}) {
  const n = _(null), r = E(), i = _({ open: t, onClosed: s.onClosed });
  i.current = { open: t, onClosed: s.onClosed };
  const c = _(null);
  if (!c.current) {
    const o = new K(0), l = new U((m) => {
      const v = n.current;
      return v ? (i.current.open && (o.target = v.scrollHeight), o.step(m), o.resting ? (u(v, i.current.open), !1) : (v.style.height = `${Math.max(0, o.x)}px`, !0)) : !1;
    });
    c.current = { spring: o, ticker: l, mounted: !1 };
  }
  const u = (o, l) => {
    o.style.height = l ? "auto" : "0px", l || i.current.onClosed?.();
  };
  return P(() => {
    const o = n.current, l = c.current;
    if (!o) return;
    const m = !l.mounted;
    if (l.mounted = !0, m && !(t && s.appear) || r) {
      l.ticker.stop(), o.style.transition = "", o.style.opacity = t ? "1" : "0", l.spring.snap(t ? o.scrollHeight : 0), u(o, t);
      return;
    }
    l.ticker.running || (l.spring.x = m ? 0 : o.getBoundingClientRect().height), l.spring.target = t ? o.scrollHeight : 0, o.style.height = `${l.spring.x}px`, m && (o.style.opacity = "0", o.offsetHeight), o.style.transition = t ? qe : Ve, o.style.opacity = t ? "1" : "0", l.ticker.kick();
  }, [t, r]), S(() => () => c.current?.ticker.stop(), []), n;
}
function ze(t, s) {
  const n = E(), r = _(n);
  r.current = n, P(() => {
    const i = t.current, c = s.current;
    if (!i || !c) return;
    const u = new K(c.offsetHeight);
    i.style.height = `${u.x}px`;
    const o = new U((m) => (u.step(m), i.style.height = `${u.x}px`, !u.resting)), l = new ResizeObserver(() => {
      const m = c.offsetHeight;
      if (!(Math.abs(m - u.target) < 0.5)) {
        if (r.current) {
          u.snap(m), i.style.height = `${m}px`;
          return;
        }
        u.target = m, o.kick();
      }
    });
    return l.observe(c), () => {
      l.disconnect(), o.stop();
    };
  }, [t, s]);
}
const Fe = "_button_1p4zf_2", We = "_sm_1p4zf_27", je = "_primary_1p4zf_37", Ke = "_secondary_1p4zf_43", Ue = "_ghost_1p4zf_49", Ge = "_labelSlot_1p4zf_85", Ye = "_labelContent_1p4zf_94", Ze = "_labelPhase_1p4zf_100", L = {
  button: Fe,
  sm: We,
  primary: je,
  secondary: Ke,
  ghost: Ue,
  labelSlot: Ge,
  labelContent: Ye,
  labelPhase: Ze
}, T = Me(function({ variant: s = "secondary", className: n, children: r, type: i = "button", onPointerDown: c, onPointerUp: u, onPointerLeave: o, ...l }, m) {
  const v = _(null), d = _(null), f = E(), h = _(f);
  h.current = f, P(() => {
    const b = v.current, w = d.current;
    if (!b || !w) return;
    const R = new K(w.offsetWidth, 26);
    b.style.width = `${R.x}px`;
    const q = new U(($) => (R.step($), b.style.width = `${R.x}px`, !R.resting)), V = new ResizeObserver(() => {
      const $ = w.offsetWidth;
      Math.abs($ - R.target) < 0.25 || (h.current ? (R.snap($), b.style.width = `${$}px`) : (R.target = $, q.kick()));
    });
    return V.observe(w), () => {
      V.disconnect(), q.stop();
    };
  }, []);
  const g = (b, w) => {
    const R = b.currentTarget;
    h.current || R.disabled || R.getAttribute("aria-disabled") === "true" || R.animate([{ transform: w ? "scale(0.97)" : "none" }], {
      duration: w ? 120 : 260,
      easing: w ? "cubic-bezier(0.22, 1, 0.36, 1)" : "cubic-bezier(0.34, 1.4, 0.64, 1)",
      fill: "forwards"
    });
  }, A = [L.button, L[s], L.sm, n].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: m,
      type: i,
      className: A,
      onPointerDown: (b) => {
        g(b, !0), c?.(b);
      },
      onPointerUp: (b) => {
        g(b, !1), u?.(b);
      },
      onPointerLeave: (b) => {
        b.buttons && g(b, !1), o?.(b);
      },
      ...l,
      children: /* @__PURE__ */ e("span", { ref: v, className: L.labelSlot, children: /* @__PURE__ */ e("span", { ref: d, className: L.labelContent, children: /* @__PURE__ */ e("span", { className: L.labelPhase, children: r }) }) })
    }
  );
}), Je = {
  rotate: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
    /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
  ] }),
  circleCheck: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
  ] }),
  listChecks: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M13 5h8" }),
    /* @__PURE__ */ e("path", { d: "M13 12h8" }),
    /* @__PURE__ */ e("path", { d: "M13 19h8" }),
    /* @__PURE__ */ e("path", { d: "m3 17 2 2 4-4" }),
    /* @__PURE__ */ e("path", { d: "m3 7 2 2 4-4" })
  ] }),
  chevronDown: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) }),
  sparkle: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }) }),
  fileText: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  search: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  fileDiff: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M9 10h6" }),
    /* @__PURE__ */ e("path", { d: "M12 13V7" }),
    /* @__PURE__ */ e("path", { d: "M9 17h6" })
  ] }),
  cornerUpLeft: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M20 20v-7a4 4 0 0 0-4-4H4" }),
    /* @__PURE__ */ e("path", { d: "M9 14 4 9l5-5" })
  ] }),
  filePen: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" })
  ] }),
  fileCode: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "m5 16-3 3 3 3" }),
    /* @__PURE__ */ e("path", { d: "m9 22 3-3-3-3" })
  ] }),
  loader: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }),
  hand: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }),
    /* @__PURE__ */ e("path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }),
    /* @__PURE__ */ e("path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }),
    /* @__PURE__ */ e("path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" })
  ] }),
  circleMinus: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M8 12h8" })
  ] }),
  check: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }),
  circle: /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  x: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] }),
  terminal: /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("path", { d: "M12 19h8" }),
    /* @__PURE__ */ e("path", { d: "m4 17 6-6-6-6" })
  ] }),
  play: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" })
}, Qe = {
  claude: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }),
  github: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }),
  typescript: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" }) }),
  npm: /* @__PURE__ */ e(y, { children: /* @__PURE__ */ e("path", { d: "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" }) })
};
function M({ name: t, size: s = 16, stroke: n = 1.75, className: r }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: s,
      height: s,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: n,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: r,
      "aria-hidden": "true",
      children: Je[t]
    }
  );
}
const Xe = { claude: "Claude", github: "GitHub", typescript: "TypeScript", npm: "npm" };
function W({ name: t, className: s }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": Xe[t], className: s, "data-brand": t, "aria-hidden": "true", children: Qe[t] });
}
const et = {
  think: "sparkle",
  read: "fileText",
  search: "search",
  edit: "filePen",
  terminal: "terminal",
  review: "fileDiff"
};
function tt({ mark: t, brandClass: s }) {
  return t === "npm" || t === "typescript" || t === "github" ? /* @__PURE__ */ e(W, { name: t, className: s }) : /* @__PURE__ */ e(M, { name: et[t] });
}
function st({ className: t }) {
  return /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { className: t, d: "M4.5 12.5l5 5L19.5 7", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) });
}
const nt = "_field_140z7_2", at = "_label_140z7_7", rt = "_input_140z7_14", ee = {
  field: nt,
  label: at,
  input: rt
}, it = Me(function({ label: s, id: n, ...r }, i) {
  const c = j(), u = n ?? c;
  return /* @__PURE__ */ p("div", { className: ee.field, children: [
    /* @__PURE__ */ e("label", { className: ee.label, htmlFor: u, children: s }),
    /* @__PURE__ */ e("input", { ref: i, id: u, autoComplete: "off", className: ee.input, ...r })
  ] });
}), ot = "_root_vx6pl_1", ct = "_srOnly_vx6pl_49", lt = "_header_vx6pl_63", dt = "_titleRow_vx6pl_72", ut = "_task_vx6pl_79", pt = "_iconButton_vx6pl_91", ht = "_metaRow_vx6pl_97", mt = "_model_vx6pl_107", ft = "_modelMark_vx6pl_117", vt = "_statusLine_vx6pl_129", gt = "_status_vx6pl_129", _t = "_statusIcon_vx6pl_145", bt = "_timer_vx6pl_163", yt = "_spin_vx6pl_171", wt = "_swap_vx6pl_183", kt = "_swapItem_vx6pl_191", xt = "_swapIn_vx6pl_198", Nt = "_swapOut_vx6pl_202", Mt = "_stepsArea_vx6pl_225", Rt = "_collapse_vx6pl_231", St = "_listWrap_vx6pl_232", At = "_steps_vx6pl_225", It = "_step_vx6pl_225", $t = "_stepHead_vx6pl_251", Tt = "_fold_vx6pl_280", Ct = "_fileTab_vx6pl_287", Lt = "_panel_vx6pl_288", Pt = "_stepIcon_vx6pl_300", Et = "_brandMark_vx6pl_323", Bt = "_stepLabel_vx6pl_340", Dt = "_verb_vx6pl_354", Ot = "_target_vx6pl_362", Ht = "_count_vx6pl_370", qt = "_countValue_vx6pl_376", Vt = "_stepTime_vx6pl_381", zt = "_stepState_vx6pl_391", Ft = "_checkPath_vx6pl_407", Wt = "_chevronSlot_vx6pl_417", jt = "_chevron_vx6pl_417", Kt = "_stepBody_vx6pl_435", Ut = "_details_vx6pl_440", Gt = "_thought_vx6pl_446", Yt = "_io_vx6pl_452", Zt = "_ioInput_vx6pl_463", Jt = "_ioOutput_vx6pl_472", Qt = "_changeBody_vx6pl_486", Xt = "_changeSummary_vx6pl_492", es = "_diffCard_vx6pl_498", ts = "_fileTabs_vx6pl_505", ss = "_fileName_vx6pl_547", ns = "_diffCount_vx6pl_554", as = "_add_vx6pl_562", rs = "_del_vx6pl_566", is = "_panels_vx6pl_570", os = "_code_vx6pl_592", cs = "_line_vx6pl_603", ls = "_num_vx6pl_617", ds = "_marker_vx6pl_625", us = "_src_vx6pl_638", ps = "_verdict_vx6pl_646", hs = "_autoHeight_vx6pl_670", ms = "_decideStage_vx6pl_674", fs = "_decideSwap_vx6pl_679", vs = "_decide_vx6pl_674", gs = "_decideNote_vx6pl_699", _s = "_decideActions_vx6pl_704", bs = "_reasonForm_vx6pl_710", ys = "_startRow_vx6pl_747", ws = "_result_vx6pl_752", ks = "_summary_vx6pl_760", xs = "_chunk_vx6pl_765", Ns = "_files_vx6pl_773", Ms = "_filesHead_vx6pl_778", Rs = "_fileList_vx6pl_791", Ss = "_fileRow_vx6pl_800", As = "_fileIcon_vx6pl_812", Is = "_filePath_vx6pl_818", $s = "_diffBar_vx6pl_830", Ts = "_checks_vx6pl_852", Cs = "_resultActions_vx6pl_874", Ls = "_prButton_vx6pl_880", Ps = "_labelStack_vx6pl_886", Es = "_ghMark_vx6pl_904", a = {
  root: ot,
  srOnly: ct,
  header: lt,
  titleRow: dt,
  task: ut,
  iconButton: pt,
  metaRow: ht,
  model: mt,
  modelMark: ft,
  statusLine: vt,
  status: gt,
  statusIcon: _t,
  timer: bt,
  spin: yt,
  swap: wt,
  swapItem: kt,
  swapIn: xt,
  swapOut: Nt,
  stepsArea: Mt,
  collapse: Rt,
  listWrap: St,
  steps: At,
  step: It,
  stepHead: $t,
  fold: Tt,
  fileTab: Ct,
  panel: Lt,
  stepIcon: Pt,
  brandMark: Et,
  stepLabel: Bt,
  verb: Dt,
  target: Ot,
  count: Ht,
  countValue: qt,
  stepTime: Vt,
  stepState: zt,
  checkPath: Ft,
  chevronSlot: Wt,
  chevron: jt,
  stepBody: Kt,
  details: Ut,
  thought: Gt,
  io: Yt,
  ioInput: Zt,
  ioOutput: Jt,
  changeBody: Qt,
  changeSummary: Xt,
  diffCard: es,
  fileTabs: ts,
  fileName: ss,
  diffCount: ns,
  add: as,
  del: rs,
  panels: is,
  code: os,
  line: cs,
  num: ls,
  marker: ds,
  src: us,
  verdict: ps,
  autoHeight: hs,
  decideStage: ms,
  decideSwap: fs,
  decide: vs,
  decideNote: gs,
  decideActions: _s,
  reasonForm: bs,
  startRow: ys,
  result: ws,
  summary: ks,
  chunk: xs,
  files: Ns,
  filesHead: Ms,
  fileList: Rs,
  fileRow: Ss,
  fileIcon: As,
  filePath: Is,
  diffBar: $s,
  checks: Ts,
  resultActions: Cs,
  prButton: Ls,
  labelStack: Ps,
  ghMark: Es
};
function oe({ swapKey: t, children: s, className: n }) {
  const r = E(), i = _({ key: t, node: s }), [c, u] = x({ key: t, leaving: null, n: 0 });
  let o = c;
  o.key !== t && (o = { key: t, leaving: r ? null : i.current.node, n: o.n + 1 }, u(o)), i.current = { key: t, node: s };
  const l = _(null), m = _(null);
  if (!m.current) {
    const v = new K(0, 26), d = new U((f) => {
      v.step(f);
      const h = l.current;
      return h ? v.resting ? (h.style.width = "", !1) : (h.style.width = `${v.x}px`, !0) : !1;
    });
    m.current = { spring: v, ticker: d };
  }
  return P(() => {
    const v = l.current, d = m.current;
    if (!v || o.n === 0) return;
    const [f, h] = v.children;
    if (!h || r) {
      d.ticker.stop(), v.style.width = "";
      return;
    }
    const g = f.getBoundingClientRect().width;
    d.ticker.running || d.spring.snap(h.getBoundingClientRect().width), d.spring.target = g, v.style.width = `${d.spring.x}px`, d.ticker.kick();
  }, [o.n]), P(() => () => m.current?.ticker.stop(), []), /* @__PURE__ */ p("span", { ref: l, className: n ? `${a.swap} ${n}` : a.swap, children: [
    /* @__PURE__ */ e("span", { className: o.n && !r ? `${a.swapItem} ${a.swapIn}` : a.swapItem, children: s }, `in-${o.n}`),
    o.leaving !== null && /* @__PURE__ */ e(
      "span",
      {
        className: `${a.swapItem} ${a.swapOut}`,
        "aria-hidden": "true",
        onAnimationEnd: (v) => v.target === v.currentTarget && u((d) => d.n === o.n ? { ...d, leaving: null } : d),
        children: o.leaving
      },
      `out-${o.n}`
    )
  ] });
}
const Bs = (t) => t.slice(t.lastIndexOf("/") + 1);
function ne({ additions: t, deletions: s }) {
  return /* @__PURE__ */ p("span", { className: a.diffCount, children: [
    t > 0 && /* @__PURE__ */ p("span", { className: a.add, children: [
      /* @__PURE__ */ p("span", { className: a.srOnly, children: [
        t,
        " added"
      ] }),
      /* @__PURE__ */ p("span", { "aria-hidden": "true", children: [
        "+",
        t
      ] })
    ] }),
    s > 0 && /* @__PURE__ */ p("span", { className: a.del, children: [
      /* @__PURE__ */ p("span", { className: a.srOnly, children: [
        t > 0 ? ", " : "",
        s,
        " removed"
      ] }),
      /* @__PURE__ */ p("span", { "aria-hidden": "true", children: [
        "−",
        s
      ] })
    ] })
  ] });
}
const ge = (t, s) => t.lines.filter((n) => n.type === s).length;
function Ds({ change: t, waiting: s, onApprove: n, onReject: r }) {
  const i = j(), [c, u] = x(0), o = _([]), l = t.outcome, m = (d) => {
    const f = t.files.length, h = (d + f) % f;
    u(h), o.current[h]?.focus();
  }, v = (d) => {
    const f = { ArrowRight: c + 1, ArrowLeft: c - 1, Home: 0, End: t.files.length - 1 };
    d.key in f && (d.preventDefault(), m(f[d.key]));
  };
  return /* @__PURE__ */ p("div", { className: a.changeBody, children: [
    /* @__PURE__ */ e("p", { className: a.changeSummary, children: t.summary }),
    /* @__PURE__ */ p("div", { className: a.diffCard, children: [
      /* @__PURE__ */ p("div", { children: [
        /* @__PURE__ */ e("div", { className: a.fileTabs, role: "tablist", "aria-label": "Changed files", onKeyDown: v, children: t.files.map((d, f) => /* @__PURE__ */ p(
          "button",
          {
            ref: (h) => {
              o.current[f] = h;
            },
            type: "button",
            role: "tab",
            id: `${i}-tab-${f}`,
            className: a.fileTab,
            "aria-selected": f === c,
            "aria-controls": `${i}-panel-${f}`,
            tabIndex: f === c ? 0 : -1,
            title: d.path,
            onClick: () => u(f),
            children: [
              /* @__PURE__ */ e("span", { className: a.fileName, children: Bs(d.path) }),
              /* @__PURE__ */ e(ne, { additions: ge(d, "add"), deletions: ge(d, "del") })
            ]
          },
          d.path
        )) }),
        /* @__PURE__ */ e("div", { className: a.panels, children: t.files.map((d, f) => /* @__PURE__ */ e(
          "div",
          {
            role: "tabpanel",
            id: `${i}-panel-${f}`,
            "aria-labelledby": `${i}-tab-${f}`,
            "aria-label": d.path,
            className: a.panel,
            "data-active": f === c || void 0,
            tabIndex: f === c ? 0 : -1,
            inert: f !== c || void 0,
            children: /* @__PURE__ */ e("div", { className: a.code, children: d.lines.map((h, g) => /* @__PURE__ */ p("div", { className: a.line, "data-type": h.type, children: [
              /* @__PURE__ */ e("span", { className: a.num, "aria-hidden": "true", children: h.new ?? h.old }),
              /* @__PURE__ */ e("span", { className: a.marker, "aria-hidden": "true", children: h.type === "add" ? "+" : h.type === "del" ? "−" : "" }),
              /* @__PURE__ */ p("code", { className: a.src, children: [
                h.type !== "ctx" && /* @__PURE__ */ e("span", { className: a.srOnly, children: h.type === "add" ? "Added: " : "Removed: " }),
                h.text || " "
              ] })
            ] }, g)) })
          },
          d.path
        )) })
      ] }),
      s && /* @__PURE__ */ e(Os, { onApprove: n, onReject: r })
    ] }),
    l && /* @__PURE__ */ e("p", { className: a.verdict, "data-tone": l.decision, children: l.decision === "approved" ? /* @__PURE__ */ p(y, { children: [
      /* @__PURE__ */ e(M, { name: "check", size: 14, stroke: 2 }),
      "Approved by you"
    ] }) : /* @__PURE__ */ p(y, { children: [
      /* @__PURE__ */ e(M, { name: "x", size: 14, stroke: 2 }),
      "Sent back: ",
      /* @__PURE__ */ e("q", { children: l.reason })
    ] }) })
  ] });
}
function Os({ onApprove: t, onReject: s }) {
  const [n, r] = x(!1), [i, c] = x(""), u = _(null), o = _(null), l = _(null), m = _(null), v = _(!1);
  ze(u, o), S(() => {
    n ? l.current?.focus() : v.current && (v.current = !1, m.current?.focus());
  }, [n]);
  const d = () => {
    v.current = !0, r(!1);
  }, f = (h) => {
    h.preventDefault();
    const g = i.trim();
    g && s(g);
  };
  return /* @__PURE__ */ e("div", { ref: u, className: a.autoHeight, children: /* @__PURE__ */ e("div", { ref: o, className: a.decideStage, children: /* @__PURE__ */ e(oe, { swapKey: n ? "note" : "decide", className: a.decideSwap, children: n ? /* @__PURE__ */ p("form", { className: a.reasonForm, onSubmit: f, children: [
    /* @__PURE__ */ e(
      it,
      {
        ref: l,
        label: "What should change?",
        placeholder: "For example, make the limit configurable",
        value: i,
        onChange: (h) => c(h.target.value),
        onKeyDown: (h) => {
          h.key === "Escape" && (h.preventDefault(), d());
        }
      }
    ),
    /* @__PURE__ */ p("div", { className: a.decideActions, children: [
      /* @__PURE__ */ e(T, { variant: "ghost", onClick: d, children: "Cancel" }),
      /* @__PURE__ */ e(T, { variant: "primary", type: "submit", disabled: !i.trim(), children: "Send back" })
    ] })
  ] }) : /* @__PURE__ */ p("div", { className: a.decide, children: [
    /* @__PURE__ */ e("p", { className: a.decideNote, children: "Nothing is written until you approve." }),
    /* @__PURE__ */ p("div", { className: a.decideActions, children: [
      /* @__PURE__ */ e(T, { ref: m, variant: "secondary", onClick: () => r(!0), children: "Reject" }),
      /* @__PURE__ */ e(T, { variant: "primary", onClick: t, children: "Approve" })
    ] })
  ] }) }) }) });
}
const _e = [4, 6, 3, 5, 7, 4, 5, 4, 6, 3, 5, 7], Hs = 34, qs = 120, F = 5;
function Vs(t) {
  const s = t.split(" "), n = [];
  for (let r = 0, i = 0; r < s.length; i++) {
    const c = _e[i % _e.length], u = s.slice(r, r + c).join(" ");
    r += c, n.push(r < s.length ? `${u} ` : u);
  }
  return n;
}
function zs({ text: t }) {
  const s = De(() => Vs(t), [t]), n = E(), r = _(null);
  return S(() => {
    const i = r.current ? [...r.current.children] : [];
    if (n) {
      for (const o of i) o.setAttribute("data-shown", "true");
      return;
    }
    let c = 0, u = window.setTimeout(function o() {
      i[c++]?.setAttribute("data-shown", "true"), c < i.length && (u = window.setTimeout(o, Hs));
    }, qs);
    return () => clearTimeout(u);
  }, [s, n]), /* @__PURE__ */ e("p", { ref: r, className: a.summary, children: s.map((i, c) => /* @__PURE__ */ e("span", { className: a.chunk, "data-shown": "false", children: i }, c)) });
}
function Fs({ additions: t, deletions: s }) {
  const n = t + s, r = n ? Math.round(t / n * F) : 0, i = n ? Math.max(s ? 1 : 0, F - r) : 0, c = [...Array(r).fill("add"), ...Array(Math.min(i, F - r)).fill("del")];
  for (; c.length < F; ) c.push("none");
  return /* @__PURE__ */ e("span", { className: a.diffBar, "aria-hidden": "true", children: c.map((u, o) => /* @__PURE__ */ e("span", { "data-kind": u }, o)) });
}
function Ws({ pr: t, onOpen: s }) {
  const n = t.status === "opened" ? t.pr.number : "", r = [
    { key: "idle", node: /* @__PURE__ */ p(y, { children: [
      /* @__PURE__ */ e(W, { name: "github", className: a.ghMark }),
      "Open pull request"
    ] }) },
    { key: "opening", node: /* @__PURE__ */ p(y, { children: [
      /* @__PURE__ */ e(M, { name: "loader", className: a.spin }),
      "Opening"
    ] }) },
    { key: "opened", node: /* @__PURE__ */ p(y, { children: [
      /* @__PURE__ */ e(W, { name: "github", className: a.ghMark }),
      "PR #",
      n,
      " opened"
    ] }) }
  ], i = t.status === "failed" ? "idle" : t.status, c = t.status === "opening" || t.status === "opened";
  return /* @__PURE__ */ e(T, { variant: "primary", className: a.prButton, "data-pr": t.status, "aria-disabled": c || void 0, onClick: () => !c && s(), children: /* @__PURE__ */ e("span", { className: a.labelStack, children: r.map((u) => /* @__PURE__ */ e("span", { "data-on": u.key === i || void 0, "aria-hidden": u.key === i ? void 0 : !0, children: u.node }, u.key)) }) });
}
function js({ result: t, stopped: s, pr: n, onOpenPullRequest: r, onRunAgain: i }) {
  if (s)
    return /* @__PURE__ */ p("div", { className: a.result, children: [
      /* @__PURE__ */ e("p", { className: a.summary, children: t.summary }),
      /* @__PURE__ */ e("div", { className: a.resultActions, children: /* @__PURE__ */ p(T, { variant: "secondary", onClick: i, children: [
        /* @__PURE__ */ e(M, { name: "rotate" }),
        "Run again"
      ] }) })
    ] });
  const c = t.files.reduce((l, m) => l + m.additions, 0), u = t.files.reduce((l, m) => l + m.deletions, 0), o = [...t.tests ? [`${t.tests.passed} of ${t.tests.total} tests passed`] : [], ...t.checks ?? []];
  return /* @__PURE__ */ p("div", { className: a.result, children: [
    /* @__PURE__ */ e(zs, { text: t.summary }),
    t.files.length > 0 && /* @__PURE__ */ p("div", { className: a.files, children: [
      /* @__PURE__ */ p("p", { className: a.filesHead, children: [
        /* @__PURE__ */ p("span", { children: [
          t.files.length,
          " ",
          t.files.length === 1 ? "file" : "files",
          " changed"
        ] }),
        /* @__PURE__ */ e(ne, { additions: c, deletions: u })
      ] }),
      /* @__PURE__ */ e("ul", { className: a.fileList, "aria-label": "Files changed", children: t.files.map((l) => /* @__PURE__ */ p("li", { className: a.fileRow, children: [
        /* @__PURE__ */ e(M, { name: "fileCode", className: a.fileIcon }),
        /* @__PURE__ */ e("span", { className: a.filePath, title: l.path, children: l.path }),
        /* @__PURE__ */ e(ne, { additions: l.additions, deletions: l.deletions }),
        /* @__PURE__ */ e(Fs, { additions: l.additions, deletions: l.deletions })
      ] }, l.path)) })
    ] }),
    o.length > 0 && /* @__PURE__ */ e("ul", { className: a.checks, "aria-label": "Checks", children: o.map((l) => /* @__PURE__ */ p("li", { children: [
      /* @__PURE__ */ e(M, { name: "circleCheck" }),
      l
    ] }, l)) }),
    /* @__PURE__ */ e("div", { className: a.resultActions, children: /* @__PURE__ */ e(Ws, { pr: n, onOpen: r }) })
  ] });
}
function ae({ open: t, children: s, ...n }) {
  const [r, i] = x(t), c = _(s);
  return t && (c.current = s), t && !r && i(!0), r ? /* @__PURE__ */ e(Ks, { open: t, onClosed: () => i(!1), ...n, children: c.current }) : null;
}
function Ks({ open: t, onClosed: s, children: n, ...r }) {
  const i = ie(t, { appear: !0, onClosed: s });
  return /* @__PURE__ */ e("div", { ref: i, ...r, children: n });
}
function Re(t, s, n) {
  let r = 1, i = 1;
  const c = n.map((u) => {
    const o = u.slice(1);
    return u[0] === "+" ? { type: "add", new: i++, text: o } : u[0] === "-" ? { type: "del", old: r++, text: o } : { type: "ctx", old: r++, new: i++, text: o };
  });
  return { path: t, status: s, lines: c };
}
const be = (t, s) => Re("src/middleware/rate-limit.ts", "added", [
  '+import type { RequestHandler } from "express";',
  '+import { redis } from "../lib/redis";',
  "+",
  "+const WINDOW = 60; // seconds",
  `+const LIMIT = ${t};`,
  "+",
  "+export const rateLimit: RequestHandler = async (req, res, next) => {",
  ...s ? ['+  if (req.path === "/health") return next();'] : [],
  "+  const key = `rate:${req.apiKey ?? req.ip}`;",
  "+  const count = await redis.incr(key);",
  "+  if (count === 1) await redis.expire(key, WINDOW);",
  '+  res.set("RateLimit-Remaining", String(Math.max(0, LIMIT - count)));',
  "+  if (count <= LIMIT) return next();",
  '+  res.set("Retry-After", String(WINDOW));',
  '+  res.status(429).json({ error: "Too many requests" });',
  "+};"
]), ye = Re("src/api/routes.ts", "modified", [
  ' import { Router } from "express";',
  ' import { requireApiKey } from "../middleware/auth";',
  '+import { rateLimit } from "../middleware/rate-limit";',
  ' import { orders } from "./orders";',
  ' import { products } from "./products";',
  " ",
  " export const api = Router();",
  " ",
  "-api.use(requireApiKey);",
  "+api.use(requireApiKey, rateLimit);",
  ' api.use("/orders", orders);',
  ' api.use("/products", products);'
]), Us = "Add rate limiting to the public API", Gs = {
  steps: [
    {
      id: "plan",
      mark: "think",
      verb: "Planning the change",
      doneVerb: "Planned the change",
      ms: 1200,
      text: "The public API has no rate limiting yet. I'll check how the routes are mounted, look for existing middleware, and see whether Redis is available so a limit holds across every instance."
    },
    {
      id: "routes",
      mark: "read",
      verb: "Reading",
      doneVerb: "Read",
      target: "src/api/routes.ts",
      doneTarget: "src/api/routes.ts",
      ms: 900,
      io: {
        input: "read_file src/api/routes.ts",
        output: ['import { Router } from "express";', "…", "export const api = Router();", "api.use(requireApiKey);", 'api.use("/orders", orders);']
      }
    },
    {
      id: "search",
      mark: "search",
      verb: "Searching for",
      doneVerb: "Searched for",
      target: "rate limit middleware",
      doneTarget: "rate limit middleware",
      ms: 1e3,
      io: { input: 'grep -rni "rate.\\?limit" src', output: ["No matches"] }
    },
    {
      id: "package",
      mark: "read",
      verb: "Reading",
      doneVerb: "Read",
      target: "package.json",
      doneTarget: "package.json",
      ms: 700,
      io: { input: "read_file package.json", output: ['"express": "^5.1.0",', '"ioredis": "^5.4.1",', '"zod": "^4.1.5"'] }
    },
    {
      id: "redis",
      mark: "read",
      verb: "Reading",
      doneVerb: "Read",
      target: "src/lib/redis.ts",
      doneTarget: "src/lib/redis.ts",
      ms: 700,
      io: { input: "read_file src/lib/redis.ts", output: ['import Redis from "ioredis";', "export const redis = new Redis(process.env.REDIS_URL!);"] }
    },
    {
      id: "auth",
      mark: "search",
      verb: "Searching for",
      doneVerb: "Searched for",
      target: "the API key on requests",
      doneTarget: "the API key on requests",
      ms: 900,
      io: { input: 'grep -rn "req.apiKey" src', output: ["src/middleware/auth.ts:14:  req.apiKey = key.id;", "src/types/express.d.ts:6:    apiKey?: string;"] }
    },
    {
      id: "review",
      mark: "review",
      verb: "Preparing",
      doneVerb: "Approved",
      target: "changes",
      doneTarget: "changes to 2 files",
      ms: 800,
      change: {
        id: "rate-limit",
        summary: "Add a Redis rate limiter, 60 requests a minute per API key, and put it in front of every API route.",
        files: [be("60", !1), ye]
      },
      revise: {
        summary: "Every /api route except /health now goes through a Redis rate limiter: 120 requests a minute per API key by default, set with RATE_LIMIT. Responses carry RateLimit-Remaining, and a client over the limit gets a 429 with Retry-After. Types check and all 12 API tests pass.",
        steps: [
          {
            id: "revise",
            mark: "think",
            verb: "Revising the change",
            doneVerb: "Revised the change",
            ms: 1300,
            text: (t) => `“${t}” Taking the note on board: the limit should be easy to change per environment, and load balancer health checks should never be limited.`
          },
          {
            id: "review-2",
            mark: "review",
            verb: "Preparing",
            doneVerb: "Approved",
            target: "revised changes",
            doneTarget: "revised changes to 2 files",
            ms: 700,
            change: {
              id: "rate-limit-2",
              summary: "Read the limit from RATE_LIMIT with a default of 120 a minute, and let health checks through.",
              files: [be("Number(process.env.RATE_LIMIT ?? 120)", !0), ye]
            }
          }
        ]
      }
    },
    {
      id: "write",
      mark: "edit",
      verb: "Writing",
      doneVerb: "Wrote",
      target: "src/middleware/rate-limit.ts",
      doneTarget: "src/middleware/rate-limit.ts",
      ms: 900,
      io: { input: "write_file src/middleware/rate-limit.ts", output: ["Created the file"] }
    },
    {
      id: "wire",
      mark: "edit",
      verb: "Editing",
      doneVerb: "Edited",
      target: "src/api/routes.ts",
      doneTarget: "src/api/routes.ts",
      ms: 700,
      io: { input: "edit_file src/api/routes.ts", output: ["Applied 1 hunk, +2 −1"] }
    },
    {
      id: "types",
      mark: "typescript",
      verb: "Checking types",
      doneVerb: "Checked types",
      doneTarget: "no errors",
      ms: 1100,
      io: { input: "$ npx tsc --noEmit", output: ["Found 0 errors."] }
    },
    {
      id: "tests",
      mark: "npm",
      verb: "Running tests",
      doneVerb: "Ran tests",
      doneTarget: "12 passed",
      ms: 2600,
      total: 12,
      io: {
        input: "$ npm test -- src/api",
        output: [
          "✓ orders › lists orders for the key's account",
          "✓ products › paginates with a cursor",
          "✓ rate-limit › allows requests under the limit",
          "✓ rate-limit › returns 429 with Retry-After",
          "Tests  12 passed (12)"
        ]
      }
    },
    {
      id: "summary",
      mark: "think",
      verb: "Writing the summary",
      doneVerb: "Wrote the summary",
      ms: 700,
      text: "The limiter is in, types check and the API suite passes, including two new rate limit tests."
    }
  ],
  result: {
    summary: "Every /api route now goes through a Redis rate limiter: 60 requests a minute per API key, falling back to the IP. Responses carry RateLimit-Remaining, and a client over the limit gets a 429 with Retry-After. Types check and all 12 API tests pass.",
    tests: { passed: 12, total: 12 },
    checks: ["No type errors"]
  }
}, re = { status: "idle", elapsedMs: 0, steps: [] }, Ys = 40, Zs = (t) => t.map((s) => ({
  path: s.path,
  additions: s.lines.filter((n) => n.type === "add").length,
  deletions: s.lines.filter((n) => n.type === "del").length
}));
class we {
  constructor(s) {
    this.script = s, this.summary = s.result.summary;
  }
  script;
  state = re;
  queue = [];
  live = null;
  revised = !1;
  summary;
  reason = "";
  approved = null;
  start() {
    this.queue = [...this.script.steps], this.revised = !1, this.reason = "", this.approved = null, this.summary = this.script.result.summary, this.state = { status: "working", elapsedMs: 0, steps: [] }, this.next();
  }
  /** Advances the clock by `dt` milliseconds of work. */
  tick(s) {
    if (this.state.status !== "working" || !this.live) return;
    const n = this.live;
    n.elapsed += s, this.state = { ...this.state, elapsedMs: this.state.elapsedMs + s }, n.elapsed >= n.script.ms ? this.finish() : n.script.total && this.replaceLive(this.stepOf(n.script, "running", n.elapsed));
  }
  approve() {
    const s = this.waiting();
    s?.change && (this.replaceLive({ ...s, status: "done", change: { ...s.change, outcome: { decision: "approved" } } }), this.approved = s.change, this.state = { ...this.state, status: "working" }, this.next());
  }
  reject(s) {
    const n = this.waiting();
    if (!n?.change) return;
    this.replaceLive({ ...n, status: "rejected", change: { ...n.change, outcome: { decision: "rejected", reason: s } } });
    const r = this.live.script;
    if (r.revise && !this.revised) {
      this.revised = !0, this.reason = s, this.summary = r.revise.summary, this.queue.unshift(...r.revise.steps), this.state = { ...this.state, status: "working" }, this.next();
      return;
    }
    this.live = null;
    const i = this.revised ? "sent back twice" : "sent back";
    this.state = { ...this.state, status: "stopped", result: { summary: `The change was ${i}, so the agent stopped. No files were written.`, files: [] } };
  }
  waiting() {
    const s = this.state.steps.at(-1);
    return this.state.status === "waiting" && s?.status === "waiting" ? s : null;
  }
  stepOf(s, n, r) {
    const { ms: i, total: c, revise: u, text: o, ...l } = s, m = { ...l, status: n }, v = typeof o == "function" ? o(this.reason) : o;
    return v && (m.text = v), n !== "running" && (m.elapsedMs = i), c && n === "running" && (m.progress = { value: Math.min(c, 1 + Math.floor(r / i * c)), total: c }), m;
  }
  replaceLive(s) {
    this.state = { ...this.state, steps: [...this.state.steps.slice(0, -1), s] };
  }
  finish() {
    const s = this.live.script;
    if (s.change) {
      this.replaceLive(this.stepOf(s, "waiting", s.ms)), this.state = { ...this.state, status: "waiting" };
      return;
    }
    this.replaceLive(this.stepOf(s, "done", s.ms)), this.next();
  }
  next() {
    const s = this.queue.shift();
    if (!s) {
      this.live = null;
      const { tests: n, checks: r } = this.script.result;
      this.state = {
        ...this.state,
        status: "done",
        result: { summary: this.summary, files: Zs(this.approved?.files ?? []), tests: n, checks: r }
      };
      return;
    }
    this.live = { script: s, elapsed: 0 }, this.state = { ...this.state, steps: [...this.state.steps, this.stepOf(s, "running", 0)] };
  }
}
function Js(t, s) {
  const n = _(null);
  n.current || (n.current = new we(t));
  const [r, i] = x(re), [c, u] = x(() => typeof document > "u" || document.visibilityState === "visible");
  S(() => {
    const d = () => u(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", d), () => document.removeEventListener("visibilitychange", d);
  }, []), S(() => {
    n.current = new we(t), i(re);
  }, [t]);
  const o = s.running && c && r.status === "working";
  S(() => {
    if (!o) return;
    let d = 0, f = performance.now(), h = 0;
    const g = (A) => {
      const b = Math.min(A - f, 100);
      f = A;
      const w = n.current;
      w.tick(b), h += b, (h >= Ys || w.state.status !== "working") && (h = 0, i(w.state)), w.state.status === "working" && (d = requestAnimationFrame(g));
    };
    return d = requestAnimationFrame(g), () => cancelAnimationFrame(d);
  }, [o]);
  const l = C(() => {
    n.current.start(), i(n.current.state);
  }, []), m = C(() => {
    n.current.approve(), i(n.current.state);
  }, []), v = C((d) => {
    n.current.reject(d), i(n.current.state);
  }, []);
  return { state: r, start: l, restart: l, approve: m, reject: v };
}
const Qs = "_shimmer_1kvfb_1", Xs = "_stage_1kvfb_8", en = "_label_1kvfb_15", te = {
  shimmer: Qs,
  stage: Xs,
  label: en
}, H = 1800, se = 600, tn = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function ke(t) {
  const s = (t * 100).toFixed(2), n = t * 4.4, r = (c) => `color-mix(in oklab, var(--ts-highlight) ${c.toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${tn.map(([c, u]) => `${r(u)} calc(${s}% + ${(n + c).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function Se({ children: t }) {
  const s = _(null), n = !E();
  return S(() => {
    const r = s.current;
    if (!r || !n) return;
    let i = 0, c = -160, u = 0, o = !0;
    const l = (h) => {
      i = 0, u && (c += Math.min(h - u, 64)), u = h;
      const g = (c % (H + se) + H + se) % (H + se);
      r.style.backgroundImage = ke(c < 0 || g > H ? 0 : g / H), m();
    }, m = () => {
      !i && o && document.visibilityState === "visible" && (i = requestAnimationFrame(l));
    }, v = () => {
      cancelAnimationFrame(i), i = 0, u = 0;
    }, d = new IntersectionObserver(
      ([h]) => {
        o = h.isIntersecting, o ? m() : v();
      },
      { rootMargin: "64px" }
    );
    d.observe(r);
    const f = () => document.visibilityState === "visible" ? m() : v();
    return document.addEventListener("visibilitychange", f), r.style.backgroundImage = ke(0), m(), () => {
      v(), d.disconnect(), document.removeEventListener("visibilitychange", f), r.style.backgroundImage = "";
    };
  }, [n]), /* @__PURE__ */ e("span", { className: te.shimmer, "data-state": n ? "active" : "idle", "aria-busy": "true", children: /* @__PURE__ */ e("span", { className: te.stage, children: /* @__PURE__ */ e("span", { ref: s, className: te.label, children: t }) }) });
}
const sn = (t) => `${(t / 1e3).toFixed(1)}s`;
function nn(t) {
  return t.status === "running" ? { verb: t.verb, target: t.target } : t.status === "waiting" ? { verb: "Review", target: t.doneTarget } : t.status === "rejected" ? { verb: "Sent back", target: void 0 } : { verb: t.doneVerb, target: t.doneTarget };
}
const an = Oe(function({ step: s, baseId: n, open: r, present: i, onToggle: c, onExited: u, onApprove: o, onReject: l }) {
  const m = ie(i, { appear: !0, onClosed: () => u(s.id) }), v = `${n}-step-${s.id}`, d = `${v}-details`, f = s.status === "waiting", h = f || r, { verb: g, target: A } = nn(s), b = s.change?.outcome?.decision === "rejected" ? s.change.outcome.reason : null, w = /* @__PURE__ */ p(y, { children: [
    /* @__PURE__ */ e("span", { className: a.stepIcon, children: s.icon ?? /* @__PURE__ */ e(tt, { mark: s.mark, brandClass: a.brandMark }) }),
    /* @__PURE__ */ p("span", { className: a.stepLabel, children: [
      /* @__PURE__ */ e(oe, { swapKey: `${s.status}:${g}`, className: a.verb, children: s.status === "running" ? /* @__PURE__ */ e(Se, { children: g }) : g }),
      b !== null ? /* @__PURE__ */ e("span", { className: a.target, children: /* @__PURE__ */ e("q", { children: b }) }) : A && /* @__PURE__ */ e("span", { className: a.target, children: A }),
      s.status === "running" && s.progress && /* @__PURE__ */ p("span", { className: a.count, children: [
        /* @__PURE__ */ e("span", { className: a.countValue, style: { minWidth: `${String(s.progress.total).length}ch` }, children: s.progress.value }),
        " ",
        "of ",
        s.progress.total
      ] })
    ] }),
    /* @__PURE__ */ e("span", { className: a.stepTime, children: s.status === "done" && s.elapsedMs !== void 0 ? sn(s.elapsedMs) : null }),
    /* @__PURE__ */ p("span", { className: a.stepState, "aria-hidden": "true", children: [
      s.status === "done" && /* @__PURE__ */ e(st, { className: a.checkPath }),
      s.status === "rejected" && /* @__PURE__ */ e(M, { name: "cornerUpLeft", size: 14, stroke: 2 })
    ] }),
    /* @__PURE__ */ e("span", { className: a.chevronSlot, "aria-hidden": "true", children: !f && /* @__PURE__ */ e(M, { name: "chevronDown", className: a.chevron }) })
  ] });
  return /* @__PURE__ */ p("li", { ref: m, className: a.step, "data-status": s.status, children: [
    f ? /* @__PURE__ */ e("div", { id: v, className: a.stepHead, tabIndex: -1, children: w }) : /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        id: v,
        className: a.stepHead,
        "aria-expanded": r,
        "aria-controls": r ? d : void 0,
        onClick: () => c(s.id),
        children: w
      }
    ),
    /* @__PURE__ */ e(ae, { id: d, open: h, className: a.collapse, children: /* @__PURE__ */ e("div", { className: a.stepBody, children: /* @__PURE__ */ e(rn, { step: s, waiting: f, onApprove: o, onReject: l }) }) })
  ] });
});
function rn({ step: t, waiting: s, onApprove: n, onReject: r }) {
  return t.change ? /* @__PURE__ */ e(Ds, { change: t.change, waiting: s, onApprove: n, onReject: r }) : !t.io && !t.text ? null : /* @__PURE__ */ p("div", { className: a.details, children: [
    t.text && /* @__PURE__ */ e("p", { className: a.thought, children: t.text }),
    t.io && /* @__PURE__ */ p("div", { className: a.io, children: [
      /* @__PURE__ */ e("code", { className: a.ioInput, children: t.io.input }),
      /* @__PURE__ */ e("div", { className: a.ioOutput, children: t.io.output.map((i, c) => /* @__PURE__ */ e("code", { children: i }, c)) })
    ] })
  ] });
}
const on = "_tooltip_165fn_1", cn = "_text_165fn_60", xe = {
  tooltip: on,
  text: cn
}, ln = 250, Ne = 8;
function dn(t) {
  const s = j(), [n, r] = x("closed"), i = _(null), c = _(null), u = _(0), o = (d) => r(d), l = () => {
    clearTimeout(u.current), r("closed");
  };
  S(() => () => clearTimeout(u.current), []), S(() => {
    if (n === "closed") return;
    const d = (h) => h.key === "Escape" && l(), f = () => l();
    return window.addEventListener("keydown", d), window.addEventListener("scroll", f, !0), () => {
      window.removeEventListener("keydown", d), window.removeEventListener("scroll", f, !0);
    };
  }, [n]), P(() => {
    const d = i.current, f = c.current;
    if (n === "closed" || !d || !f) return;
    const h = d.getBoundingClientRect(), g = f.offsetWidth, A = f.offsetHeight, b = Math.min(Math.max(8, h.left + h.width / 2 - g / 2), window.innerWidth - g - 8), w = h.top - A - Ne;
    f.style.left = `${b}px`, f.style.top = `${w >= 8 ? w : h.bottom + Ne}px`, f.dataset.side = w >= 8 ? "top" : "bottom", requestAnimationFrame(() => f.setAttribute("data-shown", ""));
  }, [n]);
  const m = {
    ref: (d) => {
      i.current = d;
    },
    "data-state": n,
    "aria-describedby": n === "closed" ? void 0 : s,
    onPointerEnter: (d) => {
      d.pointerType !== "touch" && (clearTimeout(u.current), u.current = window.setTimeout(() => o("delayed-open"), ln));
    },
    onPointerLeave: l,
    onPointerDown: l,
    onFocus: (d) => {
      d.currentTarget.matches(":focus-visible") && o("instant-open");
    },
    onBlur: l
  }, v = n === "closed" || typeof document > "u" ? null : He(
    /* @__PURE__ */ e("div", { ref: c, role: "tooltip", id: s, className: xe.tooltip, "data-state": n, children: /* @__PURE__ */ e("span", { className: xe.text, children: t }) }),
    document.body
  );
  return { triggerProps: m, tooltip: v };
}
const un = { name: "Claude Sonnet 5.5", mark: /* @__PURE__ */ e(W, { name: "claude" }) }, pn = { number: 482, url: "#" }, hn = 900, mn = {
  idle: { icon: "circle", label: "Ready" },
  working: { icon: "loader", label: "Working" },
  waiting: { icon: "hand", label: "Waiting for you" },
  done: { icon: "circleCheck", label: "Done" },
  stopped: { icon: "circleMinus", label: "Stopped" }
}, fn = (t) => {
  const s = Math.floor(t / 1e3);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}, Ae = (t) => Math.round(t / 1e3), Ie = (t, s) => `${t} ${s}${t === 1 ? "" : "s"}`;
function vn(t) {
  const s = t.steps.at(-1);
  switch (t.status) {
    case "working":
      return s?.status === "running" ? [s.verb, s.target].filter(Boolean).join(" ") : "";
    case "waiting":
      return `Waiting for you. Review the changes to ${Ie(s?.change?.files.length ?? 0, "file")}, then approve or reject.`;
    case "done": {
      const n = t.result?.tests;
      return `Done in ${Ae(t.elapsedMs)}s.${n ? ` ${n.passed} of ${n.total} tests passed.` : ""}`;
    }
    case "stopped":
      return "Stopped. No files were written.";
    default:
      return "";
  }
}
function gn(t) {
  const [s, n] = x(!1);
  return S(() => {
    const r = t.current;
    if (!r) return;
    const i = new IntersectionObserver(([c]) => n(c.isIntersecting));
    return i.observe(r), () => i.disconnect();
  }, [t]), s;
}
function _n(t) {
  const [s, n] = x(() => t.map((o) => ({ step: o, present: !0 }))), [r, i] = x(t);
  let c = s;
  if (r !== t) {
    const o = new Map(t.map((l) => [l.id, l]));
    c = s.map((l) => {
      const m = o.get(l.step.id);
      return o.delete(l.step.id), m ? { step: m, present: !0 } : l.present ? { step: l.step, present: !1 } : l;
    });
    for (const l of o.values()) c.push({ step: l, present: !0 });
    i(t), n(c);
  }
  const u = C((o) => n((l) => l.filter((m) => m.present || m.step.id !== o)), []);
  return [c, u];
}
function kn({
  task: t = Us,
  model: s = un,
  script: n = Gs,
  run: r,
  autoPlay: i = !0,
  onApprove: c,
  onReject: u,
  onOpenPullRequest: o,
  onRestart: l,
  className: m
}) {
  const v = j(), d = _(null), f = gn(d), h = Js(n, { running: f }), g = r ?? h.state, A = _(!1), { start: b } = h, w = h.state.status === "idle";
  S(() => {
    r || !i || !f || A.current || (A.current = !0, w && b());
  }, [r, i, f, w, b]);
  const [R, q] = _n(g.steps), [V, $] = x(/* @__PURE__ */ new Set()), [ce, le] = x(!1), [B, G] = x({ status: "idle" }), z = _(null), Y = _(0), Z = g.status === "done" || g.status === "stopped", de = !Z || ce, $e = ie(de), ue = () => {
    Y.current++, $(/* @__PURE__ */ new Set()), le(!1), G({ status: "idle" }), l?.(), r || h.restart();
  }, J = _({ steps: g.steps, run: r, onApprove: c, onReject: u, sim: h });
  J.current = { steps: g.steps, run: r, onApprove: c, onReject: u, sim: h };
  const Te = C(() => {
    const { steps: k, run: I, onApprove: N, sim: X } = J.current, D = k.find((O) => O.status === "waiting");
    D?.change && (z.current = D.id, N?.(D.change), I || X.approve());
  }, []), Ce = C((k) => {
    const { steps: I, run: N, onReject: X, sim: D } = J.current, O = I.find((Be) => Be.status === "waiting");
    O?.change && (z.current = O.id, X?.(O.change, k), N || D.reject(k));
  }, []);
  S(() => {
    const k = z.current;
    k && (z.current = null, document.getElementById(`${v}-step-${k}`)?.focus());
  }, [g, v]);
  const Le = C((k) => {
    $((I) => {
      const N = new Set(I);
      return N.delete(k) || N.add(k), N;
    });
  }, []), Pe = async () => {
    const k = Y.current, I = (N) => k === Y.current && G(N);
    if (G({ status: "opening" }), !o) {
      await new Promise((N) => setTimeout(N, hn)), I({ status: "opened", pr: pn });
      return;
    }
    try {
      const N = await o();
      I(N ? { status: "opened", pr: N } : { status: "idle" });
    } catch {
      I({ status: "failed" });
    }
  }, Ee = B.status === "opened" ? o ? `Pull request #${B.pr.number} opened.` : `Simulated: pull request #${B.pr.number} opened. Nothing was sent to GitHub.` : B.status === "failed" ? "Could not open the pull request." : "", pe = dn("Restart run"), Q = mn[g.status], he = fn(g.elapsedMs), me = `${v}-steps`;
  return /* @__PURE__ */ p("section", { ref: d, className: m ? `${a.root} ${m}` : a.root, "aria-labelledby": `${v}-task`, children: [
    /* @__PURE__ */ p("header", { className: a.header, children: [
      /* @__PURE__ */ p("div", { className: a.titleRow, children: [
        /* @__PURE__ */ e("h3", { id: `${v}-task`, className: a.task, children: t }),
        /* @__PURE__ */ e(T, { variant: "ghost", className: a.iconButton, "aria-label": "Restart run", ...pe.triggerProps, onClick: ue, children: /* @__PURE__ */ e(M, { name: "rotate" }) }),
        pe.tooltip
      ] }),
      /* @__PURE__ */ p("div", { className: a.metaRow, children: [
        /* @__PURE__ */ p("span", { className: a.model, children: [
          s.mark && /* @__PURE__ */ e("span", { className: a.modelMark, children: s.mark }),
          s.name
        ] }),
        /* @__PURE__ */ p("span", { className: a.statusLine, children: [
          /* @__PURE__ */ e("span", { className: a.status, "data-status": g.status, children: /* @__PURE__ */ p(oe, { swapKey: g.status, children: [
            /* @__PURE__ */ e(M, { name: Q.icon, size: 14, stroke: 2, className: g.status === "working" ? `${a.statusIcon} ${a.spin}` : a.statusIcon }),
            g.status === "working" ? /* @__PURE__ */ e(Se, { children: Q.label }) : Q.label
          ] }) }),
          /* @__PURE__ */ e("span", { className: a.timer, role: "timer", "aria-label": `Worked for ${he}`, children: he })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ p("div", { className: a.stepsArea, children: [
      /* @__PURE__ */ e(ae, { open: Z, className: a.collapse, children: /* @__PURE__ */ p("button", { type: "button", className: a.fold, "aria-expanded": ce, "aria-controls": me, onClick: () => le((k) => !k), children: [
        /* @__PURE__ */ e(M, { name: "listChecks", className: a.stepIcon }),
        /* @__PURE__ */ p("span", { children: [
          Ie(g.steps.length, "step"),
          " · ",
          Ae(g.elapsedMs),
          "s"
        ] }),
        /* @__PURE__ */ e(M, { name: "chevronDown", className: a.chevron })
      ] }) }),
      /* @__PURE__ */ e("div", { ref: $e, id: me, className: a.listWrap, inert: !de || void 0, children: /* @__PURE__ */ e("ol", { className: a.steps, "aria-label": "Steps", children: R.map(({ step: k, present: I }) => /* @__PURE__ */ e(
        an,
        {
          step: k,
          baseId: v,
          open: V.has(k.id),
          present: I,
          onToggle: Le,
          onExited: q,
          onApprove: Te,
          onReject: Ce
        },
        k.id
      )) }) }),
      g.status === "idle" && !r && !i && /* @__PURE__ */ e("div", { className: a.startRow, children: /* @__PURE__ */ p(T, { variant: "secondary", onClick: h.start, children: [
        /* @__PURE__ */ e(M, { name: "play" }),
        "Start run"
      ] }) })
    ] }),
    /* @__PURE__ */ e(ae, { open: Z && !!g.result, className: a.collapse, role: "region", "aria-label": g.status === "stopped" ? "Run stopped" : "Result", children: g.result && /* @__PURE__ */ e(js, { result: g.result, stopped: g.status === "stopped", pr: B, onOpenPullRequest: Pe, onRunAgain: ue }) }),
    /* @__PURE__ */ e("p", { className: a.srOnly, "aria-live": "polite", children: vn(g) }),
    /* @__PURE__ */ e("p", { className: a.srOnly, "aria-live": "polite", children: Ee })
  ] });
}
export {
  kn as AgentRun,
  Gs as sampleScript,
  Js as useSimulatedRun
};
