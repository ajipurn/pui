import "./tabs.css";
import "./pui-foundation.css";
import { jsx as a } from "react/jsx-runtime";
import { useImperativeHandle as i } from "react";
import * as r from "@radix-ui/react-tabs";
import { u as c } from "./chunks/scroll-strip-BJ5EdCBD.js";
/* empty css                               */
import { c as l } from "./chunks/control.module-Cw6XsFy9.js";
const m = "_root_1r5q7_1", f = "_list_1r5q7_2", p = "_tab_1r5q7_14", b = "_panel_1r5q7_49", s = {
  root: m,
  list: f,
  tab: p,
  panel: b
};
function g({ size: t = "md", className: o, ...n }) {
  return /* @__PURE__ */ a(r.Root, { "data-slot": "tabs", ...n, className: [l[t], s.root, o].filter(Boolean).join(" ") });
}
function q({ ref: t, className: o, ...n }) {
  const e = c();
  return i(t, () => e.current, []), /* @__PURE__ */ a(r.List, { "data-slot": "tabs-list", ...n, ref: e, className: [s.list, o].filter(Boolean).join(" ") });
}
function B({ className: t, ...o }) {
  return /* @__PURE__ */ a(r.Trigger, { "data-slot": "tab", ...o, className: [s.tab, t].filter(Boolean).join(" ") });
}
function N({ className: t, ...o }) {
  return /* @__PURE__ */ a(r.Content, { "data-slot": "tab-panel", ...o, className: [s.panel, l.focus, t].filter(Boolean).join(" ") });
}
export {
  g as Tabs,
  N as TabsContent,
  q as TabsList,
  B as TabsTrigger
};
