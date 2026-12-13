import "./file-dropzone.css";
import "./pui-foundation.css";
import { jsxs as o, Fragment as Y, jsx as t } from "react/jsx-runtime";
import { motion as ae } from "motion/react";
import { m as re } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as se } from "./chunks/use-reduced-motion-D6botKIT.js";
import { forwardRef as ne, useRef as _, useId as ie, useState as b, useEffect as T } from "react";
import { RotateCw as oe, X as le, ArrowUp as ce, CircleAlert as q, FileImage as de, FilePlay as ue, FileArchive as he, FileText as fe, File as ge, CircleCheck as pe } from "lucide-react";
import { Button as G, IconButton as me } from "./button.js";
import { Progress as _e } from "./progress.js";
/* empty css                               */
const be = "_root_j7hg5_1", ye = "_zone_j7hg5_13", Ne = "_edge_j7hg5_24", je = "_wash_j7hg5_34", ve = "_glow_j7hg5_34", ze = "_trigger_j7hg5_56", ke = "_files_j7hg5_62", Re = "_fold_j7hg5_86", Le = "_sheets_j7hg5_96", De = "_sheet_j7hg5_96", Be = "_label_j7hg5_150", Ce = "_hint_j7hg5_151", Fe = "_note_j7hg5_152", Te = "_error_j7hg5_154", Ee = "_file_j7hg5_62", We = "_thumb_j7hg5_182", Ie = "_fileIcon_j7hg5_182", Ue = "_copy_j7hg5_187", xe = "_name_j7hg5_188", Ae = "_meta_j7hg5_189", Me = "_dot_j7hg5_198", Oe = "_state_j7hg5_199", Pe = "_reason_j7hg5_204", we = "_bar_j7hg5_205", $e = "_actions_j7hg5_206", Xe = "_retry_j7hg5_207", Ye = "_remove_j7hg5_208", qe = "_retryLabel_j7hg5_213", Ge = "_srOnly_j7hg5_221", a = {
  root: be,
  zone: ye,
  edge: Ne,
  wash: je,
  glow: ve,
  trigger: ze,
  files: ke,
  fold: Re,
  sheets: Le,
  sheet: De,
  label: Be,
  hint: Ce,
  note: Fe,
  error: Te,
  file: Ee,
  thumb: We,
  fileIcon: Ie,
  copy: Ue,
  name: xe,
  meta: Ae,
  dot: Me,
  state: Oe,
  reason: Pe,
  bar: we,
  actions: $e,
  retry: Xe,
  remove: Ye,
  retryLabel: qe,
  srOnly: Ge
};
function K({ picker: s, onFiles: d, ...l }) {
  return /* @__PURE__ */ t("input", { ...l, hidden: !0, type: "file", ref: s, onChange: (n) => {
    const u = Array.from(n.currentTarget.files ?? []);
    n.currentTarget.value = "", u.length && d(u);
  } });
}
const it = ne(function({ accept: d, multiple: l, onFiles: n, onClick: u, ...g }, y) {
  const h = _(null);
  return /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ t(G, { ...g, ref: y, type: "button", onClick: (N) => {
      u?.(N), N.defaultPrevented || h.current?.click();
    } }),
    /* @__PURE__ */ t(
      K,
      {
        picker: h,
        accept: d,
        multiple: l,
        onFiles: n,
        disabled: g.disabled || g.loading
      }
    )
  ] });
});
function X(s) {
  const d = Number.isFinite(s) && s > 0 ? s : 0, l = ["B", "KB", "MB", "GB", "TB"], n = Math.min(l.length - 1, Math.max(0, Math.floor(Math.log2(d) / 10)));
  return Number((d / 1024 ** n).toFixed(1)) + " " + l[n];
}
function Ke(s, d) {
  const l = d?.toLowerCase().split(",").map((n) => n.trim()).filter(Boolean);
  return l?.length ? l.some((n) => n === "*" || n === "*/*" ? !0 : n.startsWith(".") ? s.name.toLowerCase().endsWith(n) : n.endsWith("/*") ? s.type.startsWith(n.slice(0, -1)) : s.type === n) : !0;
}
const Se = [
  [/\.(png|jpe?g|gif|webp|svg|avif|heic)$/i, de],
  [/\.(mov|mp4|m4v|webm|mkv|avi)$/i, ue],
  [/\.(zip|rar|7z|gz|tgz|tar)$/i, he],
  [/\.(pdf|txt|md|rtf|docx?|csv)$/i, fe]
];
function He({ item: s }) {
  const [d, l] = b(), [n, u] = b(!1);
  T(() => {
    if (s.preview || !s.file?.type.startsWith("image/") || !URL.createObjectURL) return;
    const h = URL.createObjectURL(s.file);
    return l(h), () => URL.revokeObjectURL(h);
  }, [s.file, s.preview]);
  const g = s.preview || d;
  if (g && !n) return /* @__PURE__ */ t("span", { className: a.thumb, children: /* @__PURE__ */ t("img", { alt: "", src: g, onError: () => u(!0) }) });
  const y = Se.find(([h]) => h.test(s.name))?.[1] ?? ge;
  return /* @__PURE__ */ t("span", { className: a.fileIcon, children: /* @__PURE__ */ t(y, { size: 20, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
function Je({ item: s }) {
  return s.status === "uploading" ? /* @__PURE__ */ o("span", { className: a.state, children: [
    "Uploading ",
    Math.round(s.progress ?? 0),
    "%"
  ] }) : s.status === "uploaded" ? /* @__PURE__ */ o("span", { className: a.state, "data-state": "uploaded", children: [
    /* @__PURE__ */ t(pe, { size: 14, strokeWidth: 2.25, "aria-hidden": !0 }),
    "Uploaded"
  ] }) : s.status === "failed" ? /* @__PURE__ */ o("span", { className: a.state, "data-state": "failed", children: [
    /* @__PURE__ */ t(q, { size: 14, strokeWidth: 2.25, "aria-hidden": !0 }),
    /* @__PURE__ */ o("span", { className: a.reason, children: [
      /* @__PURE__ */ t("span", { className: a.srOnly, children: "Failed: " }),
      s.error || "Upload failed"
    ] })
  ] }) : null;
}
function ot({
  label: s = "Add files",
  description: d = "Drop files here or choose from your device",
  multiple: l = !0,
  accept: n,
  maxSize: u,
  note: g,
  dropLabel: y,
  children: h,
  className: N,
  onFiles: j,
  maxFiles: E,
  onFilesChange: S,
  onUpload: v,
  defaultItems: H = [],
  listPlacement: J = "below",
  compactAt: Q = 3
}) {
  const V = ie(), Z = _(0), [p, W] = b(H), m = _(/* @__PURE__ */ new Map()), I = _(null), z = _(null), U = _(null), [k, R] = b(!1), [x, A] = b(""), [ee, L] = b(""), M = h != null;
  T(() => {
    const e = m.current;
    return () => {
      e.forEach((r) => r.abort()), e.clear();
    };
  }, []);
  async function O(e) {
    if (!v || m.current.has(e.id)) return;
    const r = new AbortController();
    m.current.set(e.id, r);
    function i(f) {
      r.signal.aborted || m.current.get(e.id) !== r || W((c) => c.map((F) => F.id === e.id ? { ...F, ...f } : F));
    }
    i({ status: "uploading", progress: 0, error: void 0 });
    try {
      await v(e, { signal: r.signal, onProgress: (f) => i({ progress: f }) }), i({ status: "uploaded", progress: 100 });
    } catch (f) {
      const c = f instanceof Error ? f.message : "Upload failed";
      i({ status: "failed", error: c }), r.signal.aborted || L(e.name + " failed: " + c);
    } finally {
      m.current.delete(e.id);
    }
  }
  function P(e) {
    W(e), S?.(e.flatMap((r) => r.file ? [r.file] : []));
  }
  function D(e) {
    const r = [];
    let i = "";
    for (const c of e)
      Ke(c, n) ? u != null && c.size > u ? i ||= c.name + " is larger than " + X(u) + "." : !l && r.length ? i ||= "You can add one file at a time." : E != null && p.length + r.length >= E ? i ||= "File limit reached." : r.push(c) : i ||= c.name + " is not an accepted file type.";
    if (A(i), L(r.length ? r.length + (r.length === 1 ? " file added." : " files added.") : ""), !r.length) return;
    if (j) return j(r);
    const f = r.map((c) => ({
      file: c,
      name: c.name,
      size: c.size,
      id: V + "-" + Z.current++
    }));
    P([...p, ...f]), v && f.forEach(O);
  }
  T(() => {
    const e = I.current;
    if (!e) return;
    function r(i) {
      !e || i.defaultPrevented || !i.clipboardData?.files.length || i.target instanceof Element && i.target.closest('input,textarea,[contenteditable="true"]') || !e.contains(document.activeElement) && (!e.matches(":hover") || document.activeElement?.closest('[data-slot="dropzone"]')) || (i.preventDefault(), D(Array.from(i.clipboardData.files)));
    }
    return document.addEventListener("paste", r), () => document.removeEventListener("paste", r);
  });
  const te = se(), B = J === "inside", w = p.length > 0 && !j && /* @__PURE__ */ t("ul", { className: a.files, "data-slot": "files", children: p.map((e, r) => /* @__PURE__ */ o(
    ae.li,
    {
      layout: te ? !1 : "position",
      layoutDependency: r,
      transition: re.spring.morph,
      className: a.file,
      "data-state": e.status,
      children: [
        /* @__PURE__ */ t(He, { item: e }),
        /* @__PURE__ */ o("span", { className: a.copy, children: [
          /* @__PURE__ */ t("span", { className: a.name, children: e.name }),
          /* @__PURE__ */ o("span", { className: a.meta, children: [
            /* @__PURE__ */ t("span", { children: X(e.size) }),
            e.status && /* @__PURE__ */ o(Y, { children: [
              /* @__PURE__ */ t("span", { className: a.dot, "aria-hidden": !0, children: "·" }),
              /* @__PURE__ */ t(Je, { item: e }, e.status)
            ] })
          ] }),
          e.status === "uploading" && /* @__PURE__ */ t(_e, { className: a.bar, "aria-label": "Uploading " + e.name, value: e.progress ?? null })
        ] }),
        /* @__PURE__ */ o("span", { className: a.actions, children: [
          e.status === "failed" && e.retryable !== !1 && v && /* @__PURE__ */ o(
            G,
            {
              variant: "secondary",
              size: "sm",
              className: a.retry,
              "aria-label": "Retry " + e.name,
              onClick: () => O(e),
              children: [
                /* @__PURE__ */ t(oe, { size: 14, strokeWidth: 2, "aria-hidden": !0 }),
                /* @__PURE__ */ t("span", { className: a.retryLabel, children: "Retry" })
              ]
            }
          ),
          /* @__PURE__ */ t(me, { variant: "ghost", size: "sm", className: a.remove, "aria-label": "Remove " + e.name, onClick: () => {
            m.current.get(e.id)?.abort(), P(p.filter((i) => i.id !== e.id)), A(""), L("Removed " + e.name);
          }, children: /* @__PURE__ */ t(le, { size: 16, strokeWidth: 1.75, "aria-hidden": !0 }) })
        ] })
      ]
    },
    e.id
  )) }), $ = g ?? (n && "Accepted: " + n), C = p.length >= Q && !j;
  return /* @__PURE__ */ o(
    "div",
    {
      ref: I,
      role: "group",
      "aria-label": s,
      "data-slot": "dropzone",
      "data-region": M || void 0,
      className: [a.root, N].filter(Boolean).join(" "),
      "data-dragging": k || void 0,
      onDragOver: (e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault(), e.dataTransfer.dropEffect = "copy", R(!0);
        const r = z.current?.getBoundingClientRect();
        r && (z.current?.style.setProperty("--_px", e.clientX - r.left + "px"), z.current?.style.setProperty("--_py", e.clientY - r.top + "px"));
      },
      onDragLeave: (e) => {
        (!(e.relatedTarget instanceof Node) || !e.currentTarget.contains(e.relatedTarget)) && R(!1);
      },
      onDrop: (e) => {
        R(!1), !(!e.dataTransfer.files.length || e.defaultPrevented) && (e.preventDefault(), D(Array.from(e.dataTransfer.files)));
      },
      children: [
        M ? h : /* @__PURE__ */ o("div", { ref: z, className: a.zone, "data-compact": C || void 0, "data-inside": B || void 0, children: [
          /* @__PURE__ */ t("span", { className: a.wash, "aria-hidden": !0 }),
          /* @__PURE__ */ t("svg", { className: a.edge, "aria-hidden": !0, children: /* @__PURE__ */ t("rect", { width: "100%", height: "100%" }) }),
          /* @__PURE__ */ t("span", { className: a.glow, "aria-hidden": !0 }),
          /* @__PURE__ */ o("button", { type: "button", className: a.trigger, onClick: () => U.current?.click(), children: [
            /* @__PURE__ */ t("span", { className: a.fold, "data-open": !C || k || void 0, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ o("span", { className: a.sheets, "aria-hidden": !0, children: [
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "back" }),
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "side" }),
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "front", children: /* @__PURE__ */ t(ce, { size: 14, strokeWidth: 2 }) })
            ] }) }) }),
            /* @__PURE__ */ t("strong", { className: a.label, children: k ? y ?? (l ? "Drop to add files" : "Drop to add the file") : s }),
            /* @__PURE__ */ t("span", { className: a.hint, children: d }),
            $ && /* @__PURE__ */ t("span", { className: a.fold, "data-open": !C || void 0, children: /* @__PURE__ */ t("small", { className: a.note, children: $ }) })
          ] }),
          /* @__PURE__ */ t(K, { picker: U, accept: n, multiple: l, onFiles: D }),
          B && w
        ] }),
        x && /* @__PURE__ */ o("div", { className: a.error, role: "alert", children: [
          /* @__PURE__ */ t(q, { size: 14, strokeWidth: 2, "aria-hidden": !0 }),
          x
        ] }),
        !B && w,
        /* @__PURE__ */ t("span", { className: a.srOnly, role: "status", children: ee })
      ]
    }
  );
}
export {
  it as FileButton,
  ot as FileDropzone,
  ot as default,
  X as formatFileSize
};
