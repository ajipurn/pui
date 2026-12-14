import "./tabs.css";
import "./pui-foundation.css";
import { jsx as a } from "react/jsx-runtime";
import { useImperativeHandle as i } from "react";
import * as s from "@radix-ui/react-tabs";
import { u as m } from "./chunks/scroll-strip-BJ5EdCBD.js";
/* empty css                               */
import { c as l } from "./chunks/control.module-Dnxrmv0v.js";
const c = "_root_1vfm4_1", f = "_list_1vfm4_2", p = "_tab_1vfm4_14", b = "_panel_1vfm4_49", r = {
  root: c,
  list: f,
  tab: p,
  panel: b
};
function v({ size: t = "md", className: o, ...n }) {
  return /* @__PURE__ */ a(s.Root, { "data-slot": "tabs", ...n, className: [l[t], r.root, o].filter(Boolean).join(" ") });
}
function g({ ref: t, className: o, ...n }) {
  const e = m();
  return i(t, () => e.current, []), /* @__PURE__ */ a(s.List, { "data-slot": "tabs-list", ...n, ref: e, className: [r.list, o].filter(Boolean).join(" ") });
}
function B({ className: t, ...o }) {
  return /* @__PURE__ */ a(s.Trigger, { "data-slot": "tab", ...o, className: [r.tab, t].filter(Boolean).join(" ") });
}
function N({ className: t, ...o }) {
  return /* @__PURE__ */ a(s.Content, { "data-slot": "tab-panel", ...o, className: [r.panel, l.focus, t].filter(Boolean).join(" ") });
}
export {
  v as Tabs,
  N as TabsContent,
  g as TabsList,
  B as TabsTrigger
};
