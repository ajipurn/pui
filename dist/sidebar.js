import "./sidebar.css";
import "./pui-foundation.css";
/* empty css                               */
import { jsxs as r, jsx as e, Fragment as L } from "react/jsx-runtime";
import { useRef as A, useMemo as zt, useState as E, useLayoutEffect as W, useEffect as xe, useId as Oe, useCallback as Le } from "react";
import { S as Re, T as qe } from "./chunks/spring-D7E6BJgv.js";
import { u as $e } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Ve } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Tooltip as ue } from "./tooltip.js";
import { S as Lt, a as At } from "./chunks/swap-HkFMuNJ0.js";
import { isComposing as De, matchesShortcut as Ot, inputHints as ft } from "@ui-sdk/core";
import { u as gt } from "./chunks/use-drag-DxpD1QCo.js";
import { Button as Me } from "./button.js";
import { DropdownMenu as Qe } from "./dropdown-menu.js";
import { A as Fe } from "./chunks/animated-counter-BHkXhAFd.js";
import { SearchField as bt } from "./search-field.js";
import { TextMorph as vt } from "./text-morph.js";
import { c as Dt } from "./chunks/keyboard-CWo-RCLL.js";
import { createPortal as It } from "react-dom";
import { Badge as Et } from "./badge.js";
const Ht = "_avatar_1h7k5_1", Ft = "_img_1h7k5_11", Bt = "_initials_1h7k5_23", Pt = "_status_1h7k5_32", jt = "_md_1h7k5_45", Rt = "_online_1h7k5_51", qt = "_away_1h7k5_55", Te = {
  avatar: Ht,
  img: Ft,
  initials: Bt,
  status: Pt,
  md: jt,
  online: Rt,
  away: qt
}, Vt = (t) => t.split(/\s+/).filter(Boolean).slice(0, 2).map((a) => [...a][0].toUpperCase()).join("");
function Ce({ person: t, size: a = 28, presence: o, label: i, className: d }) {
  const { name: c, avatar: h } = t, w = i ?? (o === "online" ? `${c}, online` : o === "away" ? `${c}, offline` : c);
  return /* @__PURE__ */ r(
    "span",
    {
      className: `${Te.avatar}${a >= 32 ? ` ${Te.md}` : ""}${d ? ` ${d}` : ""}`,
      style: { width: a, height: a },
      role: "img",
      "aria-label": w,
      children: [
        h ? /* @__PURE__ */ e("img", { className: Te.img, src: h, alt: "", draggable: !1 }) : /* @__PURE__ */ e("span", { className: Te.initials, "aria-hidden": "true", children: Vt(c) }),
        o && /* @__PURE__ */ e("i", { className: `${Te.status} ${Te[o]}`, "aria-hidden": "true" })
      ]
    }
  );
}
const Wt = {
  house: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }),
    /* @__PURE__ */ e("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })
  ] }),
  inbox: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }),
    /* @__PURE__ */ e("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" })
  ] }),
  folder: /* @__PURE__ */ e("path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }),
  "chevron-right": /* @__PURE__ */ e("path", { d: "m9 18 6-6-6-6" }),
  route: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "6", cy: "19", r: "3" }),
    /* @__PURE__ */ e("path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" })
  ] }),
  "flask-conical": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" }),
    /* @__PURE__ */ e("path", { d: "M6.453 15h11.094" }),
    /* @__PURE__ */ e("path", { d: "M8.5 2h7" })
  ] }),
  "file-text": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  "message-square-text": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
    /* @__PURE__ */ e("path", { d: "M7 11h10" }),
    /* @__PURE__ */ e("path", { d: "M7 15h6" }),
    /* @__PURE__ */ e("path", { d: "M7 7h8" })
  ] }),
  settings: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  frame: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "6", y2: "6" }),
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "18", y2: "18" }),
    /* @__PURE__ */ e("line", { x1: "6", x2: "6", y1: "2", y2: "22" }),
    /* @__PURE__ */ e("line", { x1: "18", x2: "18", y1: "2", y2: "22" })
  ] }),
  map: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" }),
    /* @__PURE__ */ e("path", { d: "M15 5.764v15" }),
    /* @__PURE__ */ e("path", { d: "M9 3.236v15" })
  ] }),
  "layout-grid": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" })
  ] }),
  "chevrons-up-down": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "m7 15 5 5 5-5" }),
    /* @__PURE__ */ e("path", { d: "m7 9 5-5 5 5" })
  ] }),
  search: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  plus: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M5 12h14" }),
    /* @__PURE__ */ e("path", { d: "M12 5v14" })
  ] }),
  check: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }),
  "square-pen": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
    /* @__PURE__ */ e("path", { d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" })
  ] }),
  star: /* @__PURE__ */ e("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }),
  "clock-3": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 6v6h4" })
  ] }),
  send: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }),
    /* @__PURE__ */ e("path", { d: "m21.854 2.147-10.94 10.939" })
  ] }),
  archive: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
    /* @__PURE__ */ e("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
    /* @__PURE__ */ e("path", { d: "M10 12h4" })
  ] }),
  tag: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }),
    /* @__PURE__ */ e("circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" })
  ] }),
  ellipsis: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "19", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "5", cy: "12", r: "1" })
  ] }),
  "folder-input": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" }),
    /* @__PURE__ */ e("path", { d: "M2 13h10" }),
    /* @__PURE__ */ e("path", { d: "m9 16 3-3-3-3" })
  ] }),
  mail: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  "shield-alert": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
    /* @__PURE__ */ e("path", { d: "M12 8v4" }),
    /* @__PURE__ */ e("path", { d: "M12 16h.01" })
  ] }),
  trash: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M10 11v6" }),
    /* @__PURE__ */ e("path", { d: "M14 11v6" }),
    /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
    /* @__PURE__ */ e("path", { d: "M3 6h18" }),
    /* @__PURE__ */ e("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
  ] }),
  "undo-2": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M9 14 4 9l5-5" }),
    /* @__PURE__ */ e("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
  ] }),
  "chevron-down": /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }),
  "chevron-left": /* @__PURE__ */ e("path", { d: "m15 18-6-6 6-6" }),
  menu: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M4 5h16" }),
    /* @__PURE__ */ e("path", { d: "M4 12h16" }),
    /* @__PURE__ */ e("path", { d: "M4 19h16" })
  ] }),
  rocket: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" }),
    /* @__PURE__ */ e("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" }),
    /* @__PURE__ */ e("path", { d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" }),
    /* @__PURE__ */ e("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" })
  ] }),
  boxes: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" }),
    /* @__PURE__ */ e("path", { d: "m7 16.5-4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "m7 16.5 5-3" }),
    /* @__PURE__ */ e("path", { d: "M7 16.5v5.17" }),
    /* @__PURE__ */ e("path", { d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" }),
    /* @__PURE__ */ e("path", { d: "m17 16.5-5-3" }),
    /* @__PURE__ */ e("path", { d: "m17 16.5 4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "M17 16.5v5.17" }),
    /* @__PURE__ */ e("path", { d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" }),
    /* @__PURE__ */ e("path", { d: "M12 8 7.26 5.15" }),
    /* @__PURE__ */ e("path", { d: "m12 8 4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "M12 13.5V8" })
  ] }),
  "credit-card": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
    /* @__PURE__ */ e("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
    /* @__PURE__ */ e("path", { d: "M6 14h2" })
  ] }),
  webhook: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" }),
    /* @__PURE__ */ e("path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" }),
    /* @__PURE__ */ e("path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" })
  ] }),
  code: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "m16 18 6-6-6-6" }),
    /* @__PURE__ */ e("path", { d: "m8 6-6 6 6 6" })
  ] }),
  "table-of-contents": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M16 5H3" }),
    /* @__PURE__ */ e("path", { d: "M16 12H3" }),
    /* @__PURE__ */ e("path", { d: "M16 19H3" }),
    /* @__PURE__ */ e("path", { d: "M21 5h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 12h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 19h.01" })
  ] }),
  copy: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ e("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  "file-code-corner": /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "m5 16-3 3 3 3" }),
    /* @__PURE__ */ e("path", { d: "m9 22 3-3-3-3" })
  ] }),
  info: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 16v-4" }),
    /* @__PURE__ */ e("path", { d: "M12 8h.01" })
  ] }),
  x: /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] })
};
function R({ name: t, size: a = 16, strokeWidth: o = 1.75, className: i }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: i,
      width: a,
      height: a,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: o,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: Wt[t]
    }
  );
}
function Ae({ folded: t, className: a }) {
  return /* @__PURE__ */ r("svg", { className: a, width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("rect", { x: "2.75", y: "3.75", width: "14.5", height: "12.5", rx: "3.5" }),
    /* @__PURE__ */ e(
      "path",
      {
        d: "M8.25 4.25v11.5",
        style: {
          transform: t ? "translateX(-2.5px)" : "none",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
          transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
        }
      }
    )
  ] });
}
const Kt = "_swap_1inct_1", Gt = "_ghost_1inct_11", Xe = {
  swap: Kt,
  ghost: Gt
}, Pe = "cubic-bezier(0.22, 1, 0.36, 1)", yt = [
  { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
  { opacity: 1, filter: "blur(0px)", transform: "none" }
], Nt = [
  { opacity: 1, filter: "blur(0px)", transform: "none" },
  { opacity: 0, filter: "blur(2px)", transform: "translateY(-6px)" }
];
function Yt(t, a = 35) {
  if (!t) return;
  t.querySelectorAll("[data-swap-item]").forEach((i, d) => {
    const c = Number(i.dataset.swapItem) || 0;
    i.animate(yt, { duration: 320, delay: (c || d) * a, easing: Pe, fill: "backwards" });
  });
}
function We({ swapKey: t, reduced: a, className: o, children: i }) {
  return /* @__PURE__ */ e(
    Lt,
    {
      as: "div",
      swapKey: t,
      reduced: a,
      className: o ? `${Xe.swap} ${o}` : Xe.swap,
      order: "enter-first",
      onEnter: (d) => Yt(d),
      onExit: (d) => {
        d.animate(Nt, { duration: 260, easing: Pe, fill: "forwards" });
      },
      children: i
    }
  );
}
function ge({ text: t, reduced: a, className: o }) {
  const i = A(null), d = zt(() => ({ get current() {
    return i.current?.parentElement ?? null;
  } }), []);
  return At(d, t, a, {
    enter: (c) => c.animate(yt, { duration: 320, easing: Pe, fill: "backwards" }),
    exit: (c) => c.animate(Nt, { duration: 240, easing: Pe, fill: "forwards" }).finished,
    ghostClassName: Xe.ghost
  }), /* @__PURE__ */ e("span", { ref: i, "data-swap": "", className: o, children: t }, t);
}
const Ut = "_fold_1i860_2", Xt = {
  fold: Ut
};
function Je({ open: t, reduced: a, id: o, onClosed: i, children: d }) {
  const c = A(null), [h, w] = E(t);
  !t && h && w(!1);
  const l = A(i);
  l.current = i;
  const u = () => t ? w(!0) : l.current?.();
  W(() => {
    const v = c.current;
    v && (a || !parseFloat(getComputedStyle(v).transitionDuration)) && u();
  }, [t, a]);
  const k = (v) => {
    v.target === v.currentTarget && v.propertyName === "grid-template-rows" && u();
  };
  return /* @__PURE__ */ e("div", { ref: c, id: o, className: Xt.fold, "data-open": t || void 0, "data-shown": h || void 0, inert: !t || void 0, onTransitionEnd: k, children: d });
}
function Zt(t) {
  const a = t;
  return !a || !a.closest ? !1 : a.isContentEditable || a.closest("input, textarea, select") ? !0 : !!a.closest('[role="menu"], [role="menubar"], [role="listbox"], [role="dialog"]');
}
function Ke(t, a, o = !0) {
  const i = A(a);
  i.current = a, xe(() => {
    if (!o) return;
    const d = (c) => {
      if (c.defaultPrevented || De(c) || !Ot(c, "[") || Zt(c.target)) return;
      const h = [...document.querySelectorAll("[data-fold-shortcut]")];
      (h.find((l) => l.contains(document.activeElement)) ?? h[0]) === t.current && (c.preventDefault(), i.current());
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [t, o]);
}
const Ge = 17.5, Qt = "_shell_1nu88_1", Jt = "_srOnly_1nu88_50", en = "_slot_1nu88_64", tn = "_sidebar_1nu88_70", nn = "_brand_1nu88_88", an = "_profile_1nu88_89", rn = "_sheetHead_1nu88_90", sn = "_mark_1nu88_105", on = "_stack_1nu88_129", cn = "_nav_1nu88_154", ln = "_list_1nu88_164 _list_1ba00_96", dn = "_footerList_1nu88_168", un = "_heading_1nu88_174", hn = "_headingText_1nu88_181 _groupLabel_1ba00_103", pn = "_divider_1nu88_192", mn = "_item_1nu88_204 _row_1ba00_3", _n = "_highlight_1nu88_208 _current_1ba00_51", fn = "_icon_1nu88_212 _icon_1ba00_61", gn = "_label_1nu88_216 _label_1ba00_81", bn = "_count_1nu88_223 _count_1ba00_88", vn = "_dot_1nu88_229", yn = "_chevron_1nu88_246", Nn = "_children_1nu88_263", wn = "_nested_1nu88_289", $n = "_main_1nu88_324", xn = "_topbar_1nu88_334", kn = "_iconButton_1nu88_344", Sn = "_menuButton_1nu88_364", Tn = "_crumbs_1nu88_368", Mn = "_crumbRoot_1nu88_380", Cn = "_crumbParent_1nu88_381", zn = "_crumbCurrent_1nu88_382", Ln = "_crumbSwap_1nu88_414", An = "_team_1nu88_425", On = "_group_1nu88_430", Dn = "_lift_1nu88_436", In = "_groupAvatar_1nu88_443", En = "_overflow_1nu88_449", Hn = "_tip_1nu88_464", Fn = "_content_1nu88_502", Bn = "_railToggle_1nu88_516", Pn = "_scrim_1nu88_528", jn = "_sheet_1nu88_90", Rn = "_close_1nu88_560", M = {
  shell: Qt,
  srOnly: Jt,
  slot: en,
  sidebar: tn,
  brand: nn,
  profile: an,
  sheetHead: rn,
  mark: sn,
  stack: on,
  nav: cn,
  list: ln,
  footerList: dn,
  heading: un,
  headingText: hn,
  divider: pn,
  item: mn,
  highlight: _n,
  icon: fn,
  label: gn,
  count: bn,
  dot: vn,
  chevron: yn,
  children: Nn,
  nested: wn,
  main: $n,
  topbar: xn,
  iconButton: kn,
  menuButton: Sn,
  crumbs: Tn,
  crumbRoot: Mn,
  crumbParent: Cn,
  crumbCurrent: zn,
  crumbSwap: Ln,
  team: An,
  group: On,
  lift: Dn,
  groupAvatar: In,
  overflow: En,
  tip: Hn,
  content: Fn,
  railToggle: Bn,
  scrim: Pn,
  sheet: jn,
  close: Rn
}, Ee = 240, qn = 64, nt = 760, at = 480, wt = (t) => "items" in t;
function Vn(t, a, o) {
  for (const d of t)
    for (const c of d.entries)
      if (wt(c)) {
        const h = c.items.find((w) => w.id === o);
        if (h) return { item: h, parent: c.label };
      } else if (c.id === o) return { item: c, parent: d.heading ?? null };
  const i = a.find((d) => d.id === o);
  return i ? { item: i, parent: null } : null;
}
function ui({
  brand: t,
  user: a,
  sections: o,
  footer: i = [],
  activeId: d,
  defaultActiveId: c,
  onActiveIdChange: h,
  people: w = [],
  morePeople: l = 0,
  children: u,
  className: k
}) {
  const v = Ve(), S = Oe(), [N, I] = $e(d, c), [y, x] = E(!1), [p, O] = E(!1), [j, $] = E({}), [s, T] = E(!1), [F, C] = E(""), H = A(null), K = A(null), te = A(null), X = A(null), Z = A(null), se = Vn(o, i, N), ce = y && !p, ne = A(null);
  if (!ne.current) {
    const D = new Re(Ee, { omega: Ge, eps: 0.05 }), P = new qe((G) => (D.step(G), Q(D.x), !D.resting));
    ne.current = { spring: D, ticker: P };
  }
  function Q(D) {
    const P = `${Math.round(D * 1e3) / 1e3}px`;
    K.current && (K.current.style.width = P), te.current && (te.current.style.width = P);
  }
  W(() => {
    const { spring: D, ticker: P } = ne.current;
    if (D.target = y ? qn : Ee, v || !H.current?.dataset.ready) {
      P.stop(), D.snap(), Q(D.x);
      return;
    }
    P.kick();
  }, [y, v]), W(() => () => ne.current?.ticker.stop(), []), W(() => {
    const D = H.current;
    if (!D) return;
    let P = D.offsetWidth >= nt;
    x(!P), O(D.offsetWidth < at);
    const G = new ResizeObserver(() => {
      const ae = D.offsetWidth, ee = ae >= nt;
      ee !== P && x(!ee), P = ee, O(ae < at);
    });
    return G.observe(D), requestAnimationFrame(() => D.dataset.ready = "1"), () => G.disconnect();
  }, []), xe(() => {
    p || T(!1);
  }, [p]);
  const B = Le((D) => {
    x(D), C(D ? "Sidebar collapsed" : "Sidebar expanded");
  }, []), re = Le(() => {
    p ? T((D) => !D) : B(!y);
  }, [p, y, B]);
  Ke(H, re, !(p && s));
  const he = (D) => {
    const P = H.current?.querySelector(`[data-highlight="${s ? "sheet" : "side"}"]`);
    Z.current = P?.getBoundingClientRect() ?? null, I(D.id), h?.(D.id, D), C(`${D.label} opened`), s && T(!1);
  };
  W(() => {
    const D = Z.current;
    Z.current = null;
    const P = H.current?.querySelector('[data-highlight="side"]');
    if (!D || !P || v || ce) return;
    const G = P.getBoundingClientRect();
    G.width && P.animate(
      [
        { transform: `translate(${D.left - G.left}px, ${D.top - G.top}px)`, width: `${D.width}px`, height: `${D.height}px` },
        { transform: "none", width: `${G.width}px`, height: `${G.height}px` }
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }, [N, v, ce]);
  const J = (D) => /* @__PURE__ */ e(
    Wn,
    {
      where: D,
      ids: S,
      label: t.name,
      sections: o,
      footer: i,
      activeId: N,
      rail: D === "side" && ce,
      shut: j,
      reduced: v,
      onOpen: he,
      onToggleGroup: (P) => $((G) => ({ ...G, [P]: !G[P] }))
    }
  );
  return /* @__PURE__ */ r(
    "section",
    {
      ref: H,
      "data-fold-shortcut": "",
      className: `${M.shell}${k ? ` ${k}` : ""}`,
      "aria-label": t.name,
      "data-rail": ce || void 0,
      "data-narrow": p || void 0,
      children: [
        /* @__PURE__ */ e("div", { ref: K, className: M.slot, style: { width: Ee }, children: /* @__PURE__ */ r("div", { ref: te, className: M.sidebar, id: `${S}-sidebar`, style: { width: Ee }, children: [
          /* @__PURE__ */ e($t, { brand: t }),
          J("side"),
          /* @__PURE__ */ e(xt, { user: a })
        ] }) }),
        /* @__PURE__ */ r("div", { className: M.main, children: [
          /* @__PURE__ */ r("header", { className: M.topbar, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: `${M.iconButton} ${M.railToggle}`,
                "aria-label": y ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !y,
                "aria-controls": `${S}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: () => B(!y),
                children: /* @__PURE__ */ e(Ae, { folded: y })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                ref: X,
                type: "button",
                className: `${M.iconButton} ${M.menuButton}`,
                "aria-label": "Open navigation",
                "aria-haspopup": "dialog",
                "aria-expanded": s,
                "aria-keyshortcuts": "[",
                onClick: () => T(!0),
                children: /* @__PURE__ */ e(Ae, { folded: !1 })
              }
            ),
            /* @__PURE__ */ e(Gn, { root: t.name, parent: se?.parent ?? null, title: se?.item.label ?? "", reduced: v }),
            (w.length > 0 || l > 0) && /* @__PURE__ */ e("div", { className: M.team, children: /* @__PURE__ */ e(Yn, { people: w, extra: l, reduced: v }) })
          ] }),
          /* @__PURE__ */ e("div", { className: M.content, children: u })
        ] }),
        /* @__PURE__ */ e("p", { className: M.srOnly, role: "status", "aria-live": "polite", children: F }),
        p && /* @__PURE__ */ e(Un, { open: s, reduced: v, returnFocus: X, onClose: () => T(!1), ids: S, brand: t, user: a, children: J("sheet") })
      ]
    }
  );
}
function $t({ brand: t, onClose: a }) {
  return /* @__PURE__ */ r("div", { className: a ? M.sheetHead : M.brand, children: [
    /* @__PURE__ */ e("span", { className: M.mark, "data-logo": "", "aria-hidden": "true", children: t.logo ?? [...t.name][0] }),
    /* @__PURE__ */ r("span", { className: M.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.description && /* @__PURE__ */ e("span", { children: t.description })
    ] }),
    a && /* @__PURE__ */ e("button", { type: "button", className: `${M.iconButton} ${M.close}`, "aria-label": "Close navigation", onClick: a, children: /* @__PURE__ */ e(R, { name: "x", size: 18 }) })
  ] });
}
function xt({ user: t }) {
  return /* @__PURE__ */ r("div", { className: M.profile, children: [
    /* @__PURE__ */ e(Ce, { person: t, presence: "online" }),
    /* @__PURE__ */ r("span", { className: M.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.detail && /* @__PURE__ */ e("span", { children: t.detail })
    ] })
  ] });
}
function Wn({ where: t, ids: a, label: o, sections: i, footer: d, activeId: c, rail: h, shut: w, reduced: l, onOpen: u, onToggleGroup: k }) {
  const v = `${a}-${t}`, S = (N) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
    Ze,
    {
      label: N.label,
      icon: N.icon,
      count: N.count,
      current: c === N.id,
      rail: h,
      where: t,
      onClick: () => u(N)
    }
  ) }, N.id);
  return /* @__PURE__ */ r("nav", { className: M.nav, "aria-label": o, children: [
    i.map((N) => /* @__PURE__ */ r(
      "div",
      {
        role: N.heading ? "group" : void 0,
        "aria-labelledby": N.heading ? `${v}-${N.id}` : void 0,
        children: [
          N.heading && /* @__PURE__ */ r("div", { className: M.heading, children: [
            /* @__PURE__ */ e("span", { className: M.headingText, id: `${v}-${N.id}`, children: N.heading }),
            /* @__PURE__ */ e("span", { className: M.divider, "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ e("ul", { className: M.list, role: "list", children: N.entries.map(
            (I) => wt(I) ? /* @__PURE__ */ e(
              Kn,
              {
                group: I,
                listId: `${v}-${I.id}-list`,
                activeId: c,
                open: !w[I.id] && !h,
                rail: h,
                where: t,
                reduced: l,
                onOpen: u,
                onToggle: () => k(I.id)
              },
              I.id
            ) : S(I)
          ) })
        ]
      },
      N.id
    )),
    d.length > 0 && /* @__PURE__ */ e("ul", { className: `${M.list} ${M.footerList}`, role: "list", children: d.map(S) })
  ] });
}
function Kn({ group: t, listId: a, activeId: o, open: i, rail: d, where: c, reduced: h, onOpen: w, onToggle: l }) {
  const u = t.items.some((k) => k.id === o);
  return /* @__PURE__ */ r("li", { children: [
    /* @__PURE__ */ e(
      Ze,
      {
        label: t.label,
        icon: t.icon,
        rail: d,
        where: c,
        lit: u && !i,
        expanded: i,
        controls: a,
        onClick: l
      }
    ),
    /* @__PURE__ */ e(Je, { open: i, reduced: h, children: /* @__PURE__ */ e("ul", { className: M.children, id: a, role: "list", children: t.items.map((k) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Ze, { label: k.label, nested: !0, current: o === k.id, rail: d, where: c, onClick: () => w(k) }) }, k.id)) }) })
  ] });
}
function Ze({ label: t, icon: a, count: o, current: i, lit: d, nested: c, rail: h, where: w, expanded: l, controls: u, onClick: k }) {
  const v = i || d;
  return /* @__PURE__ */ e(ue, { content: t, disabled: !h, side: "right", children: /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      className: c ? `${M.item} ${M.nested}` : M.item,
      "aria-current": i ? "page" : void 0,
      "data-current": d || void 0,
      "aria-expanded": l,
      "aria-controls": u,
      onClick: k,
      children: [
        v && /* @__PURE__ */ e("span", { className: M.highlight, "data-highlight": w }),
        a && /* @__PURE__ */ e("span", { className: M.icon, "aria-hidden": "true", children: a }),
        /* @__PURE__ */ r("span", { className: M.label, children: [
          t,
          o !== void 0 && /* @__PURE__ */ r("span", { className: M.srOnly, children: [
            ", ",
            o,
            " unread"
          ] })
        ] }),
        o !== void 0 && /* @__PURE__ */ r(L, { children: [
          /* @__PURE__ */ e("span", { className: M.count, "aria-hidden": "true", children: o }),
          /* @__PURE__ */ e("span", { className: M.dot, "aria-hidden": "true" })
        ] }),
        l !== void 0 && /* @__PURE__ */ e("span", { className: M.chevron, "aria-hidden": "true", children: /* @__PURE__ */ e(R, { name: "chevron-right", size: 14 }) })
      ]
    }
  ) });
}
function Gn({ root: t, parent: a, title: o, reduced: i }) {
  const d = A(null), [c, h] = E(a);
  a && a !== c && h(a);
  const w = A(a), l = A(0), u = A(null);
  return W(() => {
    const k = d.current, v = w.current;
    if (w.current = a, v !== a)
      if (u.current?.cancel(), u.current = null, a) {
        if (k && !i) {
          const S = k.offsetWidth;
          u.current = k.animate([{ width: `${v ? l.current : 0}px`, opacity: v ? 1 : 0 }, { width: `${S}px`, opacity: 1 }], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        }
      } else if (!k || i) h(null);
      else {
        const S = k.animate([{ width: `${l.current}px`, opacity: 1 }, { width: "0px", opacity: 0 }], { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
        S.onfinish = () => {
          w.current || h(null);
        }, u.current = S;
      }
    a && k && (l.current = k.scrollWidth);
  }, [a, i]), /* @__PURE__ */ e("nav", { className: M.crumbs, "aria-label": "Breadcrumb", children: /* @__PURE__ */ r("ol", { children: [
    /* @__PURE__ */ e("li", { className: M.crumbRoot, children: t }),
    c && /* @__PURE__ */ e("li", { ref: d, className: M.crumbParent, "aria-hidden": a ? void 0 : !0, children: /* @__PURE__ */ e("span", { className: M.crumbSwap, children: /* @__PURE__ */ e(ge, { text: c, reduced: i }) }) }),
    /* @__PURE__ */ e("li", { className: M.crumbCurrent, "aria-current": "page", children: /* @__PURE__ */ e("span", { className: M.crumbSwap, children: /* @__PURE__ */ e(ge, { text: o, reduced: i }) }) })
  ] }) });
}
function Yn({ people: t, extra: a, reduced: o }) {
  const i = A(!1);
  xe(() => {
    i.current = !0;
  }, []);
  const d = (c) => {
    !c || c.dataset.shown || (c.dataset.shown = "1", !(!i.current || o) && c.animate(
      [
        { opacity: 0, transform: "scale(0.6)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ));
  };
  return /* @__PURE__ */ r("div", { className: M.group, role: "group", "aria-label": "People on this page", children: [
    t.map((c) => /* @__PURE__ */ r("span", { className: M.lift, ref: d, children: [
      /* @__PURE__ */ e(Ce, { person: c, className: M.groupAvatar }),
      /* @__PURE__ */ e("span", { className: M.tip, "aria-hidden": "true", children: c.name })
    ] }, c.name)),
    a > 0 && /* @__PURE__ */ e("span", { ref: d, className: `${M.lift} ${M.overflow}`, role: "img", "aria-label": `${a} more people on this page`, children: /* @__PURE__ */ r("span", { "aria-hidden": "true", children: [
      "+",
      a
    ] }) }, `more-${a}`)
  ] });
}
function Un({ open: t, reduced: a, ids: o, brand: i, user: d, returnFocus: c, onClose: h, children: w }) {
  const l = A(null), [u, k] = E(t);
  t && !u && k(!0);
  const v = A(null);
  if (W(() => {
    const y = l.current;
    if (!y) return;
    if (t) {
      a || y.animate([{ transform: "translateX(-100%)" }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), (y.querySelector('[aria-current="page"]') ?? y).focus();
      return;
    }
    const x = () => {
      k(!1), c.current?.focus();
    };
    if (a) return x();
    const p = getComputedStyle(y).transform, O = y.animate([{ transform: p === "none" ? "none" : p }, { transform: "translateX(-100%)" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    O.onfinish = x;
  }, [t, u, a, c]), xe(() => {
    if (!t) return;
    const y = (x) => {
      if (x.key === "Escape" && (x.preventDefault(), h()), x.key === "Tab" && l.current) {
        const p = [...l.current.querySelectorAll("button:not([disabled])")].filter(($) => $.offsetParent), O = p[0], j = p[p.length - 1];
        x.shiftKey && document.activeElement === O ? (x.preventDefault(), j?.focus()) : !x.shiftKey && document.activeElement === j && (x.preventDefault(), O?.focus());
      }
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [t, h]), !u) return null;
  const S = (y) => {
    y.button !== 0 || y.target.closest("button") || (v.current = { x: y.clientX, dx: 0, t: performance.now() }, y.currentTarget.setPointerCapture(y.pointerId));
  }, N = (y) => {
    const x = v.current;
    x && (x.dx = Math.min(0, y.clientX - x.x), y.currentTarget.style.transform = x.dx ? `translateX(${x.dx}px)` : "none");
  }, I = (y) => {
    const x = v.current;
    if (v.current = null, !x) return;
    const p = -x.dx / Math.max(1, performance.now() - x.t);
    if (-x.dx > y.currentTarget.offsetWidth / 3 || p > 0.6) h();
    else {
      const O = y.currentTarget;
      O.animate([{ transform: O.style.transform || "none" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), O.style.transform = "none";
    }
  };
  return /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ e("div", { className: M.scrim, "aria-hidden": "true", "data-open": t || void 0, onClick: h }),
    /* @__PURE__ */ r(
      "div",
      {
        ref: l,
        className: M.sheet,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${o}-sheet-title`,
        tabIndex: -1,
        onPointerDown: S,
        onPointerMove: N,
        onPointerUp: I,
        onPointerCancel: I,
        children: [
          /* @__PURE__ */ e("h2", { className: M.srOnly, id: `${o}-sheet-title`, children: "Navigation" }),
          /* @__PURE__ */ e($t, { brand: i, onClose: h }),
          w,
          /* @__PURE__ */ e(xt, { user: d })
        ]
      }
    )
  ] });
}
const Xn = "_sidebar_bp8su_1", Zn = "_srOnly_bp8su_63", Qn = "_switcherText_bp8su_76", Jn = "_searchClip_bp8su_77", ea = "_sectionText_bp8su_78 _groupLabel_1ba00_103", ta = "_name_bp8su_79 _label_1ba00_81", na = "_trail_bp8su_80", aa = "_composerField_bp8su_81", ra = "_composerNote_bp8su_82", sa = "_storage_bp8su_83", oa = "_userText_bp8su_84", ia = "_userHint_bp8su_85", ca = "_chevron_bp8su_86", la = "_header_bp8su_102", da = "_switcher_bp8su_76", ua = "_markSwap_bp8su_132", ha = "_mark_bp8su_132", pa = "_markFace_bp8su_145", ma = "_markSmall_bp8su_168", _a = "_workspaceName_bp8su_178", fa = "_workspaceMeta_bp8su_184", ga = "_searchRow_bp8su_203", ba = "_toggle_bp8su_212", va = "_scroll_bp8su_235", ya = "_stack_bp8su_244", Na = "_panel_bp8su_245", wa = "_section_bp8su_78", $a = "_footer_bp8su_248", xa = "_sectionTitle_bp8su_263", ka = "_divider_bp8su_278", Sa = "_list_bp8su_302 _list_1ba00_96", Ta = "_item_bp8su_307", Ma = "_row_bp8su_317 _row_1ba00_3", Ca = "_highlight_bp8su_328 _current_1ba00_51", za = "_lead_bp8su_332 _icon_1ba00_61", La = "_match_bp8su_348", Aa = "_unread_bp8su_359", Oa = "_railDot_bp8su_369", Da = "_dot_bp8su_394", Ia = "_composerWrap_bp8su_434", Ea = "_composer_bp8su_81", Ha = "_plus_bp8su_469", Fa = "_composerLabel_bp8su_484", Ba = "_composerInput_bp8su_490", Pa = "_composerTrigger_bp8su_514", ja = "_empty_bp8su_528", Ra = "_showAll_bp8su_543", qa = "_storageFold_bp8su_557", Va = "_storageHead_bp8su_575", Wa = "_storageLabel_bp8su_582", Ka = "_percent_bp8su_594", Ga = "_track_bp8su_601", Ya = "_fill_bp8su_609", Ua = "_storageDetail_bp8su_624", Xa = "_user_bp8su_84", Za = "_userName_bp8su_655", Qa = "_userStatus_bp8su_663", b = {
  sidebar: Xn,
  srOnly: Zn,
  switcherText: Qn,
  searchClip: Jn,
  sectionText: ea,
  name: ta,
  trail: na,
  composerField: aa,
  composerNote: ra,
  storage: sa,
  userText: oa,
  userHint: ia,
  chevron: ca,
  header: la,
  switcher: da,
  markSwap: ua,
  mark: ha,
  markFace: pa,
  markSmall: ma,
  workspaceName: _a,
  workspaceMeta: fa,
  searchRow: ga,
  toggle: ba,
  scroll: va,
  stack: ya,
  panel: Na,
  section: wa,
  footer: $a,
  sectionTitle: xa,
  divider: ka,
  list: Sa,
  item: Ta,
  row: Ma,
  highlight: Ca,
  lead: za,
  match: La,
  unread: Aa,
  railDot: Oa,
  dot: Da,
  composerWrap: Ia,
  composer: Ea,
  plus: Ha,
  composerLabel: Fa,
  composerInput: Ba,
  composerTrigger: Pa,
  empty: ja,
  showAll: Ra,
  storageFold: qa,
  storageHead: Va,
  storageLabel: Wa,
  percent: Ka,
  track: Ga,
  fill: Ya,
  storageDetail: Ua,
  user: Xa,
  userName: Za,
  userStatus: Qa
}, rt = 32, st = "cubic-bezier(0.22, 1, 0.36, 1)", ot = ["blue", "green", "violet", "amber", "coral", "slate"], Ja = 0.9, He = (t, a) => t.toLowerCase().includes(a.toLowerCase());
function hi({
  workspaces: t,
  user: a,
  workspaceId: o,
  defaultWorkspaceId: i,
  onWorkspaceIdChange: d,
  activeId: c,
  defaultActiveId: h,
  onActiveIdChange: w,
  presence: l,
  defaultPresence: u = "active",
  onPresenceChange: k,
  onFavoritesReorder: v,
  onProjectCreate: S,
  className: N,
  defaultCollapsed: I = !1,
  onCollapsedChange: y
}) {
  const x = Ve(), p = Oe(), [O, j] = $e(o, i ?? t[0]?.id), [$, s] = $e(c, h), [T, F] = $e(l, u), [C, H] = E(I), [K, te] = E(""), [X, Z] = E(""), [se, ce] = E(!1), ne = A(null), Q = A(null), B = t.find((g) => g.id === O) ?? t[0], re = T === "away", he = K.trim() !== "", J = A(null);
  if (!J.current) {
    const g = new Re(I ? 0 : 1, { omega: Ge, eps: 5e-4 }), q = new qe((U) => (g.step(U), ne.current?.style.setProperty("--open", String(Math.round(g.x * 1e4) / 1e4)), !g.resting));
    J.current = { spring: g, ticker: q };
  }
  W(() => {
    const { spring: g, ticker: q } = J.current;
    if (g.target = C ? 0 : 1, x || !ne.current?.dataset.ready) {
      q.stop(), g.snap(), ne.current?.style.setProperty("--open", String(g.x)), ne.current && (ne.current.dataset.ready = "1");
      return;
    }
    q.kick();
  }, [C, x]), W(() => () => J.current?.ticker.stop(), []);
  const D = Le(() => {
    const g = !C;
    H(g), Z(g ? "Sidebar collapsed" : "Sidebar expanded"), y?.(g);
  }, [C, y]);
  W(() => {
    const g = Q.current;
    if (!g || g.workspaceId !== B.id) return;
    const q = B.projects.find((U) => !g.known.has(U.id));
    q && (Q.current = null, ne.current?.querySelector(`[data-row-id="${CSS.escape(q.id)}"]`)?.focus(), Z(`Created ${q.name}`));
  }), Ke(ne, D);
  const P = (g) => {
    s(g.id), w?.(g.id, g, B);
  }, G = (g) => {
    g.id !== B.id && (j(g.id), d?.(g.id, g), te(""), Q.current = null, Z(`Switched to ${g.name}`));
  }, ae = (g) => {
    F(g), k?.(g), Z(`Status set to ${g}`);
  }, ee = he ? B.favorites.filter((g) => He(g.name, K)) : B.favorites, _e = he ? B.projects.filter((g) => He(g.name, K)) : B.projects, ie = ee.length + _e.length, V = !!v && !he, ve = !!S && !he, pe = (g) => {
    if (te(g), g.trim()) {
      const q = B.favorites.filter((U) => He(U.name, g)).length + B.projects.filter((U) => He(U.name, g)).length;
      Z(q ? `${q} result${q === 1 ? "" : "s"}` : `No results for ${g.trim()}`);
    } else K && Z("Showing all favorites and projects");
  }, ye = (g, q) => {
    const U = [...B.favorites], [ke] = U.splice(g, 1);
    U.splice(q, 0, ke), v?.(B.id, U), Z(`${ke.name} moved to position ${q + 1} of ${U.length}`);
  }, le = B.storage, Ne = le && le.total > 0 ? Math.min(1, Math.max(0, le.used / le.total)) : 0, fe = Math.round(Ne * 100), be = Ne >= Ja;
  return /* @__PURE__ */ r(
    "nav",
    {
      ref: ne,
      "data-fold-shortcut": "",
      id: `${p}-sidebar`,
      className: `${b.sidebar}${N ? ` ${N}` : ""}`,
      "aria-label": "Workspace",
      "data-rail": C || void 0,
      children: [
        /* @__PURE__ */ r("div", { className: b.header, "aria-hidden": se || void 0, children: [
          /* @__PURE__ */ e(ar, { workspaces: t, workspace: B, rail: C, reduced: x, onSelect: G, onOpenChange: ce }),
          /* @__PURE__ */ r("div", { className: b.searchRow, children: [
            /* @__PURE__ */ e("div", { className: b.searchClip, "data-rail-hidden": "", inert: C || void 0, children: /* @__PURE__ */ e(
              bt,
              {
                id: `${p}-search`,
                label: "Search favorites and projects",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search",
                ...ft("search"),
                value: K,
                onValueChange: pe,
                onKeyDown: (g) => {
                  De(g) || g.key === "Escape" && K && (g.preventDefault(), pe(""));
                }
              }
            ) }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: b.toggle,
                "aria-label": C ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !C,
                "aria-controls": `${p}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: D,
                children: /* @__PURE__ */ e(Ae, { folded: C })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: b.scroll, "aria-hidden": se || void 0, children: /* @__PURE__ */ e(We, { swapKey: B.id, reduced: x, className: b.stack, children: /* @__PURE__ */ e("div", { className: b.panel, "data-swap-item": "0", children: he && ie === 0 ? /* @__PURE__ */ r("div", { className: b.empty, children: [
          /* @__PURE__ */ r("p", { children: [
            "Nothing matches “",
            K.trim(),
            "”"
          ] }),
          /* @__PURE__ */ r("span", { children: [
            "Search looks at favorites and projects in ",
            B.name,
            "."
          ] }),
          /* @__PURE__ */ e(Me, { variant: "secondary", size: "sm", className: b.showAll, onClick: () => pe(""), children: "Show all projects" })
        ] }) : /* @__PURE__ */ r(L, { children: [
          ee.length > 0 && /* @__PURE__ */ r(it, { id: `${p}-${B.id}-favorites`, title: "Favorites", children: [
            V && /* @__PURE__ */ e("p", { className: b.srOnly, id: `${p}-hint`, children: "Drag, or press Alt with the up and down arrows, to reorder." }),
            /* @__PURE__ */ e(
              tr,
              {
                items: ee,
                current: $,
                hint: `${p}-hint`,
                query: K,
                rail: C,
                reorderable: V,
                reduced: x,
                onOpen: P,
                onMove: ye
              },
              B.id
            )
          ] }),
          (_e.length > 0 || ve) && /* @__PURE__ */ r(it, { id: `${p}-${B.id}-projects`, title: "Projects", children: [
            /* @__PURE__ */ e("ul", { className: b.list, children: _e.map((g) => /* @__PURE__ */ e("li", { className: b.item, children: /* @__PURE__ */ e(
              kt,
              {
                id: g.id,
                name: g.name,
                query: K,
                rail: C,
                current: $ === g.id,
                unread: g.unread,
                lead: /* @__PURE__ */ e("span", { className: b.dot, "data-tone": g.tone }),
                onClick: () => P(g)
              }
            ) }, g.id)) }),
            ve && /* @__PURE__ */ e(
              nr,
              {
                id: `${p}-${B.id}-composer`,
                tone: ot[B.projects.length % ot.length],
                taken: B.projects.map((g) => g.name),
                rail: C,
                reduced: x,
                onCreate: (g, q) => {
                  Q.current = { workspaceId: B.id, known: new Set(B.projects.map((U) => U.id)) }, S?.({ workspaceId: B.id, name: g, tone: q });
                }
              }
            )
          ] })
        ] }) }) }) }),
        /* @__PURE__ */ r("div", { className: b.footer, "aria-hidden": se || void 0, children: [
          le && /* @__PURE__ */ e("div", { className: b.storageFold, "data-rail-hidden": "", inert: C || void 0, children: /* @__PURE__ */ r("div", { className: b.storage, children: [
            /* @__PURE__ */ r("div", { className: b.storageHead, children: [
              /* @__PURE__ */ e("span", { className: b.storageLabel, "data-full": be || void 0, children: /* @__PURE__ */ e(ge, { text: be ? "Storage almost full" : "Storage", reduced: x }) }),
              /* @__PURE__ */ e("span", { className: b.percent, children: /* @__PURE__ */ e(Fe, { value: `${fe}%`, reduced: x }) })
            ] }),
            /* @__PURE__ */ e(
              "div",
              {
                className: b.track,
                role: "meter",
                "aria-label": "Storage used",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": fe,
                "aria-valuetext": `${fe}%, ${le.used} of ${le.total} GB`,
                children: /* @__PURE__ */ e("span", { className: b.fill, "data-full": be || void 0, style: { transform: `scaleX(${Ne})` } })
              }
            ),
            /* @__PURE__ */ e("span", { className: b.storageDetail, children: /* @__PURE__ */ e(ge, { text: `${le.used} GB of ${le.total} GB`, reduced: x }) })
          ] }) }),
          /* @__PURE__ */ e(ue, { content: `${a.name}, ${re ? "away" : "active"}`, disabled: !C, side: "right", children: /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: b.user,
              "aria-label": re ? `${a.name}, away. Set status to active` : `${a.name}, active. Set status to away`,
              onClick: () => ae(re ? "active" : "away"),
              children: [
                /* @__PURE__ */ e(Ce, { person: a, size: 36, presence: re ? "away" : "online" }),
                /* @__PURE__ */ r("span", { className: b.userText, children: [
                  /* @__PURE__ */ e("span", { className: b.userName, children: a.name }),
                  /* @__PURE__ */ e("span", { className: b.userStatus, children: /* @__PURE__ */ e(vt, { children: re ? "Away" : "Active" }) })
                ] }),
                /* @__PURE__ */ e("span", { className: b.userHint, children: /* @__PURE__ */ e(ge, { text: re ? "Set active" : "Set away", reduced: x }) })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ e("p", { className: b.srOnly, role: "status", "aria-live": "polite", children: X })
      ]
    }
  );
}
function it({ id: t, title: a, children: o }) {
  return /* @__PURE__ */ r("section", { className: b.section, "aria-labelledby": t, children: [
    /* @__PURE__ */ r("h2", { className: b.sectionTitle, id: t, children: [
      /* @__PURE__ */ e("span", { className: b.sectionText, children: a }),
      /* @__PURE__ */ e("span", { className: b.divider, "aria-hidden": "true" })
    ] }),
    o
  ] });
}
function er({ text: t, query: a }) {
  const o = a.trim(), i = o ? t.toLowerCase().indexOf(o.toLowerCase()) : -1;
  return i < 0 ? /* @__PURE__ */ e(L, { children: t }) : /* @__PURE__ */ r(L, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: b.match, children: t.slice(i, i + o.length) }),
    t.slice(i + o.length)
  ] });
}
function kt({ id: t, name: a, query: o, rail: i, current: d, unread: c, lead: h, describedBy: w, onClick: l, onKeyDown: u }) {
  return /* @__PURE__ */ e(ue, { content: a, disabled: !i, side: "right", children: /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      className: b.row,
      "data-row-id": t,
      "aria-current": d ? "page" : void 0,
      "aria-describedby": w,
      onClick: l,
      onKeyDown: u,
      children: [
        d && /* @__PURE__ */ e("span", { className: b.highlight, "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: b.lead, children: h }),
        /* @__PURE__ */ e("span", { className: b.name, "data-unread": c || void 0, children: /* @__PURE__ */ e(er, { text: a, query: o }) }),
        /* @__PURE__ */ e("span", { className: b.trail, children: c && /* @__PURE__ */ e("span", { className: b.unread, children: /* @__PURE__ */ e("span", { className: b.srOnly, children: ", new activity" }) }) }),
        /* @__PURE__ */ e("span", { className: b.railDot, "aria-hidden": "true", "data-on": c || void 0 })
      ]
    }
  ) });
}
function tr({ items: t, current: a, hint: o, query: i, rail: d, reorderable: c, reduced: h, onOpen: w, onMove: l }) {
  const u = A(null), k = A(/* @__PURE__ */ new Map()), v = A(null), S = A(null), [N, I] = E(null);
  W(() => {
    const $ = u.current;
    if (!$) return;
    for (const T of $.querySelectorAll(":scope > li")) {
      const F = T.dataset.id, C = k.current.get(F), H = T.offsetTop;
      k.current.set(F, H), !(C === void 0 || C === H || h || F === v.current?.id) && T.animate([{ transform: `translateY(${C - H}px)` }, { transform: "none" }], { duration: 300, easing: st });
    }
    const s = v.current;
    s?.moved && (s.el.style.transform = `translateY(${s.startY + s.pointer - s.el.offsetTop}px)`), S.current && ($.querySelector(`li[data-id="${CSS.escape(S.current)}"] button`)?.focus(), S.current = null);
  });
  const y = gt(), x = ($, s, T) => {
    !c || $.button !== 0 || !$.isPrimary || (v.current = { id: s, origin: $.clientY, pointer: 0, startY: $.currentTarget.offsetTop, index: T, moved: !1, el: $.currentTarget }, y($, {
      threshold: 4,
      onMove: ({ y: F }) => p(F),
      onEnd: (F, C) => {
        C && v.current && v.current.index !== T && l(v.current.index, T), O();
      }
    }));
  }, p = ($) => {
    const s = v.current;
    if (!s) return;
    const T = $ - s.origin;
    if (!s.moved && Math.abs(T) < 4) return;
    s.moved || (s.moved = !0, I(s.id));
    const F = (t.length - 1) * rt;
    s.pointer = Math.max(-s.startY - 6, Math.min(F - s.startY + 6, T));
    const C = Math.max(0, Math.min(t.length - 1, Math.round((s.startY + s.pointer) / rt)));
    C !== s.index ? (l(s.index, C), s.index = C) : s.el.style.transform = `translateY(${s.startY + s.pointer - s.el.offsetTop}px)`;
  }, O = () => {
    const $ = v.current;
    if (v.current = null, !$?.moved) return;
    I(null);
    const s = $.el.style.transform || "none";
    $.el.style.transform = "", h || $.el.animate([{ transform: s }, { transform: "none" }], { duration: 280, easing: st });
  }, j = ($, s, T) => {
    if (!c || !$.altKey || $.key !== "ArrowUp" && $.key !== "ArrowDown") return;
    $.preventDefault();
    const F = s + ($.key === "ArrowUp" ? -1 : 1);
    F < 0 || F >= t.length || (S.current = T, l(s, F));
  };
  return /* @__PURE__ */ e("ul", { ref: u, className: b.list, style: { overflowAnchor: "none" }, children: t.map(($, s) => /* @__PURE__ */ e(
    "li",
    {
      "data-id": $.id,
      className: b.item,
      "data-dragging": N === $.id || void 0,
      onPointerDown: (T) => x(T, $.id, s),
      children: /* @__PURE__ */ e(
        kt,
        {
          name: $.name,
          query: i,
          rail: d,
          current: a === $.id,
          describedBy: c ? o : void 0,
          lead: $.icon,
          onClick: () => w($),
          onKeyDown: (T) => j(T, s, $.id)
        }
      )
    },
    $.id
  )) });
}
function nr({ id: t, tone: a, taken: o, rail: i, reduced: d, onCreate: c }) {
  const [h, w] = E(!1), [l, u] = E(""), [k, v] = E(""), S = A(null), N = A(null), I = A(!1);
  W(() => {
    h ? S.current?.focus() : I.current && N.current?.focus(), I.current = !1;
  }, [h]);
  const y = (p) => {
    I.current = p, w(!1), u(""), v("");
  }, x = (p) => {
    p?.preventDefault();
    const O = l.trim();
    if (!O) return y(!0);
    if (o.some((j) => j.toLowerCase() === O.toLowerCase())) {
      v(`There is already a project named ${O}`);
      return;
    }
    y(!1), c(O, a);
  };
  return /* @__PURE__ */ e("div", { className: b.composerWrap, children: /* @__PURE__ */ r("form", { className: b.composer, "data-state": h ? "open" : "idle", onSubmit: x, children: [
    /* @__PURE__ */ e("span", { className: b.lead, "aria-hidden": "true", children: h ? /* @__PURE__ */ e("span", { className: b.dot, "data-tone": a, "data-hollow": "" }) : /* @__PURE__ */ e("span", { className: b.plus, children: /* @__PURE__ */ e(R, { name: "plus", size: 15 }) }) }),
    /* @__PURE__ */ e("span", { className: b.composerField, children: h ? /* @__PURE__ */ e(
      "input",
      {
        ref: S,
        className: b.composerInput,
        maxLength: 32,
        placeholder: "Project name",
        "aria-label": "Project name",
        "aria-describedby": `${t}-help`,
        "aria-invalid": k ? !0 : void 0,
        autoComplete: "off",
        enterKeyHint: "done",
        value: l,
        onChange: (p) => {
          u(p.target.value), v("");
        },
        onKeyDown: (p) => {
          De(p) || p.key === "Escape" && (p.preventDefault(), y(!0));
        },
        onBlur: () => {
          l.trim() && !k ? x() : l.trim() || y(!1);
        }
      }
    ) : /* @__PURE__ */ e("span", { className: b.composerLabel, "aria-hidden": "true", children: "New project" }) }),
    /* @__PURE__ */ e("span", { className: b.composerNote, "aria-hidden": "true", children: k ? "Name taken" : "" }),
    !h && /* @__PURE__ */ e(ue, { content: "New project", disabled: !i, side: "right", children: /* @__PURE__ */ e(
      "button",
      {
        ref: N,
        type: "button",
        className: b.composerTrigger,
        onClick: () => {
          d || S.current?.focus(), w(!0);
        },
        children: "New project"
      }
    ) }),
    /* @__PURE__ */ e("span", { className: b.srOnly, id: `${t}-help`, children: "Press Enter to create the project or Escape to cancel." }),
    /* @__PURE__ */ e("span", { className: b.srOnly, id: `${t}-error`, role: "alert", children: k })
  ] }) });
}
function ct({ logo: t, small: a }) {
  return /* @__PURE__ */ e("span", { className: `${b.mark}${a ? ` ${b.markSmall}` : ""}`, "aria-hidden": "true", children: "image" in t ? /* @__PURE__ */ e("span", { className: b.markFace, "data-photo": "", children: /* @__PURE__ */ e("img", { src: t.image, alt: "", draggable: !1 }) }) : /* @__PURE__ */ e("span", { className: b.markFace, "data-logo": "", style: { background: t.color }, children: t.icon }) });
}
function ar({ workspaces: t, workspace: a, rail: o, reduced: i, onSelect: d, onOpenChange: c }) {
  const [h, w] = E(!1);
  return /* @__PURE__ */ e(
    Qe,
    {
      open: h,
      onOpenChange: (l) => {
        w(l), c(l);
      },
      align: "start",
      trigger: /* @__PURE__ */ e(ue, { content: a.name, disabled: !o || h, side: "right", children: /* @__PURE__ */ r("button", { type: "button", className: b.switcher, "aria-label": `${a.name}, ${a.plan} plan. Switch workspace`, children: [
        /* @__PURE__ */ e(We, { swapKey: a.id, reduced: i, className: b.markSwap, children: /* @__PURE__ */ e("span", { "data-swap-item": "0", children: /* @__PURE__ */ e(ct, { logo: a.logo }) }) }),
        /* @__PURE__ */ r("span", { className: b.switcherText, children: [
          /* @__PURE__ */ e("span", { className: b.workspaceName, children: /* @__PURE__ */ e(vt, { children: a.name }) }),
          /* @__PURE__ */ e("span", { className: b.workspaceMeta, children: /* @__PURE__ */ e(ge, { text: `${a.plan} · ${a.members}`, reduced: i }) })
        ] }),
        /* @__PURE__ */ e(R, { name: "chevrons-up-down", className: b.chevron })
      ] }) }),
      items: [
        {
          type: "radio",
          label: "Switch workspace",
          value: a.id,
          onValueChange: (l) => d(t.find((u) => u.id === l)),
          options: t.map((l) => ({
            value: l.id,
            label: l.name,
            description: `${l.plan} plan · ${l.members}`,
            icon: /* @__PURE__ */ e(ct, { logo: l.logo, small: !0 })
          }))
        }
      ]
    }
  );
}
const rr = "_root_h2m5z_1", sr = "_ghost_h2m5z_17", or = "_srOnly_h2m5z_53", ir = "_shell_h2m5z_70", cr = "_sidebar_h2m5z_83", lr = "_composeText_h2m5z_108", dr = "_navLabel_h2m5z_109 _label_1ba00_81", ur = "_navTrail_h2m5z_110", hr = "_sectionTitle_h2m5z_111", pr = "_chevron_h2m5z_112", mr = "_accountText_h2m5z_113", _r = "_composeSlot_h2m5z_127", fr = "_compose_h2m5z_108", gr = "_composeInner_h2m5z_153", br = "_nav_h2m5z_109", vr = "_navList_h2m5z_172 _list_1ba00_96", yr = "_navItem_h2m5z_176 _row_1ba00_3", Nr = "_navActive_h2m5z_187 _current_1ba00_51", wr = "_navIcon_h2m5z_191 _icon_1ba00_61", $r = "_navCount_h2m5z_204 _count_1ba00_88", xr = "_navDot_h2m5z_215", kr = "_navDotFace_h2m5z_230", Sr = "_swatch_h2m5z_245", Tr = "_section_h2m5z_111", Mr = "_sectionRule_h2m5z_283", Cr = "_sectionToggle_h2m5z_293 _groupLabel_1ba00_103", zr = "_sectionIcon_h2m5z_313", Lr = "_account_h2m5z_113", Ar = "_pane_h2m5z_370", Or = "_paneHeader_h2m5z_378", Dr = "_paneTitle_h2m5z_389", Ir = "_paneToggle_h2m5z_396", Er = "_title_h2m5z_419", Hr = "_titleText_h2m5z_427", Fr = "_summary_h2m5z_432", Br = "_num_h2m5z_438", Pr = "_unreadClause_h2m5z_442", jr = "_viewport_h2m5z_448", Rr = "_list_h2m5z_455", qr = "_row_h2m5z_459", Vr = "_rowMain_h2m5z_475", Wr = "_dot_h2m5z_490", Kr = "_rowText_h2m5z_501", Gr = "_rowTop_h2m5z_507", Yr = "_sender_h2m5z_515", Ur = "_subject_h2m5z_521", Xr = "_rowLabels_h2m5z_525", Zr = "_meta_h2m5z_536", Qr = "_starMark_h2m5z_552", Jr = "_line_h2m5z_561", es = "_preview_h2m5z_568", ts = "_actions_h2m5z_573", ns = "_action_h2m5z_573", as = "_empty_h2m5z_652", rs = "_statusBar_h2m5z_668", ss = "_statusText_h2m5z_679", os = "_undo_h2m5z_693", is = "_composer_h2m5z_699", cs = "_composerForm_h2m5z_713", ls = "_composerHeader_h2m5z_718", ds = "_field_h2m5z_732", us = "_body_h2m5z_753", hs = "_composerFooter_h2m5z_781", f = {
  root: rr,
  ghost: sr,
  srOnly: or,
  shell: ir,
  sidebar: cr,
  composeText: lr,
  navLabel: dr,
  navTrail: ur,
  sectionTitle: hr,
  chevron: pr,
  accountText: mr,
  composeSlot: _r,
  compose: fr,
  composeInner: gr,
  nav: br,
  navList: vr,
  navItem: yr,
  navActive: Nr,
  navIcon: wr,
  navCount: $r,
  navDot: xr,
  navDotFace: kr,
  swatch: Sr,
  section: Tr,
  sectionRule: Mr,
  sectionToggle: Cr,
  sectionIcon: zr,
  account: Lr,
  pane: Ar,
  paneHeader: Or,
  paneTitle: Dr,
  paneToggle: Ir,
  title: Er,
  titleText: Hr,
  summary: Fr,
  num: Br,
  unreadClause: Pr,
  viewport: jr,
  list: Rr,
  row: qr,
  rowMain: Vr,
  dot: Wr,
  rowText: Kr,
  rowTop: Gr,
  sender: Yr,
  subject: Ur,
  rowLabels: Xr,
  meta: Zr,
  starMark: Qr,
  line: Jr,
  preview: es,
  actions: ts,
  action: ns,
  empty: as,
  statusBar: rs,
  statusText: ss,
  undo: os,
  composer: is,
  composerForm: cs,
  composerHeader: ls,
  field: ds,
  body: us,
  composerFooter: hs
}, je = "cubic-bezier(0.22, 1, 0.36, 1)", lt = "Drag a message onto a folder, or use Move to", dt = 720, ps = { trash: { title: "Trash is empty" } }, St = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: "unread" },
  { id: "starred", name: "Starred", icon: "star", count: "all" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3", count: "all" },
  { id: "sent", name: "Sent", icon: "send", count: null },
  { id: "drafts", name: "Drafts", icon: "file-text", count: "all" },
  { id: "archive", name: "Archive", icon: "archive", count: null }
], Tt = [
  { id: "all", name: "All mail", icon: "mail", count: null },
  { id: "spam", name: "Spam", icon: "shield-alert", count: "unread" },
  { id: "trash", name: "Trash", icon: "trash", count: null }
], Mt = (t, a) => t.some((o) => o.id === a);
function ut(t, a, o) {
  const i = a.folder !== "drafts" && a.folder !== "spam" && a.folder !== "trash";
  return t === "starred" ? i && !!a.starred : t === "all" ? i : Mt(o, t) ? i && a.labelId === t : a.folder === t;
}
const Ye = (t, a) => St.find((o) => o.id === t)?.name ?? Tt.find((o) => o.id === t)?.name ?? a.find((o) => o.id === t)?.name ?? t, ms = (t, a) => Object.fromEntries(Object.keys(a).map((o) => [o, t[o]])), me = (t) => `“${t.subject}”`, Be = ["archive", "spam", "trash"], _s = (t, a) => `${t} ${a}${t === 1 ? "" : "s"}`;
function pi({
  messages: t,
  labels: a,
  user: o,
  activeId: i,
  defaultActiveId: d = "inbox",
  onActiveIdChange: c,
  onMessageChange: h,
  onSend: w,
  onSaveDraft: l,
  emptyStates: u = ps,
  className: k,
  defaultCollapsed: v = !1,
  onCollapsedChange: S
}) {
  const N = Ve(), I = Oe(), [y, x] = $e(i, d), [p, O] = E(v), [j, $] = E(!1), [s, T] = E(!0), [F, C] = E(!1), [H, K] = E(lt), [te, X] = E(null), [Z, se] = E(!1), [ce, ne] = E(!1), [Q, B] = E(null), [re, he] = E(null), J = A(null), D = A(null), P = A(null), G = A(!1), ae = p || j;
  W(() => {
    if (P.current) {
      const n = J.current?.querySelector(`[data-message="${P.current}"]`);
      n && (n.focus(), P.current = null);
    }
    G.current && J.current?.querySelector("[data-compose]")?.focus(), G.current = !1;
  });
  const ee = A(null);
  if (!ee.current) {
    const n = new Re(v ? 0 : 1, { omega: Ge, eps: 5e-4 }), m = new qe((z) => (n.step(z), D.current?.style.setProperty(
      "--open",
      String(Math.round(n.x * 1e4) / 1e4)
    ), !n.resting));
    ee.current = { spring: n, ticker: m };
  }
  W(() => {
    const { spring: n, ticker: m } = ee.current;
    if (n.target = ae ? 0 : 1, N || !J.current?.dataset.ready) {
      m.stop(), n.snap(), D.current?.style.setProperty("--open", String(n.x));
      return;
    }
    m.kick();
  }, [ae, N]), W(() => () => ee.current?.ticker.stop(), []), W(() => {
    const n = J.current;
    if (!n) return;
    $(n.offsetWidth < dt);
    const m = new ResizeObserver(() => $(n.offsetWidth < dt));
    return m.observe(n), requestAnimationFrame(() => n.dataset.ready = "1"), () => m.disconnect();
  }, []);
  const _e = Le(() => {
    if (j) return;
    const n = !p;
    O(n), K(n ? "Sidebar collapsed" : "Sidebar expanded"), S?.(n);
  }, [p, j, S]);
  Ke(J, _e);
  const ie = (n, m) => {
    K(n), X(m ?? null);
  }, V = (n, m, z, Y = !1) => {
    h?.(n, m), ie(z, Y ? { id: n.id, old: ms(n, m) } : void 0);
  }, ve = (n) => V(n, { starred: !n.starred }, n.starred ? `Removed the star from ${me(n)}` : `Starred ${me(n)}`), pe = (n, m) => {
    n.folder !== m && (he((z) => ({ view: m, n: (z?.n ?? 0) + 1 })), V(
      n,
      { folder: m },
      m === "archive" ? `Archived ${me(n)}` : `Moved ${me(n)} to ${Ye(m, a)}`,
      !0
    ));
  }, ye = (n, m) => {
    he((z) => ({ view: m, n: (z?.n ?? 0) + 1 })), V(n, { labelId: m }, `Labeled ${me(n)} ${Ye(m, a)}`);
  }, le = (n) => pe(n, Be.includes(n.folder) ? "inbox" : "archive"), Ne = (n, m) => {
    m === "starred" ? n.starred || ve(n) : Mt(a, m) ? ye(n, m) : m !== "all" && pe(n, m);
  }, fe = (n) => {
    n.unread && V(n, { unread: !1 }, `Marked ${me(n)} as read`, !0);
  }, be = () => {
    const n = te && t.find((m) => m.id === te.id);
    !te || !n || (h?.(n, te.old), ie(`Restored ${me(n)}`), P.current = n.id);
  }, g = (n) => {
    x(n), c?.(n), P.current = null, ie(lt);
  }, q = t.filter((n) => ut(y, n, a)), U = q.filter((n) => n.unread).length, ke = (n, m) => {
    if (!m) return null;
    const z = t.filter((Y) => ut(n, Y, a));
    return m === "unread" ? z.filter((Y) => Y.unread).length : z.length;
  }, ze = gt(), Ie = (n, m) => {
    if (n.pointerType !== "mouse" || n.button !== 0 || !n.isPrimary) return;
    let z = null, Y = !1;
    ze(n, {
      threshold: 6,
      onMove: ({ x: oe, y: de }) => {
        Y = !0, z = document.elementFromPoint(oe, de)?.closest("[data-drop]")?.dataset.drop ?? null, B({ id: m.id, x: oe, y: de, over: z });
      },
      onEnd: (oe, de) => {
        Y && (B(null), de ? ie("Drag cancelled") : z && Ne(m, z));
      }
    });
  }, we = (n, m, z, Y) => {
    const oe = ke(n, Y);
    return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(ue, { content: m, disabled: !ae, side: "right", children: /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: f.navItem,
        "aria-current": y === n ? "page" : void 0,
        "data-drop": n,
        "data-over": Q?.over === n || void 0,
        onClick: () => g(n),
        children: [
          y === n && /* @__PURE__ */ e("span", { className: f.navActive }),
          /* @__PURE__ */ e(
            "span",
            {
              className: f.navIcon,
              "aria-hidden": "true",
              ref: (de) => {
                de && re?.view === n && !N && !de.dataset.pulsed && (de.dataset.pulsed = "1", de.animate(
                  [
                    { transform: "scale(1)" },
                    { transform: "scale(1.35)" },
                    { transform: "scale(1)" }
                  ],
                  { duration: 420, easing: je }
                ));
              },
              children: "icon" in z ? /* @__PURE__ */ e(R, { name: z.icon }) : /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": z.tone })
            },
            re?.view === n ? re.n : 0
          ),
          /* @__PURE__ */ e("span", { className: f.navLabel, children: m }),
          /* @__PURE__ */ e("span", { className: f.navTrail, children: oe ? /* @__PURE__ */ e(
            "span",
            {
              className: f.navCount,
              "data-strong": n === "inbox" && oe > 0 || void 0,
              "aria-hidden": "true",
              children: /* @__PURE__ */ e(Fe, { value: String(oe), reduced: N })
            }
          ) : null }),
          Y === "unread" && n === "inbox" && /* @__PURE__ */ e(
            "span",
            {
              className: f.navDot,
              "aria-hidden": "true",
              "data-on": (oe ?? 0) > 0 || void 0,
              children: /* @__PURE__ */ e("span", { className: f.navDotFace })
            }
          ),
          oe ? /* @__PURE__ */ r("span", { className: f.srOnly, children: [
            ", ",
            Y === "unread" ? `${oe} unread` : _s(oe, "message")
          ] }) : null
        ]
      }
    ) }) }, n);
  }, Se = Q && t.find((n) => n.id === Q.id);
  return /* @__PURE__ */ r("div", { ref: J, "data-fold-shortcut": "", className: k ? `${f.root} ${k}` : f.root, "data-dragging": Q ? "" : void 0, children: [
    /* @__PURE__ */ r("section", { className: f.shell, "aria-label": "Mail", children: [
      /* @__PURE__ */ r(
        "div",
        {
          ref: D,
          className: f.sidebar,
          id: `${I}-sidebar`,
          "data-rail": ae || void 0,
          "aria-hidden": ce || void 0,
          children: [
            /* @__PURE__ */ e("div", { className: f.composeSlot, children: /* @__PURE__ */ e(ue, { content: "Compose", disabled: !ae || Z, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.compose,
                "aria-haspopup": "dialog",
                "data-compose": "",
                style: { visibility: Z ? "hidden" : void 0 },
                onClick: () => se(!0),
                children: /* @__PURE__ */ r("span", { className: f.composeInner, children: [
                  /* @__PURE__ */ e(R, { name: "square-pen" }),
                  /* @__PURE__ */ e("span", { className: f.composeText, children: "Compose" })
                ] })
              }
            ) }) }),
            /* @__PURE__ */ r("nav", { className: f.nav, "aria-label": "Mailboxes", children: [
              /* @__PURE__ */ e("ul", { className: f.navList, children: St.map((n) => we(n.id, n.name, n, n.count)) }),
              /* @__PURE__ */ e(
                ht,
                {
                  id: `${I}-labels`,
                  title: "Labels",
                  icon: "tag",
                  open: s,
                  rail: ae,
                  reduced: N,
                  onToggle: () => T((n) => !n),
                  children: /* @__PURE__ */ e("ul", { className: f.navList, children: a.map((n) => we(n.id, n.name, n, "all")) })
                }
              ),
              /* @__PURE__ */ e(
                ht,
                {
                  id: `${I}-more`,
                  title: "More",
                  icon: "ellipsis",
                  open: F,
                  rail: ae,
                  reduced: N,
                  onToggle: () => C((n) => !n),
                  children: /* @__PURE__ */ e("ul", { className: f.navList, children: Tt.map((n) => we(n.id, n.name, n, n.count)) })
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { className: f.account, children: [
              /* @__PURE__ */ e(Ce, { person: o, presence: "online" }),
              /* @__PURE__ */ r("span", { className: f.accountText, children: [
                /* @__PURE__ */ e("span", { children: o.name }),
                o.detail && /* @__PURE__ */ e("span", { children: o.detail })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ r("div", { className: f.pane, children: [
        /* @__PURE__ */ r("header", { className: f.paneHeader, "aria-hidden": ce || void 0, children: [
          /* @__PURE__ */ r("div", { className: f.paneTitle, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.paneToggle,
                "aria-label": ae ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !ae,
                "aria-controls": `${I}-sidebar`,
                "aria-keyshortcuts": "[",
                disabled: j || void 0,
                onClick: _e,
                children: /* @__PURE__ */ e(Ae, { folded: ae })
              }
            ),
            /* @__PURE__ */ e("h2", { className: f.title, id: `${I}-title`, tabIndex: -1, children: /* @__PURE__ */ e(
              ge,
              {
                text: Ye(y, a),
                reduced: N,
                className: f.titleText
              }
            ) })
          ] }),
          /* @__PURE__ */ r("p", { className: f.summary, children: [
            /* @__PURE__ */ e("span", { className: f.num, children: /* @__PURE__ */ e(
              Fe,
              {
                value: String(q.length),
                reduced: N
              }
            ) }),
            " ",
            q.length === 1 ? "message" : "messages",
            U > 0 && /* @__PURE__ */ e("span", { className: f.unreadClause, children: /* @__PURE__ */ r("span", { children: [
              ",",
              " ",
              /* @__PURE__ */ e("span", { className: f.num, children: /* @__PURE__ */ e(
                Fe,
                {
                  value: String(U),
                  reduced: N
                }
              ) }),
              " ",
              "unread"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: f.viewport, "aria-hidden": ce || void 0, children: /* @__PURE__ */ e(We, { swapKey: y, reduced: N, children: /* @__PURE__ */ e("div", { className: f.page, "data-swap-item": "0", children: q.length === 0 && u[y] ? /* @__PURE__ */ r("div", { className: f.empty, children: [
          /* @__PURE__ */ e("p", { children: u[y].title }),
          u[y].body && /* @__PURE__ */ e("span", { children: u[y].body })
        ] }) : /* @__PURE__ */ e(
          fs,
          {
            messages: q,
            labels: a,
            labelledBy: `${I}-title`,
            draggingId: Q?.id,
            reduced: N,
            onRead: fe,
            onStar: ve,
            onQuick: le,
            onMove: pe,
            onLabel: ye,
            onDragStart: Ie,
            onMenuChange: ne
          }
        ) }) }) }),
        /* @__PURE__ */ r("div", { className: f.statusBar, children: [
          /* @__PURE__ */ e("p", { className: f.statusText, "aria-hidden": "true", children: /* @__PURE__ */ e(ge, { text: H, reduced: N }) }),
          /* @__PURE__ */ e("p", { className: f.srOnly, role: "status", "aria-live": "polite", children: H }),
          te && /* @__PURE__ */ r(
            Me,
            {
              variant: "ghost",
              size: "sm",
              className: f.undo,
              "aria-hidden": ce || void 0,
              onClick: be,
              children: [
                /* @__PURE__ */ e(R, { name: "undo-2" }),
                "Undo"
              ]
            }
          )
        ] })
      ] }),
      Z && /* @__PURE__ */ e(
        vs,
        {
          reduced: N,
          onClose: (n) => {
            se(!1), G.current = !0, n.kind === "sent" && (w?.(n.draft), ie(`Sent ${n.draft.subject ? `“${n.draft.subject}”` : "your message"}`)), n.kind === "draft" && (l?.(n.draft), ie("Draft saved")), n.kind === "discarded" && ie("Draft discarded");
          }
        }
      )
    ] }),
    Q && Se && It(
      /* @__PURE__ */ r(
        "div",
        {
          className: f.ghost,
          style: {
            transform: `translate(${Q.x + 12}px, ${Q.y + 10}px)`,
            colorScheme: J.current ? getComputedStyle(J.current).colorScheme : void 0
          },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e(R, { name: "mail" }),
            /* @__PURE__ */ e("span", { children: Se.subject })
          ]
        }
      ),
      document.body
    )
  ] });
}
function ht({
  id: t,
  title: a,
  icon: o,
  open: i,
  rail: d,
  reduced: c,
  onToggle: h,
  children: w
}) {
  const [l, u] = E(i);
  return i && !l && u(!0), /* @__PURE__ */ r("div", { className: f.section, children: [
    /* @__PURE__ */ e("span", { className: f.sectionRule, "aria-hidden": "true" }),
    /* @__PURE__ */ e(ue, { content: a, disabled: !d, side: "right", children: /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: f.sectionToggle,
        "aria-expanded": i,
        "aria-controls": t,
        onClick: h,
        children: [
          /* @__PURE__ */ e(R, { name: o, className: f.sectionIcon }),
          /* @__PURE__ */ e("span", { className: f.sectionTitle, children: a }),
          /* @__PURE__ */ e(R, { name: "chevron-right", size: 14, className: f.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e(Je, { id: t, open: i, reduced: c, onClosed: () => u(!1), children: /* @__PURE__ */ e("div", { children: l && w }) })
  ] });
}
function fs({
  messages: t,
  labels: a,
  labelledBy: o,
  draggingId: i,
  reduced: d,
  onRead: c,
  onStar: h,
  onQuick: w,
  onMove: l,
  onLabel: u,
  onDragStart: k,
  onMenuChange: v
}) {
  const [S, N] = E([]), I = A(t), y = A(null), x = A(null), p = (s, T) => s.some((F) => F.id === T);
  W(() => {
    const s = I.current;
    I.current = t;
    const T = s.filter((C) => !p(t, C.id));
    (T.length || S.some((C) => p(t, C.m.id))) && N((C) => [
      ...C.filter((H) => !p(t, H.m.id)),
      ...d ? [] : T.map((H) => ({ m: H, at: s.indexOf(H) }))
    ]);
    const F = x.current;
    F && !p(t, F.from) && (x.current = null, F.to && y.current?.querySelector(`[data-message="${F.to}"]`)?.focus());
  }, [t, S, d]);
  const O = [...t];
  for (const { m: s, at: T } of S)
    p(O, s.id) || O.splice(Math.min(T, O.length), 0, s);
  const j = (s, T) => {
    x.current = { from: s.id, to: (t[T + 1] ?? t[T - 1])?.id ?? null }, w(s);
  }, $ = (s, T, F) => {
    const C = s.key.toLowerCase();
    s.metaKey || s.ctrlKey || s.altKey || (C === "s" ? (s.preventDefault(), h(T)) : C === "e" && (s.preventDefault(), j(T, F)));
  };
  return /* @__PURE__ */ e("ul", { ref: y, className: f.list, "aria-labelledby": o, children: O.map((s) => {
    const T = !p(t, s.id), F = t.findIndex((H) => H.id === s.id), C = a.find((H) => H.id === s.labelId);
    return /* @__PURE__ */ r(
      "li",
      {
        className: f.row,
        "data-unread": s.unread || void 0,
        "data-dragging": i === s.id || void 0,
        inert: T || void 0,
        "aria-hidden": T || void 0,
        ref: (H) => {
          if (H) {
            if (!T) {
              H.dataset.leaving && (delete H.dataset.leaving, H.getAnimations().forEach((K) => K.cancel()));
              return;
            }
            H.dataset.leaving || (H.dataset.leaving = "1", H.animate(
              [
                { height: `${H.offsetHeight}px`, opacity: 1 },
                { height: "0px", opacity: 0 }
              ],
              { duration: 320, easing: je, fill: "forwards" }
            ).onfinish = () => N((K) => K.filter((te) => te.m.id !== s.id)));
          }
        },
        children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: f.rowMain,
              "data-message": s.id,
              "aria-keyshortcuts": "E S",
              onClick: () => c(s),
              onKeyDown: (H) => $(H, s, F),
              onPointerDown: (H) => k(H, s),
              children: [
                s.unread && /* @__PURE__ */ e("span", { className: f.dot }),
                /* @__PURE__ */ e(Ce, { person: s.from, size: 36 }),
                /* @__PURE__ */ r("span", { className: f.rowText, children: [
                  /* @__PURE__ */ r("span", { className: f.rowTop, children: [
                    /* @__PURE__ */ e("span", { className: f.sender, children: s.folder === "sent" ? `To ${s.from.name}` : s.from.name }),
                    /* @__PURE__ */ e("span", { className: f.rowLabels, "aria-hidden": "true", children: C && /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": C.tone }) }),
                    /* @__PURE__ */ r("span", { className: f.meta, children: [
                      s.starred && /* @__PURE__ */ e("span", { className: f.starMark, "aria-hidden": "true", children: /* @__PURE__ */ e(R, { name: "star", size: 12 }) }),
                      /* @__PURE__ */ e("time", { children: s.time })
                    ] })
                  ] }),
                  /* @__PURE__ */ r("span", { className: f.line, children: [
                    /* @__PURE__ */ e("span", { className: f.subject, children: s.subject }),
                    /* @__PURE__ */ e("span", { className: f.preview, children: s.preview })
                  ] })
                ] }),
                /* @__PURE__ */ e("span", { className: f.srOnly, children: [s.unread && "unread", s.starred && "starred", C && `labeled ${C.name}`].filter(Boolean).map((H) => `, ${H}`).join("") })
              ]
            }
          ),
          /* @__PURE__ */ r("div", { className: f.actions, children: [
            /* @__PURE__ */ e(ue, { content: s.starred ? "Unstar" : "Star", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.action,
                "aria-label": `Star ${me(s)}`,
                "aria-pressed": !!s.starred,
                onClick: () => h(s),
                children: /* @__PURE__ */ e(R, { name: "star" })
              }
            ) }),
            /* @__PURE__ */ e(ue, { content: Be.includes(s.folder) ? "Move to Inbox" : "Archive", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.action,
                "aria-label": Be.includes(s.folder) ? `Move to Inbox: ${me(s)}` : `Archive: ${me(s)}`,
                onClick: () => j(s, F),
                children: /* @__PURE__ */ e(
                  R,
                  {
                    name: Be.includes(s.folder) ? "inbox" : "archive"
                  }
                )
              }
            ) }),
            /* @__PURE__ */ e(
              bs,
              {
                message: s,
                labels: a,
                onMove: l,
                onLabel: u,
                onStar: h,
                onOpenChange: v
              }
            )
          ] })
        ]
      },
      s.id
    );
  }) });
}
const gs = [
  { id: "inbox", name: "Inbox", icon: "inbox" },
  { id: "starred", name: "Starred", icon: "star" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3" },
  { id: "archive", name: "Archive", icon: "archive" },
  { id: "spam", name: "Spam", icon: "shield-alert" },
  { id: "trash", name: "Trash", icon: "trash" }
];
function bs({ message: t, labels: a, onMove: o, onLabel: i, onStar: d, onOpenChange: c }) {
  const [h, w] = E(!1);
  xe(() => (c(h), () => {
    h && c(!1);
  }), [h, c]);
  const l = [
    { type: "label", label: "Move to" },
    ...gs.filter((u) => u.id !== "inbox" || t.folder !== "inbox").map((u) => ({
      label: u.name,
      icon: /* @__PURE__ */ e(R, { name: u.icon }),
      disabled: u.id === "starred" ? !!t.starred : t.folder === u.id,
      onSelect: () => u.id === "starred" ? d(t) : o(t, u.id)
    }))
  ];
  return a.length > 0 && l.push(
    { type: "label", label: "Label as", separatorBefore: !0 },
    ...a.map((u) => ({
      label: u.name,
      icon: /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": u.tone }),
      disabled: t.labelId === u.id,
      onSelect: () => i(t, u.id)
    }))
  ), /* @__PURE__ */ e(
    Qe,
    {
      open: h,
      onOpenChange: w,
      trigger: /* @__PURE__ */ e(ue, { content: "Move to", disabled: h, side: "top", children: /* @__PURE__ */ e("button", { type: "button", className: f.action, "aria-label": `Move ${me(t)}`, children: /* @__PURE__ */ e(R, { name: "folder-input" }) }) }),
      items: l
    }
  );
}
function vs({
  reduced: t,
  onClose: a
}) {
  const o = Oe(), i = A(null), d = A(null), [c, h] = E({ to: "", subject: "", body: "" });
  W(() => {
    const l = i.current;
    d.current?.focus();
    const u = l?.parentElement?.querySelector("[data-compose]")?.getBoundingClientRect();
    if (!l || !u || t) return;
    const k = l.getBoundingClientRect();
    l.animate(
      [
        {
          transform: `translate(${u.left - k.left}px, ${u.top - k.top}px) scale(${u.width / k.width}, ${u.height / k.height})`,
          borderRadius: "10px",
          opacity: 0.4
        },
        { transform: "none", borderRadius: "16px", opacity: 1 }
      ],
      { duration: 380, easing: je }
    );
  }, [t]);
  const w = (l) => {
    const u = { to: c.to.trim(), subject: c.subject.trim(), body: c.body.trim() }, k = !u.to && !u.subject && !u.body, v = l === "discarded" || l === "closed" ? { kind: l } : l === "draft" && k ? { kind: "closed" } : { kind: l, draft: u }, S = i.current, N = () => a(v);
    if (!S || t) return N();
    S.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "scale(0.96)" }
      ],
      { duration: 160, easing: je, fill: "forwards" }
    ).onfinish = N;
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      className: f.composer,
      role: "dialog",
      "aria-labelledby": `${o}-title`,
      onKeyDown: (l) => {
        De(l) || (l.key === "Escape" && (l.preventDefault(), l.stopPropagation(), w("draft")), Dt(l, "enter") && (l.preventDefault(), w("sent")));
      },
      children: /* @__PURE__ */ r(
        "form",
        {
          className: f.composerForm,
          noValidate: !0,
          onSubmit: (l) => {
            l.preventDefault(), w("sent");
          },
          children: [
            /* @__PURE__ */ r("header", { className: f.composerHeader, children: [
              /* @__PURE__ */ e("h3", { id: `${o}-title`, children: "New message" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: f.action,
                  "aria-label": "Save draft and close",
                  onClick: () => w("draft"),
                  children: /* @__PURE__ */ e(R, { name: "x" })
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { className: f.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${o}-to`, children: "To" }),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: d,
                  id: `${o}-to`,
                  autoComplete: "off",
                  placeholder: "Name or email",
                  value: c.to,
                  onChange: (l) => h((u) => ({ ...u, to: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { className: f.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${o}-subject`, children: "Subject" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${o}-subject`,
                  autoComplete: "off",
                  value: c.subject,
                  onChange: (l) => h((u) => ({ ...u, subject: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                className: f.body,
                "aria-label": "Message",
                placeholder: "Write a message",
                rows: 6,
                value: c.body,
                onChange: (l) => h((u) => ({ ...u, body: l.target.value }))
              }
            ),
            /* @__PURE__ */ r("footer", { className: f.composerFooter, children: [
              /* @__PURE__ */ r(Me, { type: "submit", variant: "primary", size: "sm", children: [
                /* @__PURE__ */ e(R, { name: "send", size: 15 }),
                "Send"
              ] }),
              /* @__PURE__ */ e(Me, { type: "button", variant: "ghost", size: "sm", onClick: () => w("discarded"), children: "Discard" })
            ] })
          ]
        }
      )
    }
  );
}
const ys = "_docs_e0nyu_1", Ns = "_srOnly_e0nyu_58", ws = "_frame_e0nyu_70", $s = "_sidebar_e0nyu_81", xs = "_wordmark_e0nyu_102", ks = "_brandActions_e0nyu_103", Ss = "_searchClip_e0nyu_104", Ts = "_groupLabel_e0nyu_105 _label_1ba00_81", Ms = "_chevron_e0nyu_106", Cs = "_activeDot_e0nyu_107", zs = "_pages_e0nyu_108", Ls = "_brandFold_e0nyu_124", As = "_brand_e0nyu_103", Os = "_versionTrigger_e0nyu_166", Ds = "_versionLabel_e0nyu_189", Is = "_versionChevron_e0nyu_194", Es = "_navPanel_e0nyu_199", Hs = "_navInner_e0nyu_206", Fs = "_searchRow_e0nyu_215", Bs = "_railToggle_e0nyu_225", Ps = "_nav_e0nyu_199", js = "_groupInner_e0nyu_254", Rs = "_groupButton_e0nyu_258 _row_1ba00_3", qs = "_groupHighlight_e0nyu_262 _current_1ba00_51", Vs = "_pageHighlight_e0nyu_263 _current_1ba00_51", Ws = "_groupIcon_e0nyu_267 _icon_1ba00_61", Ks = "_page_e0nyu_108 _row_1ba00_3", Gs = "_pageText_e0nyu_322", Ys = "_pageTitle_e0nyu_328", Us = "_pageSection_e0nyu_329", Xs = "_mark_e0nyu_342", Zs = "_empty_e0nyu_348", Qs = "_emptyAction_e0nyu_364", Js = "_main_e0nyu_371", eo = "_outline_e0nyu_379", to = "_outlineToggle_e0nyu_387", no = "_outlineTitle_e0nyu_391 _groupLabel_1ba00_103", ao = "_outlineBody_e0nyu_396", ro = "_indicator_e0nyu_410", so = "_outlineList_e0nyu_420", oo = "_scroller_e0nyu_436", io = "_article_e0nyu_446", co = "_lede_e0nyu_459", lo = "_byline_e0nyu_467", uo = "_bylineText_e0nyu_476", ho = "_section_e0nyu_497", po = "_inlineCode_e0nyu_518", mo = "_note_e0nyu_527", _o = "_steps_e0nyu_550", fo = "_code_e0nyu_573", go = "_codeBlock_e0nyu_577", bo = "_codeHeader_e0nyu_586", vo = "_codeFile_e0nyu_597", yo = "_filename_e0nyu_612", No = "_language_e0nyu_620", wo = "_pre_e0nyu_634", $o = "_punctuation_e0nyu_645", xo = "_number_e0nyu_649", ko = "_keyword_e0nyu_653", So = "_string_e0nyu_657", To = "_comment_e0nyu_665", Mo = "_copy_e0nyu_669", Co = "_copyPlain_e0nyu_694", zo = "_copyGlyph_e0nyu_701", Lo = "_copyWord_e0nyu_708", Ao = "_pager_e0nyu_712", Oo = "_pagerLink_e0nyu_721", Do = "_pagerNext_e0nyu_749", Io = "_versionNote_e0nyu_778", Eo = "_moved_e0nyu_799", Ho = "_togglePrefix_e0nyu_849", Fo = "_currentSection_e0nyu_853", Bo = "_toggleChevron_e0nyu_862", Po = "_outlinePanel_e0nyu_866", _ = {
  docs: ys,
  srOnly: Ns,
  frame: ws,
  sidebar: $s,
  wordmark: xs,
  brandActions: ks,
  searchClip: Ss,
  groupLabel: Ts,
  chevron: Ms,
  activeDot: Cs,
  pages: zs,
  brandFold: Ls,
  brand: As,
  versionTrigger: Os,
  versionLabel: Ds,
  versionChevron: Is,
  navPanel: Es,
  navInner: Hs,
  searchRow: Fs,
  railToggle: Bs,
  nav: Ps,
  groupInner: js,
  groupButton: Rs,
  groupHighlight: qs,
  pageHighlight: Vs,
  groupIcon: Ws,
  page: Ks,
  pageText: Gs,
  pageTitle: Ys,
  pageSection: Us,
  mark: Xs,
  empty: Zs,
  emptyAction: Qs,
  main: Js,
  outline: eo,
  outlineToggle: to,
  outlineTitle: no,
  outlineBody: ao,
  indicator: ro,
  outlineList: so,
  scroller: oo,
  article: io,
  lede: co,
  byline: lo,
  bylineText: uo,
  section: ho,
  inlineCode: po,
  note: mo,
  steps: _o,
  code: fo,
  codeBlock: go,
  codeHeader: bo,
  codeFile: vo,
  filename: yo,
  language: No,
  pre: wo,
  punctuation: $o,
  number: xo,
  keyword: ko,
  string: So,
  function: "_function_e0nyu_661",
  comment: To,
  copy: Mo,
  copyPlain: Co,
  copyGlyph: zo,
  copyWord: Lo,
  pager: Ao,
  pagerLink: Oo,
  pagerNext: Do,
  versionNote: Io,
  moved: Eo,
  togglePrefix: Ho,
  currentSection: Fo,
  toggleChevron: Bo,
  outlinePanel: Po
}, jo = "cubic-bezier(0.22, 1, 0.36, 1)", pt = 880;
function mt(t, a) {
  const o = a.trim().toLowerCase();
  return o ? t.flatMap(
    (i) => i.pages.flatMap((d) => {
      const c = d.title.toLowerCase().includes(o) || i.title.toLowerCase().includes(o), h = c ? void 0 : d.sections.find((w) => w.title.toLowerCase().includes(o))?.title;
      return c || h ? [{ page: d.id, title: d.title, section: h }] : [];
    })
  ) : [];
}
function mi({
  brand: t,
  label: a = "Documentation",
  groups: o,
  versions: i,
  version: d,
  defaultVersion: c,
  onVersionChange: h,
  latestNote: w,
  activeId: l,
  defaultActiveId: u,
  onActiveIdChange: k,
  pageUrl: v,
  searchHint: S = "Check the spelling, or try a broader word.",
  defaultCollapsed: N = !1,
  onCollapsedChange: I,
  className: y
}) {
  const x = Ve(), p = Oe(), O = o.flatMap((n) => n.pages), j = (n) => o.find((m) => m.pages.some((z) => z.id === n)), $ = i?.[0], [s, T] = $e(l, u ?? O[0].id), [F, C] = $e(d, c ?? $), H = (n) => F === $ || !n.isNew, [K, te] = E(
    () => Object.fromEntries(o.filter((n) => n.defaultOpen || n.pages.some((m) => m.id === s)).map((n) => [n.id, !0]))
  ), [X, Z] = E(N), [se, ce] = E(""), [ne, Q] = E({}), [B, re] = E(null), [he, J] = E(""), [D, P] = E(""), [G, ae] = E(null), ee = A(null), _e = A(null), ie = A(null), V = O.find((n) => n.id === s), ve = G?.page === s ? G.section : V.sections[0].id, pe = mt(o, se), ye = se.trim() !== "", [le, Ne] = E(s);
  le !== s && (Ne(s), te((n) => ({ ...n, [j(s).id]: !0 }))), W(() => {
    ie.current?.scrollTo({ top: 0 });
  }, [s]);
  const fe = A(null);
  if (!fe.current) {
    const n = new Re(N ? 0 : 1, { omega: Ge, eps: 5e-4 }), m = new qe((z) => (n.step(z), _e.current?.style.setProperty("--open", String(Math.round(n.x * 1e4) / 1e4)), !n.resting));
    fe.current = { spring: n, ticker: m };
  }
  W(() => {
    const { spring: n, ticker: m } = fe.current;
    if (n.target = X ? 0 : 1, x || !ee.current?.dataset.ready) {
      m.stop(), n.snap(), _e.current?.style.setProperty("--open", String(n.x));
      return;
    }
    m.kick();
  }, [X, x]), W(() => () => fe.current?.ticker.stop(), []), W(() => {
    const n = ee.current;
    if (!n) return;
    let m = n.offsetWidth >= pt;
    m || Z(!0);
    const z = new ResizeObserver(() => {
      const Y = n.offsetWidth >= pt;
      Y !== m && Z(!Y), m = Y;
    });
    return z.observe(n), requestAnimationFrame(() => n.dataset.ready = "1"), () => z.disconnect();
  }, []);
  const be = Le(() => {
    const n = !X;
    Z(n), P(n ? "Sidebar collapsed" : "Sidebar expanded"), I?.(n);
  }, [X, I]);
  Ke(ee, be);
  const g = (n) => {
    const m = O.find((z) => z.id === n);
    re(null), T(n), P(m.title), k?.(n, m);
  }, q = (n) => {
    C(n), h?.(n);
    const m = (oe) => n === $ || !oe.isNew;
    if (m(V))
      return re(null), P(`Showing ${n}`);
    const z = j(s).pages.find(m) ?? O.find(m);
    g(z.id);
    const Y = `${V.title} isn't part of ${n}, so you're on ${z.title}.`;
    re({ page: z.id, text: Y }), P(`Showing ${n}. ${Y}`);
  }, U = (n) => {
    ce(n), Q({});
    const m = mt(o, n).length;
    J(n.trim() ? m ? `${m} ${m === 1 ? "page matches" : "pages match"} ${n.trim()}` : `No pages match ${n.trim()}` : "");
  };
  xe(() => {
    const n = ie.current;
    if (!n) return;
    let m = 0;
    const z = () => {
      m = 0;
      const oe = n.getBoundingClientRect().top + 80;
      let de = V.sections[0].id;
      for (const et of V.sections) {
        const tt = n.querySelector(`[data-section="${et.id}"]`);
        tt && tt.getBoundingClientRect().top <= oe && (de = et.id);
      }
      n.scrollTop + n.clientHeight >= n.scrollHeight - 2 && (de = V.sections[V.sections.length - 1].id), ae({ page: V.id, section: de });
    }, Y = () => {
      m || (m = requestAnimationFrame(z));
    };
    return n.addEventListener("scroll", Y, { passive: !0 }), () => {
      n.removeEventListener("scroll", Y), cancelAnimationFrame(m);
    };
  }, [V]);
  const ke = (n) => {
    const m = ie.current, z = m?.querySelector(`[data-section="${n}"]`);
    !m || !z || (m.scrollTo({ top: z.offsetTop - 36, behavior: x ? "auto" : "smooth" }), z.querySelector("h3")?.focus({ preventScroll: !0 }));
  }, ze = O.filter(H), Ie = ze.findIndex((n) => n.id === s), we = ze[Ie - 1], Se = ze[Ie + 1];
  return /* @__PURE__ */ r("section", { ref: ee, "data-fold-shortcut": "", className: y ? `${_.docs} ${y}` : _.docs, "aria-label": a, children: [
    /* @__PURE__ */ r("div", { className: _.frame, children: [
      /* @__PURE__ */ r("div", { ref: _e, className: _.sidebar, "data-rail": X || void 0, children: [
        /* @__PURE__ */ e("div", { className: _.brandFold, children: /* @__PURE__ */ r("div", { className: _.brand, "data-rail-hidden": "", inert: X || void 0, children: [
          /* @__PURE__ */ r("span", { className: _.wordmark, children: [
            t.name,
            t.suffix && /* @__PURE__ */ r(L, { children: [
              " ",
              /* @__PURE__ */ e("span", { children: t.suffix })
            ] })
          ] }),
          i && F && /* @__PURE__ */ e("div", { className: _.brandActions, children: /* @__PURE__ */ e(Ko, { versions: i, version: F, reduced: x, onSelect: q }) })
        ] }) }),
        /* @__PURE__ */ e("div", { className: _.navPanel, children: /* @__PURE__ */ r("div", { className: _.navInner, children: [
          /* @__PURE__ */ r("div", { className: _.searchRow, children: [
            /* @__PURE__ */ e("div", { className: _.searchClip, "data-rail-hidden": "", inert: X || void 0, children: /* @__PURE__ */ e(
              bt,
              {
                id: `${p}-search`,
                label: "Search docs",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search docs",
                "aria-controls": `${p}-tree`,
                ...ft("search"),
                value: se,
                onValueChange: U,
                onKeyDown: (n) => {
                  De(n) || (n.key === "Enter" ? (n.preventDefault(), pe[0] && g(pe[0].page)) : n.key === "Escape" && se ? (n.preventDefault(), U("")) : n.key === "ArrowDown" && (n.preventDefault(), ee.current?.querySelector("[data-nav-item]")?.focus()));
                }
              }
            ) }),
            /* @__PURE__ */ e(ue, { content: X ? "Expand sidebar" : "Collapse sidebar", disabled: !X, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: _.railToggle,
                "aria-label": X ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !X,
                "aria-keyshortcuts": "[",
                onClick: be,
                children: /* @__PURE__ */ e(Ae, { folded: X })
              }
            ) })
          ] }),
          /* @__PURE__ */ e(
            qo,
            {
              id: `${p}-tree`,
              groups: o,
              current: s,
              open: K,
              rail: X,
              matches: ye ? pe : null,
              visible: H,
              query: se,
              searchHint: S,
              reduced: x,
              onOpen: g,
              shut: ne,
              onToggle: (n, m) => ye ? Q((z) => ({ ...z, [n]: m === void 0 ? !z[n] : !m })) : te((z) => ({ ...z, [n]: m ?? !z[n] })),
              onExpand: () => Z(!1),
              onClear: () => U("")
            }
          )
        ] }) }),
        /* @__PURE__ */ e("p", { className: _.srOnly, role: "status", "aria-live": "polite", children: he })
      ] }),
      /* @__PURE__ */ r("div", { className: _.main, children: [
        /* @__PURE__ */ e(Wo, { ids: p, page: s, sections: V.sections, active: ve, reduced: x, onJump: ke }),
        /* @__PURE__ */ e("div", { ref: ie, className: _.scroller, children: /* @__PURE__ */ e(We, { swapKey: s, reduced: x, children: /* @__PURE__ */ r("article", { className: _.article, "aria-labelledby": `${p}-${s}-title`, "data-swap-item": "0", children: [
          $ && F !== $ && /* @__PURE__ */ r("aside", { className: _.versionNote, children: [
            /* @__PURE__ */ e(R, { name: "info" }),
            /* @__PURE__ */ r("p", { children: [
              B?.page === s && /* @__PURE__ */ e("span", { className: _.moved, children: B.text }),
              "You're reading ",
              F,
              ".",
              w && ` ${w}`
            ] }),
            /* @__PURE__ */ r(Me, { size: "sm", variant: "secondary", onClick: () => q($), children: [
              "Use ",
              $
            ] })
          ] }),
          /* @__PURE__ */ e("h2", { id: `${p}-${s}-title`, tabIndex: -1, children: V.title }),
          /* @__PURE__ */ e("p", { className: _.lede, children: V.lede }),
          /* @__PURE__ */ r("div", { className: _.byline, children: [
            /* @__PURE__ */ e(Ce, { person: V.author }),
            /* @__PURE__ */ r("span", { className: _.bylineText, children: [
              /* @__PURE__ */ e("strong", { children: V.author.name }),
              /* @__PURE__ */ r("span", { children: [
                "Updated ",
                V.updated
              ] })
            ] }),
            v && /* @__PURE__ */ e(Ct, { label: "Copy link", plain: !0, text: v(V) })
          ] }),
          V.sections.map((n) => /* @__PURE__ */ r("section", { className: _.section, "data-section": n.id, "aria-labelledby": `${p}-${s}-${n.id}`, children: [
            /* @__PURE__ */ e("h3", { id: `${p}-${s}-${n.id}`, tabIndex: -1, children: n.title }),
            n.blocks.map((m, z) => /* @__PURE__ */ e(Ro, { block: m }, z))
          ] }, n.id)),
          /* @__PURE__ */ r("nav", { className: _.pager, "aria-label": "Previous and next page", children: [
            we && /* @__PURE__ */ r("button", { type: "button", className: _.pagerLink, onClick: () => g(we.id), children: [
              /* @__PURE__ */ r("span", { children: [
                /* @__PURE__ */ e(R, { name: "chevron-left", size: 14 }),
                "Previous"
              ] }),
              /* @__PURE__ */ e("strong", { children: we.title })
            ] }),
            Se && /* @__PURE__ */ r("button", { type: "button", className: `${_.pagerLink} ${_.pagerNext}`, onClick: () => g(Se.id), children: [
              /* @__PURE__ */ r("span", { children: [
                "Next",
                /* @__PURE__ */ e(R, { name: "chevron-right", size: 14 })
              ] }),
              /* @__PURE__ */ e("strong", { children: Se.title })
            ] })
          ] })
        ] }, s) }) })
      ] })
    ] }),
    /* @__PURE__ */ e("p", { className: _.srOnly, role: "status", "aria-live": "polite", children: D })
  ] });
}
function Ue({ parts: t }) {
  return /* @__PURE__ */ e(L, { children: t.map(
    (a, o) => typeof a == "string" ? a : /* @__PURE__ */ e("code", { className: _.inlineCode, children: a.code }, o)
  ) });
}
function Ro({ block: t }) {
  if (t.kind === "p")
    return /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Ue, { parts: t.text }) });
  if (t.kind === "note")
    return /* @__PURE__ */ r("aside", { className: _.note, children: [
      /* @__PURE__ */ e(R, { name: "info" }),
      /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Ue, { parts: t.text }) })
    ] });
  if (t.kind === "steps")
    return /* @__PURE__ */ e("ol", { className: _.steps, children: t.items.map((o, i) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Ue, { parts: o }) }, i)) });
  const a = t.tokens.map((o) => o[1]).join("");
  return /* @__PURE__ */ e("div", { className: _.code, children: /* @__PURE__ */ r("section", { className: _.codeBlock, "aria-label": `${t.title === "Source code" ? t.lang : t.title} source code`, children: [
    /* @__PURE__ */ r("header", { className: _.codeHeader, children: [
      /* @__PURE__ */ r("div", { className: _.codeFile, children: [
        /* @__PURE__ */ e(R, { name: "file-code-corner" }),
        /* @__PURE__ */ r("span", { className: _.filename, children: [
          /* @__PURE__ */ e("span", { "aria-hidden": "true", children: t.title }),
          /* @__PURE__ */ e("span", { className: _.srOnly, children: t.title })
        ] }),
        /* @__PURE__ */ e("span", { className: _.language, children: t.lang })
      ] }),
      /* @__PURE__ */ e(Ct, { label: "Copy code", text: a })
    ] }),
    /* @__PURE__ */ e("pre", { className: _.pre, tabIndex: 0, "aria-label": "Selectable source code", children: /* @__PURE__ */ e("code", { children: t.tokens.map(
      ([o, i], d) => o ? /* @__PURE__ */ e("span", { className: _[o], children: i }, d) : i
    ) }) })
  ] }) });
}
function Ct({ label: t, text: a, plain: o }) {
  const [i, d] = E("idle"), c = A(0);
  xe(() => () => clearTimeout(c.current), []);
  const h = async () => {
    let l = !0;
    try {
      await navigator.clipboard.writeText(a);
    } catch {
      l = !1;
    }
    d(l ? "copied" : "failed"), clearTimeout(c.current), c.current = window.setTimeout(() => d("idle"), 1600);
  }, w = i === "copied" ? "Copied" : i === "failed" ? "Failed" : t;
  return /* @__PURE__ */ r(L, { children: [
    /* @__PURE__ */ r("button", { type: "button", className: `${_.copy}${o ? ` ${_.copyPlain}` : ""}`, "aria-label": t, "data-copy-state": i, onClick: h, children: [
      /* @__PURE__ */ e("span", { className: _.copyGlyph, "aria-hidden": "true", children: /* @__PURE__ */ e(R, { name: i === "copied" ? "check" : "copy" }) }),
      /* @__PURE__ */ e("span", { className: _.copyWord, "aria-hidden": "true", children: w })
    ] }),
    /* @__PURE__ */ e("span", { className: _.srOnly, role: "status", "aria-live": "polite", children: i === "idle" ? "" : `${t}: ${w}` })
  ] });
}
function qo({ id: t, groups: a, current: o, open: i, rail: d, matches: c, visible: h, shut: w, query: l, searchHint: u, reduced: k, onOpen: v, onToggle: S, onExpand: N, onClear: I }) {
  const y = A(null), x = (p) => {
    const O = [...y.current?.querySelectorAll("[data-nav-item]") ?? []].filter((F) => !F.closest("[inert]")), j = O.indexOf(document.activeElement);
    if (j < 0) return;
    const $ = O[j], s = $.dataset.group;
    let T;
    if (p.key === "ArrowDown") T = O[j + 1];
    else if (p.key === "ArrowUp") T = O[j - 1];
    else if (p.key === "Home") T = O[0];
    else if (p.key === "End") T = O[O.length - 1];
    else if (p.key === "ArrowLeft")
      s && $.getAttribute("aria-expanded") === "true" ? S(s, !1) : s || (T = $.closest("[data-group-wrap]")?.querySelector("[data-group]") ?? void 0);
    else if (p.key === "ArrowRight")
      s && $.getAttribute("aria-expanded") === "false" ? S(s, !0) : s && (T = O[j + 1]);
    else return;
    p.preventDefault(), T?.focus();
  };
  return c && c.length === 0 ? /* @__PURE__ */ e("nav", { ref: y, className: _.nav, id: t, "aria-label": "Documentation", children: /* @__PURE__ */ r("div", { className: _.empty, children: [
    /* @__PURE__ */ r("p", { children: [
      "No pages match “",
      l.trim(),
      "”"
    ] }),
    /* @__PURE__ */ e("span", { children: u }),
    /* @__PURE__ */ e(Me, { size: "sm", variant: "secondary", className: _.emptyAction, onClick: I, children: "Clear search" })
  ] }) }) : /* @__PURE__ */ e("nav", { ref: y, className: _.nav, id: t, "aria-label": "Documentation", onKeyDown: x, children: a.map((p) => {
    const O = (c ? p.pages.filter((s) => c.some((T) => T.page === s.id)) : p.pages).filter(h);
    if (O.length === 0) return null;
    const j = p.pages.some((s) => s.id === o), $ = c ? !w[p.id] : !!i[p.id];
    return /* @__PURE__ */ e(
      Vo,
      {
        id: `${t}-${p.id}`,
        group: p.id,
        title: p.title,
        icon: p.icon,
        expanded: $ && !d,
        lit: j && (!$ || d),
        rail: d,
        reduced: k,
        onToggle: () => {
          d ? (N(), S(p.id, !0)) : S(p.id);
        },
        children: O.map((s) => {
          const T = c?.find((F) => F.page === s.id);
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ r("button", { type: "button", className: _.page, "data-nav-item": "true", "data-page": s.id, "aria-current": o === s.id ? "page" : void 0, onClick: () => v(s.id), children: [
            o === s.id && /* @__PURE__ */ e("span", { className: _.pageHighlight }),
            /* @__PURE__ */ r("span", { className: _.pageText, children: [
              /* @__PURE__ */ e("span", { className: _.pageTitle, children: /* @__PURE__ */ e(_t, { text: s.title, query: l }) }),
              T?.section && /* @__PURE__ */ e("span", { className: _.pageSection, children: /* @__PURE__ */ e(_t, { text: T.section, query: l }) })
            ] }),
            s.isNew && /* @__PURE__ */ e(Et, { tone: "info", size: "sm", children: "New" })
          ] }) }, s.id);
        })
      },
      p.id
    );
  }) });
}
function _t({ text: t, query: a }) {
  const o = a.trim(), i = o ? t.toLowerCase().indexOf(o.toLowerCase()) : -1;
  return i < 0 ? /* @__PURE__ */ e(L, { children: t }) : /* @__PURE__ */ r(L, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: _.mark, children: t.slice(i, i + o.length) }),
    t.slice(i + o.length)
  ] });
}
function Vo({ id: t, group: a, title: o, icon: i, expanded: d, lit: c, rail: h, reduced: w, onToggle: l, children: u }) {
  const [k, v] = E(d);
  return d && !k && v(!0), /* @__PURE__ */ r("div", { className: _.groupInner, "data-group-wrap": "", children: [
    /* @__PURE__ */ e(ue, { content: o, disabled: !h, side: "right", children: /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: _.groupButton,
        "data-nav-item": "true",
        "data-group": a,
        "aria-expanded": d,
        "aria-controls": d ? t : void 0,
        "data-current": c || void 0,
        onClick: l,
        children: [
          c && /* @__PURE__ */ e("span", { className: _.groupHighlight }),
          /* @__PURE__ */ e("span", { className: _.groupIcon, "aria-hidden": "true", children: i }),
          /* @__PURE__ */ e("span", { className: _.groupLabel, children: o }),
          c && /* @__PURE__ */ r(L, { children: [
            /* @__PURE__ */ e("span", { className: _.activeDot }),
            /* @__PURE__ */ e("span", { className: _.srOnly, children: "Contains the current page" })
          ] }),
          /* @__PURE__ */ e(R, { name: "chevron-right", size: 14, className: _.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e(Je, { open: d, reduced: w, onClosed: () => v(!1), children: /* @__PURE__ */ e("div", { children: k && /* @__PURE__ */ e("ul", { className: _.pages, id: t, children: u }) }) })
  ] });
}
function Wo({ ids: t, page: a, sections: o, active: i, reduced: d, onJump: c }) {
  const h = A(null), w = A(null), [l, u] = E(!1), k = A(!1), v = o.find((S) => S.id === i) ?? o[0];
  return W(() => {
    const S = h.current?.querySelector(`[data-outline="${i}"]`), N = w.current;
    if (!S || !N) return;
    const I = S.offsetTop, y = S.offsetHeight;
    if (!k.current || d) {
      N.style.transform = I ? `translateY(${I}px)` : "none", N.style.height = `${y}px`, k.current = !0;
      return;
    }
    const x = getComputedStyle(N);
    N.animate([{ transform: x.transform, height: x.height }, { transform: `translateY(${I}px)`, height: `${y}px` }], { duration: 360, easing: jo }), N.style.transform = I ? `translateY(${I}px)` : "none", N.style.height = `${y}px`;
  }, [i, a, d]), /* @__PURE__ */ r("div", { className: _.outline, children: [
    /* @__PURE__ */ r("button", { type: "button", className: _.outlineToggle, "aria-expanded": l, "aria-controls": `${t}-outline`, "aria-label": `On this page, ${v.title}`, onClick: () => u((S) => !S), children: [
      /* @__PURE__ */ e(R, { name: "table-of-contents" }),
      /* @__PURE__ */ e("span", { className: _.togglePrefix, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ e("span", { className: _.currentSection, "aria-hidden": "true", children: /* @__PURE__ */ e(ge, { text: v.title, reduced: d }) }),
      /* @__PURE__ */ e(R, { name: "chevron-down", className: _.toggleChevron })
    ] }),
    /* @__PURE__ */ e("div", { className: _.outlinePanel, id: `${t}-outline`, "data-open": l, children: /* @__PURE__ */ r("nav", { className: _.outlineNav, "aria-label": "On this page", children: [
      /* @__PURE__ */ e("p", { className: _.outlineTitle, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ r("div", { ref: h, className: _.outlineBody, children: [
        /* @__PURE__ */ e("span", { ref: w, className: _.indicator, "aria-hidden": "true" }),
        /* @__PURE__ */ e("ol", { className: _.outlineList, children: o.map((S) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "a",
          {
            href: `#${t}-${a}-${S.id}`,
            "data-outline": S.id,
            "aria-current": S.id === i ? "location" : void 0,
            onClick: (N) => {
              N.preventDefault(), u(!1), c(S.id);
            },
            children: S.title
          }
        ) }, S.id)) })
      ] })
    ] }) })
  ] });
}
function Ko({ versions: t, version: a, reduced: o, onSelect: i }) {
  return /* @__PURE__ */ e("div", { role: "group", "aria-label": "Documentation version", children: /* @__PURE__ */ e(
    Qe,
    {
      trigger: /* @__PURE__ */ r("button", { type: "button", className: _.versionTrigger, children: [
        /* @__PURE__ */ e("span", { className: _.versionLabel, children: /* @__PURE__ */ e(ge, { text: a, reduced: o }) }),
        /* @__PURE__ */ e(R, { name: "chevron-down", size: 15, strokeWidth: 1.8, className: _.versionChevron })
      ] }),
      items: [
        {
          type: "radio",
          label: "Documentation version",
          value: a,
          onValueChange: i,
          options: t.map((d) => ({ value: d, label: d }))
        }
      ]
    }
  ) });
}
export {
  mi as DocsSidebar,
  pi as InboxSidebar,
  ui as SidebarRail,
  hi as WorkspaceSidebar
};
