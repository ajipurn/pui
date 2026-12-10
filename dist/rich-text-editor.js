import "./rich-text-editor.css";
import { jsxs as Oe, jsx as g } from "react/jsx-runtime";
import { forwardRef as Rn, useId as An, useRef as S, useEffect as ne, useState as le, useCallback as O, useLayoutEffect as Ue, useMemo as Ln, useImperativeHandle as vn } from "react";
import { useReducedMotion as _n, useMotionValue as ye, useTransform as On, animate as Ee, AnimatePresence as kt, motion as st, useIsPresent as $n } from "motion/react";
import { Bold as Dn, Italic as Hn, Strikethrough as Mn, Code as In, Link as Bn, Heading1 as en, Heading2 as tn, Quote as nn, ArrowLeft as qn, Unlink as Pn, Check as jn, Pilcrow as Kn, Heading3 as Un, List as Fn, ListOrdered as zn, SquareCode as Wn, Minus as Vn } from "lucide-react";
import { m as Ce } from "./chunks/pui-foundation-BrmobllZ.js";
const Xn = "_root_6ma45_2", Qn = "_editor_6ma45_12", Gn = "_toolbar_6ma45_93", Jn = "_face_6ma45_104", Yn = "_row_6ma45_107", Zn = "_linkRow_6ma45_108", er = "_blockTools_6ma45_109", tr = "_divider_6ma45_112", nr = "_tool_6ma45_93", rr = "_linkInput_6ma45_134", or = "_apply_6ma45_147", sr = "_slash_6ma45_165", ar = "_slashBody_6ma45_180", ir = "_slashList_6ma45_181", cr = "_slashHighlight_6ma45_182", lr = "_slashOption_6ma45_183", ur = "_slashIcon_6ma45_198", dr = "_slashLabel_6ma45_199", fr = "_slashHint_6ma45_200", mr = "_srOnly_6ma45_202", T = {
  root: Xn,
  editor: Qn,
  toolbar: Gn,
  face: Jn,
  row: Yn,
  linkRow: Zn,
  blockTools: er,
  divider: tr,
  tool: nr,
  linkInput: rr,
  apply: or,
  slash: sr,
  slashBody: ar,
  slashList: ir,
  slashHighlight: cr,
  slashOption: lr,
  slashIcon: ur,
  slashLabel: dr,
  slashHint: fr,
  srOnly: mr
}, Y = /\u200b/g, rn = (n) => n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), on = (n) => /^(https?:|mailto:|tel:|\/|#)/i.test(n.trim());
function pr(n) {
  const t = n.trim();
  return t ? /^[a-z][a-z\d+.-]*:/i.test(t) || t.startsWith("/") || t.startsWith("#") ? t : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? `mailto:${t}` : `https://${t}` : "";
}
function at(n) {
  const t = [];
  let r = rn(n).replace(
    /`([^`]+)`/g,
    (l, c) => `\0${t.push(c) - 1}\0`
  );
  return r = r.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (l, c, d) => on(d) ? `<a href="${d}">${c}</a>` : c
  ), r = r.replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, "<strong>$2</strong>"), r = r.replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<s>$1</s>"), r = r.replace(/(^|[^\w*])\*(?=\S)([^*]*?\S)\*(?!\*)/g, "$1<em>$2</em>"), r = r.replace(/(^|[^\w_])_(?=\S)([^_]*?\S)_(?![\w_])/g, "$1<em>$2</em>"), r.replace(
    /\u0000(\d+)\u0000/g,
    (l, c) => `<code>${t[Number(c)]}</code>`
  );
}
function hr(n) {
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
    !d || c.indent > d.indent ? (r += `<${c.tag}><li>`, l.push({ indent: c.indent, tag: c.tag })) : d.tag !== c.tag ? (r += `</li></${d.tag}><${c.tag}><li>`, d.tag = c.tag) : r += "</li><li>", r += at(c.text);
  }
  for (; l.length; ) r += `</li></${l.pop().tag}>`;
  return r;
}
function wt(n) {
  const t = n.replace(/\r\n?/g, `
`).split(`
`), r = [], l = [], c = () => {
    l.length && (r.push(`<p>${at(l.join(" "))}</p>`), l.length = 0);
  }, d = (i) => /^\s*([-*+]|\d+[.)])\s+/.test(i);
  for (let i = 0; i < t.length; ) {
    const h = t[i];
    if (/^\s*```/.test(h)) {
      c();
      const x = [];
      for (i++; i < t.length && !/^\s*```/.test(t[i]); )
        x.push(t[i++]);
      i++, r.push(`<pre>${rn(x.join(`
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
      r.push(`<h${x}>${at(E[2])}</h${x}>`), i++;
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
        `<blockquote>${x.map(at).join("<br>")}</blockquote>`
      );
      continue;
    }
    if (d(h)) {
      c();
      const x = [];
      for (; i < t.length && d(t[i]); )
        x.push(t[i++]);
      r.push(hr(x));
      continue;
    }
    l.push(h.trim()), i++;
  }
  return c(), r.join("") || "<p><br></p>";
}
function xt(n, t) {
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
        t += xt(F(l), "**");
        break;
      case "EM":
      case "I":
        t += xt(F(l), "_");
        break;
      case "S":
      case "STRIKE":
      case "DEL":
        t += xt(F(l), "~~");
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
function sn(n, t) {
  let r = 1;
  return Array.from(n.children).filter((l) => l.nodeName === "LI").map((l) => {
    const c = n.nodeName === "OL" ? `${r++}. ` : "- ", d = Array.from(l.children).filter((i) => i.nodeName === "UL" || i.nodeName === "OL").map(
      (i) => sn(i, t + " ".repeat(c.length))
    );
    return [
      `${t}${c}${F(l).trim()}`,
      ...d
    ].join(`
`);
  }).join(`
`);
}
function an(n) {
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
      return sn(t, "");
    case "BLOCKQUOTE":
      return (Array.from(t.children).some(
        (c) => De.has(c.nodeName)
      ) ? Array.from(t.childNodes).map(an).filter(Boolean).join(`

`) : F(t).trim()).split(`
`).map((c) => c ? `> ${c}` : ">").join(`
`);
    default:
      return F(t).trim();
  }
}
function jt(n) {
  const t = typeof n == "string" ? cn(n) : n;
  return Array.from(t.childNodes).map(an).filter(Boolean).join(`

`);
}
function cn(n) {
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
}, ln = (n, ...t) => t.forEach((r) => n.parentNode.insertBefore(r, n)), B = (n, ...t) => {
  ln(n, ...t), n.parentNode.removeChild(n);
}, Kt = (n, ...t) => t.forEach((r) => n.appendChild(r)), gr = {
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
}, yr = /* @__PURE__ */ new Set([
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
function Ut(n) {
  const t = new DOMParser().parseFromString(n, "text/html").body, r = document.createElement("div"), l = (i, h) => {
    i.childNodes.forEach((E) => {
      if (E.nodeType === Node.TEXT_NODE) {
        h.appendChild(document.createTextNode(E.data));
        return;
      }
      if (E.nodeType !== Node.ELEMENT_NODE) return;
      const x = E;
      if (yr.has(x.nodeName)) return;
      const ke = x.getAttribute("style") ?? "";
      let W = gr[x.nodeName] ?? br[x.nodeName];
      if (x.nodeName === "B" && /font-weight:\s*(normal|[1-4]00)/.test(ke) && (W = ""), x.nodeName === "SPAN" && (W = /font-weight:\s*(bold|[6-9]00)/.test(ke) ? "strong" : /font-style:\s*italic/.test(ke) ? "em" : /line-through/.test(ke) ? "s" : ""), !W) {
        l(x, h);
        return;
      }
      const we = document.createElement(W);
      if (W === "a") {
        const Ve = x.getAttribute("href") ?? "";
        if (!on(Ve)) {
          l(x, h);
          return;
        }
        we.setAttribute("href", Ve);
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
const ct = /* @__PURE__ */ new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "LI",
  "PRE",
  "BLOCKQUOTE",
  "DIV"
]), z = (n) => !!n && n.nodeType === Node.ELEMENT_NODE, re = (n) => !!n && n.nodeType === Node.TEXT_NODE;
function Ft(n, t, r) {
  let l = 0, c = -1;
  const d = (i) => {
    if (c >= 0) return;
    if (re(i)) {
      i === t ? c = l + r : l += i.data.length;
      return;
    }
    if (!z(i)) return;
    i !== n && ct.has(i.nodeName) && (l += 1), (i.nodeName === "BR" || i.nodeName === "HR") && (l += 1);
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
function zt(n, t) {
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
        if (i !== n && ct.has(i.nodeName) && (r += 1), i.nodeName === "BR" || i.nodeName === "HR") {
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
        i.childNodes.forEach(c), !l && r === t && i !== n && ct.has(i.nodeName) && (l = [i, i.childNodes.length]);
      }
    }
  };
  if (c(n), l) return l;
  const d = n.lastChild;
  return d && z(d) && d.nodeName !== "HR" ? [d, d.childNodes.length] : [n, n.childNodes.length];
}
function it(n) {
  const t = window.getSelection();
  if (!t?.rangeCount) return null;
  const r = t.getRangeAt(0);
  return !n.contains(r.startContainer) || !n.contains(r.endContainer) ? null : {
    start: Ft(n, r.startContainer, r.startOffset),
    end: Ft(n, r.endContainer, r.endOffset)
  };
}
function Fe(n, t) {
  const r = window.getSelection();
  if (!r) return;
  const l = document.createRange();
  if (!t)
    l.selectNodeContents(n.lastElementChild ?? n), l.collapse(!1);
  else {
    const [c, d] = zt(n, t.start), [i, h] = t.end === t.start ? [c, d] : zt(n, t.end);
    l.setStart(c, d), l.setEnd(i, h);
  }
  r.removeAllRanges(), r.addRange(l);
}
function Wt(n) {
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
    if (z(r) && ct.has(r.nodeName)) return r;
    r = r.parentNode;
  }
  return null;
}
const D = (n) => (n.textContent ?? "").replace(Y, "");
function J(n) {
  n.nodeName !== "HR" && !D(n) && !n.querySelector("br, hr, ul, ol") && n.appendChild(document.createElement("br"));
}
function Vt(n, t) {
  const r = document.createRange();
  return r.setStart(n, 0), r.setEnd(t.startContainer, t.startOffset), r.toString().replace(Y, "").replace(/\u00a0/g, " ");
}
function Er(n, t) {
  if (!t.collapsed) return !1;
  const r = document.createRange();
  return r.setStart(n, 0), r.setEnd(t.startContainer, t.startOffset), !r.toString().replace(Y, "") && !r.cloneContents().querySelector("br, hr");
}
function He(n, t) {
  for (; n.firstChild; ) t.appendChild(n.firstChild);
}
function Nr(n) {
  let t = "";
  const r = (l) => l.childNodes.forEach((c) => {
    re(c) ? t += c.data.replace(Y, "") : c.nodeName === "BR" ? t += `
` : r(c);
  });
  return r(n), t.replace(/\n$/, "");
}
function Xt(n) {
  const t = [];
  return n.replace(/\n$/, "").split(`
`).forEach((r, l) => {
    l && t.push(document.createElement("br")), r && t.push(document.createTextNode(r));
  }), t;
}
function Cr(n) {
  const t = n.nextElementSibling;
  t && t.nodeName === n.nodeName && (He(t, n), t.remove());
  const r = n.previousElementSibling;
  return r && r.nodeName === n.nodeName ? (He(n, r), n.remove(), r) : n;
}
function ze(n) {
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
function kr(n) {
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
      if (c.nodeName.toLowerCase() === t) return ze(n);
      const i = document.createElement(t);
      return He(c, i), B(c, i), n;
    }
    const d = ze(n);
    return d.nodeName === "P" && t !== "p" ? Ne(d, t) : d;
  }
  if (t === "ul" || t === "ol") {
    const c = document.createElement("li");
    n.nodeName === "PRE" ? Kt(c, ...Xt(n.textContent ?? "")) : He(n, c), J(c);
    const d = document.createElement(t);
    return d.appendChild(c), B(n, d), Cr(d), c;
  }
  const r = n.nodeName.toLowerCase() === t ? "p" : t, l = document.createElement(r);
  return r === "pre" ? l.textContent = Nr(n) : n.nodeName === "PRE" ? Kt(l, ...Xt(n.textContent ?? "")) : He(n, l), J(l), B(n, l), l;
}
function St(n) {
  const t = n.nextElementSibling;
  if (t && t.nodeName === "P") return t;
  const r = document.createElement("p");
  return r.appendChild(document.createElement("br")), U(n, r), r;
}
function nt(n) {
  if (!(Array.from(n.childNodes).some(
    (i) => re(i) && i.data.trim() || z(i) && !De.has(i.nodeName)
  ) || !n.firstChild || n.querySelector("span, font, [style], div, b, i, strike"))) return;
  const l = it(n);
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
    d || (d = document.createElement("p"), ln(i, d)), d.appendChild(i);
  }), n.firstChild || (n.innerHTML = "<p><br></p>"), (n.contains(document.activeElement) || document.activeElement === n) && Fe(n, l);
}
function rt(n) {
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
function Qt(n) {
  return Array.from(
    n.querySelectorAll("p, h1, h2, h3, li, blockquote, pre")
  ).filter((t) => !t.querySelector("p, li")).map((t) => (t.textContent ?? "").trim()).filter(Boolean).join(`
`);
}
const R = { size: 16, strokeWidth: 1.75, "aria-hidden": !0 }, Gt = [
  {
    type: "p",
    label: "Text",
    hint: "",
    keywords: "paragraph plain body",
    icon: /* @__PURE__ */ g(Kn, { ...R })
  },
  {
    type: "h1",
    label: "Heading 1",
    hint: "#",
    keywords: "title h1 large",
    icon: /* @__PURE__ */ g(en, { ...R })
  },
  {
    type: "h2",
    label: "Heading 2",
    hint: "##",
    keywords: "subtitle h2 section",
    icon: /* @__PURE__ */ g(tn, { ...R })
  },
  {
    type: "h3",
    label: "Heading 3",
    hint: "###",
    keywords: "h3 small",
    icon: /* @__PURE__ */ g(Un, { ...R })
  },
  {
    type: "ul",
    label: "Bulleted list",
    hint: "-",
    keywords: "bullet unordered ul points",
    icon: /* @__PURE__ */ g(Fn, { ...R })
  },
  {
    type: "ol",
    label: "Numbered list",
    hint: "1.",
    keywords: "ordered ol steps numbers",
    icon: /* @__PURE__ */ g(zn, { ...R })
  },
  {
    type: "blockquote",
    label: "Quote",
    hint: ">",
    keywords: "blockquote citation callout",
    icon: /* @__PURE__ */ g(nn, { ...R })
  },
  {
    type: "pre",
    label: "Code block",
    hint: "```",
    keywords: "pre snippet monospace",
    icon: /* @__PURE__ */ g(Wn, { ...R })
  },
  {
    type: "hr",
    label: "Divider",
    hint: "---",
    keywords: "rule hr line separator",
    icon: /* @__PURE__ */ g(Vn, { ...R })
  }
], { spring: We, duration: $e, ease: un, blur: Jt } = Ce, lt = [...un.enter], ut = [...un.standard], Tt = (n, t) => {
  const r = 2 * Math.PI / (n * 1.2);
  return {
    type: "spring",
    stiffness: r * r,
    damping: 2 * (1 - t) * r,
    mass: 1
  };
}, dt = Tt(We.morph.visualDuration, 0), ot = Tt(We.morph.visualDuration, 0), wr = Tt(We.smooth.visualDuration, 0), Yt = 18, xr = {
  hidden: (n) => ({
    opacity: 0,
    x: n * Yt,
    filter: `blur(${Jt.subtle}px)`
  }),
  shown: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      x: dt,
      opacity: {
        duration: Ce.duration.standard,
        ease: lt,
        delay: 0.03
      },
      filter: {
        duration: Ce.duration.standard,
        ease: lt,
        delay: 0.03
      }
    }
  },
  gone: (n) => ({
    opacity: 0,
    x: n * -Yt,
    filter: `blur(${Jt.subtle}px)`,
    transition: {
      x: dt,
      opacity: { duration: Ce.duration.instant, ease: ut },
      filter: { duration: Ce.duration.instant, ease: ut }
    }
  })
}, Sr = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: Ce.duration.fast } },
  gone: { opacity: 0, transition: { duration: Ce.duration.instant } }
};
function Zt({
  direction: n,
  reduced: t,
  onSize: r,
  children: l
}) {
  const c = S(null), d = $n();
  return Ue(() => {
    const i = c.current;
    if (!i || !d) return;
    const h = () => r(i.offsetWidth, i.offsetHeight);
    if (h(), typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(h);
    return E.observe(i), () => E.disconnect();
  }, [r, d]), /* @__PURE__ */ g(
    st.div,
    {
      ref: c,
      className: T.face,
      custom: n,
      variants: t ? Sr : xr,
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
const _r = Rn(function({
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
}, Ve) {
  const _ = !!_n(), fe = An(), xe = S(null), k = S(null), oe = S(!1), Xe = S(!1), Rt = S(""), ft = S(!1), At = S(null), Me = S({
    stack: [],
    index: -1
  }), mt = S({ onChange: c, onHistoryChange: d });
  ne(() => {
    mt.current = { onChange: c, onHistoryChange: d };
  }, [c, d]);
  const [dn, fn] = le(!0), [V, mn] = le({
    bold: !1,
    italic: !1,
    strike: !1,
    code: !1,
    link: null,
    block: "p"
  }), [I, Se] = le(null), [se, Qe] = le("format"), [pt, Lt] = le(""), [$, ae] = le(null), [pn, ht] = le(0), [hn, Ie] = le(""), me = S(se), Be = S($), Te = S(null), vt = S(null), qe = S(null);
  ne(() => {
    me.current = se;
  }, [se]), ne(() => {
    Be.current = $;
  }, [$]);
  const A = O(() => {
    const e = k.current;
    if (!e) return;
    const o = rt(e), s = o.innerHTML, u = Qt(o), a = !u && !o.querySelector("hr");
    At.current = s, fn(a), mt.current.onChange?.({
      html: s,
      markdown: jt(o),
      text: u,
      empty: a
    });
  }, []), Re = O(() => {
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
        selection: it(s),
        kind: e,
        at: Date.now()
      }, a = Me.current, f = a.stack[a.index];
      if (f && f.html === u.html) {
        f.selection = u.selection;
        return;
      }
      e === "type" && f?.kind === "type" && a.index > 0 && u.at - f.at < 1e3 && !o ? a.stack[a.index] = { ...u, at: f.at } : (a.stack = a.stack.slice(0, a.index + 1), a.stack.push(u), a.stack.length > 300 && a.stack.shift(), a.index = a.stack.length - 1), Re();
    },
    [Re]
  ), Ge = O(
    (e) => {
      const o = k.current;
      o && (o.innerHTML = e.html, qe.current = null, o.focus({ preventScroll: !0 }), Fe(o, e.selection), A(), Re());
    },
    [A, Re]
  ), Pe = O(() => {
    const e = Me.current;
    e.index <= 0 || (e.index -= 1, ae(null), Ge(e.stack[e.index]), Ie("Undone"));
  }, [Ge]), Ae = O(() => {
    const e = Me.current;
    e.index >= e.stack.length - 1 || (e.index += 1, ae(null), Ge(e.stack[e.index]), Ie("Redone"));
  }, [Ge]), P = O(() => {
    const e = k.current, o = xe.current;
    if (!e || !o || oe.current) return;
    const s = window.getSelection(), a = !!s?.rangeCount && e.contains(s.anchorNode) ? s.getRangeAt(0) : null, f = a ? M(e, a.startContainer) : null, m = a?.collapsed && f && !D(f) && f.nodeName !== "PRE" ? f : null;
    if (qe.current !== m && (qe.current?.removeAttribute("data-hint"), m?.setAttribute("data-hint", ""), qe.current = m), !a) {
      me.current !== "link" && Se(null), ae(null);
      return;
    }
    const w = z(a.startContainer) ? a.startContainer : a.startContainer.parentElement, N = (G) => {
      const v = w?.closest(G);
      return !!v && e.contains(v);
    }, b = w?.closest("a"), p = f?.nodeName === "LI" ? f.parentElement?.nodeName.toLowerCase() ?? "ul" : null, C = {
      bold: N("strong, b"),
      italic: N("em, i"),
      strike: N("s, strike, del"),
      code: N("code") && !N("pre"),
      link: b && e.contains(b) ? b.getAttribute("href") : null,
      block: p ?? f?.nodeName.toLowerCase() ?? "p"
    };
    mn(
      (G) => Object.keys(C).every(
        (v) => G[v] === C[v]
      ) ? G : C
    );
    const y = Be.current;
    if (y) {
      const G = a.collapsed && a.startContainer === y.node && a.startOffset > y.offset && y.node.data[y.offset] === "/", v = G ? y.node.data.slice(y.offset + 1, a.startOffset) : "";
      !G || v.length > 24 || /^\s/.test(v) || /\s\s/.test(v) ? ae(null) : v !== y.query && ae({ ...y, query: v });
    }
    const X = !!w?.closest("pre");
    if (a.collapsed || Xe.current || X || Be.current || E) {
      me.current !== "link" && Se(null);
      return;
    }
    const Q = a.getClientRects(), ee = Q.length ? Q[0] : a.getBoundingClientRect(), te = a.getBoundingClientRect(), L = o.getBoundingClientRect(), q = ee.top - Wt(o).top < 60;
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
          e(), nt(o);
        } finally {
          oe.current = !1;
        }
        H("command"), A(), P();
      }
    },
    [A, H, P]
  ), ie = O((e) => {
    const o = k.current;
    o && (o.innerHTML = Ut(e) || "<p><br></p>", o.querySelectorAll("p, h1, h2, h3, li, blockquote, pre").forEach((s) => J(s)), qe.current = null);
  }, []), gn = S({ value: t, defaultValue: r, defaultMarkdown: l, autoFocus: x });
  Ue(() => {
    const e = k.current;
    if (!e) return;
    const o = gn.current;
    ie(
      o.value ?? o.defaultValue ?? (o.defaultMarkdown !== void 0 ? wt(o.defaultMarkdown) : "<p><br></p>")
    ), Me.current = {
      stack: [
        { html: e.innerHTML, selection: null, kind: "command", at: 0 }
      ],
      index: 0
    }, A(), Re(), o.autoFocus && (e.focus(), Fe(e, null));
  }, [A, ie, Re]), ne(() => {
    t === void 0 || t === At.current || (ie(t), H("command"), A());
  }, [A, ie, H, t]);
  const bn = O((e) => {
    const o = k.current, s = window.getSelection();
    if (!o || !e || !s?.rangeCount) return !1;
    const u = s.getRangeAt(0);
    if (!u.collapsed) return !1;
    const a = M(o, u.startContainer);
    if (!a || a.nodeName === "PRE") return !1;
    const f = Vt(a, u), m = a.nodeName === "P" || a.nodeName === "DIV";
    if (e === " " && m && a.parentElement === o) {
      const C = [
        [/^# $/, "h1"],
        [/^## $/, "h2"],
        [/^### $/, "h3"],
        [/^[-*+] $/, "ul"],
        [/^\d+[.)] $/, "ol"],
        [/^> $/, "blockquote"]
      ].find(([y]) => y.test(f));
      if (C) {
        const y = document.createRange();
        y.setStart(a, 0), y.setEnd(u.startContainer, u.startOffset), y.deleteContents();
        const X = Ne(a, C[1]);
        return K(X), !0;
      }
    }
    if (e === "-" && m && a.parentElement === o && f === "---" && D(a) === "---") {
      const p = document.createElement("hr");
      return B(a, p), K(St(p)), !0;
    }
    if (e === "`" && m && a.parentElement === o && f === "```" && D(a) === "```") {
      a.textContent = "";
      const p = Ne(a, "pre");
      return K(p), !0;
    }
    const w = u.startContainer;
    if (!re(w) || w.parentElement?.closest("code")) return !1;
    const N = w.data.slice(0, u.startOffset), b = [
      [/(\*\*|__)([^*_\s](?:[^*_]*[^*_\s])?)\1$/, "strong"],
      [/~~([^~\s](?:[^~]*[^~\s])?)~~$/, "s"],
      [/`([^`]+)`$/, "code"],
      [/(?:^|[^*\w])(\*([^*\s](?:[^*]*[^*\s])?)\*)$/, "em"],
      [/(?:^|[^_\w])(_([^_\s](?:[^_]*[^_\s])?)_)$/, "em"]
    ];
    for (const [p, C] of b) {
      const y = p.exec(N);
      if (!y) continue;
      const X = C === "em" ? y[1] : y[0], Q = C === "em" ? y[2] : C === "code" || C === "s" ? y[1] : y[2], ee = u.startOffset - X.length;
      w.splitText(u.startOffset);
      const te = w.splitText(ee), L = document.createElement(C);
      L.textContent = Q, B(te, L);
      const q = document.createTextNode("​");
      return U(L, q), de(q, 1), !0;
    }
    return !1;
  }, []), yn = O((e) => {
    const o = k.current, s = xe.current, u = window.getSelection();
    if (e !== "/" || !o || !s || !u?.rangeCount) return;
    const a = u.getRangeAt(0), f = a.startContainer;
    if (!a.collapsed || !re(f) || f.parentElement?.closest("pre, code"))
      return;
    const m = a.startOffset - 1;
    if (f.data[m] !== "/" || m > 0 && !/[\s\u00a0\u200b]/.test(f.data[m - 1]))
      return;
    const w = document.createRange();
    w.setStart(f, m), w.setEnd(f, m + 1);
    const N = w.getBoundingClientRect(), b = s.getBoundingClientRect(), p = Wt(s), C = p.bottom - N.bottom < 330 && N.top - p.top > p.bottom - N.bottom, y = C ? N.top - p.top - 12 : p.bottom - N.bottom - 12;
    ae({
      node: f,
      offset: m,
      query: "",
      x: Math.max(0, Math.min(N.left - b.left - 8, b.width - 244)),
      y: C ? N.top - b.top - 6 : N.bottom - b.top + 6,
      above: C,
      max: Math.max(150, y)
    }), ht(0), Se(null);
  }, []), pe = Ln(() => {
    const e = $?.query.trim().toLowerCase() ?? "";
    return e ? Gt.filter(
      (o) => `${o.label} ${o.keywords}`.toLowerCase().split(/\s+/).some((s) => s.startsWith(e)) || o.label.toLowerCase().includes(e)
    ) : Gt;
  }, [$?.query]), he = Math.min(
    pn,
    Math.max(0, pe.length - 1)
  ), ge = !!$ && pe.length > 0, Je = O(
    (e, o) => {
      const s = k.current, u = window.getSelection();
      if (!s || !u?.rangeCount) return;
      const a = u.getRangeAt(0), f = it(s), m = o ?? M(s, a.startContainer);
      if (!m) return;
      if (e === "hr") {
        const p = m.nodeName === "LI" ? m.closest("ul, ol") : m, C = document.createElement("hr");
        !D(m) && m.nodeName !== "LI" ? B(m, C) : U(p, C), K(St(C));
        return;
      }
      const w = a.collapsed ? [m] : Array.from(
        s.querySelectorAll(
          "p, h1, h2, h3, li, blockquote, pre"
        )
      ).filter(
        (p) => a.intersectsNode(p) && !p.querySelector("p, li")
      ), N = (p) => p.nodeName === "LI" ? p.parentElement.nodeName.toLowerCase() : p.nodeName.toLowerCase(), b = w.every((p) => N(p) === e);
      if (w.forEach((p) => {
        (b || N(p) !== e) && Ne(p, e);
      }), Fe(s, f), e === "pre") {
        const p = M(s, window.getSelection()?.anchorNode ?? null);
        p && !p.nextElementSibling && St(p);
      }
    },
    []
  ), _t = (e) => {
    const o = Be.current, s = k.current;
    if (!e || !o || !s) return;
    const u = window.getSelection(), a = u?.rangeCount && u.getRangeAt(0).startContainer === o.node ? u.getRangeAt(0).startOffset : o.offset + 1 + o.query.length;
    ae(null), j(() => {
      o.node.deleteData(o.offset, Math.max(1, a - o.offset));
      const f = M(s, o.node);
      de(o.node, o.offset), f && (J(f), Je(e.type, f));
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
      const b = document.createRange();
      b.selectNodeContents(N), s.removeAllRanges(), s.addRange(b);
      return;
    }
    if (u.collapsed || M(o, u.startContainer) !== M(o, u.endContainer))
      return;
    const m = document.createElement("code");
    m.textContent = u.toString(), u.deleteContents(), u.insertNode(m);
    const w = document.createRange();
    w.selectNodeContents(m), s.removeAllRanges(), s.addRange(w);
  }), Ot = () => {
    const e = k.current, o = window.getSelection();
    if (!e || !o?.rangeCount) return;
    let s = o.getRangeAt(0);
    const a = (z(s.startContainer) ? s.startContainer : s.startContainer.parentElement)?.closest("a");
    a && e.contains(a) && (s = document.createRange(), s.selectNodeContents(a), o.removeAllRanges(), o.addRange(s)), !s.collapsed && (Te.current = s.cloneRange(), Lt(a?.getAttribute("href") ?? ""), Qe("link"), me.current = "link", P(), requestAnimationFrame(
      () => vt.current?.focus({ preventScroll: !0 })
    ));
  }, gt = (e = !0) => {
    Qe("format"), me.current = "format";
    const o = k.current, s = Te.current;
    if (Te.current = null, e && o && s) {
      o.focus({ preventScroll: !0 });
      const u = window.getSelection();
      u?.removeAllRanges(), u?.addRange(s);
    }
    P();
  }, $t = (e = !1) => {
    const o = Te.current, s = k.current, u = pr(pt);
    if (!o || !s) {
      gt();
      return;
    }
    s.focus({ preventScroll: !0 });
    const a = window.getSelection();
    a.removeAllRanges(), a.addRange(o), j(() => {
      const m = (z(o.startContainer) ? o.startContainer : o.startContainer.parentElement)?.closest("a");
      if (e || !u) {
        m && s.contains(m) ? B(m, ...Array.from(m.childNodes)) : document.execCommand("unlink");
        return;
      }
      if (m && s.contains(m) && o.toString() === m.textContent) {
        m.setAttribute("href", u);
        return;
      }
      if (M(s, o.startContainer) !== M(s, o.endContainer)) {
        document.execCommand("createLink", !1, u);
        return;
      }
      const w = o.extractContents();
      w.querySelectorAll("a").forEach(
        (p) => B(p, ...Array.from(p.childNodes))
      );
      const N = document.createElement("a");
      N.setAttribute("href", u), N.appendChild(w), o.insertNode(N);
      const b = document.createRange();
      b.setStartAfter(N), b.collapse(!0), a.removeAllRanges(), a.addRange(b);
    }), Te.current = null, Qe("format"), me.current = "format", Se(null), Ie(e || !u ? "Link removed" : "Link added");
  }, Dt = O((e) => {
    const o = k.current, s = window.getSelection();
    if (!s?.rangeCount) return;
    let u = s.getRangeAt(0);
    u.collapsed || (u.deleteContents(), u = s.getRangeAt(0));
    const a = M(o, u.startContainer);
    if (!a) return;
    if (a.nodeName === "PRE") {
      const p = a.textContent ?? "", C = Vt(a, u).length, y = p.slice(0, C), X = p.slice(C);
      if (!X.replace(/\n$/, "") && y.endsWith(`
`) && !e) {
        a.textContent = y.slice(0, -1) || "", J(a);
        const Q = document.createElement("p");
        Q.appendChild(document.createElement("br")), U(a, Q), K(Q);
        return;
      }
      a.textContent = y + `
` + (X || `
`), de(a.firstChild, C + 1);
      return;
    }
    if (e) {
      const p = document.createElement("br");
      u.insertNode(p), (!p.nextSibling || re(p.nextSibling) && !p.nextSibling.data && !p.nextSibling.nextSibling) && U(p, document.createElement("br"));
      const C = document.createRange();
      C.setStartAfter(p), C.collapse(!0), s.removeAllRanges(), s.addRange(C);
      return;
    }
    if (a.nodeName === "LI" && !D(a) && !a.querySelector("ul, ol")) {
      K(ze(a));
      return;
    }
    if (a.nodeName === "BLOCKQUOTE" && !D(a)) {
      K(Ne(a, "p"));
      return;
    }
    const f = document.createRange();
    f.setStart(u.startContainer, u.startOffset), f.setEnd(a, a.childNodes.length);
    const m = !f.toString().replace(Y, "") && !f.cloneContents().querySelector("ul, ol"), w = /^H[1-3]$/.test(a.nodeName), N = f.extractContents(), b = document.createElement(
      w && m ? "p" : a.nodeName.toLowerCase()
    );
    w && m || b.appendChild(N), w && m && b.appendChild(document.createElement("br")), U(a, b), a.querySelectorAll(":scope > br:last-child").forEach((p) => {
      D(a) && p.remove();
    }), J(a), J(b), D(b) || b.querySelectorAll("strong, em, s, code, a").forEach((p) => {
      D(p) || p.remove();
    }), J(b), K(b);
  }, []), Ht = O(() => {
    const e = k.current, o = window.getSelection();
    if (!o?.rangeCount) return !1;
    const s = o.getRangeAt(0), u = M(e, s.startContainer);
    if (!u || !Er(u, s)) return !1;
    if (/^(H[1-3]|BLOCKQUOTE|PRE)$/.test(u.nodeName))
      return K(Ne(u, "p")), !0;
    if (u.nodeName === "LI")
      return K(ze(u)), !0;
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
            s.preventDefault(), Ae();
            return;
          case "insertParagraph":
          case "insertLineBreak":
            if (s.preventDefault(), Be.current) return;
            j(() => Dt(s.inputType === "insertLineBreak"));
            return;
          case "deleteContentBackward": {
            const u = window.getSelection();
            if (!u?.rangeCount || !u.getRangeAt(0).collapsed)
              return;
            oe.current = !0;
            let a = !1;
            try {
              a = Ht();
            } finally {
              oe.current = !1;
            }
            a && (s.preventDefault(), nt(e), H("command"), A(), P());
            return;
          }
          case "insertText": {
            const u = window.getSelection();
            if (!u?.rangeCount || M(e, u.anchorNode) || e.querySelector("p, h1, h2, h3, li, pre, blockquote"))
              return;
            s.preventDefault();
            const a = document.createElement("p"), f = document.createTextNode(s.data ?? "");
            a.appendChild(f), e.replaceChildren(a), de(f, f.length), H("type"), A(), P();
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
    Ht,
    A,
    Dt,
    E,
    H,
    Ae,
    j,
    P,
    Pe
  ]);
  const En = (e) => {
    if (oe.current) return;
    const o = k.current, s = e.nativeEvent;
    if (s.isComposing) return;
    oe.current = !0;
    let u = !1;
    try {
      nt(o), s.inputType === "insertText" && (u = bn(s.data));
    } finally {
      oe.current = !1;
    }
    u ? (nt(o), H("command"), Ie("Formatted")) : H(
      "type",
      s.data === " " || s.inputType !== Rt.current
    ), Rt.current = s.inputType, A(), !u && s.inputType === "insertText" && yn(s.data), P();
  }, Nn = () => xe.current?.querySelector(`[data-toolbar="${fe}"] button`)?.focus(), Cn = (e) => {
    if (E) return;
    const o = e.metaKey || e.ctrlKey, s = e.key.toLowerCase();
    if (ge) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(), ft.current = !0, ht(
          (he + (e.key === "ArrowDown" ? 1 : -1) + pe.length) % pe.length
        );
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault(), _t(pe[he]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault(), e.stopPropagation(), ae(null);
        return;
      }
    }
    if (o && s === "z") {
      e.preventDefault(), e.shiftKey ? Ae() : Pe();
      return;
    }
    if (o && s === "y") {
      e.preventDefault(), Ae();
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
      e.preventDefault(), Ot();
      return;
    }
    if (o && s === "u") {
      e.preventDefault();
      return;
    }
    if (e.altKey && e.key === "F10" && I) {
      e.preventDefault(), Nn();
      return;
    }
    if (e.key === "Tab") {
      const u = k.current, a = window.getSelection(), f = a?.rangeCount ? M(u, a.anchorNode) : null;
      f?.nodeName === "LI" ? (e.preventDefault(), j(() => {
        const m = it(u);
        e.shiftKey ? ze(f) : kr(f), Fe(u, m);
      })) : f?.nodeName === "PRE" && !e.shiftKey && (e.preventDefault(), j(() => {
        const m = a.getRangeAt(0);
        m.deleteContents();
        const w = document.createTextNode("  ");
        m.insertNode(w), de(w, 2), f.normalize();
      }));
    }
  }, kn = (e) => {
    if (E) return;
    e.preventDefault();
    const o = k.current, s = e.clipboardData.getData("text/html"), u = e.clipboardData.getData("text/plain");
    j(() => {
      const a = window.getSelection();
      if (!a?.rangeCount) return;
      const f = a.getRangeAt(0);
      f.deleteContents();
      const m = M(o, f.startContainer), w = /(^|\n)\s*(#{1,3}\s|[-*+]\s|\d+[.)]\s|>|```)|\*\*|`[^`]+`|\[[^\]]+\]\(/.test(
        u
      ), N = s ? Ut(s) : w || u.includes(`

`) ? wt(u) : "", b = N ? cn(N) : null, p = b && b.children.length === 1 && b.firstElementChild.nodeName === "P";
      if (!b || !m || m.nodeName === "PRE" || m.nodeName === "LI" && !p) {
        const L = m?.nodeName === "PRE" ? u : u.replace(/\s*\n\s*/g, " "), q = document.createTextNode(L);
        f.insertNode(q), de(q, q.length);
        return;
      }
      if (p) {
        const L = Array.from(b.firstElementChild.childNodes), q = L[L.length - 1], G = document.createDocumentFragment();
        if (L.forEach((v) => G.appendChild(v)), f.insertNode(G), q) {
          const v = document.createRange();
          v.setStartAfter(q), v.collapse(!0), a.removeAllRanges(), a.addRange(v);
        }
        return;
      }
      const C = document.createRange();
      C.setStart(f.startContainer, f.startOffset), C.setEnd(m, m.childNodes.length);
      const y = document.createElement(
        m.nodeName === "LI" ? "p" : m.nodeName.toLowerCase()
      );
      y.appendChild(C.extractContents());
      const X = m.nodeName === "LI" ? m.closest("ul, ol") : m, Q = Array.from(b.childNodes);
      let ee = X;
      Q.forEach((L) => {
        U(ee, L), z(L) && (ee = L);
      }), (D(y) || y.querySelector("br")) && (U(ee, y), J(y)), !D(m) && m.nodeName === "P" && m.remove();
      const te = document.createRange();
      te.selectNodeContents(ee), te.collapse(!1), a.removeAllRanges(), a.addRange(te);
    });
  };
  ne(() => {
    let e = 0;
    const o = () => {
      cancelAnimationFrame(e), e = requestAnimationFrame(P);
    }, s = () => {
      Xe.current && (Xe.current = !1, o());
    };
    return document.addEventListener("selectionchange", o), document.addEventListener("pointerup", s), () => {
      cancelAnimationFrame(e), document.removeEventListener("selectionchange", o), document.removeEventListener("pointerup", s);
    };
  }, [P]), ne(() => {
    if (se !== "link") return;
    const e = (o) => {
      xe.current?.querySelector(`[data-toolbar="${fe}"]`)?.contains(o.target) || (Te.current = null, Qe("format"), me.current = "format", Se(null));
    };
    return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
  }, [se, fe]), vn(
    Ve,
    () => ({
      focus: () => k.current?.focus(),
      getHTML: () => k.current ? rt(k.current).innerHTML : "",
      getMarkdown: () => k.current ? jt(rt(k.current)) : "",
      getText: () => k.current ? Qt(rt(k.current)) : "",
      setHTML: (e) => {
        ie(e), H("command"), A();
      },
      setMarkdown: (e) => {
        ie(wt(e)), H("command"), A();
      },
      clear: () => {
        ie("<p><br></p>"), H("command"), A();
      },
      undo: Pe,
      redo: Ae,
      get element() {
        return k.current;
      }
    }),
    [A, ie, H, Ae, Pe]
  );
  const Le = ye(0), ve = ye(0), Z = ye(0), _e = ye(0), Ye = S(!1), wn = On(
    Z,
    (e) => e > 0 ? "visible" : "hidden"
  ), bt = S({ width: 0, height: 0 }), Mt = O(
    (e, o) => {
      if (bt.current = { width: e, height: o }, !Ye.current || _ || Z.get() === 0) {
        Z.jump(e), _e.jump(o);
        return;
      }
      Ee(Z, e, dt), Ee(_e, o, dt);
    },
    [_, _e, Z]
  ), xn = !!I && !E, Ze = S(0), et = S(null), je = O(() => {
    const e = et.current;
    if (!e) return;
    const { width: o, height: s } = bt.current;
    Le.get() !== e.x && Le.jump(e.x), ve.get() !== e.y && ve.jump(e.y), o && Z.get() !== o && (Z.jump(o), _e.jump(s));
  }, [_e, Z, Le, ve]);
  Ue(() => {
    if (!I) {
      Ye.current = !1, et.current = null, cancelAnimationFrame(Ze.current);
      return;
    }
    const e = xe.current, o = (bt.current.width || 280) / 2, s = e ? Math.max(o + 4, Math.min(I.x, e.offsetWidth - o - 4)) : I.x;
    if (!Ye.current || _) {
      et.current = { x: s, y: I.y }, je(), cancelAnimationFrame(Ze.current), Ze.current = requestAnimationFrame(() => {
        je(), Ye.current = !0, et.current = null;
      });
      return;
    }
    Ee(Le, s, ot), Ee(ve, I.y, ot);
  }, [I, je, _, Le, ve]), ne(() => {
    I && je();
  }, [I, je]), ne(() => () => cancelAnimationFrame(Ze.current), []);
  const yt = se === "link" ? 1 : -1, It = S(null), Ke = ye(0), be = ye(0), tt = ye("auto"), Bt = S(null), qt = S(null), Et = $?.max ?? 320, Nt = S(!1), Ct = S(!1);
  Ue(() => {
    const e = It.current?.querySelector(
      `[data-index="${he}"]`
    );
    if (!e) return;
    if (_ || !Ct.current || be.get() === 0) {
      Ke.jump(e.offsetTop), be.jump(e.offsetHeight), Ct.current = !0;
      return;
    }
    ft.current ? (Ke.jump(e.offsetTop), be.jump(e.offsetHeight)) : (Ee(Ke, e.offsetTop, ot), Ee(be, e.offsetHeight, ot));
    const o = qt.current;
    if (o) {
      const s = e.offsetTop + 6, u = s + e.offsetHeight;
      s - 6 < o.scrollTop ? o.scrollTop = s - 6 : u + 6 > o.scrollTop + o.clientHeight && (o.scrollTop = u + 6 - o.clientHeight);
    }
  }, [be, Ke, _, he, pe, ge]), Ue(() => {
    if (!ge) {
      Nt.current = !1, Ct.current = !1;
      return;
    }
    const e = Bt.current;
    if (!e) return;
    const o = () => {
      const u = Math.min(e.offsetHeight, Et);
      if (!Nt.current || _) {
        tt.jump(u), Nt.current = !0;
        return;
      }
      Ee(tt, u, wr);
    };
    if (o(), typeof ResizeObserver > "u") return;
    const s = new ResizeObserver(o);
    return s.observe(e), () => s.disconnect();
  }, [be, tt, _, Et, ge]);
  const Sn = (e) => {
    if (se !== "format") return;
    const o = Array.from(
      e.currentTarget.querySelectorAll("button")
    ), s = o.indexOf(document.activeElement);
    e.key === "ArrowRight" || e.key === "ArrowLeft" ? (e.preventDefault(), o[(s + (e.key === "ArrowRight" ? 1 : -1) + o.length) % o.length]?.focus()) : e.key === "Escape" && (e.preventDefault(), k.current?.focus(), P());
  }, Pt = (e) => `${fe}-slash-${e}`, Tn = {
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
            style: Tn,
            contentEditable: !E,
            suppressContentEditableWarning: !0,
            role: "textbox",
            "aria-multiline": "true",
            "aria-label": ke,
            "aria-readonly": E || void 0,
            "aria-controls": ge ? `${fe}-slash` : void 0,
            "aria-activedescendant": ge ? Pt(he) : void 0,
            "data-empty": dn || void 0,
            spellCheck: !0,
            onInput: En,
            onKeyDown: Cn,
            onPaste: kn,
            onDrop: (e) => e.preventDefault(),
            onPointerDown: () => {
              Xe.current = !0;
            },
            onCompositionEnd: () => {
              H("type", !0), A();
            }
          }
        ),
        /* @__PURE__ */ g("span", { className: T.srOnly, "aria-live": "polite", children: hn }),
        /* @__PURE__ */ g(kt, { children: xn && /* @__PURE__ */ g(
          st.div,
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
              visibility: wn,
              transformOrigin: I.below ? "50% 0" : "50% 100%"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: I.below ? -4 : 4 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: _ ? { opacity: 0 } : {
              opacity: 0,
              scale: 0.96,
              transition: {
                duration: $e.exit * 0.8,
                ease: ut
              }
            },
            transition: _ ? { duration: $e.fast } : {
              ...We.snappy,
              opacity: { duration: $e.fast, ease: lt }
            },
            onKeyDown: Sn,
            children: /* @__PURE__ */ g(kt, { initial: !1, custom: yt, children: se === "format" ? /* @__PURE__ */ g(
              Zt,
              {
                direction: yt,
                reduced: _,
                onSize: Mt,
                children: /* @__PURE__ */ Oe("div", { className: T.row, children: [
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Bold",
                      pressed: V.bold,
                      shortcut: "⌘B",
                      onPress: () => ce("bold"),
                      children: /* @__PURE__ */ g(Dn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Italic",
                      pressed: V.italic,
                      shortcut: "⌘I",
                      onPress: () => ce("italic"),
                      children: /* @__PURE__ */ g(Hn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Strikethrough",
                      pressed: V.strike,
                      shortcut: "⌘⇧X",
                      onPress: () => ce("strike"),
                      children: /* @__PURE__ */ g(Mn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Inline code",
                      pressed: V.code,
                      shortcut: "⌘E",
                      onPress: () => ce("code"),
                      children: /* @__PURE__ */ g(In, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: V.link ? "Edit link" : "Link",
                      pressed: !!V.link,
                      shortcut: "⌘K",
                      onPress: Ot,
                      children: /* @__PURE__ */ g(Bn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ Oe("span", { className: T.blockTools, children: [
                    /* @__PURE__ */ g("span", { className: T.divider, "aria-hidden": "true" }),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Heading 1",
                        pressed: V.block === "h1",
                        onPress: () => j(() => Je("h1")),
                        children: /* @__PURE__ */ g(en, { ...R })
                      }
                    ),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Heading 2",
                        pressed: V.block === "h2",
                        onPress: () => j(() => Je("h2")),
                        children: /* @__PURE__ */ g(tn, { ...R })
                      }
                    ),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Quote",
                        pressed: V.block === "blockquote",
                        onPress: () => j(() => Je("blockquote")),
                        children: /* @__PURE__ */ g(nn, { ...R })
                      }
                    )
                  ] })
                ] })
              },
              "format"
            ) : /* @__PURE__ */ g(
              Zt,
              {
                direction: yt,
                reduced: _,
                onSize: Mt,
                children: /* @__PURE__ */ Oe(
                  "form",
                  {
                    className: T.linkRow,
                    onSubmit: (e) => {
                      e.preventDefault(), $t();
                    },
                    children: [
                      /* @__PURE__ */ g(
                        "button",
                        {
                          type: "button",
                          className: T.tool,
                          "aria-label": "Back to formatting",
                          onClick: () => gt(),
                          children: /* @__PURE__ */ g(qn, { ...R })
                        }
                      ),
                      /* @__PURE__ */ g(
                        "input",
                        {
                          ref: vt,
                          className: T.linkInput,
                          value: pt,
                          onChange: (e) => Lt(e.target.value),
                          onKeyDown: (e) => {
                            e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), gt());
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
                          onClick: () => $t(!0),
                          children: /* @__PURE__ */ g(Pn, { ...R })
                        }
                      ),
                      /* @__PURE__ */ g(
                        "button",
                        {
                          type: "submit",
                          className: T.apply,
                          "aria-label": "Apply link",
                          "data-ready": !!pt.trim() || void 0,
                          children: /* @__PURE__ */ g(jn, { size: 16, strokeWidth: 2, "aria-hidden": "true" })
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
        /* @__PURE__ */ g(kt, { children: ge && $ && /* @__PURE__ */ g(
          st.div,
          {
            ref: qt,
            className: T.slash,
            "data-above": $.above || void 0,
            style: {
              left: $.x,
              top: $.y,
              height: tt,
              maxHeight: Et,
              transformOrigin: $.above ? "16px 100%" : "16px 0"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: $.above ? 4 : -4 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: _ ? { opacity: 0 } : {
              opacity: 0,
              scale: 0.97,
              transition: {
                duration: $e.exit * 0.8,
                ease: ut
              }
            },
            transition: _ ? { duration: $e.fast } : {
              ...We.snappy,
              opacity: { duration: $e.fast, ease: lt }
            },
            onMouseDown: (e) => e.preventDefault(),
            children: /* @__PURE__ */ g("div", { ref: Bt, className: T.slashBody, children: /* @__PURE__ */ Oe(
              "ul",
              {
                ref: It,
                id: `${fe}-slash`,
                role: "listbox",
                "aria-label": "Blocks",
                className: T.slashList,
                children: [
                  /* @__PURE__ */ g(
                    st.li,
                    {
                      "aria-hidden": "true",
                      className: T.slashHighlight,
                      style: { y: Ke, height: be }
                    }
                  ),
                  pe.map((e, o) => /* @__PURE__ */ Oe(
                    "li",
                    {
                      id: Pt(o),
                      role: "option",
                      "aria-selected": o === he,
                      "data-index": o,
                      className: T.slashOption,
                      onPointerMove: () => {
                        ft.current = !1, o !== he && ht(o);
                      },
                      onClick: () => _t(e),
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
  _r as RichTextEditor,
  _r as default,
  jt as htmlToMarkdown,
  wt as markdownToHtml,
  pr as normalizeUrl,
  Ut as sanitizeHtml
};
