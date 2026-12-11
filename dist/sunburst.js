import "./sunburst.css";
import "./pui-foundation.css";
import { jsxs as k, jsx as o, Fragment as Lt } from "react/jsx-runtime";
import { useMemo as Et, useState as H, useId as St, useRef as A, useLayoutEffect as E } from "react";
/* empty css                               */
const Ft = "_figure_1v334_1", Tt = "_crumbs_1v334_36", It = "_crumbList_1v334_40", Bt = "_crumb_1v334_36", Rt = "_crumbSep_1v334_55", Ct = "_crumbButton_1v334_61", Ot = "_crumbCurrent_1v334_62", Pt = "_body_1v334_99", Vt = "_ring_1v334_107", Wt = "_svg_1v334_121", jt = "_track_1v334_128", qt = "_arc_1v334_133", Dt = "_arcLabel_1v334_150", Zt = "_center_1v334_167", Ht = "_centerLabel_1v334_202", Yt = "_centerMeta_1v334_203", zt = "_centerValue_1v334_218", Ut = "_swap_1v334_227", Kt = "_swapText_1v334_234", Xt = "_digit_1v334_235", Gt = "_roll_1v334_239", Jt = "_tooltip_1v334_245", Qt = "_tipTitle_1v334_279", te = "_tipNote_1v334_280", ee = "_tipValue_1v334_285", ne = "_tipAmount_1v334_292", re = "_legendBox_1v334_297", ae = "_legend_1v334_297", ie = "_row_1v334_311", se = "_dot_1v334_349", oe = "_rowLabel_1v334_365", ce = "_rowValue_1v334_371", le = "_rowShare_1v334_376", ue = "_srOnly_1v334_382", h = {
  figure: Ft,
  crumbs: Tt,
  crumbList: It,
  crumb: Bt,
  crumbSep: Rt,
  crumbButton: Ct,
  crumbCurrent: Ot,
  body: Pt,
  ring: Vt,
  svg: Wt,
  track: jt,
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
  row: ie,
  dot: se,
  rowLabel: oe,
  rowValue: ce,
  rowShare: le,
  srOnly: ue
}, Y = Math.PI * 2, G = 0.9868, J = 0.3544, he = 0.3322, V = 11, de = 20, pe = 4, W = "cubic-bezier(0.22, 1, 0.36, 1)", fe = (a) => a.toLocaleString();
function C(a, n) {
  return `${n > 0 ? Number((a / n * 100).toFixed(1)) : 0}%`;
}
function me(a) {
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
  return i(d, 0, 1), { root: d, parts: n, byId: e };
}
function be(a, n, e, s) {
  const i = new Float64Array(a.length * 4), d = s * J, l = (s * G - d) / Math.max(1, e), p = n.x1 - n.x0 || 1;
  for (const u of a) {
    const b = u.depth - n.depth, m = u.order * 4;
    i[m] = Math.min(1, Math.max(0, (u.x0 - n.x0) / p)) * Y, i[m + 1] = Math.min(1, Math.max(0, (u.x1 - n.x0) / p)) * Y, i[m + 2] = d + Math.min(e, Math.max(0, b - 1)) * l, i[m + 3] = d + Math.min(e, Math.max(0, b)) * l;
  }
  return i;
}
const g = (a) => a.toFixed(2);
function S(a, n, e) {
  return `${g(a + e * Math.sin(n))},${g(a - e * Math.cos(n))}`;
}
function ve(a, n, e, s, i) {
  if (e - n >= Y - 1e-6) {
    const p = (u, b) => `M${g(a)},${g(a - u)}A${g(u)},${g(u)} 0 1 ${b} ${g(a)},${g(a + u)}A${g(u)},${g(u)} 0 1 ${b} ${g(a)},${g(a - u)}Z`;
    return p(i, 1) + (s > 0.01 ? p(s, 0) : "");
  }
  const d = e - n > Math.PI ? 1 : 0, l = `M${S(a, n, i)}A${g(i)},${g(i)} 0 ${d} 1 ${S(a, e, i)}`;
  return s < 0.01 ? `${l}L${g(a)},${g(a)}Z` : `${l}L${S(a, e, s)}A${g(s)},${g(s)} 0 ${d} 0 ${S(a, n, s)}Z`;
}
function ge(a, n, e, s) {
  const i = (n + e) / 2, d = Math.min(e - n, Y - 0.02), l = i - d / 2, p = i + d / 2, u = i > Math.PI / 2 && i < Math.PI * 1.5, b = u ? s + V * 0.35 : s - V * 0.35, m = d > Math.PI ? 1 : 0;
  return u ? `M${S(a, p, b)}A${g(b)},${g(b)} 0 ${m} 0 ${S(a, l, b)}` : `M${S(a, l, b)}A${g(b)},${g(b)} 0 ${m} 1 ${S(a, p, b)}`;
}
class _e {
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
        u ? ve(n, i, d, l, p) : ""
      );
      const b = this.labels[e.order];
      if (!b) continue;
      const m = (l + p) / 2, x = u && p - l >= V + 4 && (d - i) * m >= (this.textW[e.order] ?? 1 / 0) + de;
      x && this.attr(this.guides[e.order], "d", ge(n, i, d, m));
      const F = x && (!this.emphasis || this.emphasis.has(e.order));
      this.attr(b, "data-on", F ? "true" : "false");
    }
  }
}
function ft({ text: a, reduced: n }) {
  const e = A(null), s = A(!0);
  return E(() => {
    if (s.current) {
      s.current = !1;
      return;
    }
    e.current?.animate(
      n ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, filter: "blur(4px)", transform: "translateY(35%)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" }
      ],
      { duration: n ? 120 : 320, easing: W }
    );
  }, [a, n]), /* @__PURE__ */ o("span", { className: h.swap, children: /* @__PURE__ */ o("span", { ref: e, className: h.swapText, children: a }) });
}
function mt({ text: a, reduced: n }) {
  const e = [...a], s = A(a), i = A([]);
  return E(() => {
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
          easing: W,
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
function $e({
  appear: a,
  reduced: n,
  children: e
}) {
  const s = A(null);
  return E(() => {
    a && s.current?.animate(
      n ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, transform: "translateX(-6px)", filter: "blur(3px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" }
      ],
      { duration: n ? 120 : 300, easing: W }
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
    "--fill": `color-mix(in oklab, ${e} ${n}%, var(--sb-surface))`
  };
}
function Ne({
  data: a,
  label: n,
  formatValue: e = fe,
  depth: s = 3,
  size: i = 340,
  focus: d,
  defaultFocus: l,
  onFocusChange: p,
  legend: u = !0,
  emptyLabel: b = "No data yet",
  className: m
}) {
  const x = Et(() => me(a), [a]), [F, vt] = H(l ?? a.id), [w, M] = H(null), [_] = H(() => new _e()), [T, gt] = H(!1), Q = St(), j = A(null), tt = A(null), et = A(null), nt = A(null), rt = A(-1), q = A(!1), { root: L, parts: N, byId: at } = x;
  let c = at.get(d ?? F) ?? L;
  !c.children.length && c.parent && (c = c.parent);
  const D = Math.max(1, Math.min(s, c.height)), _t = (t) => {
    if (t === c || t.depth - c.depth > D) return !1;
    for (let r = t.parent; r; r = r.parent) if (r === c) return !0;
    return !1;
  }, z = w ? at.get(w.id) : void 0, v = z && _t(z) ? z : null, it = v ?? c, Z = L.value <= 0, B = (t) => {
    !t || t === c || (M(null), d === void 0 && vt(t.id), p?.(t.id));
  }, U = (t, r) => `${C(t.value, r.value)} of ${r === L ? "total" : r.label}`, K = (t) => {
    const r = [];
    for (let f = t; f && f !== L; f = f.parent)
      r.unshift(f.label);
    return r;
  };
  E(() => {
    const t = new IntersectionObserver(([y]) => {
      _.visible = y.isIntersecting, y.isIntersecting ? _.kick() : _.stop();
    });
    t.observe(tt.current);
    const r = matchMedia("(prefers-reduced-motion: reduce)"), f = () => {
      _.reduced = r.matches, gt(r.matches);
    };
    f(), r.addEventListener("change", f);
    const $ = () => _.kick();
    return document.addEventListener("visibilitychange", $), () => {
      t.disconnect(), r.removeEventListener("change", f), document.removeEventListener("visibilitychange", $), _.stop();
    };
  }, [_]), E(() => {
    let t = !0;
    const r = () => {
      const f = _.labels.find(Boolean), $ = document.createElement("canvas").getContext("2d");
      if (!f || !$) return;
      const y = getComputedStyle(f);
      $.font = `${y.fontWeight} ${V}px ${y.fontFamily}`;
      const X = parseFloat(y.letterSpacing) || 0;
      _.textW = N.map(
        (pt) => $.measureText(pt.label).width + X * pt.label.length
      );
    };
    return r(), document.fonts?.ready.then(() => {
      t && (r(), _.emphasize(v));
    }), () => {
      t = !1;
    };
  }, [_, N]), E(() => {
    _.size = i, _.retarget(
      N,
      be(N, c, D, i / 2),
      q.current
    );
  }, [_, N, c, D, i]), E(() => {
    _.emphasize(v);
  }, [_, v, N]), E(() => {
    const t = nt.current;
    if (!t) return;
    const r = rt.current, f = t.offsetHeight;
    rt.current = f, !(!q.current || T) && (r >= 0 && r !== f && t.animate([{ height: `${r}px` }, { height: `${f}px` }], {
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
  const st = (t, r) => {
    const f = et.current, $ = j.current;
    if (!f || !$) return;
    const y = t > $.clientWidth / 2 ? "calc(-100% - 14px)" : "14px";
    f.style.transform = `translate(${g(t)}px, ${g(r)}px) translate(${y}, calc(-100% - 14px))`;
  }, ot = (t) => {
    const r = j.current;
    if (!r) return;
    const f = r.clientWidth / i, { x: $, y } = _.centroid(t.order);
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
    const f = j.current.getBoundingClientRect();
    st(t.clientX - f.left, t.clientY - f.top);
  }, yt = () => {
    w?.via === "pointer" && M(null);
  }, xt = (t) => {
    const r = ct(t.target);
    r && B(r.children.length ? r : r.parent);
  }, wt = () => B(c.parent), O = (t) => t.children.find((r) => r.value > 0) ?? null, R = (t) => {
    t && (M({ id: t.id, via: "keyboard" }), ot(t));
  }, kt = (t) => {
    if (t.target !== t.currentTarget || Z) return;
    const r = v && w?.via === "keyboard" ? v : null;
    switch (t.key) {
      case "ArrowRight":
      case "ArrowLeft": {
        if (!r) {
          R(O(c));
          break;
        }
        const f = r.parent.children.filter((X) => X.value > 0), $ = f.indexOf(r), y = t.key === "ArrowRight" ? 1 : -1;
        R(f[($ + y + f.length) % f.length]);
        break;
      }
      case "ArrowDown":
        r ? r.depth - c.depth < D && R(O(r)) : R(O(c));
        break;
      case "ArrowUp":
        r?.parent && r.parent !== c && R(r.parent);
        break;
      case "Enter":
      case " ":
        if (r?.children.length) {
          B(r);
          const f = O(r);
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
    v && w?.via === "keyboard" && ot(v);
  }, [v, w?.via, c, i]);
  const Mt = (t) => {
    t.target === t.currentTarget && t.currentTarget.matches(":focus-visible") && !v && R(O(c));
  }, Nt = () => {
    w?.via === "keyboard" && M(null);
  }, lt = (() => {
    for (let t = v; t; t = t.parent) if (t.parent === c) return t;
    return null;
  })(), I = v && w?.via !== "legend" ? v : null, P = I?.parent ?? null, At = v && w?.via === "keyboard" && v.parent ? `${K(v).join(", ")}, ${e(v.value)}, ${U(v, v.parent)}` : "", ut = c.children.length, ht = Z ? "" : v ? U(v, c) : c === L ? `${ut} ${ut === 1 ? "group" : "groups"}` : `${C(c.value, L.value)} of total`, dt = [];
  for (let t = c; t; t = t.parent) dt.unshift(t);
  return /* @__PURE__ */ k(
    "figure",
    {
      ref: tt,
      className: m ? `${h.figure} ${m}` : h.figure,
      "aria-label": n,
      "data-legend": u || void 0,
      children: [
        /* @__PURE__ */ o("nav", { className: h.crumbs, "aria-label": `${n} path`, children: /* @__PURE__ */ o("ol", { className: h.crumbList, children: dt.map((t, r) => /* @__PURE__ */ k($e, { appear: q.current, reduced: T, children: [
          r > 0 && /* @__PURE__ */ o("span", { className: h.crumbSep, "aria-hidden": "true", children: "/" }),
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
                    "data-lit": v ? "true" : void 0,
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
                              _.arcs[t.order] = r;
                            },
                            className: h.arc,
                            "data-order": t.order,
                            "data-state": v ? t === v ? "active" : xe(t, v) ? "path" : "dim" : void 0,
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
                    style: { width: `${he * 100}%` },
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
                        P !== L && `, ${C(I.value, L.value)} of total`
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
                  onClick: () => t.children.length && B(t),
                  onPointerEnter: () => M({ id: t.id, via: "legend" }),
                  onPointerLeave: () => w?.via === "legend" && M(null),
                  onFocus: () => M({ id: t.id, via: "legend" }),
                  onBlur: () => M(null),
                  children: [
                    /* @__PURE__ */ o("span", { className: h.dot, "aria-hidden": "true" }),
                    /* @__PURE__ */ o("span", { className: h.rowLabel, children: t.label }),
                    /* @__PURE__ */ o("span", { className: h.rowValue, "aria-hidden": "true", children: /* @__PURE__ */ o(mt, { text: e(t.value), reduced: T }) }),
                    /* @__PURE__ */ o("span", { className: h.rowShare, "aria-hidden": "true", children: C(t.value, c.value) })
                  ]
                }
              ) }, t.id))
            }
          ) })
        ] }),
        /* @__PURE__ */ o("p", { className: h.srOnly, "aria-live": "polite", children: At }),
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
  Ne as Sunburst
};
