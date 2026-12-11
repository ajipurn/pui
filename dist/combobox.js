import "./combobox.css";
import "./pui-foundation.css";
import { jsxs as R, jsx as n, Fragment as Ee } from "react/jsx-runtime";
import { useReducedMotion as Me, animate as se, AnimatePresence as ae, motion as A } from "motion/react";
import { Search as Ce, X as Re, ChevronDown as Ae, Check as $e } from "lucide-react";
import { forwardRef as Oe, useId as Se, useRef as D, useState as b, useImperativeHandle as Le, useEffect as F, useMemo as B, useLayoutEffect as ce } from "react";
/* empty css                               */
import { m as o } from "./chunks/motion-tokens-CDoU2NWO.js";
const Pe = "_field_4k4cz_4", Ve = "_control_4k4cz_6", We = "_disabled_4k4cz_7", je = "_open_4k4cz_9", Be = "_searchIcon_4k4cz_11", Fe = "_chevron_4k4cz_15", Ue = "_clear_4k4cz_17", qe = "_hint_4k4cz_20", Ke = "_popover_4k4cz_21", Qe = "_autoHeight_4k4cz_22", Ge = "_listbox_4k4cz_23", Xe = "_option_4k4cz_25", Je = "_check_4k4cz_29", Ye = "_empty_4k4cz_30", Ze = "_custom_4k4cz_40", et = "_visuallyHidden_4k4cz_42", tt = "_error_4k4cz_44", i = {
  field: Pe,
  control: Ve,
  disabled: We,
  open: je,
  searchIcon: Be,
  chevron: Fe,
  clear: Ue,
  hint: qe,
  popover: Ke,
  autoHeight: Qe,
  listbox: Ge,
  option: Xe,
  check: Je,
  empty: Ye,
  custom: Ze,
  visuallyHidden: et,
  error: tt
}, le = 6, ot = 32, nt = 300;
function rt({
  children: U,
  reduceMotion: N
}) {
  const d = D(null), [$, O] = b("auto");
  return F(() => {
    const v = d.current;
    if (!v) return;
    const y = new ResizeObserver(() => O(v.offsetHeight));
    return y.observe(v), () => y.disconnect();
  }, []), /* @__PURE__ */ n(
    A.div,
    {
      className: i.autoHeight,
      initial: !1,
      animate: { height: $ },
      transition: N ? { duration: 0 } : o.spring.smooth,
      children: /* @__PURE__ */ n("div", { ref: d, children: U })
    }
  );
}
const de = Oe(
  function({
    label: N,
    options: d,
    value: $,
    defaultValue: O = "",
    onValueChange: v,
    description: y,
    placeholder: ue = "Search or select…",
    emptyMessage: fe = "No matches found",
    id: he,
    className: pe,
    disabled: H,
    onFocus: me,
    hideLabel: be,
    error: E,
    size: ve = "md",
    renderOption: q,
    onClick: ye,
    onKeyDown: _e,
    ...S
  }, ge) {
    const ke = Se(), _ = he ?? ke, K = `${_}-listbox`, Q = y ? `${_}-description` : void 0, G = E ? `${_}-error` : void 0, L = (e) => `${_}-option-${e.value}`, P = D(null), I = D(null), M = D(null), l = Me(), [xe, X] = b(O), [s, g] = b(!1), [k, x] = b(""), [u, C] = b(-1), [J, V] = b(0), [f, we] = b(ot), [Y, ze] = b(nt), h = $ ?? xe, W = d.find(
      (e) => e.value === h
    );
    Le(
      ge,
      () => I.current
    );
    const Z = D(h);
    F(() => {
      if (Z.current === h) return;
      Z.current = h;
      const e = I.current;
      if (!e || l || h && s) return;
      const t = h ? se(
        e,
        {
          opacity: [0, 1],
          y: ["0.35em", "0em"],
          filter: [`blur(${o.blur.soft}px)`, "blur(0px)"]
        },
        {
          duration: o.duration.standard,
          ease: [...o.ease.enter]
        }
      ) : se(
        e,
        { opacity: [0, 1] },
        {
          duration: o.duration.fast,
          ease: [...o.ease.enter]
        }
      );
      return () => t.complete();
    }, [h, l, s]);
    const ee = B(
      () => d.map(
        (e) => [e.label, ...e.keywords ?? []].join(`
`).toLocaleLowerCase()
      ),
      [d]
    ), m = B(() => {
      const e = k.trim().toLocaleLowerCase();
      return e ? d.filter(
        (t, r) => ee[r].includes(e)
      ) : d;
    }, [d, ee, k]), a = B(
      () => m.reduce((e, t, r) => (t.disabled || e.push(r), e), []),
      [m]
    ), w = m.length, z = Math.max(0, Math.floor(J / f) - le), T = Math.min(
      w,
      Math.ceil((J + Y) / f) + le
    ), te = z > 0 || T < w;
    ce(() => {
      const e = M.current;
      if (!s || !e) return;
      ze(e.clientHeight);
      const t = e.querySelector('[role="option"]');
      t?.offsetHeight && we(t.offsetHeight);
    }), ce(() => {
      const e = M.current;
      if (!s || !e) return;
      const t = k ? -1 : d.findIndex((r) => r.value === h);
      e.scrollTop = t > 0 ? t * f - (e.clientHeight - f) / 2 : 0, V(e.scrollTop);
    }, [s, k, f]);
    const oe = (e) => {
      C(e);
      const t = M.current, r = m[e];
      if (!t || !r) return;
      const c = document.getElementById(L(r)), p = c ? c.offsetTop : e * f, ie = p + (c ? c.offsetHeight : f);
      p < t.scrollTop ? t.scrollTop = p : ie > t.scrollTop + t.clientHeight && (t.scrollTop = ie - t.clientHeight), V(t.scrollTop);
    };
    F(() => {
      const e = (t) => {
        P.current && !P.current.contains(t.target) && (g(!1), x(""));
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, []);
    const ne = (e) => {
      e.disabled || (X(e.value), v?.(e.value), x(""), g(!1), I.current?.focus());
    }, He = (e) => {
      e.preventDefault(), X(""), v?.(""), x(""), g(!0), I.current?.focus();
    }, j = () => {
      H || (g(!0), x(""), C(-1));
    }, Ie = (e) => {
      if (!H) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          if (e.preventDefault(), !s) {
            j();
            return;
          }
          if (!a.length) return;
          const t = a.indexOf(u), r = k ? -1 : a.indexOf(
            m.findIndex(
              (p) => p.value === h
            )
          ), c = t >= 0 ? e.key === "ArrowDown" ? (t + 1) % a.length : (t - 1 + a.length) % a.length : r >= 0 ? r : e.key === "ArrowDown" ? 0 : a.length - 1;
          oe(a[c]);
          return;
        }
        if ((e.key === "PageDown" || e.key === "PageUp") && s && a.length) {
          e.preventDefault();
          const t = Math.max(1, Math.floor(Y / f) - 1);
          let r;
          if (e.key === "PageDown") {
            const c = u + t;
            r = a.find((p) => p >= c) ?? a[a.length - 1];
          } else {
            const c = u - t;
            r = a[0];
            for (const p of a) {
              if (p > c) break;
              r = p;
            }
          }
          oe(r);
          return;
        }
        if (e.key === "Enter" && s && u >= 0) {
          e.preventDefault();
          const t = m[u];
          t && ne(t);
          return;
        }
        if (e.key === "Escape" && s) {
          e.preventDefault(), g(!1), x("");
          return;
        }
      }
    }, Te = s ? k : W?.label ?? "", re = u >= z && u < T ? m[u] : void 0, De = [S["aria-describedby"], Q, G].filter(Boolean).join(" ") || void 0, Ne = (e, t) => {
      const r = e.value === h;
      return /* @__PURE__ */ R(
        "div",
        {
          id: L(e),
          className: i.option,
          "data-active": t === u ? "true" : void 0,
          "data-disabled": e.disabled ? "true" : void 0,
          role: "option",
          "aria-selected": r,
          "aria-disabled": e.disabled || void 0,
          "aria-setsize": te ? w : void 0,
          "aria-posinset": te ? t + 1 : void 0,
          onMouseDown: (c) => c.preventDefault(),
          onMouseEnter: () => !e.disabled && C(t),
          onClick: () => ne(e),
          children: [
            q ? /* @__PURE__ */ n("div", { className: i.custom, children: q(e, {
              active: t === u,
              selected: r
            }) }) : /* @__PURE__ */ n("span", { children: e.label }),
            r && /* @__PURE__ */ n(
              $e,
              {
                className: i.check,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            )
          ]
        },
        e.value
      );
    };
    return /* @__PURE__ */ R("div", { ref: P, className: i.field, "data-size": ve, children: [
      /* @__PURE__ */ n(
        "label",
        {
          htmlFor: _,
          className: be ? i.visuallyHidden : void 0,
          children: N
        }
      ),
      /* @__PURE__ */ R(
        "div",
        {
          className: [
            i.control,
            s ? i.open : "",
            H ? i.disabled : "",
            pe ?? ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ n(
              Ce,
              {
                className: i.searchIcon,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ n(
              "input",
              {
                ...S,
                ref: I,
                id: _,
                type: "text",
                role: "combobox",
                value: Te,
                placeholder: W?.label ?? ue,
                disabled: H,
                "aria-describedby": De,
                "aria-invalid": E ? !0 : S["aria-invalid"],
                "aria-expanded": s,
                "aria-controls": s ? K : void 0,
                "aria-autocomplete": "list",
                "aria-activedescendant": s && re ? L(re) : void 0,
                onFocus: (e) => {
                  me?.(e), j();
                },
                onClick: (e) => {
                  ye?.(e), j();
                },
                onChange: (e) => {
                  x(e.target.value), g(!0), C(-1);
                },
                onKeyDown: (e) => {
                  _e?.(e), Ie(e);
                }
              }
            ),
            /* @__PURE__ */ n(ae, { initial: !1, children: W && !H && /* @__PURE__ */ n(
              A.button,
              {
                type: "button",
                className: i.clear,
                "aria-label": "Clear selection",
                onMouseDown: (e) => e.preventDefault(),
                onClick: He,
                initial: l ? { opacity: 0 } : {
                  opacity: 0,
                  scale: 0.7,
                  filter: `blur(${o.blur.subtle}px)`
                },
                animate: {
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: l ? { duration: o.duration.instant } : {
                    ...o.spring.snappy,
                    opacity: { duration: o.duration.fast }
                  }
                },
                exit: {
                  opacity: 0,
                  ...l ? {} : {
                    scale: 0.7,
                    filter: `blur(${o.blur.subtle}px)`
                  },
                  transition: {
                    duration: o.duration.instant,
                    ease: [...o.ease.standard]
                  }
                },
                whileTap: {
                  scale: l ? 1 : 0.96,
                  transition: {
                    duration: o.duration.instant,
                    ease: [...o.ease.standard]
                  }
                },
                children: /* @__PURE__ */ n(Re, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ) }),
            /* @__PURE__ */ n(
              Ae,
              {
                className: i.chevron,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            )
          ]
        }
      ),
      y && /* @__PURE__ */ n("span", { id: Q, className: i.hint, children: y }),
      E && /* @__PURE__ */ n("span", { id: G, className: i.error, role: "alert", children: E }),
      /* @__PURE__ */ n(ae, { initial: !1, children: s && /* @__PURE__ */ n(
        A.div,
        {
          className: i.popover,
          initial: l ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 },
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: l ? { duration: o.duration.instant } : {
              ...o.spring.snappy,
              opacity: {
                duration: o.duration.fast,
                ease: [...o.ease.enter]
              }
            }
          },
          exit: {
            opacity: 0,
            ...l ? {} : { y: -4, scale: 0.98 },
            transition: {
              duration: o.duration.instant,
              ease: [...o.ease.standard]
            }
          },
          role: "presentation",
          children: /* @__PURE__ */ n(rt, { reduceMotion: l, children: /* @__PURE__ */ n(
            "div",
            {
              ref: M,
              id: K,
              className: i.listbox,
              role: "listbox",
              "aria-label": `${N} options`,
              onScroll: (e) => V(e.currentTarget.scrollTop),
              children: w ? /* @__PURE__ */ R(Ee, { children: [
                z > 0 && /* @__PURE__ */ n(
                  "div",
                  {
                    "aria-hidden": "true",
                    style: { height: z * f }
                  }
                ),
                m.slice(z, T).map(
                  (e, t) => Ne(e, z + t)
                ),
                T < w && /* @__PURE__ */ n(
                  "div",
                  {
                    "aria-hidden": "true",
                    style: { height: (w - T) * f }
                  }
                )
              ] }) : /* @__PURE__ */ n(
                A.div,
                {
                  className: i.empty,
                  role: "status",
                  initial: l ? !1 : {
                    opacity: 0,
                    y: 4,
                    filter: `blur(${o.blur.soft}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  transition: {
                    duration: o.duration.standard,
                    ease: [...o.ease.enter]
                  },
                  children: fe
                }
              )
            }
          ) })
        }
      ) })
    ] });
  }
);
de.displayName = "Combobox";
const ut = de;
export {
  ut as Combobox
};
