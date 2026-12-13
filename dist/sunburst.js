import "./sunburst.css";
import "./pui-foundation.css";
import { jsxs as k, jsx as o, Fragment as Lt } from "react/jsx-runtime";
import { isComposing as Et } from "@ui-sdk/core";
import { useMemo as St, useState as H, useId as Ft, useRef as A, useLayoutEffect as E } from "react";
/* empty css                               */
const Tt = "_figure_11err_1", It = "_crumbs_11err_19", Bt = "_crumbList_11err_23", Ct = "_crumb_11err_19", Rt = "_crumbSep_11err_38", Ot = "_crumbButton_11err_44", Pt = "_crumbCurrent_11err_45", Vt = "_center_11err_73", Wt = "_ring_11err_79", jt = "_body_11err_89", qt = "_svg_11err_106", Dt = "_track_11err_113", Zt = "_arc_11err_118", Ht = "_arcLabel_11err_135", Yt = "_centerLabel_11err_184", zt = "_centerMeta_11err_185", Ut = "_centerValue_11err_200", Kt = "_swap_11err_232", Xt = "_swapText_11err_239", Gt = "_digit_11err_240", Jt = "_roll_11err_244", Qt = "_tooltip_11err_250", te = "_tipTitle_11err_283", ee = "_tipNote_11err_284", re = "_tipValue_11err_289", ne = "_tipAmount_11err_296", ae = "_legendBox_11err_301", ie = "_legend_11err_301", se = "_row_11err_315", oe = "_dot_11err_354", ce = "_rowLabel_11err_371", le = "_rowValue_11err_377", ue = "_rowShare_11err_382", he = "_srOnly_11err_388", h = {
  figure: Tt,
  crumbs: It,
  crumbList: Bt,
  crumb: Ct,
  crumbSep: Rt,
  crumbButton: Ot,
  crumbCurrent: Pt,
  center: Vt,
  ring: Wt,
  body: jt,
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
  tipValue: re,
  tipAmount: ne,
  legendBox: ae,
  legend: ie,
  row: se,
  dot: oe,
  rowLabel: ce,
  rowValue: le,
  rowShare: ue,
  srOnly: he
}, Y = Math.PI * 2, G = 0.9868, J = 0.3544, de = 0.3322, V = 11, pe = 20, fe = 4, W = "cubic-bezier(0.22, 1, 0.36, 1)", me = (a) => a.toLocaleString();
function R(a, r) {
  return `${r > 0 ? Number((a / r * 100).toFixed(1)) : 0}%`;
}
function be(a) {
  const r = [], e = /* @__PURE__ */ new Map(), s = (l, p, u, b) => {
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
      order: r.length
    };
    return r.push(m), e.set(m.id, m), m.children = (l.children ?? []).map(
      (x, F) => s(x, m, u + 1, u === 0 ? F : b)
    ), m.value = m.children.length ? m.children.reduce((x, F) => x + F.value, 0) : Math.max(0, l.value ?? 0), m.height = m.children.length ? 1 + Math.max(...m.children.map((x) => x.height)) : 0, m;
  }, i = (l, p, u) => {
    l.x0 = p, l.x1 = u;
    let b = p;
    for (const m of l.children) {
      const x = l.value > 0 ? m.value / l.value * (u - p) : 0;
      i(m, b, b + x), b += x;
    }
  }, d = s(a, null, 0, -1);
  return i(d, 0, 1), { root: d, parts: r, byId: e };
}
function ge(a, r, e, s) {
  const i = new Float64Array(a.length * 4), d = s * J, l = (s * G - d) / Math.max(1, e), p = r.x1 - r.x0 || 1;
  for (const u of a) {
    const b = u.depth - r.depth, m = u.order * 4;
    i[m] = Math.min(1, Math.max(0, (u.x0 - r.x0) / p)) * Y, i[m + 1] = Math.min(1, Math.max(0, (u.x1 - r.x0) / p)) * Y, i[m + 2] = d + Math.min(e, Math.max(0, b - 1)) * l, i[m + 3] = d + Math.min(e, Math.max(0, b)) * l;
  }
  return i;
}
const _ = (a) => a.toFixed(2);
function S(a, r, e) {
  return `${_(a + e * Math.sin(r))},${_(a - e * Math.cos(r))}`;
}
function _e(a, r, e, s, i) {
  if (e - r >= Y - 1e-6) {
    const p = (u, b) => `M${_(a)},${_(a - u)}A${_(u)},${_(u)} 0 1 ${b} ${_(a)},${_(a + u)}A${_(u)},${_(u)} 0 1 ${b} ${_(a)},${_(a - u)}Z`;
    return p(i, 1) + (s > 0.01 ? p(s, 0) : "");
  }
  const d = e - r > Math.PI ? 1 : 0, l = `M${S(a, r, i)}A${_(i)},${_(i)} 0 ${d} 1 ${S(a, e, i)}`;
  return s < 0.01 ? `${l}L${_(a)},${_(a)}Z` : `${l}L${S(a, e, s)}A${_(s)},${_(s)} 0 ${d} 0 ${S(a, r, s)}Z`;
}
function ve(a, r, e, s) {
  const i = (r + e) / 2, d = Math.min(e - r, Y - 0.02), l = i - d / 2, p = i + d / 2, u = i > Math.PI / 2 && i < Math.PI * 1.5, b = u ? s + V * 0.35 : s - V * 0.35, m = d > Math.PI ? 1 : 0;
  return u ? `M${S(a, p, b)}A${_(b)},${_(b)} 0 ${m} 0 ${S(a, l, b)}` : `M${S(a, l, b)}A${_(b)},${_(b)} 0 ${m} 1 ${S(a, p, b)}`;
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
  retarget(r, e, s) {
    const i = new Map(this.parts.map((l) => [l.id, l.order])), d = new Float64Array(e.length);
    for (const l of r) {
      const p = l.order * 4, u = i.get(l.id);
      u !== void 0 ? d.set(this.cur.subarray(u * 4, u * 4 + 4), p) : d.set([e[p], e[p], e[p + 2], e[p + 3]], p);
    }
    this.parts = r, this.from = d, this.to = e, this.cur = d.slice(), this.p = s && !this.reduced ? 0 : 1, this.v = 0, this.blend(), this.paint(), this.kick();
  }
  /** Arcs on the highlighted path keep their labels; the rest hide theirs. */
  emphasize(r) {
    const e = /* @__PURE__ */ new Set();
    for (let s = r; s; s = s.parent) e.add(s.order);
    this.emphasis = r ? e : null, this.paint();
  }
  /** Where a part will settle, for anchoring the keyboard tooltip. */
  centroid(r) {
    const e = r * 4, s = (this.to[e] + this.to[e + 1]) / 2, i = (this.to[e + 2] + this.to[e + 3]) / 2, d = this.size / 2;
    return { x: d + i * Math.sin(s), y: d - i * Math.cos(s) };
  }
  kick() {
    this.raf || this.p >= 1 || !this.visible || document.hidden || (this.last = performance.now(), this.acc = 0, this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = (r) => {
    this.raf = 0;
    const e = 1 / 240, s = 150, i = 2 * Math.sqrt(s);
    for (this.acc += Math.min((r - this.last) / 1e3, 0.05), this.last = r; this.acc >= e; )
      this.v += (s * (1 - this.p) - i * this.v) * e, this.p += this.v * e, this.acc -= e;
    (this.reduced || 1 - this.p < 1e-4 && Math.abs(this.v) < 1e-3) && (this.p = 1), this.blend(), this.paint(), this.p < 1 && this.visible && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  blend() {
    const r = Math.min(1, this.p);
    for (let e = 0; e < this.cur.length; e++)
      this.cur[e] = this.from[e] + (this.to[e] - this.from[e]) * r;
  }
  attr(r, e, s) {
    if (!r) return;
    const i = `${e}=${s}`;
    this.written.get(r) !== i && (this.written.set(r, i), r.setAttribute(e, s));
  }
  paint() {
    const r = this.size / 2;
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
        u ? _e(r, i, d, l, p) : ""
      );
      const b = this.labels[e.order];
      if (!b) continue;
      const m = (l + p) / 2, x = u && p - l >= V + 4 && (d - i) * m >= (this.textW[e.order] ?? 1 / 0) + pe;
      x && this.attr(this.guides[e.order], "d", ve(r, i, d, m));
      const F = x && (!this.emphasis || this.emphasis.has(e.order));
      this.attr(b, "data-on", F ? "true" : "false");
    }
  }
}
function ft({ text: a, reduced: r }) {
  const e = A(null), s = A(!0);
  return E(() => {
    if (s.current) {
      s.current = !1;
      return;
    }
    e.current?.animate(
      r ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, filter: "blur(4px)", transform: "translateY(35%)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" }
      ],
      { duration: r ? 120 : 320, easing: W }
    );
  }, [a, r]), /* @__PURE__ */ o("span", { className: h.swap, children: /* @__PURE__ */ o("span", { ref: e, className: h.swapText, children: a }) });
}
function mt({ text: a, reduced: r }) {
  const e = [...a], s = A(a), i = A([]);
  return E(() => {
    const d = [...s.current];
    if (s.current = a, d.join("") === a) return;
    const l = e.length - d.length;
    e.forEach((p, u) => {
      d[u - l] !== p && i.current[u]?.animate(
        r ? [{ opacity: 0 }, { opacity: 1 }] : [
          { opacity: 0, filter: "blur(3px)", transform: "translateY(45%)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        {
          duration: r ? 120 : 360,
          delay: r ? 0 : u * 22,
          easing: W,
          fill: "backwards"
        }
      );
    });
  }, [a, r]), /* @__PURE__ */ o("span", { className: h.roll, children: e.map((d, l) => /* @__PURE__ */ o(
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
  reduced: r,
  children: e
}) {
  const s = A(null);
  return E(() => {
    a && s.current?.animate(
      r ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, transform: "translateX(-6px)", filter: "blur(3px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" }
      ],
      { duration: r ? 120 : 300, easing: W }
    );
  }, []), /* @__PURE__ */ o("li", { ref: s, className: h.crumb, children: e });
}
function xe(a) {
  return a.branch >= 0 && a.branch < fe ? `var(--sb-series-${a.branch + 1})` : "var(--sb-ink)";
}
function bt(a) {
  const r = Number((100 * 0.7 ** Math.max(0, a.depth - 1)).toFixed(1)), e = xe(a);
  return {
    "--hue": e,
    "--fill": `color-mix(in oklab, ${e} ${r}%, var(--pui-surface))`
  };
}
function Le({
  data: a,
  label: r,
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
  const x = St(() => be(a), [a]), [F, gt] = H(l ?? a.id), [w, M] = H(null), [v] = H(() => new $e()), [T, _t] = H(!1), Q = Ft(), j = A(null), tt = A(null), et = A(null), rt = A(null), nt = A(-1), q = A(!1), { root: L, parts: N, byId: at } = x;
  let c = at.get(d ?? F) ?? L;
  !c.children.length && c.parent && (c = c.parent);
  const D = Math.max(1, Math.min(s, c.height)), vt = (t) => {
    if (t === c || t.depth - c.depth > D) return !1;
    for (let n = t.parent; n; n = n.parent) if (n === c) return !0;
    return !1;
  }, z = w ? at.get(w.id) : void 0, g = z && vt(z) ? z : null, it = g ?? c, Z = L.value <= 0, B = (t) => {
    !t || t === c || (M(null), d === void 0 && gt(t.id), p?.(t.id));
  }, U = (t, n) => `${R(t.value, n.value)} of ${n === L ? "total" : n.label}`, K = (t) => {
    const n = [];
    for (let f = t; f && f !== L; f = f.parent)
      n.unshift(f.label);
    return n;
  };
  E(() => {
    const t = new IntersectionObserver(([y]) => {
      v.visible = y.isIntersecting, y.isIntersecting ? v.kick() : v.stop();
    });
    t.observe(tt.current);
    const n = matchMedia("(prefers-reduced-motion: reduce)"), f = () => {
      v.reduced = n.matches, _t(n.matches);
    };
    f(), n.addEventListener("change", f);
    const $ = () => v.kick();
    return document.addEventListener("visibilitychange", $), () => {
      t.disconnect(), n.removeEventListener("change", f), document.removeEventListener("visibilitychange", $), v.stop();
    };
  }, [v]), E(() => {
    let t = !0;
    const n = () => {
      const f = v.labels.find(Boolean), $ = document.createElement("canvas").getContext("2d");
      if (!f || !$) return;
      const y = getComputedStyle(f);
      $.font = `${y.fontWeight} ${V}px ${y.fontFamily}`;
      const X = parseFloat(y.letterSpacing) || 0;
      v.textW = N.map(
        (pt) => $.measureText(pt.label).width + X * pt.label.length
      );
    };
    return n(), document.fonts?.ready.then(() => {
      t && (n(), v.emphasize(g));
    }), () => {
      t = !1;
    };
  }, [v, N]), E(() => {
    v.size = i, v.retarget(
      N,
      ge(N, c, D, i / 2),
      q.current
    );
  }, [v, N, c, D, i]), E(() => {
    v.emphasize(g);
  }, [v, g, N]), E(() => {
    const t = rt.current;
    if (!t) return;
    const n = nt.current, f = t.offsetHeight;
    nt.current = f, !(!q.current || T) && (n >= 0 && n !== f && t.animate([{ height: `${n}px` }, { height: `${f}px` }], {
      duration: 420,
      easing: W
    }), t.querySelectorAll("li").forEach(
      ($, y) => $.animate(
        [
          { opacity: 0, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 320, delay: y * 28, easing: W, fill: "backwards" }
      )
    ));
  }, [c, T]), E(() => {
    q.current = !0;
  }, []);
  const st = (t, n) => {
    const f = et.current, $ = j.current;
    if (!f || !$) return;
    const y = t > $.clientWidth / 2 ? "calc(-100% - 14px)" : "14px";
    f.style.transform = `translate(${_(t)}px, ${_(n)}px) translate(${y}, calc(-100% - 14px))`;
  }, ot = (t) => {
    const n = j.current;
    if (!n) return;
    const f = n.clientWidth / i, { x: $, y } = v.centroid(t.order);
    st($ * f, y * f);
  }, ct = (t) => {
    const n = t?.closest?.("[data-order]");
    return n ? N[Number(n.getAttribute("data-order"))] : null;
  }, $t = (t) => {
    if (t.pointerType === "touch") return;
    const n = ct(t.target);
    if (!n) {
      w?.via === "pointer" && M(null);
      return;
    }
    (w?.id !== n.id || w.via !== "pointer") && M({ id: n.id, via: "pointer" });
    const f = j.current.getBoundingClientRect();
    st(t.clientX - f.left, t.clientY - f.top);
  }, yt = () => {
    w?.via === "pointer" && M(null);
  }, xt = (t) => {
    const n = ct(t.target);
    n && B(n.children.length ? n : n.parent);
  }, wt = () => B(c.parent), O = (t) => t.children.find((n) => n.value > 0) ?? null, C = (t) => {
    t && (M({ id: t.id, via: "keyboard" }), ot(t));
  }, kt = (t) => {
    if (Et(t) || t.target !== t.currentTarget || Z) return;
    const n = g && w?.via === "keyboard" ? g : null;
    switch (t.key) {
      case "ArrowRight":
      case "ArrowLeft": {
        if (!n) {
          C(O(c));
          break;
        }
        const f = n.parent.children.filter((X) => X.value > 0), $ = f.indexOf(n), y = t.key === "ArrowRight" ? 1 : -1;
        C(f[($ + y + f.length) % f.length]);
        break;
      }
      case "ArrowDown":
        n ? n.depth - c.depth < D && C(O(n)) : C(O(c));
        break;
      case "ArrowUp":
        n?.parent && n.parent !== c && C(n.parent);
        break;
      case "Enter":
      case " ":
        if (n?.children.length) {
          B(n);
          const f = O(n);
          f && M({ id: f.id, via: "keyboard" });
        }
        break;
      case "Escape":
      case "Backspace":
        c.parent && (B(c.parent), M({ id: c.id, via: "keyboard" }));
        break;
      default:
        return;
    }
    t.preventDefault();
  };
  E(() => {
    g && w?.via === "keyboard" && ot(g);
  }, [g, w?.via, c, i]);
  const Mt = (t) => {
    t.target === t.currentTarget && t.currentTarget.matches(":focus-visible") && !g && C(O(c));
  }, Nt = () => {
    w?.via === "keyboard" && M(null);
  }, lt = (() => {
    for (let t = g; t; t = t.parent) if (t.parent === c) return t;
    return null;
  })(), I = g && w?.via !== "legend" ? g : null, P = I?.parent ?? null, At = g && w?.via === "keyboard" && g.parent ? `${K(g).join(", ")}, ${e(g.value)}, ${U(g, g.parent)}` : "", ut = c.children.length, ht = Z ? "" : g ? U(g, c) : c === L ? `${ut} ${ut === 1 ? "group" : "groups"}` : `${R(c.value, L.value)} of total`, dt = [];
  for (let t = c; t; t = t.parent) dt.unshift(t);
  return /* @__PURE__ */ k(
    "figure",
    {
      ref: tt,
      className: m ? `${h.figure} ${m}` : h.figure,
      "aria-label": r,
      "data-legend": u || void 0,
      children: [
        /* @__PURE__ */ o("nav", { className: h.crumbs, "aria-label": `${r} path`, children: /* @__PURE__ */ o("ol", { className: h.crumbList, children: dt.map((t, n) => /* @__PURE__ */ k(ye, { appear: q.current, reduced: T, children: [
          n > 0 && /* @__PURE__ */ o("span", { className: h.crumbSep, "aria-hidden": "true", children: "/" }),
          t === c ? /* @__PURE__ */ o("span", { className: h.crumbCurrent, "aria-current": "location", children: t.label }) : /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: h.crumbButton,
              onClick: () => B(t),
              children: t.label
            }
          )
        ] }, t.id)) }) }),
        /* @__PURE__ */ k("div", { className: h.body, children: [
          /* @__PURE__ */ k(
            "div",
            {
              ref: j,
              className: h.ring,
              style: { width: i },
              role: "group",
              tabIndex: 0,
              "aria-roledescription": "sunburst",
              "aria-label": `${r}, ${c.label}. Arrow keys move between segments, Enter zooms in, Escape zooms out.`,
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
                            ref: (n) => {
                              v.arcs[t.order] = n;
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
                            ref: (n) => {
                              v.guides[t.order] = n;
                            }
                          },
                          t.id
                        )
                      ) }),
                      N.map(
                        (t) => t.depth === 0 ? null : /* @__PURE__ */ o(
                          "text",
                          {
                            ref: (n) => {
                              v.labels[t.order] = n;
                            },
                            className: h.arcLabel,
                            fontSize: V,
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
                      /* @__PURE__ */ o("span", { className: h.centerLabel, children: /* @__PURE__ */ o(ft, { text: Z ? b : it.label, reduced: T }) }),
                      !Z && /* @__PURE__ */ o("span", { className: h.centerValue, children: /* @__PURE__ */ o(mt, { text: e(it.value), reduced: T }) }),
                      ht && /* @__PURE__ */ o("span", { className: h.centerMeta, children: /* @__PURE__ */ o(ft, { text: ht, reduced: T }) })
                    ]
                  }
                ),
                /* @__PURE__ */ o(
                  "div",
                  {
                    ref: et,
                    className: h.tooltip,
                    "aria-hidden": "true",
                    "data-show": I ? "true" : void 0,
                    children: I && P && /* @__PURE__ */ k(Lt, { children: [
                      /* @__PURE__ */ o("p", { className: h.tipTitle, children: P === L ? L.label : K(P).join(" / ") }),
                      /* @__PURE__ */ k("p", { className: h.tipValue, children: [
                        /* @__PURE__ */ o("span", { children: I.label }),
                        /* @__PURE__ */ o("span", { className: h.tipAmount, children: e(I.value) })
                      ] }),
                      /* @__PURE__ */ k("p", { className: h.tipNote, children: [
                        U(I, P),
                        P !== L && `, ${R(I.value, L.value)} of total`
                      ] })
                    ] })
                  }
                )
              ]
            }
          ),
          u && /* @__PURE__ */ o("div", { ref: rt, className: h.legendBox, children: /* @__PURE__ */ o(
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
                  "aria-label": `${t.label}, ${e(t.value)}, ${R(t.value, c.value)} of ${c.label}${t.children.length ? ". Zoom in" : ""}`,
                  onClick: () => t.children.length && B(t),
                  onPointerEnter: () => M({ id: t.id, via: "legend" }),
                  onPointerLeave: () => w?.via === "legend" && M(null),
                  onFocus: () => M({ id: t.id, via: "legend" }),
                  onBlur: () => M(null),
                  children: [
                    /* @__PURE__ */ o("span", { className: h.dot, "aria-hidden": "true" }),
                    /* @__PURE__ */ o("span", { className: h.rowLabel, children: t.label }),
                    /* @__PURE__ */ o("span", { className: h.rowValue, "aria-hidden": "true", children: /* @__PURE__ */ o(mt, { text: e(t.value), reduced: T }) }),
                    /* @__PURE__ */ o("span", { className: h.rowShare, "aria-hidden": "true", children: R(t.value, c.value) })
                  ]
                }
              ) }, t.id))
            }
          ) })
        ] }),
        /* @__PURE__ */ o("p", { className: h.srOnly, "aria-live": "polite", children: At }),
        /* @__PURE__ */ o("div", { className: h.srOnly, children: /* @__PURE__ */ k("table", { children: [
          /* @__PURE__ */ o("caption", { children: r }),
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
function we(a, r) {
  for (let e = r.parent; e; e = e.parent) if (e === a) return !0;
  return !1;
}
export {
  Le as Sunburst
};
