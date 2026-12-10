import "./dropdown-menu.css";
import { jsxs as u, jsx as r } from "react/jsx-runtime";
import { useState as b, useRef as f, useEffect as x, Fragment as N, useLayoutEffect as M } from "react";
import * as c from "@radix-ui/react-dropdown-menu";
import { useReducedMotion as v, motion as _, AnimatePresence as S } from "motion/react";
import { ChevronDown as z } from "lucide-react";
import { m as i } from "./chunks/pui-foundation-BrmobllZ.js";
const C = "_trigger_r932s_2", I = "_item_r932s_7", P = "_triggerIcon_r932s_8", D = "_label_r932s_9", L = "_labelMeasure_r932s_10", R = "_labelText_r932s_11", j = "_chevron_r932s_12", B = "_menu_r932s_16", E = "_highlight_r932s_26", F = "_icon_r932s_29", H = "_separator_r932s_30", O = "_destructive_r932s_31", t = {
  trigger: C,
  item: I,
  triggerIcon: P,
  label: D,
  labelMeasure: L,
  labelText: R,
  chevron: j,
  menu: B,
  highlight: E,
  icon: F,
  separator: H,
  destructive: O
};
function k({ text: d }) {
  const h = v(), m = f(null), l = f(null), [a, g] = b({ width: "auto", animate: !1 });
  return M(() => {
    const n = m.current;
    if (!n) return;
    const s = new ResizeObserver(([p]) => {
      if (!p) return;
      const e = n.textContent, o = l.current !== null && l.current !== e;
      l.current = e, g({
        width: Math.ceil(
          p.borderBoxSize?.[0]?.inlineSize ?? n.offsetWidth
        ),
        animate: o
      });
    });
    return s.observe(n), () => s.disconnect();
  }, []), /* @__PURE__ */ u(
    _.span,
    {
      className: t.label,
      initial: !1,
      animate: { width: a.width },
      transition: a.animate && !h ? i.spring.morph : { duration: 0 },
      children: [
        /* @__PURE__ */ r("span", { ref: m, className: t.labelMeasure, "aria-hidden": "true", children: d }),
        /* @__PURE__ */ r(S, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ r(
          _.span,
          {
            className: t.labelText,
            initial: h ? !1 : {
              opacity: 0,
              y: "0.3em",
              filter: `blur(${i.blur.soft}px)`
            },
            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
            exit: h ? { opacity: 0, transition: { duration: 0 } } : {
              opacity: 0,
              y: "-0.3em",
              filter: `blur(${i.blur.subtle}px)`,
              transition: {
                duration: i.duration.fast,
                ease: [...i.ease.standard]
              }
            },
            transition: {
              duration: i.duration.standard,
              ease: [...i.ease.enter]
            },
            children: d
          },
          d
        ) })
      ]
    }
  );
}
function G({ label: d, items: h, icon: m }) {
  const l = v(), [a, g] = b(null), n = f(!1), s = f(0);
  x(() => () => window.clearTimeout(s.current), []);
  function p(e) {
    const o = e.target instanceof HTMLElement ? e.target.closest('[role="menuitem"]') : null;
    if (window.clearTimeout(s.current), !o) {
      s.current = window.setTimeout(
        () => g(null),
        n.current ? 70 : 0
      );
      return;
    }
    const w = {
      top: o.offsetTop,
      height: o.offsetHeight,
      danger: o.dataset.tone === "danger"
    }, y = n.current;
    g((T) => ({ ...w, glide: y && T !== null }));
  }
  return /* @__PURE__ */ u(
    c.Root,
    {
      onOpenChange: (e) => {
        e && (window.clearTimeout(s.current), g(null));
      },
      children: [
        /* @__PURE__ */ u(c.Trigger, { className: t.trigger, type: "button", children: [
          m && /* @__PURE__ */ r("span", { className: t.triggerIcon, "aria-hidden": "true", children: m }),
          /* @__PURE__ */ r(k, { text: d }),
          /* @__PURE__ */ r(
            z,
            {
              className: t.chevron,
              size: 15,
              strokeWidth: 1.8,
              "aria-hidden": "true"
            }
          )
        ] }),
        /* @__PURE__ */ r(c.Portal, { children: /* @__PURE__ */ u(
          c.Content,
          {
            className: t.menu,
            sideOffset: 6,
            align: "end",
            collisionPadding: 12,
            loop: !0,
            onFocus: p,
            onPointerMoveCapture: () => {
              n.current = !0;
            },
            onKeyDownCapture: () => {
              n.current = !1;
            },
            children: [
              /* @__PURE__ */ r(
                _.span,
                {
                  className: t.highlight,
                  "data-tone": a?.danger ? "danger" : void 0,
                  "aria-hidden": "true",
                  initial: !1,
                  animate: a ? { y: a.top, height: a.height, opacity: 1 } : { opacity: 0 },
                  transition: {
                    default: a?.glide && !l ? i.spring.morph : { duration: 0 },
                    opacity: {
                      duration: l ? 0 : i.duration.instant
                    }
                  }
                }
              ),
              h.map((e, o) => /* @__PURE__ */ u(N, { children: [
                e.separatorBefore && /* @__PURE__ */ r(c.Separator, { className: t.separator }),
                /* @__PURE__ */ u(
                  c.Item,
                  {
                    className: [
                      t.item,
                      e.destructive ? t.destructive : ""
                    ].filter(Boolean).join(" "),
                    "data-tone": e.destructive ? "danger" : void 0,
                    style: { "--i": o },
                    disabled: e.disabled,
                    onSelect: e.onSelect,
                    children: [
                      e.icon && /* @__PURE__ */ r("span", { className: t.icon, "aria-hidden": "true", children: e.icon }),
                      e.label
                    ]
                  }
                )
              ] }, e.label))
            ]
          }
        ) })
      ]
    }
  );
}
export {
  G as DropdownMenu,
  G as default
};
