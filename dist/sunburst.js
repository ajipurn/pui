import "./sunburst.css";
import "./pui-foundation.css";
import { jsxs as k, jsx as o, Fragment as At } from "react/jsx-runtime";
import { isComposing as Lt } from "@ui-sdk/core";
import { useMemo as Et, useState as Z, useId as St, useRef as z, useLayoutEffect as L } from "react";
/* empty css                               */
const Ft = "_figure_7wzwf_1", Tt = "_crumbs_7wzwf_26", It = "_crumbList_7wzwf_30", Bt = "_crumb_7wzwf_26", Ct = "_crumbSep_7wzwf_45", Rt = "_crumbButton_7wzwf_51", Ot = "_crumbCurrent_7wzwf_52", Pt = "_center_7wzwf_80", Vt = "_ring_7wzwf_86", Wt = "_body_7wzwf_96", jt = "_svg_7wzwf_113", qt = "_track_7wzwf_120", Dt = "_arc_7wzwf_125", Zt = "_arcLabel_7wzwf_142", Ht = "_centerLabel_7wzwf_191", Yt = "_centerMeta_7wzwf_192", Ut = "_centerValue_7wzwf_207", Kt = "_swap_7wzwf_239", Xt = "_swapText_7wzwf_246", Gt = "_digit_7wzwf_247", Jt = "_roll_7wzwf_251", Qt = "_tooltip_7wzwf_257", te = "_tipTitle_7wzwf_290", ee = "_tipNote_7wzwf_291", ne = "_tipValue_7wzwf_296", re = "_tipAmount_7wzwf_303", ae = "_legendBox_7wzwf_308", ie = "_legend_7wzwf_308", se = "_row_7wzwf_322", oe = "_dot_7wzwf_361", ce = "_rowLabel_7wzwf_378", le = "_rowValue_7wzwf_384", ue = "_rowShare_7wzwf_389", he = "_srOnly_7wzwf_395", h = {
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
  svg: jt,
  track: qt,
  arc: Dt,
  arcLabel: Zt,
  centerLabel: Ht,
  centerMeta: Yt,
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
}, H = Math.PI * 2, G = 0.9868, J = 0.3544, de = 0.3322, P = 11, fe = 20, pe = 4, V = "cubic-bezier(0.22, 1, 0.36, 1)", me = (a) => a.toLocaleString();
function C(a, n) {
  return `${n > 0 ? Number((a / n * 100).toFixed(1)) : 0}%`;
}
function be(a) {
  const n = [], e = /* @__PURE__ */ new Map(), s = (l, f, u, b) => {
    const m = {
      id: l.id,
      label: l.label,
      value: 0,
      depth: u,
      height: 0,
      x0: 0,
      x1: 0,
      parent: f,
      children: [],
      branch: b,
      order: n.length
    };
    return n.push(m), e.set(m.id, m), m.children = (l.children ?? []).map(
      (y, S) => s(y, m, u + 1, u === 0 ? S : b)
    ), m.value = m.children.length ? m.children.reduce((y, S) => y + S.value, 0) : Math.max(0, l.value ?? 0), m.height = m.children.length ? 1 + Math.max(...m.children.map((y) => y.height)) : 0, m;
  }, i = (l, f, u) => {
    l.x0 = f, l.x1 = u;
    let b = f;
    for (const m of l.children) {
      const y = l.value > 0 ? m.value / l.value * (u - f) : 0;
      i(m, b, b + y), b += y;
    }
  }, d = s(a, null, 0, -1);
  return i(d, 0, 1), { root: d, parts: n, byId: e };
}
function we(a, n, e, s) {
  const i = new Float64Array(a.length * 4), d = s * J, l = (s * G - d) / Math.max(1, e), f = n.x1 - n.x0 || 1;
  for (const u of a) {
    const b = u.depth - n.depth, m = u.order * 4;
    i[m] = Math.min(1, Math.max(0, (u.x0 - n.x0) / f)) * H, i[m + 1] = Math.min(1, Math.max(0, (u.x1 - n.x0) / f)) * H, i[m + 2] = d + Math.min(e, Math.max(0, b - 1)) * l, i[m + 3] = d + Math.min(e, Math.max(0, b)) * l;
  }
  return i;
}
const g = (a) => a.toFixed(2);
function E(a, n, e) {
  return `${g(a + e * Math.sin(n))},${g(a - e * Math.cos(n))}`;
}
function ge(a, n, e, s, i) {
  if (e - n >= H - 1e-6) {
    const f = (u, b) => `M${g(a)},${g(a - u)}A${g(u)},${g(u)} 0 1 ${b} ${g(a)},${g(a + u)}A${g(u)},${g(u)} 0 1 ${b} ${g(a)},${g(a - u)}Z`;
    return f(i, 1) + (s > 0.01 ? f(s, 0) : "");
  }
  const d = e - n > Math.PI ? 1 : 0, l = `M${E(a, n, i)}A${g(i)},${g(i)} 0 ${d} 1 ${E(a, e, i)}`;
  return s < 0.01 ? `${l}L${g(a)},${g(a)}Z` : `${l}L${E(a, e, s)}A${g(s)},${g(s)} 0 ${d} 0 ${E(a, n, s)}Z`;
}
function _e(a, n, e, s) {
  const i = (n + e) / 2, d = Math.min(e - n, H - 0.02), l = i - d / 2, f = i + d / 2, u = i > Math.PI / 2 && i < Math.PI * 1.5, b = u ? s + P * 0.35 : s - P * 0.35, m = d > Math.PI ? 1 : 0;
  return u ? `M${E(a, f, b)}A${g(b)},${g(b)} 0 ${m} 0 ${E(a, l, b)}` : `M${E(a, l, b)}A${g(b)},${g(b)} 0 ${m} 1 ${E(a, f, b)}`;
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
  retarget(n, e, s) {
    const i = new Map(this.parts.map((l) => [l.id, l.order])), d = new Float64Array(e.length);
    for (const l of n) {
      const f = l.order * 4, u = i.get(l.id);
      u !== void 0 ? d.set(this.cur.subarray(u * 4, u * 4 + 4), f) : d.set([e[f], e[f], e[f + 2], e[f + 3]], f);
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
      const s = e.order * 4, [i, d, l, f] = [
        this.cur[s],
        this.cur[s + 1],
        this.cur[s + 2],
        this.cur[s + 3]
      ], u = (d - i) * f > 0.4 && f - l > 0.4;
      this.attr(
        this.arcs[e.order],
        "d",
        u ? ge(n, i, d, l, f) : ""
      );
      const b = this.labels[e.order];
      if (!b) continue;
      const m = (l + f) / 2, y = u && f - l >= P + 4 && (d - i) * m >= (this.textW[e.order] ?? 1 / 0) + fe;
      y && this.attr(this.guides[e.order], "d", _e(n, i, d, m));
      const S = y && (!this.emphasis || this.emphasis.has(e.order));
      this.attr(b, "data-on", S ? "true" : "false");
    }
  }
}
function pt({ text: a, reduced: n }) {
  const e = z(null), s = z(!0);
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
  const e = [...a], s = z(a), i = z([]);
  return L(() => {
    const d = [...s.current];
    if (s.current = a, d.join("") === a) return;
    const l = e.length - d.length;
    e.forEach((f, u) => {
      d[u - l] !== f && i.current[u]?.animate(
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
      ref: (f) => {
        i.current[l] = f;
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
  const s = z(null);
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
function ye(a) {
  return a.branch >= 0 && a.branch < pe ? `var(--sb-series-${a.branch + 1})` : "var(--sb-ink)";
}
function bt(a) {
  const n = Number((100 * 0.7 ** Math.max(0, a.depth - 1)).toFixed(1)), e = ye(a);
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
  onFocusChange: f,
  legend: u = !0,
  emptyLabel: b = "No data yet",
  className: m
}) {
  const y = Et(() => be(a), [a]), [S, wt] = Z(l ?? a.id), [x, M] = Z(null), [_] = Z(() => new ve()), [F, gt] = Z(!1), Q = St(), W = z(null), tt = z(null), et = z(null), nt = z(null), rt = z(-1), j = z(!1), { root: A, parts: N, byId: at } = y;
  let c = at.get(d ?? S) ?? A;
  !c.children.length && c.parent && (c = c.parent);
  const q = Math.max(1, Math.min(s, c.height)), _t = (t) => {
    if (t === c || t.depth - c.depth > q) return !1;
    for (let r = t.parent; r; r = r.parent) if (r === c) return !0;
    return !1;
  }, Y = x ? at.get(x.id) : void 0, w = Y && _t(Y) ? Y : null, it = w ?? c, D = A.value <= 0, I = (t) => {
    !t || t === c || (M(null), d === void 0 && wt(t.id), f?.(t.id));
  }, U = (t, r) => `${C(t.value, r.value)} of ${r === A ? "total" : r.label}`, K = (t) => {
    const r = [];
    for (let p = t; p && p !== A; p = p.parent)
      r.unshift(p.label);
    return r;
  };
  L(() => {
    const t = new IntersectionObserver(([$]) => {
      _.visible = $.isIntersecting, $.isIntersecting ? _.kick() : _.stop();
    });
    t.observe(tt.current);
    const r = matchMedia("(prefers-reduced-motion: reduce)"), p = () => {
      _.reduced = r.matches, gt(r.matches);
    };
    p(), r.addEventListener("change", p);
    const v = () => _.kick();
    return document.addEventListener("visibilitychange", v), () => {
      t.disconnect(), r.removeEventListener("change", p), document.removeEventListener("visibilitychange", v), _.stop();
    };
  }, [_]), L(() => {
    let t = !0;
    const r = () => {
      const p = _.labels.find(Boolean), v = document.createElement("canvas").getContext("2d");
      if (!p || !v) return;
      const $ = getComputedStyle(p);
      v.font = `${$.fontWeight} ${P}px ${$.fontFamily}`;
      const X = parseFloat($.letterSpacing) || 0;
      _.textW = N.map(
        (ft) => v.measureText(ft.label).width + X * ft.label.length
      );
    };
    return r(), document.fonts?.ready.then(() => {
      t && (r(), _.emphasize(w));
    }), () => {
      t = !1;
    };
  }, [_, N]), L(() => {
    _.size = i, _.retarget(
      N,
      we(N, c, q, i / 2),
      j.current
    );
  }, [_, N, c, q, i]), L(() => {
    _.emphasize(w);
  }, [_, w, N]), L(() => {
    const t = nt.current;
    if (!t) return;
    const r = rt.current, p = t.offsetHeight;
    rt.current = p, !(!j.current || F) && (r >= 0 && r !== p && t.animate([{ height: `${r}px` }, { height: `${p}px` }], {
      duration: 420,
      easing: V
    }), t.querySelectorAll("li").forEach(
      (v, $) => v.animate(
        [
          { opacity: 0, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 320, delay: $ * 28, easing: V, fill: "backwards" }
      )
    ));
  }, [c, F]), L(() => {
    j.current = !0;
  }, []);
  const st = (t, r) => {
    const p = et.current, v = W.current;
    if (!p || !v) return;
    const $ = t > v.clientWidth / 2 ? "calc(-100% - 14px)" : "14px";
    p.style.transform = `translate(${g(t)}px, ${g(r)}px) translate(${$}, calc(-100% - 14px))`;
  }, ot = (t) => {
    const r = W.current;
    if (!r) return;
    const p = r.clientWidth / i, { x: v, y: $ } = _.centroid(t.order);
    st(v * p, $ * p);
  }, ct = (t) => {
    const r = t?.closest?.("[data-order]");
    return r ? N[Number(r.getAttribute("data-order"))] : null;
  }, vt = (t) => {
    if (t.pointerType === "touch") return;
    const r = ct(t.target);
    if (!r) {
      x?.via === "pointer" && M(null);
      return;
    }
    (x?.id !== r.id || x.via !== "pointer") && M({ id: r.id, via: "pointer" });
    const p = W.current.getBoundingClientRect();
    st(t.clientX - p.left, t.clientY - p.top);
  }, $t = () => {
    x?.via === "pointer" && M(null);
  }, yt = (t) => {
    const r = ct(t.target);
    r && I(r.children.length ? r : r.parent);
  }, xt = () => I(c.parent), R = (t) => t.children.find((r) => r.value > 0) ?? null, B = (t) => {
    t && (M({ id: t.id, via: "keyboard" }), ot(t));
  }, kt = (t) => {
    if (Lt(t) || t.target !== t.currentTarget || D) return;
    const r = w && x?.via === "keyboard" ? w : null;
    switch (t.key) {
      case "ArrowRight":
      case "ArrowLeft": {
        if (!r) {
          B(R(c));
          break;
        }
        const p = r.parent.children.filter((X) => X.value > 0), v = p.indexOf(r), $ = t.key === "ArrowRight" ? 1 : -1;
        B(p[(v + $ + p.length) % p.length]);
        break;
      }
      case "ArrowDown":
        r ? r.depth - c.depth < q && B(R(r)) : B(R(c));
        break;
      case "ArrowUp":
        r?.parent && r.parent !== c && B(r.parent);
        break;
      case "Enter":
      case " ":
        if (r?.children.length) {
          I(r);
          const p = R(r);
          p && M({ id: p.id, via: "keyboard" });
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
    w && x?.via === "keyboard" && ot(w);
  }, [w, x?.via, c, i]);
  const Mt = (t) => {
    t.target === t.currentTarget && t.currentTarget.matches(":focus-visible") && !w && B(R(c));
  }, Nt = () => {
    x?.via === "keyboard" && M(null);
  }, lt = (() => {
    for (let t = w; t; t = t.parent) if (t.parent === c) return t;
    return null;
  })(), T = w && x?.via !== "legend" ? w : null, O = T?.parent ?? null, zt = w && x?.via === "keyboard" && w.parent ? `${K(w).join(", ")}, ${e(w.value)}, ${U(w, w.parent)}` : "", ut = c.children.length, ht = D ? "" : w ? U(w, c) : c === A ? `${ut} ${ut === 1 ? "group" : "groups"}` : `${C(c.value, A.value)} of total`, dt = [];
  for (let t = c; t; t = t.parent) dt.unshift(t);
  return /* @__PURE__ */ k(
    "figure",
    {
      ref: tt,
      className: m ? `${h.figure} ${m}` : h.figure,
      "aria-label": n,
      "data-legend": u || void 0,
      children: [
        /* @__PURE__ */ o("nav", { className: h.crumbs, "aria-label": `${n} path`, children: /* @__PURE__ */ o("ol", { className: h.crumbList, children: dt.map((t, r) => /* @__PURE__ */ k($e, { appear: j.current, reduced: F, children: [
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
                    "data-lit": w ? "true" : void 0,
                    onPointerMove: vt,
                    onPointerLeave: $t,
                    onClick: yt,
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
                              _.arcs[t.order] = r;
                            },
                            className: h.arc,
                            "data-order": t.order,
                            "data-state": w ? t === w ? "active" : xe(t, w) ? "path" : "dim" : void 0,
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
                              _.guides[t.order] = r;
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
                              _.labels[t.order] = r;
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
                    onClick: xt,
                    children: [
                      /* @__PURE__ */ o("span", { className: h.centerLabel, children: /* @__PURE__ */ o(pt, { text: D ? b : it.label, reduced: F }) }),
                      !D && /* @__PURE__ */ o("span", { className: h.centerValue, children: /* @__PURE__ */ o(mt, { text: e(it.value), reduced: F }) }),
                      ht && /* @__PURE__ */ o("span", { className: h.centerMeta, children: /* @__PURE__ */ o(pt, { text: ht, reduced: F }) })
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
                  onPointerLeave: () => x?.via === "legend" && M(null),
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
        /* @__PURE__ */ o("p", { className: h.srOnly, "aria-live": "polite", children: zt }),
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
function xe(a, n) {
  for (let e = n.parent; e; e = e.parent) if (e === a) return !0;
  return !1;
}
export {
  Ae as Sunburst
};
