import "./sunburst.css";
import { jsxs as k, jsx as o, Fragment as At } from "react/jsx-runtime";
import { useMemo as Lt, useState as H, useId as Et, useRef as j, useLayoutEffect as L } from "react";
const St = "_figure_j8bsg_1", Ft = "_crumbs_j8bsg_36", Tt = "_crumbList_j8bsg_40", It = "_crumb_j8bsg_36", Bt = "_crumbSep_j8bsg_55", Rt = "_crumbButton_j8bsg_61", Ct = "_crumbCurrent_j8bsg_62", Ot = "_body_j8bsg_99", Pt = "_ring_j8bsg_107", Vt = "_svg_j8bsg_121", Wt = "_track_j8bsg_128", qt = "_arc_j8bsg_133", Dt = "_arcLabel_j8bsg_150", Zt = "_center_j8bsg_167", Ht = "_centerLabel_j8bsg_202", Yt = "_centerMeta_j8bsg_203", zt = "_centerValue_j8bsg_218", Ut = "_swap_j8bsg_227", Kt = "_swapText_j8bsg_234", Xt = "_digit_j8bsg_235", Gt = "_roll_j8bsg_239", Jt = "_tooltip_j8bsg_245", Qt = "_tipTitle_j8bsg_279", te = "_tipNote_j8bsg_280", ee = "_tipValue_j8bsg_285", ne = "_tipAmount_j8bsg_292", re = "_legendBox_j8bsg_297", ae = "_legend_j8bsg_297", se = "_row_j8bsg_311", ie = "_dot_j8bsg_349", oe = "_rowLabel_j8bsg_365", ce = "_rowValue_j8bsg_371", le = "_rowShare_j8bsg_376", ue = "_srOnly_j8bsg_382", h = {
  figure: St,
  crumbs: Ft,
  crumbList: Tt,
  crumb: It,
  crumbSep: Bt,
  crumbButton: Rt,
  crumbCurrent: Ct,
  body: Ot,
  ring: Pt,
  svg: Vt,
  track: Wt,
  arc: qt,
  arcLabel: Dt,
  center: Zt,
  centerLabel: Ht,
  centerMeta: Yt,
  centerValue: zt,
  swap: Ut,
  swapText: Kt,
  digit: Xt,
  roll: Gt,
  tooltip: Jt,
  tipTitle: Qt,
  tipNote: te,
  tipValue: ee,
  tipAmount: ne,
  legendBox: re,
  legend: ae,
  row: se,
  dot: ie,
  rowLabel: oe,
  rowValue: ce,
  rowShare: le,
  srOnly: ue
}, Y = Math.PI * 2, G = 0.9868, J = 0.3544, he = 0.3322, P = 11, de = 20, pe = 4, V = "cubic-bezier(0.22, 1, 0.36, 1)", fe = (a) => a.toLocaleString();
function R(a, n) {
  return `${n > 0 ? Number((a / n * 100).toFixed(1)) : 0}%`;
}
function be(a) {
  const n = [], e = /* @__PURE__ */ new Map(), i = (l, p, u, m) => {
    const b = {
      id: l.id,
      label: l.label,
      value: 0,
      depth: u,
      height: 0,
      x0: 0,
      x1: 0,
      parent: p,
      children: [],
      branch: m,
      order: n.length
    };
    return n.push(b), e.set(b.id, b), b.children = (l.children ?? []).map(
      (x, S) => i(x, b, u + 1, u === 0 ? S : m)
    ), b.value = b.children.length ? b.children.reduce((x, S) => x + S.value, 0) : Math.max(0, l.value ?? 0), b.height = b.children.length ? 1 + Math.max(...b.children.map((x) => x.height)) : 0, b;
  }, s = (l, p, u) => {
    l.x0 = p, l.x1 = u;
    let m = p;
    for (const b of l.children) {
      const x = l.value > 0 ? b.value / l.value * (u - p) : 0;
      s(b, m, m + x), m += x;
    }
  }, d = i(a, null, 0, -1);
  return s(d, 0, 1), { root: d, parts: n, byId: e };
}
function me(a, n, e, i) {
  const s = new Float64Array(a.length * 4), d = i * J, l = (i * G - d) / Math.max(1, e), p = n.x1 - n.x0 || 1;
  for (const u of a) {
    const m = u.depth - n.depth, b = u.order * 4;
    s[b] = Math.min(1, Math.max(0, (u.x0 - n.x0) / p)) * Y, s[b + 1] = Math.min(1, Math.max(0, (u.x1 - n.x0) / p)) * Y, s[b + 2] = d + Math.min(e, Math.max(0, m - 1)) * l, s[b + 3] = d + Math.min(e, Math.max(0, m)) * l;
  }
  return s;
}
const _ = (a) => a.toFixed(2);
function E(a, n, e) {
  return `${_(a + e * Math.sin(n))},${_(a - e * Math.cos(n))}`;
}
function ge(a, n, e, i, s) {
  if (e - n >= Y - 1e-6) {
    const p = (u, m) => `M${_(a)},${_(a - u)}A${_(u)},${_(u)} 0 1 ${m} ${_(a)},${_(a + u)}A${_(u)},${_(u)} 0 1 ${m} ${_(a)},${_(a - u)}Z`;
    return p(s, 1) + (i > 0.01 ? p(i, 0) : "");
  }
  const d = e - n > Math.PI ? 1 : 0, l = `M${E(a, n, s)}A${_(s)},${_(s)} 0 ${d} 1 ${E(a, e, s)}`;
  return i < 0.01 ? `${l}L${_(a)},${_(a)}Z` : `${l}L${E(a, e, i)}A${_(i)},${_(i)} 0 ${d} 0 ${E(a, n, i)}Z`;
}
function _e(a, n, e, i) {
  const s = (n + e) / 2, d = Math.min(e - n, Y - 0.02), l = s - d / 2, p = s + d / 2, u = s > Math.PI / 2 && s < Math.PI * 1.5, m = u ? i + P * 0.35 : i - P * 0.35, b = d > Math.PI ? 1 : 0;
  return u ? `M${E(a, p, m)}A${_(m)},${_(m)} 0 ${b} 0 ${E(a, l, m)}` : `M${E(a, l, m)}A${_(m)},${_(m)} 0 ${b} 1 ${E(a, p, m)}`;
}
class ve {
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
  retarget(n, e, i) {
    const s = new Map(this.parts.map((l) => [l.id, l.order])), d = new Float64Array(e.length);
    for (const l of n) {
      const p = l.order * 4, u = s.get(l.id);
      u !== void 0 ? d.set(this.cur.subarray(u * 4, u * 4 + 4), p) : d.set([e[p], e[p], e[p + 2], e[p + 3]], p);
    }
    this.parts = n, this.from = d, this.to = e, this.cur = d.slice(), this.p = i && !this.reduced ? 0 : 1, this.v = 0, this.blend(), this.paint(), this.kick();
  }
  /** Arcs on the highlighted path keep their labels; the rest hide theirs. */
  emphasize(n) {
    const e = /* @__PURE__ */ new Set();
    for (let i = n; i; i = i.parent) e.add(i.order);
    this.emphasis = n ? e : null, this.paint();
  }
  /** Where a part will settle, for anchoring the keyboard tooltip. */
  centroid(n) {
    const e = n * 4, i = (this.to[e] + this.to[e + 1]) / 2, s = (this.to[e + 2] + this.to[e + 3]) / 2, d = this.size / 2;
    return { x: d + s * Math.sin(i), y: d - s * Math.cos(i) };
  }
  kick() {
    this.raf || this.p >= 1 || !this.visible || document.hidden || (this.last = performance.now(), this.acc = 0, this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = (n) => {
    this.raf = 0;
    const e = 1 / 240, i = 150, s = 2 * Math.sqrt(i);
    for (this.acc += Math.min((n - this.last) / 1e3, 0.05), this.last = n; this.acc >= e; )
      this.v += (i * (1 - this.p) - s * this.v) * e, this.p += this.v * e, this.acc -= e;
    (this.reduced || 1 - this.p < 1e-4 && Math.abs(this.v) < 1e-3) && (this.p = 1), this.blend(), this.paint(), this.p < 1 && this.visible && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  blend() {
    const n = Math.min(1, this.p);
    for (let e = 0; e < this.cur.length; e++)
      this.cur[e] = this.from[e] + (this.to[e] - this.from[e]) * n;
  }
  attr(n, e, i) {
    if (!n) return;
    const s = `${e}=${i}`;
    this.written.get(n) !== s && (this.written.set(n, s), n.setAttribute(e, i));
  }
  paint() {
    const n = this.size / 2;
    for (const e of this.parts) {
      if (e.depth === 0) continue;
      const i = e.order * 4, [s, d, l, p] = [
        this.cur[i],
        this.cur[i + 1],
        this.cur[i + 2],
        this.cur[i + 3]
      ], u = (d - s) * p > 0.4 && p - l > 0.4;
      this.attr(
        this.arcs[e.order],
        "d",
        u ? ge(n, s, d, l, p) : ""
      );
      const m = this.labels[e.order];
      if (!m) continue;
      const b = (l + p) / 2, x = u && p - l >= P + 4 && (d - s) * b >= (this.textW[e.order] ?? 1 / 0) + de;
      x && this.attr(this.guides[e.order], "d", _e(n, s, d, b));
      const S = x && (!this.emphasis || this.emphasis.has(e.order));
      this.attr(m, "data-on", S ? "true" : "false");
    }
  }
}
function ft({ text: a, reduced: n }) {
  const e = j(null), i = j(!0);
  return L(() => {
    if (i.current) {
      i.current = !1;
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
function bt({ text: a, reduced: n }) {
  const e = [...a], i = j(a), s = j([]);
  return L(() => {
    const d = [...i.current];
    if (i.current = a, d.join("") === a) return;
    const l = e.length - d.length;
    e.forEach((p, u) => {
      d[u - l] !== p && s.current[u]?.animate(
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
        s.current[l] = p;
      },
      className: h.digit,
      children: d
    },
    e.length - l
  )) });
}
function $e({
  appear: a,
  reduced: n,
  children: e
}) {
  const i = j(null);
  return L(() => {
    a && i.current?.animate(
      n ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, transform: "translateX(-6px)", filter: "blur(3px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" }
      ],
      { duration: n ? 120 : 300, easing: V }
    );
  }, []), /* @__PURE__ */ o("li", { ref: i, className: h.crumb, children: e });
}
function ye(a) {
  return a.branch >= 0 && a.branch < pe ? `var(--sb-series-${a.branch + 1})` : "var(--sb-ink)";
}
function mt(a) {
  const n = Number((100 * 0.7 ** Math.max(0, a.depth - 1)).toFixed(1)), e = ye(a);
  return {
    "--hue": e,
    "--fill": `color-mix(in oklab, ${e} ${n}%, var(--sb-surface))`
  };
}
function Me({
  data: a,
  label: n,
  formatValue: e = fe,
  depth: i = 3,
  size: s = 340,
  focus: d,
  defaultFocus: l,
  onFocusChange: p,
  legend: u = !0,
  emptyLabel: m = "No data yet",
  className: b
}) {
  const x = Lt(() => be(a), [a]), [S, gt] = H(l ?? a.id), [w, M] = H(null), [v] = H(() => new ve()), [F, _t] = H(!1), Q = Et(), W = j(null), tt = j(null), et = j(null), nt = j(null), rt = j(-1), q = j(!1), { root: A, parts: N, byId: at } = x;
  let c = at.get(d ?? S) ?? A;
  !c.children.length && c.parent && (c = c.parent);
  const D = Math.max(1, Math.min(i, c.height)), vt = (t) => {
    if (t === c || t.depth - c.depth > D) return !1;
    for (let r = t.parent; r; r = r.parent) if (r === c) return !0;
    return !1;
  }, z = w ? at.get(w.id) : void 0, g = z && vt(z) ? z : null, st = g ?? c, Z = A.value <= 0, I = (t) => {
    !t || t === c || (M(null), d === void 0 && gt(t.id), p?.(t.id));
  }, U = (t, r) => `${R(t.value, r.value)} of ${r === A ? "total" : r.label}`, K = (t) => {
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
    v.size = s, v.retarget(
      N,
      me(N, c, D, s / 2),
      q.current
    );
  }, [v, N, c, D, s]), L(() => {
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
  const it = (t, r) => {
    const f = et.current, $ = W.current;
    if (!f || !$) return;
    const y = t > $.clientWidth / 2 ? "calc(-100% - 14px)" : "14px";
    f.style.transform = `translate(${_(t)}px, ${_(r)}px) translate(${y}, calc(-100% - 14px))`;
  }, ot = (t) => {
    const r = W.current;
    if (!r) return;
    const f = r.clientWidth / s, { x: $, y } = v.centroid(t.order);
    it($ * f, y * f);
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
    it(t.clientX - f.left, t.clientY - f.top);
  }, yt = () => {
    w?.via === "pointer" && M(null);
  }, xt = (t) => {
    const r = ct(t.target);
    r && I(r.children.length ? r : r.parent);
  }, wt = () => I(c.parent), C = (t) => t.children.find((r) => r.value > 0) ?? null, B = (t) => {
    t && (M({ id: t.id, via: "keyboard" }), ot(t));
  }, kt = (t) => {
    if (t.target !== t.currentTarget || Z) return;
    const r = g && w?.via === "keyboard" ? g : null;
    switch (t.key) {
      case "ArrowRight":
      case "ArrowLeft": {
        if (!r) {
          B(C(c));
          break;
        }
        const f = r.parent.children.filter((X) => X.value > 0), $ = f.indexOf(r), y = t.key === "ArrowRight" ? 1 : -1;
        B(f[($ + y + f.length) % f.length]);
        break;
      }
      case "ArrowDown":
        r ? r.depth - c.depth < D && B(C(r)) : B(C(c));
        break;
      case "ArrowUp":
        r?.parent && r.parent !== c && B(r.parent);
        break;
      case "Enter":
      case " ":
        if (r?.children.length) {
          I(r);
          const f = C(r);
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
  }, [g, w?.via, c, s]);
  const Mt = (t) => {
    t.target === t.currentTarget && t.currentTarget.matches(":focus-visible") && !g && B(C(c));
  }, Nt = () => {
    w?.via === "keyboard" && M(null);
  }, lt = (() => {
    for (let t = g; t; t = t.parent) if (t.parent === c) return t;
    return null;
  })(), T = g && w?.via !== "legend" ? g : null, O = T?.parent ?? null, jt = g && w?.via === "keyboard" && g.parent ? `${K(g).join(", ")}, ${e(g.value)}, ${U(g, g.parent)}` : "", ut = c.children.length, ht = Z ? "" : g ? U(g, c) : c === A ? `${ut} ${ut === 1 ? "group" : "groups"}` : `${R(c.value, A.value)} of total`, dt = [];
  for (let t = c; t; t = t.parent) dt.unshift(t);
  return /* @__PURE__ */ k(
    "figure",
    {
      ref: tt,
      className: b ? `${h.figure} ${b}` : h.figure,
      "aria-label": n,
      "data-legend": u || void 0,
      children: [
        /* @__PURE__ */ o("nav", { className: h.crumbs, "aria-label": `${n} path`, children: /* @__PURE__ */ o("ol", { className: h.crumbList, children: dt.map((t, r) => /* @__PURE__ */ k($e, { appear: q.current, reduced: F, children: [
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
              style: { width: s },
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
                    viewBox: `0 0 ${s} ${s}`,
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
                          cx: s / 2,
                          cy: s / 2,
                          r: (G + J) / 2 * (s / 2),
                          strokeWidth: (G - J) * (s / 2)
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
                            "data-state": g ? t === g ? "active" : xe(t, g) ? "path" : "dim" : void 0,
                            style: mt(t)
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
                    style: { width: `${he * 100}%` },
                    tabIndex: -1,
                    "aria-label": c.parent ? `${c.label}, zoom out to ${c.parent.label}` : c.label,
                    "data-out": c.parent ? "true" : void 0,
                    onClick: wt,
                    children: [
                      /* @__PURE__ */ o("span", { className: h.centerLabel, children: /* @__PURE__ */ o(ft, { text: Z ? m : st.label, reduced: F }) }),
                      !Z && /* @__PURE__ */ o("span", { className: h.centerValue, children: /* @__PURE__ */ o(bt, { text: e(st.value), reduced: F }) }),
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
                        O !== A && `, ${R(T.value, A.value)} of total`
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
                  style: mt(t),
                  "data-active": t === lt || void 0,
                  "aria-label": `${t.label}, ${e(t.value)}, ${R(t.value, c.value)} of ${c.label}${t.children.length ? ". Zoom in" : ""}`,
                  onClick: () => t.children.length && I(t),
                  onPointerEnter: () => M({ id: t.id, via: "legend" }),
                  onPointerLeave: () => w?.via === "legend" && M(null),
                  onFocus: () => M({ id: t.id, via: "legend" }),
                  onBlur: () => M(null),
                  children: [
                    /* @__PURE__ */ o("span", { className: h.dot, "aria-hidden": "true" }),
                    /* @__PURE__ */ o("span", { className: h.rowLabel, children: t.label }),
                    /* @__PURE__ */ o("span", { className: h.rowValue, "aria-hidden": "true", children: /* @__PURE__ */ o(bt, { text: e(t.value), reduced: F }) }),
                    /* @__PURE__ */ o("span", { className: h.rowShare, "aria-hidden": "true", children: R(t.value, c.value) })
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
              /* @__PURE__ */ o("td", { children: R(t.value, t.parent.value) })
            ] }, t.id) : null
          ) })
        ] }) })
      ]
    }
  );
}
function xe(a, n) {
  for (let e = n.parent; e; e = e.parent) if (e === a) return !0;
  return !1;
}
export {
  Me as Sunburst
};
