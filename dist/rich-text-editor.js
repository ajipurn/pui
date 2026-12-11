import "./rich-text-editor.css";
import "./pui-foundation.css";
import { jsxs as Oe, jsx as g } from "react/jsx-runtime";
import { forwardRef as Rn, useId as Ln, useRef as S, useEffect as ne, useState as le, useCallback as O, useLayoutEffect as Fe, useMemo as vn, useImperativeHandle as _n } from "react";
import { useReducedMotion as On, useMotionValue as be, useTransform as $n, animate as Ee, AnimatePresence as wt, motion as at, useIsPresent as Dn } from "motion/react";
import { Bold as Hn, Italic as Mn, Strikethrough as In, Code as Bn, Link as qn, Heading1 as tn, Heading2 as nn, Quote as rn, ArrowLeft as Pn, Unlink as jn, Check as Kn, Pilcrow as Un, Heading3 as Fn, List as zn, ListOrdered as Wn, SquareCode as Vn, Minus as Xn } from "lucide-react";
/* empty css                               */
import { m as Ce } from "./chunks/motion-tokens-CDoU2NWO.js";
const Qn = "_root_aynp6_2", Gn = "_editor_aynp6_12", Jn = "_toolbar_aynp6_94", Yn = "_face_aynp6_105", Zn = "_row_aynp6_108", er = "_linkRow_aynp6_109", tr = "_blockTools_aynp6_110", nr = "_divider_aynp6_113", rr = "_tool_aynp6_94", or = "_linkInput_aynp6_135", sr = "_apply_aynp6_148", ar = "_slash_aynp6_166", ir = "_slashBody_aynp6_181", cr = "_slashList_aynp6_182", lr = "_slashHighlight_aynp6_183", ur = "_slashOption_aynp6_184", dr = "_slashIcon_aynp6_199", fr = "_slashLabel_aynp6_200", pr = "_slashHint_aynp6_201", mr = "_srOnly_aynp6_203", T = {
  root: Qn,
  editor: Gn,
  toolbar: Jn,
  face: Yn,
  row: Zn,
  linkRow: er,
  blockTools: tr,
  divider: nr,
  tool: rr,
  linkInput: or,
  apply: sr,
  slash: ar,
  slashBody: ir,
  slashList: cr,
  slashHighlight: lr,
  slashOption: ur,
  slashIcon: dr,
  slashLabel: fr,
  slashHint: pr,
  srOnly: mr
}, Y = /\u200b/g, on = (n) => n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), sn = (n) => /^(https?:|mailto:|tel:|\/|#)/i.test(n.trim());
function hr(n) {
  const t = n.trim();
  return t ? /^[a-z][a-z\d+.-]*:/i.test(t) || t.startsWith("/") || t.startsWith("#") ? t : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? `mailto:${t}` : `https://${t}` : "";
}
function it(n) {
  const t = [];
  let r = on(n).replace(
    /`([^`]+)`/g,
    (l, c) => `\0${t.push(c) - 1}\0`
  );
  return r = r.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (l, c, d) => sn(d) ? `<a href="${d}">${c}</a>` : c
  ), r = r.replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, "<strong>$2</strong>"), r = r.replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<s>$1</s>"), r = r.replace(/(^|[^\w*])\*(?=\S)([^*]*?\S)\*(?!\*)/g, "$1<em>$2</em>"), r = r.replace(/(^|[^\w_])_(?=\S)([^_]*?\S)_(?![\w_])/g, "$1<em>$2</em>"), r.replace(
    /\u0000(\d+)\u0000/g,
    (l, c) => `<code>${t[Number(c)]}</code>`
  );
}
function gr(n) {
  const t = n.map((c) => {
    const d = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(c);
    return {
      indent: d[1].replace(/\t/g, "  ").length,
      tag: /\d/.test(d[2]) ? "ol" : "ul",
      text: d[3]
    };
  });
  let r = "";
  const l = [];
  for (const c of t) {
    for (; l.length > 1 && c.indent < l[l.length - 1].indent; )
      r += `</li></${l.pop().tag}>`;
    const d = l[l.length - 1];
    !d || c.indent > d.indent ? (r += `<${c.tag}><li>`, l.push({ indent: c.indent, tag: c.tag })) : d.tag !== c.tag ? (r += `</li></${d.tag}><${c.tag}><li>`, d.tag = c.tag) : r += "</li><li>", r += it(c.text);
  }
  for (; l.length; ) r += `</li></${l.pop().tag}>`;
  return r;
}
function xt(n) {
  const t = n.replace(/\r\n?/g, `
`).split(`
`), r = [], l = [], c = () => {
    l.length && (r.push(`<p>${it(l.join(" "))}</p>`), l.length = 0);
  }, d = (i) => /^\s*([-*+]|\d+[.)])\s+/.test(i);
  for (let i = 0; i < t.length; ) {
    const h = t[i];
    if (/^\s*```/.test(h)) {
      c();
      const x = [];
      for (i++; i < t.length && !/^\s*```/.test(t[i]); )
        x.push(t[i++]);
      i++, r.push(`<pre>${on(x.join(`
`)) || "<br>"}</pre>`);
      continue;
    }
    if (!h.trim()) {
      c(), i++;
      continue;
    }
    const E = /^(#{1,6})\s+(.*)$/.exec(h);
    if (E) {
      c();
      const x = Math.min(3, E[1].length);
      r.push(`<h${x}>${it(E[2])}</h${x}>`), i++;
      continue;
    }
    if (/^ {0,3}([-*_])( *\1){2,} *$/.test(h)) {
      c(), r.push("<hr>"), i++;
      continue;
    }
    if (/^\s*>/.test(h)) {
      c();
      const x = [];
      for (; i < t.length && /^\s*>/.test(t[i]); )
        x.push(t[i++].replace(/^\s*>\s?/, ""));
      r.push(
        `<blockquote>${x.map(it).join("<br>")}</blockquote>`
      );
      continue;
    }
    if (d(h)) {
      c();
      const x = [];
      for (; i < t.length && d(t[i]); )
        x.push(t[i++]);
      r.push(gr(x));
      continue;
    }
    l.push(h.trim()), i++;
  }
  return c(), r.join("") || "<p><br></p>";
}
function St(n, t) {
  const r = /^(\s*)([\s\S]*?)(\s*)$/.exec(n);
  return r[2] ? `${r[1]}${t}${r[2]}${t}${r[3]}` : n;
}
function F(n) {
  let t = "";
  return n.childNodes.forEach((r) => {
    if (r.nodeType === Node.TEXT_NODE) {
      t += r.data.replace(Y, "");
      return;
    }
    if (r.nodeType !== Node.ELEMENT_NODE) return;
    const l = r;
    switch (l.nodeName) {
      case "BR":
        t += `
`;
        break;
      case "STRONG":
      case "B":
        t += St(F(l), "**");
        break;
      case "EM":
      case "I":
        t += St(F(l), "_");
        break;
      case "S":
      case "STRIKE":
      case "DEL":
        t += St(F(l), "~~");
        break;
      case "CODE":
        t += `\`${(l.textContent ?? "").replace(Y, "")}\``;
        break;
      case "A":
        t += `[${F(l)}](${l.getAttribute("href") ?? ""})`;
        break;
      case "UL":
      case "OL":
        break;
      default:
        t += F(l);
    }
  }), t;
}
function an(n, t) {
  let r = 1;
  return Array.from(n.children).filter((l) => l.nodeName === "LI").map((l) => {
    const c = n.nodeName === "OL" ? `${r++}. ` : "- ", d = Array.from(l.children).filter((i) => i.nodeName === "UL" || i.nodeName === "OL").map(
      (i) => an(i, t + " ".repeat(c.length))
    );
    return [
      `${t}${c}${F(l).trim()}`,
      ...d
    ].join(`
`);
  }).join(`
`);
}
function cn(n) {
  if (n.nodeType === Node.TEXT_NODE)
    return n.data.replace(Y, "").trim();
  if (n.nodeType !== Node.ELEMENT_NODE) return "";
  const t = n;
  switch (t.nodeName) {
    case "H1":
      return `# ${F(t).trim()}`;
    case "H2":
      return `## ${F(t).trim()}`;
    case "H3":
      return `### ${F(t).trim()}`;
    case "HR":
      return "---";
    case "PRE":
      return `\`\`\`
${(t.textContent ?? "").replace(Y, "").replace(/\n$/, "")}
\`\`\``;
    case "UL":
    case "OL":
      return an(t, "");
    case "BLOCKQUOTE":
      return (Array.from(t.children).some(
        (c) => De.has(c.nodeName)
      ) ? Array.from(t.childNodes).map(cn).filter(Boolean).join(`

`) : F(t).trim()).split(`
`).map((c) => c ? `> ${c}` : ">").join(`
`);
    default:
      return F(t).trim();
  }
}
function Kt(n) {
  const t = typeof n == "string" ? ln(n) : n;
  return Array.from(t.childNodes).map(cn).filter(Boolean).join(`

`);
}
function ln(n) {
  const t = document.createElement("template");
  t.innerHTML = n;
  const r = document.createElement("div");
  return r.appendChild(t.content), r;
}
const U = (n, ...t) => {
  let r = n;
  t.forEach((l) => {
    r.parentNode.insertBefore(l, r.nextSibling), r = l;
  });
}, un = (n, ...t) => t.forEach((r) => n.parentNode.insertBefore(r, n)), B = (n, ...t) => {
  un(n, ...t), n.parentNode.removeChild(n);
}, Ut = (n, ...t) => t.forEach((r) => n.appendChild(r)), yr = {
  B: "strong",
  STRONG: "strong",
  I: "em",
  EM: "em",
  S: "s",
  STRIKE: "s",
  DEL: "s",
  CODE: "code",
  A: "a",
  BR: "br"
}, br = {
  P: "p",
  H1: "h1",
  H2: "h2",
  H3: "h3",
  H4: "h3",
  H5: "h3",
  H6: "h3",
  UL: "ul",
  OL: "ol",
  LI: "li",
  BLOCKQUOTE: "blockquote",
  PRE: "pre",
  HR: "hr"
}, Er = /* @__PURE__ */ new Set([
  "SCRIPT",
  "STYLE",
  "META",
  "LINK",
  "TITLE",
  "TEMPLATE",
  "IFRAME",
  "OBJECT",
  "EMBED",
  "SVG",
  "CANVAS",
  "IMG",
  "VIDEO",
  "AUDIO",
  "INPUT",
  "BUTTON",
  "SELECT",
  "TEXTAREA",
  "HEAD"
]), De = /* @__PURE__ */ new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "LI",
  "PRE",
  "BLOCKQUOTE",
  "DIV",
  "UL",
  "OL",
  "HR"
]);
function Ft(n) {
  const t = new DOMParser().parseFromString(n, "text/html").body, r = document.createElement("div"), l = (i, h) => {
    i.childNodes.forEach((E) => {
      if (E.nodeType === Node.TEXT_NODE) {
        h.appendChild(document.createTextNode(E.data));
        return;
      }
      if (E.nodeType !== Node.ELEMENT_NODE) return;
      const x = E;
      if (Er.has(x.nodeName)) return;
      const ke = x.getAttribute("style") ?? "";
      let W = yr[x.nodeName] ?? br[x.nodeName];
      if (x.nodeName === "B" && /font-weight:\s*(normal|[1-4]00)/.test(ke) && (W = ""), x.nodeName === "SPAN" && (W = /font-weight:\s*(bold|[6-9]00)/.test(ke) ? "strong" : /font-style:\s*italic/.test(ke) ? "em" : /line-through/.test(ke) ? "s" : ""), !W) {
        l(x, h);
        return;
      }
      const we = document.createElement(W);
      if (W === "a") {
        const Xe = x.getAttribute("href") ?? "";
        if (!sn(Xe)) {
          l(x, h);
          return;
        }
        we.setAttribute("href", Xe);
      }
      W === "pre" ? we.textContent = x.textContent ?? "" : W !== "br" && W !== "hr" && l(x, we), h.appendChild(we);
    });
  };
  l(t, r);
  const c = document.createElement("div");
  let d = null;
  return Array.from(r.childNodes).forEach((i) => {
    if (i.nodeType === Node.ELEMENT_NODE && De.has(i.nodeName)) {
      d = null, c.appendChild(i);
      return;
    }
    i.nodeType === Node.TEXT_NODE && !i.data.trim() && !d || (d || (d = document.createElement("p"), c.appendChild(d)), d.appendChild(i));
  }), c.querySelectorAll("li > p").forEach(
    (i) => B(i, ...Array.from(i.childNodes))
  ), [
    c,
    ...Array.from(c.querySelectorAll("ul, ol, blockquote, li"))
  ].forEach(
    (i) => Array.from(i.childNodes).forEach((h) => {
      re(h) && !h.data.trim() && (i === c || i.nodeName === "UL" || i.nodeName === "OL" || h.previousSibling && De.has(h.previousSibling.nodeName) || h.nextSibling && De.has(h.nextSibling.nodeName)) && h.remove();
    })
  ), c.innerHTML;
}
const lt = /* @__PURE__ */ new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "LI",
  "PRE",
  "BLOCKQUOTE",
  "DIV"
]), z = (n) => !!n && n.nodeType === Node.ELEMENT_NODE, re = (n) => !!n && n.nodeType === Node.TEXT_NODE;
function zt(n, t, r) {
  let l = 0, c = -1;
  const d = (i) => {
    if (c >= 0) return;
    if (re(i)) {
      i === t ? c = l + r : l += i.data.length;
      return;
    }
    if (!z(i)) return;
    i !== n && lt.has(i.nodeName) && (l += 1), (i.nodeName === "BR" || i.nodeName === "HR") && (l += 1);
    const h = i.childNodes;
    for (let E = 0; E < h.length; E++) {
      if (i === t && E === r) {
        c = l;
        return;
      }
      if (d(h[E]), c >= 0) return;
    }
    i === t && (c = l);
  };
  return d(n), c < 0 ? l : c;
}
function Wt(n, t) {
  let r = 0, l = null;
  const c = (i) => {
    if (!l) {
      if (re(i)) {
        if (t <= r + i.data.length) {
          l = [i, Math.max(0, t - r)];
          return;
        }
        r += i.data.length;
        return;
      }
      if (z(i)) {
        if (i !== n && lt.has(i.nodeName) && (r += 1), i.nodeName === "BR" || i.nodeName === "HR") {
          if (r === t && i.parentNode) {
            l = [
              i.parentNode,
              Array.prototype.indexOf.call(i.parentNode.childNodes, i)
            ];
            return;
          }
          r += 1;
          return;
        }
        i.childNodes.forEach(c), !l && r === t && i !== n && lt.has(i.nodeName) && (l = [i, i.childNodes.length]);
      }
    }
  };
  if (c(n), l) return l;
  const d = n.lastChild;
  return d && z(d) && d.nodeName !== "HR" ? [d, d.childNodes.length] : [n, n.childNodes.length];
}
function ct(n) {
  const t = window.getSelection();
  if (!t?.rangeCount) return null;
  const r = t.getRangeAt(0);
  return !n.contains(r.startContainer) || !n.contains(r.endContainer) ? null : {
    start: zt(n, r.startContainer, r.startOffset),
    end: zt(n, r.endContainer, r.endOffset)
  };
}
function ze(n, t) {
  const r = window.getSelection();
  if (!r) return;
  const l = document.createRange();
  if (!t)
    l.selectNodeContents(n.lastElementChild ?? n), l.collapse(!1);
  else {
    const [c, d] = Wt(n, t.start), [i, h] = t.end === t.start ? [c, d] : Wt(n, t.end);
    l.setStart(c, d), l.setEnd(i, h);
  }
  r.removeAllRanges(), r.addRange(l);
}
function Vt(n) {
  let t = 0, r = window.innerHeight;
  for (let l = n.parentElement; l; l = l.parentElement) {
    const c = getComputedStyle(l);
    if (c.overflowY !== "visible" || c.overflowX !== "visible") {
      const d = l.getBoundingClientRect();
      t = Math.max(t, d.top), r = Math.min(r, d.bottom);
    }
  }
  return { top: t, bottom: r };
}
function de(n, t) {
  const r = window.getSelection();
  if (!r) return;
  const l = document.createRange();
  l.setStart(n, t), l.collapse(!0), r.removeAllRanges(), r.addRange(l);
}
function K(n) {
  const r = document.createTreeWalker(n, NodeFilter.SHOW_TEXT).nextNode();
  de(r || n, 0);
}
function M(n, t) {
  let r = t;
  for (; r && r !== n; ) {
    if (z(r) && lt.has(r.nodeName)) return r;
    r = r.parentNode;
  }
  return null;
}
const D = (n) => (n.textContent ?? "").replace(Y, "");
function J(n) {
  n.nodeName !== "HR" && !D(n) && !n.querySelector("br, hr, ul, ol") && n.appendChild(document.createElement("br"));
}
function Xt(n, t) {
  const r = document.createRange();
  return r.setStart(n, 0), r.setEnd(t.startContainer, t.startOffset), r.toString().replace(Y, "").replace(/\u00a0/g, " ");
}
function Nr(n, t) {
  if (!t.collapsed) return !1;
  const r = document.createRange();
  return r.setStart(n, 0), r.setEnd(t.startContainer, t.startOffset), !r.toString().replace(Y, "") && !r.cloneContents().querySelector("br, hr");
}
function He(n, t) {
  for (; n.firstChild; ) t.appendChild(n.firstChild);
}
function Cr(n) {
  let t = "";
  const r = (l) => l.childNodes.forEach((c) => {
    re(c) ? t += c.data.replace(Y, "") : c.nodeName === "BR" ? t += `
` : r(c);
  });
  return r(n), t.replace(/\n$/, "");
}
function Qt(n) {
  const t = [];
  return n.replace(/\n$/, "").split(`
`).forEach((r, l) => {
    l && t.push(document.createElement("br")), r && t.push(document.createTextNode(r));
  }), t;
}
function kr(n) {
  const t = n.nextElementSibling;
  t && t.nodeName === n.nodeName && (He(t, n), t.remove());
  const r = n.previousElementSibling;
  return r && r.nodeName === n.nodeName ? (He(n, r), n.remove(), r) : n;
}
function We(n) {
  const t = n.parentElement, r = t.parentElement, l = [];
  for (let h = n.nextSibling; h; h = h.nextSibling)
    l.push(h);
  if (r?.nodeName === "LI") {
    if (l.length) {
      const h = document.createElement(t.nodeName.toLowerCase());
      l.forEach((E) => h.appendChild(E)), n.appendChild(h);
    }
    return U(r, n), t.children.length || t.remove(), n;
  }
  const c = document.createElement("p"), d = [];
  Array.from(n.childNodes).forEach((h) => {
    h.nodeName === "UL" || h.nodeName === "OL" ? d.push(h) : c.appendChild(h);
  }), J(c);
  const i = l.length || d.length ? document.createElement(t.nodeName.toLowerCase()) : null;
  return i && (d.forEach(
    (h) => h.childNodes.length && Array.from(h.childNodes).forEach((E) => i.appendChild(E))
  ), l.forEach((h) => i.appendChild(h))), U(t, c), i && U(c, i), n.remove(), t.children.length || t.remove(), c;
}
function wr(n) {
  const t = n.previousElementSibling;
  if (!t || t.nodeName !== "LI") return !1;
  const r = n.parentElement.nodeName;
  let l = t.lastElementChild;
  return (!l || l.nodeName !== "UL" && l.nodeName !== "OL") && (l = document.createElement(r.toLowerCase()), t.appendChild(l)), l.appendChild(n), !0;
}
function Ne(n, t) {
  if (n.nodeName === "LI") {
    const c = n.parentElement;
    if (t === "ul" || t === "ol") {
      if (c.nodeName.toLowerCase() === t) return We(n);
      const i = document.createElement(t);
      return He(c, i), B(c, i), n;
    }
    const d = We(n);
    return d.nodeName === "P" && t !== "p" ? Ne(d, t) : d;
  }
  if (t === "ul" || t === "ol") {
    const c = document.createElement("li");
    n.nodeName === "PRE" ? Ut(c, ...Qt(n.textContent ?? "")) : He(n, c), J(c);
    const d = document.createElement(t);
    return d.appendChild(c), B(n, d), kr(d), c;
  }
  const r = n.nodeName.toLowerCase() === t ? "p" : t, l = document.createElement(r);
  return r === "pre" ? l.textContent = Cr(n) : n.nodeName === "PRE" ? Ut(l, ...Qt(n.textContent ?? "")) : He(n, l), J(l), B(n, l), l;
}
function Tt(n) {
  const t = n.nextElementSibling;
  if (t && t.nodeName === "P") return t;
  const r = document.createElement("p");
  return r.appendChild(document.createElement("br")), U(n, r), r;
}
function rt(n) {
  if (!(Array.from(n.childNodes).some(
    (i) => re(i) && i.data.trim() || z(i) && !De.has(i.nodeName)
  ) || !n.firstChild || n.querySelector("span, font, [style], div, b, i, strike"))) return;
  const l = ct(n);
  n.querySelectorAll("[style]").forEach((i) => {
    const h = i.getAttribute("style") ?? "";
    i.nodeName === "SPAN" && /font-weight:\s*(bold|[6-9]00)/.test(h) ? B(
      i,
      Object.assign(document.createElement("strong"), {
        innerHTML: i.innerHTML
      })
    ) : i.removeAttribute("style");
  });
  const c = (i, h) => n.querySelectorAll(i).forEach((E) => {
    const x = document.createElement(h);
    He(E, x), B(E, x);
  });
  c("b", "strong"), c("i", "em"), c("strike", "s"), c(":scope > div", "p"), n.querySelectorAll("span, font, div").forEach(
    (i) => B(i, ...Array.from(i.childNodes))
  );
  let d = null;
  Array.from(n.childNodes).forEach((i) => {
    if (z(i) && De.has(i.nodeName)) {
      d = null;
      return;
    }
    if (re(i) && !i.data.trim() && !d) {
      i.remove();
      return;
    }
    d || (d = document.createElement("p"), un(i, d)), d.appendChild(i);
  }), n.firstChild || (n.innerHTML = "<p><br></p>"), (n.contains(document.activeElement) || document.activeElement === n) && ze(n, l);
}
function ot(n) {
  const t = n.cloneNode(!0);
  t.querySelectorAll("*").forEach((c) => {
    Array.from(c.attributes).forEach((d) => {
      c.nodeName === "A" && d.name === "href" || c.removeAttribute(d.name);
    });
  });
  const r = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), l = [];
  for (let c = r.nextNode(); c; c = r.nextNode())
    c.data = c.data.replace(Y, ""), c.data || l.push(c);
  for (l.forEach((c) => c.remove()), t.querySelectorAll("p, h1, h2, h3, li, blockquote").forEach((c) => {
    const d = c.lastChild;
    d?.nodeName === "BR" && D(c) && d.remove();
  }), t.querySelectorAll("pre").forEach((c) => {
    c.textContent = (c.textContent ?? "").replace(/\n$/, "");
  }); t.lastElementChild && t.lastElementChild.nodeName !== "HR" && !D(t.lastElementChild) && t.children.length > 1; )
    t.lastElementChild.remove();
  return t;
}
function Gt(n) {
  return Array.from(
    n.querySelectorAll("p, h1, h2, h3, li, blockquote, pre")
  ).filter((t) => !t.querySelector("p, li")).map((t) => (t.textContent ?? "").trim()).filter(Boolean).join(`
`);
}
const A = { size: 16, strokeWidth: 1.75, "aria-hidden": !0 }, Jt = [
  {
    type: "p",
    label: "Text",
    hint: "",
    keywords: "paragraph plain body",
    icon: /* @__PURE__ */ g(Un, { ...A })
  },
  {
    type: "h1",
    label: "Heading 1",
    hint: "#",
    keywords: "title h1 large",
    icon: /* @__PURE__ */ g(tn, { ...A })
  },
  {
    type: "h2",
    label: "Heading 2",
    hint: "##",
    keywords: "subtitle h2 section",
    icon: /* @__PURE__ */ g(nn, { ...A })
  },
  {
    type: "h3",
    label: "Heading 3",
    hint: "###",
    keywords: "h3 small",
    icon: /* @__PURE__ */ g(Fn, { ...A })
  },
  {
    type: "ul",
    label: "Bulleted list",
    hint: "-",
    keywords: "bullet unordered ul points",
    icon: /* @__PURE__ */ g(zn, { ...A })
  },
  {
    type: "ol",
    label: "Numbered list",
    hint: "1.",
    keywords: "ordered ol steps numbers",
    icon: /* @__PURE__ */ g(Wn, { ...A })
  },
  {
    type: "blockquote",
    label: "Quote",
    hint: ">",
    keywords: "blockquote citation callout",
    icon: /* @__PURE__ */ g(rn, { ...A })
  },
  {
    type: "pre",
    label: "Code block",
    hint: "```",
    keywords: "pre snippet monospace",
    icon: /* @__PURE__ */ g(Vn, { ...A })
  },
  {
    type: "hr",
    label: "Divider",
    hint: "---",
    keywords: "rule hr line separator",
    icon: /* @__PURE__ */ g(Xn, { ...A })
  }
], { spring: Ve, duration: $e, ease: dn, blur: Yt } = Ce, ut = [...dn.enter], dt = [...dn.standard], At = (n, t) => {
  const r = 2 * Math.PI / (n * 1.2);
  return {
    type: "spring",
    stiffness: r * r,
    damping: 2 * (1 - t) * r,
    mass: 1
  };
}, ft = At(Ve.morph.visualDuration, 0), st = At(Ve.morph.visualDuration, 0), xr = At(Ve.smooth.visualDuration, 0), Zt = 18, Ue = 4, Sr = {
  hidden: (n) => ({
    opacity: 0,
    x: n * Zt,
    filter: `blur(${Yt.subtle}px)`
  }),
  shown: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      x: ft,
      opacity: {
        duration: Ce.duration.standard,
        ease: ut,
        delay: 0.03
      },
      filter: {
        duration: Ce.duration.standard,
        ease: ut,
        delay: 0.03
      }
    }
  },
  gone: (n) => ({
    opacity: 0,
    x: n * -Zt,
    filter: `blur(${Yt.subtle}px)`,
    transition: {
      x: ft,
      opacity: { duration: Ce.duration.instant, ease: dt },
      filter: { duration: Ce.duration.instant, ease: dt }
    }
  })
}, Tr = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: Ce.duration.fast } },
  gone: { opacity: 0, transition: { duration: Ce.duration.instant } }
};
function en({
  direction: n,
  reduced: t,
  onSize: r,
  children: l
}) {
  const c = S(null), d = Dn();
  return Fe(() => {
    const i = c.current;
    if (!i || !d) return;
    const h = () => r(i.offsetWidth, i.offsetHeight);
    if (h(), typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(h);
    return E.observe(i), () => E.disconnect();
  }, [r, d]), /* @__PURE__ */ g(
    at.div,
    {
      ref: c,
      className: T.face,
      custom: n,
      variants: t ? Tr : Sr,
      initial: "hidden",
      animate: "shown",
      exit: "gone",
      inert: !d || void 0,
      children: l
    }
  );
}
function ue({
  label: n,
  pressed: t,
  shortcut: r,
  onPress: l,
  children: c
}) {
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: T.tool,
      "aria-label": n,
      "aria-pressed": t,
      title: r ? `${n} (${r})` : n,
      onMouseDown: (d) => d.preventDefault(),
      onClick: l,
      children: c
    }
  );
}
const $r = Rn(function({
  value: t,
  defaultValue: r,
  defaultMarkdown: l,
  onChange: c,
  onHistoryChange: d,
  placeholder: i = "Start writing",
  blockHint: h = "Type / for blocks",
  readOnly: E = !1,
  autoFocus: x = !1,
  "aria-label": ke = "Editor",
  className: W,
  style: we
}, Xe) {
  const _ = !!On(), fe = Ln(), xe = S(null), k = S(null), oe = S(!1), Qe = S(!1), Rt = S(""), pt = S(!1), Lt = S(null), Me = S({
    stack: [],
    index: -1
  }), mt = S({ onChange: c, onHistoryChange: d });
  ne(() => {
    mt.current = { onChange: c, onHistoryChange: d };
  }, [c, d]);
  const [fn, pn] = le(!0), [V, mn] = le({
    bold: !1,
    italic: !1,
    strike: !1,
    code: !1,
    link: null,
    block: "p"
  }), [I, Se] = le(null), [se, Ge] = le("format"), [ht, vt] = le(""), [$, ae] = le(null), [hn, gt] = le(0), [gn, Ie] = le(""), pe = S(se), Be = S($), Te = S(null), _t = S(null), qe = S(null);
  ne(() => {
    pe.current = se;
  }, [se]), ne(() => {
    Be.current = $;
  }, [$]);
  const R = O(() => {
    const e = k.current;
    if (!e) return;
    const o = ot(e), s = o.innerHTML, u = Gt(o), a = !u && !o.querySelector("hr");
    Lt.current = s, pn(a), mt.current.onChange?.({
      html: s,
      markdown: Kt(o),
      text: u,
      empty: a
    });
  }, []), Ae = O(() => {
    const { stack: e, index: o } = Me.current;
    mt.current.onHistoryChange?.({
      canUndo: o > 0,
      canRedo: o < e.length - 1
    });
  }, []), H = O(
    (e, o = !1) => {
      const s = k.current;
      if (!s) return;
      const u = {
        html: s.innerHTML.replace(/ data-hint=""/g, ""),
        selection: ct(s),
        kind: e,
        at: Date.now()
      }, a = Me.current, f = a.stack[a.index];
      if (f && f.html === u.html) {
        f.selection = u.selection;
        return;
      }
      e === "type" && f?.kind === "type" && a.index > 0 && u.at - f.at < 1e3 && !o ? a.stack[a.index] = { ...u, at: f.at } : (a.stack = a.stack.slice(0, a.index + 1), a.stack.push(u), a.stack.length > 300 && a.stack.shift(), a.index = a.stack.length - 1), Ae();
    },
    [Ae]
  ), Je = O(
    (e) => {
      const o = k.current;
      o && (o.innerHTML = e.html, qe.current = null, o.focus({ preventScroll: !0 }), ze(o, e.selection), R(), Ae());
    },
    [R, Ae]
  ), Pe = O(() => {
    const e = Me.current;
    e.index <= 0 || (e.index -= 1, ae(null), Je(e.stack[e.index]), Ie("Undone"));
  }, [Je]), Re = O(() => {
    const e = Me.current;
    e.index >= e.stack.length - 1 || (e.index += 1, ae(null), Je(e.stack[e.index]), Ie("Redone"));
  }, [Je]), P = O(() => {
    const e = k.current, o = xe.current;
    if (!e || !o || oe.current) return;
    const s = window.getSelection(), a = !!s?.rangeCount && e.contains(s.anchorNode) ? s.getRangeAt(0) : null, f = a ? M(e, a.startContainer) : null, p = a?.collapsed && f && !D(f) && f.nodeName !== "PRE" ? f : null;
    if (qe.current !== p && (qe.current?.removeAttribute("data-hint"), p?.setAttribute("data-hint", ""), qe.current = p), !a) {
      pe.current !== "link" && Se(null), ae(null);
      return;
    }
    const w = z(a.startContainer) ? a.startContainer : a.startContainer.parentElement, N = (G) => {
      const v = w?.closest(G);
      return !!v && e.contains(v);
    }, y = w?.closest("a"), m = f?.nodeName === "LI" ? f.parentElement?.nodeName.toLowerCase() ?? "ul" : null, C = {
      bold: N("strong, b"),
      italic: N("em, i"),
      strike: N("s, strike, del"),
      code: N("code") && !N("pre"),
      link: y && e.contains(y) ? y.getAttribute("href") : null,
      block: m ?? f?.nodeName.toLowerCase() ?? "p"
    };
    mn(
      (G) => Object.keys(C).every(
        (v) => G[v] === C[v]
      ) ? G : C
    );
    const b = Be.current;
    if (b) {
      const G = a.collapsed && a.startContainer === b.node && a.startOffset > b.offset && b.node.data[b.offset] === "/", v = G ? b.node.data.slice(b.offset + 1, a.startOffset) : "";
      !G || v.length > 24 || /^\s/.test(v) || /\s\s/.test(v) ? ae(null) : v !== b.query && ae({ ...b, query: v });
    }
    const X = !!w?.closest("pre");
    if (a.collapsed || Qe.current || X || Be.current || E) {
      pe.current !== "link" && Se(null);
      return;
    }
    const Q = a.getClientRects(), ee = Q.length ? Q[0] : a.getBoundingClientRect(), te = a.getBoundingClientRect(), L = o.getBoundingClientRect(), q = ee.top - Vt(o).top < 60;
    Se({
      x: te.left + te.width / 2 - L.left,
      y: q ? te.bottom - L.top + 8 : ee.top - L.top - 8,
      below: q
    });
  }, [E]), j = O(
    (e) => {
      const o = k.current;
      if (o) {
        oe.current = !0;
        try {
          e(), rt(o);
        } finally {
          oe.current = !1;
        }
        H("command"), R(), P();
      }
    },
    [R, H, P]
  ), ie = O((e) => {
    const o = k.current;
    o && (o.innerHTML = Ft(e) || "<p><br></p>", o.querySelectorAll("p, h1, h2, h3, li, blockquote, pre").forEach((s) => J(s)), qe.current = null);
  }, []), yn = S({ value: t, defaultValue: r, defaultMarkdown: l, autoFocus: x });
  Fe(() => {
    const e = k.current;
    if (!e) return;
    const o = yn.current;
    ie(
      o.value ?? o.defaultValue ?? (o.defaultMarkdown !== void 0 ? xt(o.defaultMarkdown) : "<p><br></p>")
    ), Me.current = {
      stack: [
        { html: e.innerHTML, selection: null, kind: "command", at: 0 }
      ],
      index: 0
    }, R(), Ae(), o.autoFocus && (e.focus(), ze(e, null));
  }, [R, ie, Ae]), ne(() => {
    t === void 0 || t === Lt.current || (ie(t), H("command"), R());
  }, [R, ie, H, t]);
  const bn = O((e) => {
    const o = k.current, s = window.getSelection();
    if (!o || !e || !s?.rangeCount) return !1;
    const u = s.getRangeAt(0);
    if (!u.collapsed) return !1;
    const a = M(o, u.startContainer);
    if (!a || a.nodeName === "PRE") return !1;
    const f = Xt(a, u), p = a.nodeName === "P" || a.nodeName === "DIV";
    if (e === " " && p && a.parentElement === o) {
      const C = [
        [/^# $/, "h1"],
        [/^## $/, "h2"],
        [/^### $/, "h3"],
        [/^[-*+] $/, "ul"],
        [/^\d+[.)] $/, "ol"],
        [/^> $/, "blockquote"]
      ].find(([b]) => b.test(f));
      if (C) {
        const b = document.createRange();
        b.setStart(a, 0), b.setEnd(u.startContainer, u.startOffset), b.deleteContents();
        const X = Ne(a, C[1]);
        return K(X), !0;
      }
    }
    if (e === "-" && p && a.parentElement === o && f === "---" && D(a) === "---") {
      const m = document.createElement("hr");
      return B(a, m), K(Tt(m)), !0;
    }
    if (e === "`" && p && a.parentElement === o && f === "```" && D(a) === "```") {
      a.textContent = "";
      const m = Ne(a, "pre");
      return K(m), !0;
    }
    const w = u.startContainer;
    if (!re(w) || w.parentElement?.closest("code")) return !1;
    const N = w.data.slice(0, u.startOffset), y = [
      [/(\*\*|__)([^*_\s](?:[^*_]*[^*_\s])?)\1$/, "strong"],
      [/~~([^~\s](?:[^~]*[^~\s])?)~~$/, "s"],
      [/`([^`]+)`$/, "code"],
      [/(?:^|[^*\w])(\*([^*\s](?:[^*]*[^*\s])?)\*)$/, "em"],
      [/(?:^|[^_\w])(_([^_\s](?:[^_]*[^_\s])?)_)$/, "em"]
    ];
    for (const [m, C] of y) {
      const b = m.exec(N);
      if (!b) continue;
      const X = C === "em" ? b[1] : b[0], Q = C === "em" ? b[2] : C === "code" || C === "s" ? b[1] : b[2], ee = u.startOffset - X.length;
      w.splitText(u.startOffset);
      const te = w.splitText(ee), L = document.createElement(C);
      L.textContent = Q, B(te, L);
      const q = document.createTextNode("​");
      return U(L, q), de(q, 1), !0;
    }
    return !1;
  }, []), En = O((e) => {
    const o = k.current, s = xe.current, u = window.getSelection();
    if (e !== "/" || !o || !s || !u?.rangeCount) return;
    const a = u.getRangeAt(0), f = a.startContainer;
    if (!a.collapsed || !re(f) || f.parentElement?.closest("pre, code"))
      return;
    const p = a.startOffset - 1;
    if (f.data[p] !== "/" || p > 0 && !/[\s\u00a0\u200b]/.test(f.data[p - 1]))
      return;
    const w = document.createRange();
    w.setStart(f, p), w.setEnd(f, p + 1);
    const N = w.getBoundingClientRect(), y = s.getBoundingClientRect(), m = Vt(s), C = m.bottom - N.bottom < 330 && N.top - m.top > m.bottom - N.bottom, b = C ? N.top - m.top - 12 : m.bottom - N.bottom - 12;
    ae({
      node: f,
      offset: p,
      query: "",
      x: Math.max(0, Math.min(N.left - y.left - 8, y.width - 244)),
      y: C ? N.top - y.top - 6 : N.bottom - y.top + 6,
      above: C,
      max: Math.max(150, b)
    }), gt(0), Se(null);
  }, []), me = vn(() => {
    const e = $?.query.trim().toLowerCase() ?? "";
    return e ? Jt.filter(
      (o) => `${o.label} ${o.keywords}`.toLowerCase().split(/\s+/).some((s) => s.startsWith(e)) || o.label.toLowerCase().includes(e)
    ) : Jt;
  }, [$?.query]), he = Math.min(
    hn,
    Math.max(0, me.length - 1)
  ), ge = !!$ && me.length > 0, Ye = O(
    (e, o) => {
      const s = k.current, u = window.getSelection();
      if (!s || !u?.rangeCount) return;
      const a = u.getRangeAt(0), f = ct(s), p = o ?? M(s, a.startContainer);
      if (!p) return;
      if (e === "hr") {
        const m = p.nodeName === "LI" ? p.closest("ul, ol") : p, C = document.createElement("hr");
        !D(p) && p.nodeName !== "LI" ? B(p, C) : U(m, C), K(Tt(C));
        return;
      }
      const w = a.collapsed ? [p] : Array.from(
        s.querySelectorAll(
          "p, h1, h2, h3, li, blockquote, pre"
        )
      ).filter(
        (m) => a.intersectsNode(m) && !m.querySelector("p, li")
      ), N = (m) => m.nodeName === "LI" ? m.parentElement.nodeName.toLowerCase() : m.nodeName.toLowerCase(), y = w.every((m) => N(m) === e);
      if (w.forEach((m) => {
        (y || N(m) !== e) && Ne(m, e);
      }), ze(s, f), e === "pre") {
        const m = M(s, window.getSelection()?.anchorNode ?? null);
        m && !m.nextElementSibling && Tt(m);
      }
    },
    []
  ), Ot = (e) => {
    const o = Be.current, s = k.current;
    if (!e || !o || !s) return;
    const u = window.getSelection(), a = u?.rangeCount && u.getRangeAt(0).startContainer === o.node ? u.getRangeAt(0).startOffset : o.offset + 1 + o.query.length;
    ae(null), j(() => {
      o.node.deleteData(o.offset, Math.max(1, a - o.offset));
      const f = M(s, o.node);
      de(o.node, o.offset), f && (J(f), Ye(e.type, f));
    }), Ie(`${e.label} added`);
  }, ce = (e) => j(() => {
    const o = k.current, s = window.getSelection();
    if (!s?.rangeCount) return;
    const u = s.getRangeAt(0);
    if (e !== "code") {
      document.execCommand("styleWithCSS", !1, "false"), document.execCommand(e === "strike" ? "strikeThrough" : e);
      return;
    }
    const f = (z(u.startContainer) ? u.startContainer : u.startContainer.parentElement)?.closest("code");
    if (f && o.contains(f) && !f.closest("pre")) {
      const N = document.createTextNode(f.textContent ?? "");
      B(f, N);
      const y = document.createRange();
      y.selectNodeContents(N), s.removeAllRanges(), s.addRange(y);
      return;
    }
    if (u.collapsed || M(o, u.startContainer) !== M(o, u.endContainer))
      return;
    const p = document.createElement("code");
    p.textContent = u.toString(), u.deleteContents(), u.insertNode(p);
    const w = document.createRange();
    w.selectNodeContents(p), s.removeAllRanges(), s.addRange(w);
  }), $t = () => {
    const e = k.current, o = window.getSelection();
    if (!e || !o?.rangeCount) return;
    let s = o.getRangeAt(0);
    const a = (z(s.startContainer) ? s.startContainer : s.startContainer.parentElement)?.closest("a");
    a && e.contains(a) && (s = document.createRange(), s.selectNodeContents(a), o.removeAllRanges(), o.addRange(s)), !s.collapsed && (Te.current = s.cloneRange(), vt(a?.getAttribute("href") ?? ""), Ge("link"), pe.current = "link", P(), requestAnimationFrame(
      () => _t.current?.focus({ preventScroll: !0 })
    ));
  }, yt = (e = !0) => {
    Ge("format"), pe.current = "format";
    const o = k.current, s = Te.current;
    if (Te.current = null, e && o && s) {
      o.focus({ preventScroll: !0 });
      const u = window.getSelection();
      u?.removeAllRanges(), u?.addRange(s);
    }
    P();
  }, Dt = (e = !1) => {
    const o = Te.current, s = k.current, u = hr(ht);
    if (!o || !s) {
      yt();
      return;
    }
    s.focus({ preventScroll: !0 });
    const a = window.getSelection();
    a.removeAllRanges(), a.addRange(o), j(() => {
      const p = (z(o.startContainer) ? o.startContainer : o.startContainer.parentElement)?.closest("a");
      if (e || !u) {
        p && s.contains(p) ? B(p, ...Array.from(p.childNodes)) : document.execCommand("unlink");
        return;
      }
      if (p && s.contains(p) && o.toString() === p.textContent) {
        p.setAttribute("href", u);
        return;
      }
      if (M(s, o.startContainer) !== M(s, o.endContainer)) {
        document.execCommand("createLink", !1, u);
        return;
      }
      const w = o.extractContents();
      w.querySelectorAll("a").forEach(
        (m) => B(m, ...Array.from(m.childNodes))
      );
      const N = document.createElement("a");
      N.setAttribute("href", u), N.appendChild(w), o.insertNode(N);
      const y = document.createRange();
      y.setStartAfter(N), y.collapse(!0), a.removeAllRanges(), a.addRange(y);
    }), Te.current = null, Ge("format"), pe.current = "format", Se(null), Ie(e || !u ? "Link removed" : "Link added");
  }, Ht = O((e) => {
    const o = k.current, s = window.getSelection();
    if (!s?.rangeCount) return;
    let u = s.getRangeAt(0);
    u.collapsed || (u.deleteContents(), u = s.getRangeAt(0));
    const a = M(o, u.startContainer);
    if (!a) return;
    if (a.nodeName === "PRE") {
      const m = a.textContent ?? "", C = Xt(a, u).length, b = m.slice(0, C), X = m.slice(C);
      if (!X.replace(/\n$/, "") && b.endsWith(`
`) && !e) {
        a.textContent = b.slice(0, -1) || "", J(a);
        const Q = document.createElement("p");
        Q.appendChild(document.createElement("br")), U(a, Q), K(Q);
        return;
      }
      a.textContent = b + `
` + (X || `
`), de(a.firstChild, C + 1);
      return;
    }
    if (e) {
      const m = document.createElement("br");
      u.insertNode(m), (!m.nextSibling || re(m.nextSibling) && !m.nextSibling.data && !m.nextSibling.nextSibling) && U(m, document.createElement("br"));
      const C = document.createRange();
      C.setStartAfter(m), C.collapse(!0), s.removeAllRanges(), s.addRange(C);
      return;
    }
    if (a.nodeName === "LI" && !D(a) && !a.querySelector("ul, ol")) {
      K(We(a));
      return;
    }
    if (a.nodeName === "BLOCKQUOTE" && !D(a)) {
      K(Ne(a, "p"));
      return;
    }
    const f = document.createRange();
    f.setStart(u.startContainer, u.startOffset), f.setEnd(a, a.childNodes.length);
    const p = !f.toString().replace(Y, "") && !f.cloneContents().querySelector("ul, ol"), w = /^H[1-3]$/.test(a.nodeName), N = f.extractContents(), y = document.createElement(
      w && p ? "p" : a.nodeName.toLowerCase()
    );
    w && p || y.appendChild(N), w && p && y.appendChild(document.createElement("br")), U(a, y), a.querySelectorAll(":scope > br:last-child").forEach((m) => {
      D(a) && m.remove();
    }), J(a), J(y), D(y) || y.querySelectorAll("strong, em, s, code, a").forEach((m) => {
      D(m) || m.remove();
    }), J(y), K(y);
  }, []), Mt = O(() => {
    const e = k.current, o = window.getSelection();
    if (!o?.rangeCount) return !1;
    const s = o.getRangeAt(0), u = M(e, s.startContainer);
    if (!u || !Nr(u, s)) return !1;
    if (/^(H[1-3]|BLOCKQUOTE|PRE)$/.test(u.nodeName))
      return K(Ne(u, "p")), !0;
    if (u.nodeName === "LI")
      return K(We(u)), !0;
    const a = u.previousElementSibling;
    if (a?.nodeName === "HR")
      return a.remove(), !0;
    if (!a && !D(u) && u.nextElementSibling) {
      const f = u.nextElementSibling;
      return u.remove(), K(f), !0;
    }
    return !1;
  }, []);
  ne(() => {
    const e = k.current;
    if (!e) return;
    const o = (s) => {
      if (!E)
        switch (s.inputType) {
          case "historyUndo":
            s.preventDefault(), Pe();
            return;
          case "historyRedo":
            s.preventDefault(), Re();
            return;
          case "insertParagraph":
          case "insertLineBreak":
            if (s.preventDefault(), Be.current) return;
            j(() => Ht(s.inputType === "insertLineBreak"));
            return;
          case "deleteContentBackward": {
            const u = window.getSelection();
            if (!u?.rangeCount || !u.getRangeAt(0).collapsed)
              return;
            oe.current = !0;
            let a = !1;
            try {
              a = Mt();
            } finally {
              oe.current = !1;
            }
            a && (s.preventDefault(), rt(e), H("command"), R(), P());
            return;
          }
          case "insertText": {
            const u = window.getSelection();
            if (!u?.rangeCount || M(e, u.anchorNode) || e.querySelector("p, h1, h2, h3, li, pre, blockquote"))
              return;
            s.preventDefault();
            const a = document.createElement("p"), f = document.createTextNode(s.data ?? "");
            a.appendChild(f), e.replaceChildren(a), de(f, f.length), H("type"), R(), P();
            return;
          }
          case "insertFromDrop":
            s.preventDefault();
            return;
          case "formatUnderline":
            s.preventDefault();
            return;
        }
    };
    return e.addEventListener("beforeinput", o), () => e.removeEventListener("beforeinput", o);
  }, [
    Mt,
    R,
    Ht,
    E,
    H,
    Re,
    j,
    P,
    Pe
  ]);
  const Nn = (e) => {
    if (oe.current) return;
    const o = k.current, s = e.nativeEvent;
    if (s.isComposing) return;
    oe.current = !0;
    let u = !1;
    try {
      rt(o), s.inputType === "insertText" && (u = bn(s.data));
    } finally {
      oe.current = !1;
    }
    u ? (rt(o), H("command"), Ie("Formatted")) : H(
      "type",
      s.data === " " || s.inputType !== Rt.current
    ), Rt.current = s.inputType, R(), !u && s.inputType === "insertText" && En(s.data), P();
  }, Cn = () => xe.current?.querySelector(`[data-toolbar="${fe}"] button`)?.focus(), kn = (e) => {
    if (E) return;
    const o = e.metaKey || e.ctrlKey, s = e.key.toLowerCase();
    if (ge) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(), pt.current = !0, gt(
          (he + (e.key === "ArrowDown" ? 1 : -1) + me.length) % me.length
        );
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault(), Ot(me[he]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault(), e.stopPropagation(), ae(null);
        return;
      }
    }
    if (o && s === "z") {
      e.preventDefault(), e.shiftKey ? Re() : Pe();
      return;
    }
    if (o && s === "y") {
      e.preventDefault(), Re();
      return;
    }
    if (o && !e.shiftKey && s === "b") {
      e.preventDefault(), ce("bold");
      return;
    }
    if (o && !e.shiftKey && s === "i") {
      e.preventDefault(), ce("italic");
      return;
    }
    if (o && e.shiftKey && s === "x") {
      e.preventDefault(), ce("strike");
      return;
    }
    if (o && s === "e") {
      e.preventDefault(), ce("code");
      return;
    }
    if (o && s === "k") {
      e.preventDefault(), $t();
      return;
    }
    if (o && s === "u") {
      e.preventDefault();
      return;
    }
    if (e.altKey && e.key === "F10" && I) {
      e.preventDefault(), Cn();
      return;
    }
    if (e.key === "Tab") {
      const u = k.current, a = window.getSelection(), f = a?.rangeCount ? M(u, a.anchorNode) : null;
      f?.nodeName === "LI" ? (e.preventDefault(), j(() => {
        const p = ct(u);
        e.shiftKey ? We(f) : wr(f), ze(u, p);
      })) : f?.nodeName === "PRE" && !e.shiftKey && (e.preventDefault(), j(() => {
        const p = a.getRangeAt(0);
        p.deleteContents();
        const w = document.createTextNode("  ");
        p.insertNode(w), de(w, 2), f.normalize();
      }));
    }
  }, wn = (e) => {
    if (E) return;
    e.preventDefault();
    const o = k.current, s = e.clipboardData.getData("text/html"), u = e.clipboardData.getData("text/plain");
    j(() => {
      const a = window.getSelection();
      if (!a?.rangeCount) return;
      const f = a.getRangeAt(0);
      f.deleteContents();
      const p = M(o, f.startContainer), w = /(^|\n)\s*(#{1,3}\s|[-*+]\s|\d+[.)]\s|>|```)|\*\*|`[^`]+`|\[[^\]]+\]\(/.test(
        u
      ), N = s ? Ft(s) : w || u.includes(`

`) ? xt(u) : "", y = N ? ln(N) : null, m = y && y.children.length === 1 && y.firstElementChild.nodeName === "P";
      if (!y || !p || p.nodeName === "PRE" || p.nodeName === "LI" && !m) {
        const L = p?.nodeName === "PRE" ? u : u.replace(/\s*\n\s*/g, " "), q = document.createTextNode(L);
        f.insertNode(q), de(q, q.length);
        return;
      }
      if (m) {
        const L = Array.from(y.firstElementChild.childNodes), q = L[L.length - 1], G = document.createDocumentFragment();
        if (L.forEach((v) => G.appendChild(v)), f.insertNode(G), q) {
          const v = document.createRange();
          v.setStartAfter(q), v.collapse(!0), a.removeAllRanges(), a.addRange(v);
        }
        return;
      }
      const C = document.createRange();
      C.setStart(f.startContainer, f.startOffset), C.setEnd(p, p.childNodes.length);
      const b = document.createElement(
        p.nodeName === "LI" ? "p" : p.nodeName.toLowerCase()
      );
      b.appendChild(C.extractContents());
      const X = p.nodeName === "LI" ? p.closest("ul, ol") : p, Q = Array.from(y.childNodes);
      let ee = X;
      Q.forEach((L) => {
        U(ee, L), z(L) && (ee = L);
      }), (D(b) || b.querySelector("br")) && (U(ee, b), J(b)), !D(p) && p.nodeName === "P" && p.remove();
      const te = document.createRange();
      te.selectNodeContents(ee), te.collapse(!1), a.removeAllRanges(), a.addRange(te);
    });
  };
  ne(() => {
    let e = 0;
    const o = () => {
      cancelAnimationFrame(e), e = requestAnimationFrame(P);
    }, s = () => {
      Qe.current && (Qe.current = !1, o());
    };
    return document.addEventListener("selectionchange", o), document.addEventListener("pointerup", s), () => {
      cancelAnimationFrame(e), document.removeEventListener("selectionchange", o), document.removeEventListener("pointerup", s);
    };
  }, [P]), ne(() => {
    if (se !== "link") return;
    const e = (o) => {
      xe.current?.querySelector(`[data-toolbar="${fe}"]`)?.contains(o.target) || (Te.current = null, Ge("format"), pe.current = "format", Se(null));
    };
    return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
  }, [se, fe]), _n(
    Xe,
    () => ({
      focus: () => k.current?.focus(),
      getHTML: () => k.current ? ot(k.current).innerHTML : "",
      getMarkdown: () => k.current ? Kt(ot(k.current)) : "",
      getText: () => k.current ? Gt(ot(k.current)) : "",
      setHTML: (e) => {
        ie(e), H("command"), R();
      },
      setMarkdown: (e) => {
        ie(xt(e)), H("command"), R();
      },
      clear: () => {
        ie("<p><br></p>"), H("command"), R();
      },
      undo: Pe,
      redo: Re,
      get element() {
        return k.current;
      }
    }),
    [R, ie, H, Re, Pe]
  );
  const Le = be(0), ve = be(0), Z = be(0), _e = be(0), Ze = S(!1), xn = $n(
    Z,
    (e) => e > 0 ? "visible" : "hidden"
  ), bt = S({ width: 0, height: 0 }), It = O(
    (e, o) => {
      if (bt.current = { width: e, height: o }, !Ze.current || _ || Z.get() === 0) {
        Z.jump(e), _e.jump(o);
        return;
      }
      Ee(Z, e, ft), Ee(_e, o, ft);
    },
    [_, _e, Z]
  ), Sn = !!I && !E, et = S(0), tt = S(null), je = O(() => {
    const e = tt.current;
    if (!e) return;
    const { width: o, height: s } = bt.current;
    Le.get() !== e.x && Le.jump(e.x), ve.get() !== e.y && ve.jump(e.y), o && Z.get() !== o && (Z.jump(o), _e.jump(s));
  }, [_e, Z, Le, ve]);
  Fe(() => {
    if (!I) {
      Ze.current = !1, tt.current = null, cancelAnimationFrame(et.current);
      return;
    }
    const e = xe.current, o = (bt.current.width || 280) / 2, s = e ? Math.max(o + 4, Math.min(I.x, e.offsetWidth - o - 4)) : I.x;
    if (!Ze.current || _) {
      tt.current = { x: s, y: I.y }, je(), cancelAnimationFrame(et.current), et.current = requestAnimationFrame(() => {
        je(), Ze.current = !0, tt.current = null;
      });
      return;
    }
    Ee(Le, s, st), Ee(ve, I.y, st);
  }, [I, je, _, Le, ve]), ne(() => {
    I && je();
  }, [I, je]), ne(() => () => cancelAnimationFrame(et.current), []);
  const Et = se === "link" ? 1 : -1, Bt = S(null), Ke = be(0), ye = be(0), nt = be("auto"), qt = S(null), Pt = S(null), Nt = $?.max ?? 320, Ct = S(!1), kt = S(!1);
  Fe(() => {
    const e = Bt.current?.querySelector(
      `[data-index="${he}"]`
    );
    if (!e) return;
    if (_ || !kt.current || ye.get() === 0) {
      Ke.jump(e.offsetTop), ye.jump(e.offsetHeight), kt.current = !0;
      return;
    }
    pt.current ? (Ke.jump(e.offsetTop), ye.jump(e.offsetHeight)) : (Ee(Ke, e.offsetTop, st), Ee(ye, e.offsetHeight, st));
    const o = Pt.current;
    if (o) {
      const s = e.offsetTop + Ue, u = s + e.offsetHeight;
      s - Ue < o.scrollTop ? o.scrollTop = s - Ue : u + Ue > o.scrollTop + o.clientHeight && (o.scrollTop = u + Ue - o.clientHeight);
    }
  }, [ye, Ke, _, he, me, ge]), Fe(() => {
    if (!ge) {
      Ct.current = !1, kt.current = !1;
      return;
    }
    const e = qt.current;
    if (!e) return;
    const o = () => {
      const u = Math.min(e.offsetHeight, Nt);
      if (!Ct.current || _) {
        nt.jump(u), Ct.current = !0;
        return;
      }
      Ee(nt, u, xr);
    };
    if (o(), typeof ResizeObserver > "u") return;
    const s = new ResizeObserver(o);
    return s.observe(e), () => s.disconnect();
  }, [ye, nt, _, Nt, ge]);
  const Tn = (e) => {
    if (se !== "format") return;
    const o = Array.from(
      e.currentTarget.querySelectorAll("button")
    ), s = o.indexOf(document.activeElement);
    e.key === "ArrowRight" || e.key === "ArrowLeft" ? (e.preventDefault(), o[(s + (e.key === "ArrowRight" ? 1 : -1) + o.length) % o.length]?.focus()) : e.key === "Escape" && (e.preventDefault(), k.current?.focus(), P());
  }, jt = (e) => `${fe}-slash-${e}`, An = {
    "--placeholder": JSON.stringify(i),
    "--hint": JSON.stringify(h)
  };
  return /* @__PURE__ */ Oe(
    "div",
    {
      ref: xe,
      className: [T.root, W].filter(Boolean).join(" "),
      style: we,
      children: [
        /* @__PURE__ */ g(
          "div",
          {
            ref: k,
            className: T.editor,
            style: An,
            contentEditable: !E,
            suppressContentEditableWarning: !0,
            role: "textbox",
            "aria-multiline": "true",
            "aria-label": ke,
            "aria-readonly": E || void 0,
            "aria-controls": ge ? `${fe}-slash` : void 0,
            "aria-activedescendant": ge ? jt(he) : void 0,
            "data-empty": fn || void 0,
            spellCheck: !0,
            onInput: Nn,
            onKeyDown: kn,
            onPaste: wn,
            onDrop: (e) => e.preventDefault(),
            onPointerDown: () => {
              Qe.current = !0;
            },
            onCompositionEnd: () => {
              H("type", !0), R();
            }
          }
        ),
        /* @__PURE__ */ g("span", { className: T.srOnly, "aria-live": "polite", children: gn }),
        /* @__PURE__ */ g(wt, { children: Sn && /* @__PURE__ */ g(
          at.div,
          {
            "data-toolbar": fe,
            role: "toolbar",
            "aria-label": "Formatting",
            className: T.toolbar,
            "data-below": I.below || void 0,
            style: {
              left: Le,
              top: ve,
              width: Z,
              height: _e,
              visibility: xn,
              transformOrigin: I.below ? "50% 0" : "50% 100%"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: I.below ? -4 : 4 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: _ ? { opacity: 0 } : {
              opacity: 0,
              scale: 0.96,
              transition: {
                duration: $e.exit * 0.8,
                ease: dt
              }
            },
            transition: _ ? { duration: $e.fast } : {
              ...Ve.snappy,
              opacity: { duration: $e.fast, ease: ut }
            },
            onKeyDown: Tn,
            children: /* @__PURE__ */ g(wt, { initial: !1, custom: Et, children: se === "format" ? /* @__PURE__ */ g(
              en,
              {
                direction: Et,
                reduced: _,
                onSize: It,
                children: /* @__PURE__ */ Oe("div", { className: T.row, children: [
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Bold",
                      pressed: V.bold,
                      shortcut: "⌘B",
                      onPress: () => ce("bold"),
                      children: /* @__PURE__ */ g(Hn, { ...A })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Italic",
                      pressed: V.italic,
                      shortcut: "⌘I",
                      onPress: () => ce("italic"),
                      children: /* @__PURE__ */ g(Mn, { ...A })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Strikethrough",
                      pressed: V.strike,
                      shortcut: "⌘⇧X",
                      onPress: () => ce("strike"),
                      children: /* @__PURE__ */ g(In, { ...A })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Inline code",
                      pressed: V.code,
                      shortcut: "⌘E",
                      onPress: () => ce("code"),
                      children: /* @__PURE__ */ g(Bn, { ...A })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: V.link ? "Edit link" : "Link",
                      pressed: !!V.link,
                      shortcut: "⌘K",
                      onPress: $t,
                      children: /* @__PURE__ */ g(qn, { ...A })
                    }
                  ),
                  /* @__PURE__ */ Oe("span", { className: T.blockTools, children: [
                    /* @__PURE__ */ g("span", { className: T.divider, "aria-hidden": "true" }),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Heading 1",
                        pressed: V.block === "h1",
                        onPress: () => j(() => Ye("h1")),
                        children: /* @__PURE__ */ g(tn, { ...A })
                      }
                    ),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Heading 2",
                        pressed: V.block === "h2",
                        onPress: () => j(() => Ye("h2")),
                        children: /* @__PURE__ */ g(nn, { ...A })
                      }
                    ),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Quote",
                        pressed: V.block === "blockquote",
                        onPress: () => j(() => Ye("blockquote")),
                        children: /* @__PURE__ */ g(rn, { ...A })
                      }
                    )
                  ] })
                ] })
              },
              "format"
            ) : /* @__PURE__ */ g(
              en,
              {
                direction: Et,
                reduced: _,
                onSize: It,
                children: /* @__PURE__ */ Oe(
                  "form",
                  {
                    className: T.linkRow,
                    onSubmit: (e) => {
                      e.preventDefault(), Dt();
                    },
                    children: [
                      /* @__PURE__ */ g(
                        "button",
                        {
                          type: "button",
                          className: T.tool,
                          "aria-label": "Back to formatting",
                          onClick: () => yt(),
                          children: /* @__PURE__ */ g(Pn, { ...A })
                        }
                      ),
                      /* @__PURE__ */ g(
                        "input",
                        {
                          ref: _t,
                          className: T.linkInput,
                          value: ht,
                          onChange: (e) => vt(e.target.value),
                          onKeyDown: (e) => {
                            e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), yt());
                          },
                          placeholder: "Paste or type a link",
                          "aria-label": "Link address",
                          inputMode: "url",
                          autoComplete: "off",
                          spellCheck: !1
                        }
                      ),
                      V.link && /* @__PURE__ */ g(
                        "button",
                        {
                          type: "button",
                          className: T.tool,
                          "aria-label": "Remove link",
                          onClick: () => Dt(!0),
                          children: /* @__PURE__ */ g(jn, { ...A })
                        }
                      ),
                      /* @__PURE__ */ g(
                        "button",
                        {
                          type: "submit",
                          className: T.apply,
                          "aria-label": "Apply link",
                          "data-ready": !!ht.trim() || void 0,
                          children: /* @__PURE__ */ g(Kn, { size: 16, strokeWidth: 2, "aria-hidden": "true" })
                        }
                      )
                    ]
                  }
                )
              },
              "link"
            ) })
          },
          "toolbar"
        ) }),
        /* @__PURE__ */ g(wt, { children: ge && $ && /* @__PURE__ */ g(
          at.div,
          {
            ref: Pt,
            className: T.slash,
            "data-above": $.above || void 0,
            style: {
              left: $.x,
              top: $.y,
              height: nt,
              maxHeight: Nt,
              transformOrigin: $.above ? "16px 100%" : "16px 0"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: $.above ? 4 : -4 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: _ ? { opacity: 0 } : {
              opacity: 0,
              scale: 0.97,
              transition: {
                duration: $e.exit * 0.8,
                ease: dt
              }
            },
            transition: _ ? { duration: $e.fast } : {
              ...Ve.snappy,
              opacity: { duration: $e.fast, ease: ut }
            },
            onMouseDown: (e) => e.preventDefault(),
            children: /* @__PURE__ */ g("div", { ref: qt, className: T.slashBody, children: /* @__PURE__ */ Oe(
              "ul",
              {
                ref: Bt,
                id: `${fe}-slash`,
                role: "listbox",
                "aria-label": "Blocks",
                className: T.slashList,
                children: [
                  /* @__PURE__ */ g(
                    at.li,
                    {
                      "aria-hidden": "true",
                      className: T.slashHighlight,
                      style: { y: Ke, height: ye }
                    }
                  ),
                  me.map((e, o) => /* @__PURE__ */ Oe(
                    "li",
                    {
                      id: jt(o),
                      role: "option",
                      "aria-selected": o === he,
                      "data-index": o,
                      className: T.slashOption,
                      onPointerMove: () => {
                        pt.current = !1, o !== he && gt(o);
                      },
                      onClick: () => Ot(e),
                      children: [
                        /* @__PURE__ */ g("span", { className: T.slashIcon, children: e.icon }),
                        /* @__PURE__ */ g("span", { className: T.slashLabel, children: e.label }),
                        e.hint && /* @__PURE__ */ g("kbd", { className: T.slashHint, children: e.hint })
                      ]
                    },
                    e.type
                  ))
                ]
              }
            ) })
          },
          `${$.offset}-${$.y}`
        ) })
      ]
    }
  );
});
export {
  $r as RichTextEditor,
  $r as default,
  Kt as htmlToMarkdown,
  xt as markdownToHtml,
  hr as normalizeUrl,
  Ft as sanitizeHtml
};
