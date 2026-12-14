import "./sunburst.css";
import "./pui-foundation.css";
import { jsxs as k, jsx as o, Fragment as At } from "react/jsx-runtime";
import { isComposing as Lt } from "@ui-sdk/core";
import { useMemo as Et, useState as H, useId as St, useRef as j, useLayoutEffect as L } from "react";
/* empty css                               */
const Ft = "_figure_1aaj2_1", Tt = "_crumbs_1aaj2_19", It = "_crumbList_1aaj2_23", Bt = "_crumb_1aaj2_19", Ct = "_crumbSep_1aaj2_38", Rt = "_crumbButton_1aaj2_44", Ot = "_crumbCurrent_1aaj2_45", Pt = "_center_1aaj2_73", Vt = "_ring_1aaj2_79", Wt = "_body_1aaj2_89", qt = "_svg_1aaj2_106", Dt = "_track_1aaj2_113", Zt = "_arc_1aaj2_118", Ht = "_arcLabel_1aaj2_135", Yt = "_centerLabel_1aaj2_184", zt = "_centerMeta_1aaj2_185", Ut = "_centerValue_1aaj2_200", Kt = "_swap_1aaj2_232", Xt = "_swapText_1aaj2_239", Gt = "_digit_1aaj2_240", Jt = "_roll_1aaj2_244", Qt = "_tooltip_1aaj2_250", te = "_tipTitle_1aaj2_283", ee = "_tipNote_1aaj2_284", ne = "_tipValue_1aaj2_289", re = "_tipAmount_1aaj2_296", ae = "_legendBox_1aaj2_301", ie = "_legend_1aaj2_301", se = "_row_1aaj2_315", oe = "_dot_1aaj2_354", ce = "_rowLabel_1aaj2_371", le = "_rowValue_1aaj2_377", ue = "_rowShare_1aaj2_382", he = "_srOnly_1aaj2_388", h = {
  figure: Ft,
  crumbs: Tt,
  crumbList: It,
  crumb: Bt,
  crumbSep: Ct,
  crumbButton: Rt,
  crumbCurrent: Ot,
  center: Pt,
  ring: Vt,
  body: Wt,
  svg: qt,
  track: Dt,
  arc: Zt,
  arcLabel: Ht,
  centerLabel: Yt,
  centerMeta: zt,
  centerValue: Ut,
  swap: Kt,
  swapText: Xt,
  digit: Gt,
  roll: Jt,
  tooltip: Qt,
  tipTitle: te,
  tipNote: ee,
  tipValue: ne,
  tipAmount: re,
  legendBox: ae,
  legend: ie,
  row: se,
  dot: oe,
  rowLabel: ce,
  rowValue: le,
  rowShare: ue,
  srOnly: he
}, Y = Math.PI * 2, G = 0.9868, J = 0.3544, de = 0.3322, P = 11, pe = 20, fe = 4, V = "cubic-bezier(0.22, 1, 0.36, 1)", me = (a) => a.toLocaleString();
function C(a, n) {
  return `${n > 0 ? Number((a / n * 100).toFixed(1)) : 0}%`;
}
function be(a) {
  const n = [], e = /* @__PURE__ */ new Map(), s = (l, p, u, b) => {
    const m = {
      id: l.id,
      label: l.label,
      value: 0,
      depth: u,
      height: 0,
      x0: 0,
      x1: 0,
      parent: p,
      children: [],
      branch: b,
      order: n.length
    };
    return n.push(m), e.set(m.id, m), m.children = (l.children ?? []).map(
      (x, S) => s(x, m, u + 1, u === 0 ? S : b)
    ), m.value = m.children.length ? m.children.reduce((x, S) => x + S.value, 0) : Math.max(0, l.value ?? 0), m.height = m.children.length ? 1 + Math.max(...m.children.map((x) => x.height)) : 0, m;
  }, i = (l, p, u) => {
    l.x0 = p, l.x1 = u;
    let b = p;
    for (const m of l.children) {
      const x = l.value > 0 ? m.value / l.value * (u - p) : 0;
      i(m, b, b + x), b += x;
    }
  }, d = s(a, null, 0, -1);
  return i(d, 0, 1), { root: d, parts: n, byId: e };
}
function ge(a, n, e, s) {
  const i = new Float64Array(a.length * 4), d = s * J, l = (s * G - d) / Math.max(1, e), p = n.x1 - n.x0 || 1;
  for (const u of a) {
    const b = u.depth - n.depth, m = u.order * 4;
    i[m] = Math.min(1, Math.max(0, (u.x0 - n.x0) / p)) * Y, i[m + 1] = Math.min(1, Math.max(0, (u.x1 - n.x0) / p)) * Y, i[m + 2] = d + Math.min(e, Math.max(0, b - 1)) * l, i[m + 3] = d + Math.min(e, Math.max(0, b)) * l;
  }
  return i;
}
const _ = (a) => a.toFixed(2);
function E(a, n, e) {
  return `${_(a + e * Math.sin(n))},${_(a - e * Math.cos(n))}`;
}
function _e(a, n, e, s, i) {
  if (e - n >= Y - 1e-6) {
    const p = (u, b) => `M${_(a)},${_(a - u)}A${_(u)},${_(u)} 0 1 ${b} ${_(a)},${_(a + u)}A${_(u)},${_(u)} 0 1 ${b} ${_(a)},${_(a - u)}Z`;
    return p(i, 1) + (s > 0.01 ? p(s, 0) : "");
  }
  const d = e - n > Math.PI ? 1 : 0, l = `M${E(a, n, i)}A${_(i)},${_(i)} 0 ${d} 1 ${E(a, e, i)}`;
  return s < 0.01 ? `${l}L${_(a)},${_(a)}Z` : `${l}L${E(a, e, s)}A${_(s)},${_(s)} 0 ${d} 0 ${E(a, n, s)}Z`;
}
function ve(a, n, e, s) {
  const i = (n + e) / 2, d = Math.min(e - n, Y - 0.02), l = i - d / 2, p = i + d / 2, u = i > Math.PI / 2 && i < Math.PI * 1.5, b = u ? s + P * 0.35 : s - P * 0.35, m = d > Math.PI ? 1 : 0;
  return u ? `M${E(a, p, b)}A${_(b)},${_(b)} 0 ${m} 0 ${E(a, l, b)}` : `M${E(a, l, b)}A${_(b)},${_(b)} 0 ${m} 1 ${E(a, p, b)}`;
}
class $e {
  size = 340;
  parts = [];
  arcs = [];
  labels = [];
  guides = [];
  textW = [];
  reduced = !1;
  visible = !0;
  from = new Float64Array(0);
  to = new Float64Array(0);
  cur = new Float64Array(0);
  emphasis = null;
  p = 1;
  v = 0;
  acc = 0;
  last = 0;
  raf = 0;
  written = /* @__PURE__ */ new WeakMap();
  /** Moves every arc from where it is now to `to`. Arcs new to the chart grow from their start angle. */
  retarget(n, e, s) {
    const i = new Map(this.parts.map((l) => [l.id, l.order])), d = new Float64Array(e.length);
    for (const l of n) {
      const p = l.order * 4, u = i.get(l.id);
      u !== void 0 ? d.set(this.cur.subarray(u * 4, u * 4 + 4), p) : d.set([e[p], e[p], e[p + 2], e[p + 3]], p);
    }
    this.parts = n, this.from = d, this.to = e, this.cur = d.slice(), this.p = s && !this.reduced ? 0 : 1, this.v = 0, this.blend(), this.paint(), this.kick();
  }
  /** Arcs on the highlighted path keep their labels; the rest hide theirs. */
  emphasize(n) {
    const e = /* @__PURE__ */ new Set();
    for (let s = n; s; s = s.parent) e.add(s.order);
    this.emphasis = n ? e : null, this.paint();
  }
  /** Where a part will settle, for anchoring the keyboard tooltip. */
  centroid(n) {
    const e = n * 4, s = (this.to[e] + this.to[e + 1]) / 2, i = (this.to[e + 2] + this.to[e + 3]) / 2, d = this.size / 2;
    return { x: d + i * Math.sin(s), y: d - i * Math.cos(s) };
  }
  kick() {
    this.raf || this.p >= 1 || !this.visible || document.hidden || (this.last = performance.now(), this.acc = 0, this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = (n) => {
    this.raf = 0;
    const e = 1 / 240, s = 150, i = 2 * Math.sqrt(s);
    for (this.acc += Math.min((n - this.last) / 1e3, 0.05), this.last = n; this.acc >= e; )
      this.v += (s * (1 - this.p) - i * this.v) * e, this.p += this.v * e, this.acc -= e;
    (this.reduced || 1 - this.p < 1e-4 && Math.abs(this.v) < 1e-3) && (this.p = 1), this.blend(), this.paint(), this.p < 1 && this.visible && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  blend() {
    const n = Math.min(1, this.p);
    for (let e = 0; e < this.cur.length; e++)
      this.cur[e] = this.from[e] + (this.to[e] - this.from[e]) * n;
  }
  attr(n, e, s) {
    if (!n) return;
    const i = `${e}=${s}`;
    this.written.get(n) !== i && (this.written.set(n, i), n.setAttribute(e, s));
  }
  paint() {
    const n = this.size / 2;
    for (const e of this.parts) {
      if (e.depth === 0) continue;
      const s = e.order * 4, [i, d, l, p] = [
        this.cur[s],
        this.cur[s + 1],
        this.cur[s + 2],
        this.cur[s + 3]
      ], u = (d - i) * p > 0.4 && p - l > 0.4;
      this.attr(
        this.arcs[e.order],
        "d",
        u ? _e(n, i, d, l, p) : ""
      );
      const b = this.labels[e.order];
      if (!b) continue;
      const m = (l + p) / 2, x = u && p - l >= P + 4 && (d - i) * m >= (this.textW[e.order] ?? 1 / 0) + pe;
      x && this.attr(this.guides[e.order], "d", ve(n, i, d, m));
      const S = x && (!this.emphasis || this.emphasis.has(e.order));
      this.attr(b, "data-on", S ? "true" : "false");
    }
  }
}
function ft({ text: a, reduced: n }) {
  const e = j(null), s = j(!0);
  return L(() => {
    if (s.current) {
      s.current = !1;
      return;
    }
    e.current?.animate(
      n ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, filter: "blur(4px)", transform: "translateY(35%)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" }
      ],
      { duration: n ? 120 : 320, easing: V }
    );
  }, [a, n]), /* @__PURE__ */ o("span", { className: h.swap, children: /* @__PURE__ */ o("span", { ref: e, className: h.swapText, children: a }) });
}
function mt({ text: a, reduced: n }) {
  const e = [...a], s = j(a), i = j([]);
  return L(() => {
    const d = [...s.current];
    if (s.current = a, d.join("") === a) return;
    const l = e.length - d.length;
    e.forEach((p, u) => {
      d[u - l] !== p && i.current[u]?.animate(
        n ? [{ opacity: 0 }, { opacity: 1 }] : [
          { opacity: 0, filter: "blur(3px)", transform: "translateY(45%)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        {
          duration: n ? 120 : 360,
          delay: n ? 0 : u * 22,
          easing: V,
          fill: "backwards"
        }
      );
    });
  }, [a, n]), /* @__PURE__ */ o("span", { className: h.roll, children: e.map((d, l) => /* @__PURE__ */ o(
    "span",
    {
      ref: (p) => {
        i.current[l] = p;
      },
      className: h.digit,
      children: d
    },
    e.length - l
  )) });
}
function ye({
  appear: a,
  reduced: n,
  children: e
}) {
  const s = j(null);
  return L(() => {
    a && s.current?.animate(
      n ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, transform: "translateX(-6px)", filter: "blur(3px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" }
      ],
      { duration: n ? 120 : 300, easing: V }
    );
  }, []), /* @__PURE__ */ o("li", { ref: s, className: h.crumb, children: e });
}
function xe(a) {
  return a.branch >= 0 && a.branch < fe ? `var(--sb-series-${a.branch + 1})` : "var(--sb-ink)";
}
function bt(a) {
  const n = Number((100 * 0.7 ** Math.max(0, a.depth - 1)).toFixed(1)), e = xe(a);
  return {
    "--hue": e,
    "--fill": `color-mix(in oklab, ${e} ${n}%, var(--pui-surface))`
  };
}
function Ae({
  data: a,
  label: n,
  formatValue: e = me,
  depth: s = 3,
  size: i = 340,
  focus: d,
  defaultFocus: l,
  onFocusChange: p,
  legend: u = !0,
  emptyLabel: b = "No data yet",
  className: m
}) {
  const x = Et(() => be(a), [a]), [S, gt] = H(l ?? a.id), [w, M] = H(null), [v] = H(() => new $e()), [F, _t] = H(!1), Q = St(), W = j(null), tt = j(null), et = j(null), nt = j(null), rt = j(-1), q = j(!1), { root: A, parts: N, byId: at } = x;
  let c = at.get(d ?? S) ?? A;
  !c.children.length && c.parent && (c = c.parent);
  const D = Math.max(1, Math.min(s, c.height)), vt = (t) => {
    if (t === c || t.depth - c.depth > D) return !1;
    for (let r = t.parent; r; r = r.parent) if (r === c) return !0;
    return !1;
  }, z = w ? at.get(w.id) : void 0, g = z && vt(z) ? z : null, it = g ?? c, Z = A.value <= 0, I = (t) => {
    !t || t === c || (M(null), d === void 0 && gt(t.id), p?.(t.id));
  }, U = (t, r) => `${C(t.value, r.value)} of ${r === A ? "total" : r.label}`, K = (t) => {
    const r = [];
    for (let f = t; f && f !== A; f = f.parent)
      r.unshift(f.label);
    return r;
  };
  L(() => {
    const t = new IntersectionObserver(([y]) => {
      v.visible = y.isIntersecting, y.isIntersecting ? v.kick() : v.stop();
    });
    t.observe(tt.current);
    const r = matchMedia("(prefers-reduced-motion: reduce)"), f = () => {
      v.reduced = r.matches, _t(r.matches);
    };
    f(), r.addEventListener("change", f);
    const $ = () => v.kick();
    return document.addEventListener("visibilitychange", $), () => {
      t.disconnect(), r.removeEventListener("change", f), document.removeEventListener("visibilitychange", $), v.stop();
    };
  }, [v]), L(() => {
    let t = !0;
    const r = () => {
      const f = v.labels.find(Boolean), $ = document.createElement("canvas").getContext("2d");
      if (!f || !$) return;
      const y = getComputedStyle(f);
      $.font = `${y.fontWeight} ${P}px ${y.fontFamily}`;
      const X = parseFloat(y.letterSpacing) || 0;
      v.textW = N.map(
        (pt) => $.measureText(pt.label).width + X * pt.label.length
      );
    };
    return r(), document.fonts?.ready.then(() => {
      t && (r(), v.emphasize(g));
    }), () => {
      t = !1;
    };
  }, [v, N]), L(() => {
    v.size = i, v.retarget(
      N,
      ge(N, c, D, i / 2),
      q.current
    );
  }, [v, N, c, D, i]), L(() => {
    v.emphasize(g);
  }, [v, g, N]), L(() => {
    const t = nt.current;
    if (!t) return;
    const r = rt.current, f = t.offsetHeight;
    rt.current = f, !(!q.current || F) && (r >= 0 && r !== f && t.animate([{ height: `${r}px` }, { height: `${f}px` }], {
      duration: 420,
      easing: V
    }), t.querySelectorAll("li").forEach(
      ($, y) => $.animate(
        [
          { opacity: 0, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 320, delay: y * 28, easing: V, fill: "backwards" }
      )
    ));
  }, [c, F]), L(() => {
    q.current = !0;
  }, []);
  const st = (t, r) => {
    const f = et.current, $ = W.current;
    if (!f || !$) return;
    const y = t > $.clientWidth / 2 ? "calc(-100% - 14px)" : "14px";
    f.style.transform = `translate(${_(t)}px, ${_(r)}px) translate(${y}, calc(-100% - 14px))`;
  }, ot = (t) => {
    const r = W.current;
    if (!r) return;
    const f = r.clientWidth / i, { x: $, y } = v.centroid(t.order);
    st($ * f, y * f);
  }, ct = (t) => {
    const r = t?.closest?.("[data-order]");
    return r ? N[Number(r.getAttribute("data-order"))] : null;
  }, $t = (t) => {
    if (t.pointerType === "touch") return;
    const r = ct(t.target);
    if (!r) {
      w?.via === "pointer" && M(null);
      return;
    }
    (w?.id !== r.id || w.via !== "pointer") && M({ id: r.id, via: "pointer" });
    const f = W.current.getBoundingClientRect();
    st(t.clientX - f.left, t.clientY - f.top);
  }, yt = () => {
    w?.via === "pointer" && M(null);
  }, xt = (t) => {
    const r = ct(t.target);
    r && I(r.children.length ? r : r.parent);
  }, wt = () => I(c.parent), R = (t) => t.children.find((r) => r.value > 0) ?? null, B = (t) => {
    t && (M({ id: t.id, via: "keyboard" }), ot(t));
  }, kt = (t) => {
    if (Lt(t) || t.target !== t.currentTarget || Z) return;
    const r = g && w?.via === "keyboard" ? g : null;
    switch (t.key) {
      case "ArrowRight":
      case "ArrowLeft": {
        if (!r) {
          B(R(c));
          break;
        }
        const f = r.parent.children.filter((X) => X.value > 0), $ = f.indexOf(r), y = t.key === "ArrowRight" ? 1 : -1;
        B(f[($ + y + f.length) % f.length]);
        break;
      }
      case "ArrowDown":
        r ? r.depth - c.depth < D && B(R(r)) : B(R(c));
        break;
      case "ArrowUp":
        r?.parent && r.parent !== c && B(r.parent);
        break;
      case "Enter":
      case " ":
        if (r?.children.length) {
          I(r);
          const f = R(r);
          f && M({ id: f.id, via: "keyboard" });
        }
        break;
      case "Escape":
      case "Backspace":
        c.parent && (I(c.parent), M({ id: c.id, via: "keyboard" }));
        break;
      default:
        return;
    }
    t.preventDefault();
  };
  L(() => {
    g && w?.via === "keyboard" && ot(g);
  }, [g, w?.via, c, i]);
  const Mt = (t) => {
    t.target === t.currentTarget && t.currentTarget.matches(":focus-visible") && !g && B(R(c));
  }, Nt = () => {
    w?.via === "keyboard" && M(null);
  }, lt = (() => {
    for (let t = g; t; t = t.parent) if (t.parent === c) return t;
    return null;
  })(), T = g && w?.via !== "legend" ? g : null, O = T?.parent ?? null, jt = g && w?.via === "keyboard" && g.parent ? `${K(g).join(", ")}, ${e(g.value)}, ${U(g, g.parent)}` : "", ut = c.children.length, ht = Z ? "" : g ? U(g, c) : c === A ? `${ut} ${ut === 1 ? "group" : "groups"}` : `${C(c.value, A.value)} of total`, dt = [];
  for (let t = c; t; t = t.parent) dt.unshift(t);
  return /* @__PURE__ */ k(
    "figure",
    {
      ref: tt,
      className: m ? `${h.figure} ${m}` : h.figure,
      "aria-label": n,
      "data-legend": u || void 0,
      children: [
        /* @__PURE__ */ o("nav", { className: h.crumbs, "aria-label": `${n} path`, children: /* @__PURE__ */ o("ol", { className: h.crumbList, children: dt.map((t, r) => /* @__PURE__ */ k(ye, { appear: q.current, reduced: F, children: [
          r > 0 && /* @__PURE__ */ o("span", { className: h.crumbSep, "aria-hidden": "true", children: "/" }),
          t === c ? /* @__PURE__ */ o("span", { className: h.crumbCurrent, "aria-current": "location", children: t.label }) : /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: h.crumbButton,
              onClick: () => I(t),
              children: t.label
            }
          )
        ] }, t.id)) }) }),
        /* @__PURE__ */ k("div", { className: h.body, children: [
          /* @__PURE__ */ k(
            "div",
            {
              ref: W,
              className: h.ring,
              style: { width: i },
              role: "group",
              tabIndex: 0,
              "aria-roledescription": "sunburst",
              "aria-label": `${n}, ${c.label}. Arrow keys move between segments, Enter zooms in, Escape zooms out.`,
              onKeyDown: kt,
              onFocus: Mt,
              onBlur: Nt,
              children: [
                /* @__PURE__ */ k(
                  "svg",
                  {
                    className: h.svg,
                    viewBox: `0 0 ${i} ${i}`,
                    "aria-hidden": "true",
                    "data-lit": g ? "true" : void 0,
                    onPointerMove: $t,
                    onPointerLeave: yt,
                    onClick: xt,
                    children: [
                      /* @__PURE__ */ o(
                        "circle",
                        {
                          className: h.track,
                          cx: i / 2,
                          cy: i / 2,
                          r: (G + J) / 2 * (i / 2),
                          strokeWidth: (G - J) * (i / 2)
                        }
                      ),
                      N.map(
                        (t) => t.depth === 0 ? null : /* @__PURE__ */ o(
                          "path",
                          {
                            ref: (r) => {
                              v.arcs[t.order] = r;
                            },
                            className: h.arc,
                            "data-order": t.order,
                            "data-state": g ? t === g ? "active" : we(t, g) ? "path" : "dim" : void 0,
                            style: bt(t)
                          },
                          t.id
                        )
                      ),
                      /* @__PURE__ */ o("defs", { children: N.map(
                        (t) => t.depth === 0 ? null : /* @__PURE__ */ o(
                          "path",
                          {
                            id: `${Q}-g${t.order}`,
                            ref: (r) => {
                              v.guides[t.order] = r;
                            }
                          },
                          t.id
                        )
                      ) }),
                      N.map(
                        (t) => t.depth === 0 ? null : /* @__PURE__ */ o(
                          "text",
                          {
                            ref: (r) => {
                              v.labels[t.order] = r;
                            },
                            className: h.arcLabel,
                            fontSize: P,
                            textAnchor: "middle",
                            "data-on": "false",
                            children: /* @__PURE__ */ o("textPath", { href: `#${Q}-g${t.order}`, startOffset: "50%", children: t.label })
                          },
                          t.id
                        )
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ k(
                  "button",
                  {
                    type: "button",
                    className: h.center,
                    style: { width: `${de * 100}%` },
                    tabIndex: -1,
                    "aria-label": c.parent ? `${c.label}, zoom out to ${c.parent.label}` : c.label,
                    "data-out": c.parent ? "true" : void 0,
                    onClick: wt,
                    children: [
                      /* @__PURE__ */ o("span", { className: h.centerLabel, children: /* @__PURE__ */ o(ft, { text: Z ? b : it.label, reduced: F }) }),
                      !Z && /* @__PURE__ */ o("span", { className: h.centerValue, children: /* @__PURE__ */ o(mt, { text: e(it.value), reduced: F }) }),
                      ht && /* @__PURE__ */ o("span", { className: h.centerMeta, children: /* @__PURE__ */ o(ft, { text: ht, reduced: F }) })
                    ]
                  }
                ),
                /* @__PURE__ */ o(
                  "div",
                  {
                    ref: et,
                    className: h.tooltip,
                    "aria-hidden": "true",
                    "data-show": T ? "true" : void 0,
                    children: T && O && /* @__PURE__ */ k(At, { children: [
                      /* @__PURE__ */ o("p", { className: h.tipTitle, children: O === A ? A.label : K(O).join(" / ") }),
                      /* @__PURE__ */ k("p", { className: h.tipValue, children: [
                        /* @__PURE__ */ o("span", { children: T.label }),
                        /* @__PURE__ */ o("span", { className: h.tipAmount, children: e(T.value) })
                      ] }),
                      /* @__PURE__ */ k("p", { className: h.tipNote, children: [
                        U(T, O),
                        O !== A && `, ${C(T.value, A.value)} of total`
                      ] })
                    ] })
                  }
                )
              ]
            }
          ),
          u && /* @__PURE__ */ o("div", { ref: nt, className: h.legendBox, children: /* @__PURE__ */ o(
            "ul",
            {
              className: h.legend,
              "aria-label": `${c.label}, parts`,
              "data-lit": lt ? "true" : void 0,
              children: c.children.map((t) => /* @__PURE__ */ o("li", { children: /* @__PURE__ */ k(
                "button",
                {
                  type: "button",
                  className: h.row,
                  style: bt(t),
                  "data-active": t === lt || void 0,
                  "aria-label": `${t.label}, ${e(t.value)}, ${C(t.value, c.value)} of ${c.label}${t.children.length ? ". Zoom in" : ""}`,
                  onClick: () => t.children.length && I(t),
                  onPointerEnter: () => M({ id: t.id, via: "legend" }),
                  onPointerLeave: () => w?.via === "legend" && M(null),
                  onFocus: () => M({ id: t.id, via: "legend" }),
                  onBlur: () => M(null),
                  children: [
                    /* @__PURE__ */ o("span", { className: h.dot, "aria-hidden": "true" }),
                    /* @__PURE__ */ o("span", { className: h.rowLabel, children: t.label }),
                    /* @__PURE__ */ o("span", { className: h.rowValue, "aria-hidden": "true", children: /* @__PURE__ */ o(mt, { text: e(t.value), reduced: F }) }),
                    /* @__PURE__ */ o("span", { className: h.rowShare, "aria-hidden": "true", children: C(t.value, c.value) })
                  ]
                }
              ) }, t.id))
            }
          ) })
        ] }),
        /* @__PURE__ */ o("p", { className: h.srOnly, "aria-live": "polite", children: jt }),
        /* @__PURE__ */ o("div", { className: h.srOnly, children: /* @__PURE__ */ k("table", { children: [
          /* @__PURE__ */ o("caption", { children: n }),
          /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ k("tr", { children: [
            /* @__PURE__ */ o("th", { scope: "col", children: "Path" }),
            /* @__PURE__ */ o("th", { scope: "col", children: "Value" }),
            /* @__PURE__ */ o("th", { scope: "col", children: "Share of parent" })
          ] }) }),
          /* @__PURE__ */ o("tbody", { children: N.map(
            (t) => t.parent ? /* @__PURE__ */ k("tr", { children: [
              /* @__PURE__ */ o("th", { scope: "row", children: K(t).join(" / ") }),
              /* @__PURE__ */ o("td", { children: e(t.value) }),
              /* @__PURE__ */ o("td", { children: C(t.value, t.parent.value) })
            ] }, t.id) : null
          ) })
        ] }) })
      ]
    }
  );
}
function we(a, n) {
  for (let e = n.parent; e; e = e.parent) if (e === a) return !0;
  return !1;
}
export {
  Ae as Sunburst
};
