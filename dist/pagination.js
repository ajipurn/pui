import "./pagination.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as y, Fragment as U } from "react/jsx-runtime";
import { useState as V, useRef as T, useLayoutEffect as C, useEffect as W, createElement as q } from "react";
import { motion as R } from "motion/react";
import { m as w } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as Z } from "./chunks/use-reduced-motion-D6botKIT.js";
import { ChevronLeft as J, ChevronRight as Q } from "lucide-react";
import { Button as A, IconButton as Y } from "./button.js";
import { Select as z } from "./select.js";
import { u as ee } from "./chunks/scroll-strip-BJ5EdCBD.js";
/* empty css                               */
import { c as N } from "./chunks/control.module-Cw6XsFy9.js";
const te = "_nav_1v74o_1", re = "_meta_1v74o_1", ae = "_pager_1v74o_1", ne = "_numbers_1v74o_1", oe = "_range_1v74o_14", ie = "_sizer_1v74o_23", se = "_size_1v74o_23", ce = "_gap_1v74o_48", pe = "_page_1v74o_1", le = "_field_1v74o_50", ue = "_marker_1v74o_68", n = {
  nav: te,
  meta: re,
  pager: ae,
  numbers: ne,
  range: oe,
  sizer: ie,
  size: se,
  gap: ce,
  page: pe,
  field: le,
  marker: ue
}, me = R.create(A), fe = [10, 25, 50, 100];
function ge(o, a) {
  const c = a <= 7 ? Array.from({ length: a }, (p, f) => f + 1) : o <= 4 ? [1, 2, 3, 4, 5, a] : o >= a - 3 ? [1, a - 4, a - 3, a - 2, a - 1, a] : [1, o - 1, o, o + 1, a];
  return c.flatMap((p, f) => f > 0 && p - c[f - 1] > 1 ? [{ gap: c[f - 1] === 1 ? "start" : "end" }, { page: p }] : [{ page: p }]);
}
const E = (o) => o.toLocaleString("en-US");
function we({
  page: o,
  pageCount: a,
  onPageChange: c,
  total: p,
  label: f = "Pagination",
  size: d = "sm",
  disabled: v,
  className: G,
  messages: l,
  pageSize: u,
  pageSizes: I = fe,
  onPageSizeChange: b
}) {
  const B = Z(), g = Number.isFinite(a) ? Math.max(0, Math.floor(a)) : 0, h = ee(g > 0), i = Number.isFinite(o) ? Math.max(1, Math.min(g, Math.floor(o))) : 1, M = (e) => Math.max(1, Math.min(g, e)), [O, x] = V(), $ = T(void 0);
  C(() => {
    const e = $.current;
    $.current = void 0, e && h.current?.querySelector(e === "page" ? "[aria-current]" : `[data-gap="${e}"]`)?.focus();
  });
  const F = T(null), j = (e) => {
    const t = F.current, r = h.current?.querySelector("[aria-current]");
    if (!t || !r) return;
    const _ = t.getBoundingClientRect();
    t.getAnimations().forEach((X) => X.cancel()), Object.assign(t.style, {
      width: r.offsetWidth + "px",
      height: r.offsetHeight + "px",
      translate: `${r.offsetLeft}px ${r.offsetTop}px`
    });
    const k = t.getBoundingClientRect();
    !e || B || !_.width || !t.animate || _.left === k.left && _.width === k.width || t.animate([
      { transform: `translateX(${_.left - k.left}px) scaleX(${_.width / k.width})` },
      { transform: "none" }
    ], { duration: 1e3 * w.spring.morph.visualDuration, easing: `cubic-bezier(${w.ease.enter})` });
  };
  C(() => j(!0)), W(() => {
    const e = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => j(!1));
    return h.current && e?.observe(h.current), () => e?.disconnect();
  }, [g > 0]);
  const S = (e, t, r) => /* @__PURE__ */ s(
    Y,
    {
      variant: "ghost",
      size: d,
      "aria-label": t,
      disabled: v || M(i + e) === i,
      onClick: () => c(M(i + e)),
      children: /* @__PURE__ */ s(r, { size: "1.2em" })
    }
  );
  function P(e, t) {
    if (e.key !== "Enter" && e.key !== "Escape") return;
    e.preventDefault(), e.stopPropagation();
    const r = e.key === "Enter" ? Number.parseInt(e.currentTarget.value, 10) : NaN;
    $.current = Number.isFinite(r) ? "page" : t, x(void 0), Number.isFinite(r) && M(r) !== i && c(M(r));
  }
  const H = (e) => {
    if (!u || !b || e === u) return;
    const t = (i - 1) * u;
    b(e), c(Math.floor(t / e) + 1);
  }, K = l?.perPage ?? ((e) => e + " per page"), D = l?.range ?? ((e, t, r) => `${E(e)}–${E(t)} of ${E(r)}`), m = p !== void 0 && Number.isFinite(p) ? Math.max(0, Math.floor(p)) : void 0, L = { layout: B ? !1 : "position", transition: w.spring.morph };
  return /* @__PURE__ */ s("nav", { className: [n.nav, G].filter(Boolean).join(" "), "aria-label": f, "data-slot": "pagination", children: g > 0 && /* @__PURE__ */ y(U, { children: [
    u !== void 0 && (m !== void 0 || b) && /* @__PURE__ */ y("div", { className: n.meta, children: [
      m !== void 0 && // The widest range reserves the width, so the pager beside it never shifts between pages.
      /* @__PURE__ */ y("span", { className: n.range, children: [
        /* @__PURE__ */ s("span", { "aria-hidden": !0, className: n.sizer, children: D(m, m, m) }),
        /* @__PURE__ */ s("span", { "aria-live": "polite", children: D(Math.min(m, (i - 1) * u + 1), Math.min(m, i * u), m) })
      ] }),
      b && /* @__PURE__ */ s(
        z,
        {
          variant: "quiet",
          size: d,
          label: l?.pageSize ?? "Rows per page",
          hideLabel: !0,
          disabled: v,
          rootClassName: n.size,
          value: String(u),
          onValueChange: (e) => H(Number(e)),
          options: [.../* @__PURE__ */ new Set([...I, u])].sort((e, t) => e - t).map((e) => ({ value: String(e), label: K(e) }))
        }
      )
    ] }),
    /* @__PURE__ */ y("div", { className: n.pager, children: [
      S(-1, l?.previous ?? "Previous page", J),
      /* @__PURE__ */ y(R.div, { layoutScroll: !0, className: n.numbers, ref: h, children: [
        /* @__PURE__ */ s("span", { ref: F, "aria-hidden": !0, className: `${n.marker} ${N[d]}` }),
        ge(i, g).map((e, t) => "gap" in e ? /* @__PURE__ */ q(R.span, { ...L, layoutDependency: t, key: e.gap, className: n.gap }, O === e.gap ? /* @__PURE__ */ s(
          "input",
          {
            autoFocus: !0,
            type: "text",
            inputMode: "numeric",
            enterKeyHint: "go",
            autoComplete: "off",
            "aria-label": l?.goTo ?? "Go to page",
            disabled: v,
            className: [N.control, N.input, N.focus, N[d], n.field].join(" "),
            style: { width: `calc(${String(g).length + 1}ch + 2 * var(--_pui-inset))` },
            onKeyDown: (r) => P(r, e.gap),
            onBlur: () => x(void 0)
          }
        ) : /* @__PURE__ */ s(
          A,
          {
            variant: "ghost",
            size: d,
            className: n.page,
            "data-gap": e.gap,
            disabled: v,
            "aria-label": l?.goTo ?? "Go to page",
            onClick: () => x(e.gap),
            children: "…"
          }
        )) : /* @__PURE__ */ q(
          me,
          {
            ...L,
            layoutDependency: t,
            variant: "ghost",
            size: d,
            key: e.page,
            "aria-current": e.page === i ? "page" : void 0,
            className: n.page,
            disabled: v,
            "aria-label": l?.page?.(e.page) ?? "Page " + e.page,
            onClick: () => {
              e.page !== i && c(e.page);
            }
          },
          e.page
        ))
      ] }),
      S(1, l?.next ?? "Next page", Q)
    ] })
  ] }) });
}
export {
  we as Pagination
};
