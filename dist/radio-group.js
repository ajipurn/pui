import "./radio-group.css";
import "./pui-foundation.css";
import { jsxs as m, jsx as s } from "react/jsx-runtime";
import { useId as k, useRef as u, useLayoutEffect as N, useEffect as $ } from "react";
import { useReducedMotion as E, motion as O, animate as v } from "motion/react";
/* empty css                               */
import { m as h } from "./chunks/motion-tokens-CDoU2NWO.js";
const T = "_group_1jcb1_3", z = "_options_1jcb1_6", H = "_highlight_1jcb1_7", I = "_option_1jcb1_6", A = "_mark_1jcb1_18", C = "_dot_1jcb1_20", i = {
  group: T,
  options: z,
  highlight: H,
  option: I,
  mark: A,
  dot: C
};
function x(r, t, c, g) {
  const l = t ? `${t.offsetTop} ${t.offsetHeight}` : "";
  if (!r || l === c.current) return;
  const _ = c.current !== "";
  if (c.current = l, !t) {
    v(r, { opacity: 0 }, { duration: 0 });
    return;
  }
  const n = { y: t.offsetTop, height: t.offsetHeight, opacity: 1 };
  if (g && _) {
    v(r, n, {
      ...h.spring.morph,
      opacity: { duration: 0 }
    });
    return;
  }
  Object.assign(r.style, {
    transform: `translateY(${n.y}px)`,
    height: `${n.height}px`,
    opacity: "1"
  }), v(r, n, { duration: 0 });
}
function B({
  label: r,
  options: t,
  value: c,
  onValueChange: g,
  name: l
}) {
  const _ = k(), n = E(), b = u(null), y = u(null), d = u([]), p = u(null), j = u(""), f = t.findIndex((e) => e.value === c);
  return N(() => {
    x(
      y.current,
      d.current[f],
      j,
      p.current !== null && p.current !== f && !n
    ), p.current = f, b.current?.setAttribute("data-ready", "");
  }, [f, n]), $(() => {
    const e = b.current;
    if (!e || typeof ResizeObserver > "u") return;
    const a = new ResizeObserver(
      () => x(y.current, d.current[p.current ?? -1], j, !1)
    );
    return a.observe(e), d.current.forEach((o) => o && a.observe(o)), () => a.disconnect();
  }, [t.length]), /* @__PURE__ */ m("fieldset", { className: i.group, children: [
    /* @__PURE__ */ s("legend", { children: r }),
    /* @__PURE__ */ m("div", { ref: b, className: i.options, children: [
      /* @__PURE__ */ s(
        "span",
        {
          ref: y,
          className: i.highlight,
          "aria-hidden": "true"
        }
      ),
      t.map((e, a) => {
        const o = c === e.value;
        return /* @__PURE__ */ m(
          "label",
          {
            className: i.option,
            ref: (R) => {
              d.current[a] = R;
            },
            children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "radio",
                  name: l ?? _,
                  value: e.value,
                  checked: o,
                  onChange: () => g(e.value)
                }
              ),
              /* @__PURE__ */ s("span", { className: i.mark, "aria-hidden": "true", children: /* @__PURE__ */ s(
                O.span,
                {
                  className: i.dot,
                  initial: !1,
                  animate: o ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 },
                  transition: n ? { duration: 0 } : {
                    ...h.spring.snappy,
                    opacity: {
                      duration: o ? h.duration.fast : h.duration.instant
                    }
                  }
                }
              ) }),
              /* @__PURE__ */ m("span", { children: [
                /* @__PURE__ */ s("strong", { children: e.label }),
                e.description && /* @__PURE__ */ s("small", { children: e.description })
              ] })
            ]
          },
          e.value
        );
      })
    ] })
  ] });
}
export {
  B as RadioGroup
};
