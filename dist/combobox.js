import "./combobox.css";
import { jsxs as O, jsx as r } from "react/jsx-runtime";
import { useReducedMotion as oe, animate as F, AnimatePresence as K, motion as D } from "motion/react";
import { Search as re, X as ae, ChevronDown as ie, Check as se } from "lucide-react";
import { forwardRef as ce, useId as le, useRef as x, useState as g, useImperativeHandle as ue, useEffect as N, useMemo as de } from "react";
import { m as t } from "./chunks/pui-foundation-BrmobllZ.js";
const pe = "_field_21uh8_3", he = "_control_21uh8_5", fe = "_disabled_21uh8_6", me = "_open_21uh8_8", be = "_searchIcon_21uh8_10", ve = "_chevron_21uh8_14", ye = "_clear_21uh8_16", _e = "_hint_21uh8_19", xe = "_popover_21uh8_20", ge = "_autoHeight_21uh8_21", ke = "_listbox_21uh8_22", we = "_option_21uh8_24", De = "_check_21uh8_28", Ne = "_empty_21uh8_29", a = {
  field: pe,
  control: he,
  disabled: fe,
  open: me,
  searchIcon: be,
  chevron: ve,
  clear: ye,
  hint: _e,
  popover: xe,
  autoHeight: ge,
  listbox: ke,
  option: we,
  check: De,
  empty: Ne
};
function Ie({
  children: T,
  reduceMotion: k
}) {
  const u = x(null), [I, C] = g("auto");
  return N(() => {
    const p = u.current;
    if (!p) return;
    const h = new ResizeObserver(() => C(p.offsetHeight));
    return h.observe(p), () => h.disconnect();
  }, []), /* @__PURE__ */ r(
    D.div,
    {
      className: a.autoHeight,
      initial: !1,
      animate: { height: I },
      transition: k ? { duration: 0 } : t.spring.smooth,
      children: /* @__PURE__ */ r("div", { ref: u, children: T })
    }
  );
}
const Ce = ce(
  function({
    label: k,
    options: u,
    value: I,
    defaultValue: C = "",
    onValueChange: p,
    description: h,
    placeholder: Q = "Search or select…",
    emptyMessage: U = "No matches found",
    id: q,
    className: B,
    disabled: y,
    onFocus: X,
    ...G
  }, J) {
    const Y = le(), f = q ?? Y, z = `${f}-listbox`, A = h ? `${f}-description` : void 0, H = x(null), _ = x(null), L = x({}), s = oe(), [Z, P] = g(C), [i, m] = g(!1), [$, b] = g(""), [c, w] = g(-1), l = I ?? Z, R = u.find(
      (e) => e.value === l
    );
    ue(
      J,
      () => _.current
    );
    const V = x(l);
    N(() => {
      if (V.current === l) return;
      V.current = l;
      const e = _.current;
      if (!e || s || l && i) return;
      const n = l ? F(
        e,
        {
          opacity: [0, 1],
          y: ["0.35em", "0em"],
          filter: [`blur(${t.blur.soft}px)`, "blur(0px)"]
        },
        {
          duration: t.duration.standard,
          ease: [...t.ease.enter]
        }
      ) : F(
        e,
        { opacity: [0, 1] },
        {
          duration: t.duration.fast,
          ease: [...t.ease.enter]
        }
      );
      return () => n.complete();
    }, [l, s, i]);
    const d = de(() => {
      const e = $.trim().toLocaleLowerCase();
      return e ? u.filter(
        (n) => [n.label, ...n.keywords ?? []].some(
          (o) => o.toLocaleLowerCase().includes(e)
        )
      ) : u;
    }, [u, $]), v = d.reduce(
      (e, n, o) => (n.disabled || e.push(o), e),
      []
    );
    N(() => {
      if (!i) return;
      const e = c >= 0 ? d[c] : void 0, n = e ? L.current[e.value] : null, o = n?.parentElement;
      if (n && o) {
        const M = n.offsetTop, S = M + n.offsetHeight;
        M < o.scrollTop ? o.scrollTop = M : S > o.scrollTop + o.clientHeight && (o.scrollTop = S - o.clientHeight);
      }
    }, [c, d, i]), N(() => {
      const e = (n) => {
        H.current && !H.current.contains(n.target) && (m(!1), b(""));
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, []);
    const W = (e) => {
      e.disabled || (P(e.value), p?.(e.value), b(""), m(!1), _.current?.focus());
    }, ee = (e) => {
      e.preventDefault(), P(""), p?.(""), b(""), m(!0), _.current?.focus();
    }, E = () => {
      y || (m(!0), b(""), w(-1));
    }, te = (e) => {
      if (!y) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          if (e.preventDefault(), !i) {
            E();
            return;
          }
          if (!v.length) return;
          const n = v.indexOf(c), o = e.key === "ArrowDown" ? (n + 1) % v.length : (n - 1 + v.length) % v.length;
          w(v[o]);
          return;
        }
        if (e.key === "Enter" && i && c >= 0) {
          e.preventDefault();
          const n = d[c];
          n && W(n);
          return;
        }
        if (e.key === "Escape" && i) {
          e.preventDefault(), m(!1), b("");
          return;
        }
      }
    }, ne = i ? $ : R?.label ?? "", j = c >= 0 ? d[c] : void 0;
    return /* @__PURE__ */ O("div", { ref: H, className: a.field, children: [
      /* @__PURE__ */ r("label", { htmlFor: f, children: k }),
      /* @__PURE__ */ O(
        "div",
        {
          className: [
            a.control,
            i ? a.open : "",
            y ? a.disabled : "",
            B ?? ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ r(
              re,
              {
                className: a.searchIcon,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ r(
              "input",
              {
                ...G,
                ref: _,
                id: f,
                type: "text",
                role: "combobox",
                value: ne,
                placeholder: R?.label ?? Q,
                disabled: y,
                "aria-describedby": A,
                "aria-expanded": i,
                "aria-controls": i ? z : void 0,
                "aria-autocomplete": "list",
                "aria-activedescendant": i && j ? `${f}-option-${j.value}` : void 0,
                onFocus: (e) => {
                  X?.(e), E();
                },
                onClick: E,
                onChange: (e) => {
                  b(e.target.value), m(!0), w(-1);
                },
                onKeyDown: te
              }
            ),
            /* @__PURE__ */ r(K, { initial: !1, children: R && !y && /* @__PURE__ */ r(
              D.button,
              {
                type: "button",
                className: a.clear,
                "aria-label": "Clear selection",
                onMouseDown: (e) => e.preventDefault(),
                onClick: ee,
                initial: s ? { opacity: 0 } : {
                  opacity: 0,
                  scale: 0.7,
                  filter: `blur(${t.blur.subtle}px)`
                },
                animate: {
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: s ? { duration: t.duration.instant } : {
                    ...t.spring.snappy,
                    opacity: { duration: t.duration.fast }
                  }
                },
                exit: {
                  opacity: 0,
                  ...s ? {} : {
                    scale: 0.7,
                    filter: `blur(${t.blur.subtle}px)`
                  },
                  transition: {
                    duration: t.duration.instant,
                    ease: [...t.ease.standard]
                  }
                },
                whileTap: {
                  scale: s ? 1 : 0.96,
                  transition: {
                    duration: t.duration.instant,
                    ease: [...t.ease.standard]
                  }
                },
                children: /* @__PURE__ */ r(ae, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ) }),
            /* @__PURE__ */ r(
              ie,
              {
                className: a.chevron,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            )
          ]
        }
      ),
      h && /* @__PURE__ */ r("span", { id: A, className: a.hint, children: h }),
      /* @__PURE__ */ r(K, { initial: !1, children: i && /* @__PURE__ */ r(
        D.div,
        {
          className: a.popover,
          initial: s ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 },
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: s ? { duration: t.duration.instant } : {
              ...t.spring.snappy,
              opacity: {
                duration: t.duration.fast,
                ease: [...t.ease.enter]
              }
            }
          },
          exit: {
            opacity: 0,
            ...s ? {} : { y: -4, scale: 0.98 },
            transition: {
              duration: t.duration.instant,
              ease: [...t.ease.standard]
            }
          },
          role: "presentation",
          children: /* @__PURE__ */ r(Ie, { reduceMotion: s, children: /* @__PURE__ */ r(
            "div",
            {
              id: z,
              className: a.listbox,
              role: "listbox",
              "aria-label": `${k} options`,
              children: d.length ? d.map((e, n) => /* @__PURE__ */ O(
                "div",
                {
                  ref: (o) => {
                    L.current[e.value] = o;
                  },
                  id: `${f}-option-${e.value}`,
                  className: a.option,
                  "data-active": n === c ? "true" : void 0,
                  "data-disabled": e.disabled ? "true" : void 0,
                  role: "option",
                  "aria-selected": e.value === l,
                  "aria-disabled": e.disabled || void 0,
                  onMouseDown: (o) => o.preventDefault(),
                  onMouseEnter: () => !e.disabled && w(n),
                  onClick: () => W(e),
                  children: [
                    /* @__PURE__ */ r("span", { children: e.label }),
                    e.value === l && /* @__PURE__ */ r(
                      se,
                      {
                        className: a.check,
                        size: 16,
                        strokeWidth: 1.75,
                        "aria-hidden": "true"
                      }
                    )
                  ]
                },
                e.value
              )) : /* @__PURE__ */ r(
                D.div,
                {
                  className: a.empty,
                  role: "status",
                  initial: s ? !1 : {
                    opacity: 0,
                    y: 4,
                    filter: `blur(${t.blur.soft}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  transition: {
                    duration: t.duration.standard,
                    ease: [...t.ease.enter]
                  },
                  children: U
                }
              )
            }
          ) })
        }
      ) })
    ] });
  }
);
Ce.displayName = "Combobox";
export {
  Ce as Combobox
};
