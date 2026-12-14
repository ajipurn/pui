import "./file-dropzone.css";
import "./pui-foundation.css";
import { jsxs as i, Fragment as Y, jsx as t } from "react/jsx-runtime";
import { motion as ae } from "motion/react";
import { m as re } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as ne } from "./chunks/use-reduced-motion-D6botKIT.js";
import { forwardRef as se, useRef as _, useId as oe, useState as k, useEffect as T } from "react";
import { IconRotateClockwise as ie, IconX as ce, IconArrowUp as le, IconAlertCircle as q, IconPhoto as de, IconMovie as ue, IconFileZip as fe, IconFileText as pe, IconFile as he, IconCircleCheck as me } from "@tabler/icons-react";
import { Button as G, IconButton as ge } from "./button.js";
import { Progress as _e } from "./progress.js";
/* empty css                               */
const ke = "_root_ck4a0_1", ve = "_zone_ck4a0_13", be = "_edge_ck4a0_24", Ne = "_wash_ck4a0_34", ye = "_glow_ck4a0_34", ze = "_trigger_ck4a0_56", Ie = "_files_ck4a0_62", Re = "_fold_ck4a0_86", xe = "_sheets_ck4a0_96", Le = "_sheet_ck4a0_96", De = "_label_ck4a0_150", Be = "_hint_ck4a0_151", Ce = "_note_ck4a0_152", Te = "_error_ck4a0_154", Ee = "_file_ck4a0_62", We = "_thumb_ck4a0_182", Fe = "_fileIcon_ck4a0_182", Me = "_copy_ck4a0_187", Ue = "_name_ck4a0_188", je = "_meta_ck4a0_189", Oe = "_dot_ck4a0_198", Ae = "_state_ck4a0_199", Pe = "_reason_ck4a0_204", we = "_bar_ck4a0_205", $e = "_actions_ck4a0_206", Xe = "_retry_ck4a0_207", Ye = "_remove_ck4a0_208", qe = "_retryLabel_ck4a0_213", Ge = "_srOnly_ck4a0_221", a = {
  root: ke,
  zone: ve,
  edge: be,
  wash: Ne,
  glow: ye,
  trigger: ze,
  files: Ie,
  fold: Re,
  sheets: xe,
  sheet: Le,
  label: De,
  hint: Be,
  note: Ce,
  error: Te,
  file: Ee,
  thumb: We,
  fileIcon: Fe,
  copy: Me,
  name: Ue,
  meta: je,
  dot: Oe,
  state: Ae,
  reason: Pe,
  bar: we,
  actions: $e,
  retry: Xe,
  remove: Ye,
  retryLabel: qe,
  srOnly: Ge
};
function K({ picker: n, onFiles: d, ...c }) {
  return /* @__PURE__ */ t("input", { ...c, hidden: !0, type: "file", ref: n, onChange: (s) => {
    const u = Array.from(s.currentTarget.files ?? []);
    s.currentTarget.value = "", u.length && d(u);
  } });
}
const ot = se(function({ accept: d, multiple: c, onFiles: s, onClick: u, ...h }, v) {
  const f = _(null);
  return /* @__PURE__ */ i(Y, { children: [
    /* @__PURE__ */ t(G, { ...h, ref: v, type: "button", onClick: (b) => {
      u?.(b), b.defaultPrevented || f.current?.click();
    } }),
    /* @__PURE__ */ t(
      K,
      {
        picker: f,
        accept: d,
        multiple: c,
        onFiles: s,
        disabled: h.disabled || h.loading
      }
    )
  ] });
});
function X(n) {
  const d = Number.isFinite(n) && n > 0 ? n : 0, c = ["B", "KB", "MB", "GB", "TB"], s = Math.min(c.length - 1, Math.max(0, Math.floor(Math.log2(d) / 10)));
  return Number((d / 1024 ** s).toFixed(1)) + " " + c[s];
}
function Ke(n, d) {
  const c = d?.toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  return c?.length ? c.some((s) => s === "*" || s === "*/*" ? !0 : s.startsWith(".") ? n.name.toLowerCase().endsWith(s) : s.endsWith("/*") ? n.type.startsWith(s.slice(0, -1)) : n.type === s) : !0;
}
const Se = [
  [/\.(png|jpe?g|gif|webp|svg|avif|heic)$/i, de],
  [/\.(mov|mp4|m4v|webm|mkv|avi)$/i, ue],
  [/\.(zip|rar|7z|gz|tgz|tar)$/i, fe],
  [/\.(pdf|txt|md|rtf|docx?|csv)$/i, pe]
];
function Ze({ item: n }) {
  const [d, c] = k(), [s, u] = k(!1);
  T(() => {
    if (n.preview || !n.file?.type.startsWith("image/") || !URL.createObjectURL) return;
    const f = URL.createObjectURL(n.file);
    return c(f), () => URL.revokeObjectURL(f);
  }, [n.file, n.preview]);
  const h = n.preview || d;
  if (h && !s) return /* @__PURE__ */ t("span", { className: a.thumb, children: /* @__PURE__ */ t("img", { alt: "", src: h, onError: () => u(!0) }) });
  const v = Se.find(([f]) => f.test(n.name))?.[1] ?? he;
  return /* @__PURE__ */ t("span", { className: a.fileIcon, children: /* @__PURE__ */ t(v, { size: "var(--pui-icon-xl)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) });
}
function He({ item: n }) {
  return n.status === "uploading" ? /* @__PURE__ */ i("span", { className: a.state, children: [
    "Uploading ",
    Math.round(n.progress ?? 0),
    "%"
  ] }) : n.status === "uploaded" ? /* @__PURE__ */ i("span", { className: a.state, "data-state": "uploaded", children: [
    /* @__PURE__ */ t(me, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }),
    "Uploaded"
  ] }) : n.status === "failed" ? /* @__PURE__ */ i("span", { className: a.state, "data-state": "failed", children: [
    /* @__PURE__ */ t(q, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }),
    /* @__PURE__ */ i("span", { className: a.reason, children: [
      /* @__PURE__ */ t("span", { className: a.srOnly, children: "Failed: " }),
      n.error || "Upload failed"
    ] })
  ] }) : null;
}
function it({
  label: n = "Add files",
  description: d = "Drop files here or choose from your device",
  multiple: c = !0,
  accept: s,
  maxSize: u,
  note: h,
  dropLabel: v,
  children: f,
  className: b,
  onFiles: N,
  maxFiles: E,
  onFilesChange: S,
  onUpload: y,
  defaultItems: Z = [],
  listPlacement: H = "below",
  compactAt: J = 3
}) {
  const Q = oe(), V = _(0), [m, W] = k(Z), g = _(/* @__PURE__ */ new Map()), F = _(null), z = _(null), M = _(null), [I, R] = k(!1), [U, j] = k(""), [ee, x] = k(""), O = f != null;
  T(() => {
    const e = g.current;
    return () => {
      e.forEach((r) => r.abort()), e.clear();
    };
  }, []);
  async function A(e) {
    if (!y || g.current.has(e.id)) return;
    const r = new AbortController();
    g.current.set(e.id, r);
    function o(p) {
      r.signal.aborted || g.current.get(e.id) !== r || W((l) => l.map((C) => C.id === e.id ? { ...C, ...p } : C));
    }
    o({ status: "uploading", progress: 0, error: void 0 });
    try {
      await y(e, { signal: r.signal, onProgress: (p) => o({ progress: p }) }), o({ status: "uploaded", progress: 100 });
    } catch (p) {
      const l = p instanceof Error ? p.message : "Upload failed";
      o({ status: "failed", error: l }), r.signal.aborted || x(e.name + " failed: " + l);
    } finally {
      g.current.delete(e.id);
    }
  }
  function P(e) {
    W(e), S?.(e.flatMap((r) => r.file ? [r.file] : []));
  }
  function L(e) {
    const r = [];
    let o = "";
    for (const l of e)
      Ke(l, s) ? u != null && l.size > u ? o ||= l.name + " is larger than " + X(u) + "." : !c && r.length ? o ||= "You can add one file at a time." : E != null && m.length + r.length >= E ? o ||= "File limit reached." : r.push(l) : o ||= l.name + " is not an accepted file type.";
    if (j(o), x(r.length ? r.length + (r.length === 1 ? " file added." : " files added.") : ""), !r.length) return;
    if (N) return N(r);
    const p = r.map((l) => ({
      file: l,
      name: l.name,
      size: l.size,
      id: Q + "-" + V.current++
    }));
    P([...m, ...p]), y && p.forEach(A);
  }
  T(() => {
    const e = F.current;
    if (!e) return;
    function r(o) {
      !e || o.defaultPrevented || !o.clipboardData?.files.length || o.target instanceof Element && o.target.closest('input,textarea,[contenteditable="true"]') || !e.contains(document.activeElement) && (!e.matches(":hover") || document.activeElement?.closest('[data-slot="dropzone"]')) || (o.preventDefault(), L(Array.from(o.clipboardData.files)));
    }
    return document.addEventListener("paste", r), () => document.removeEventListener("paste", r);
  });
  const te = ne(), D = H === "inside", w = m.length > 0 && !N && /* @__PURE__ */ t("ul", { className: a.files, "data-slot": "files", children: m.map((e, r) => /* @__PURE__ */ i(
    ae.li,
    {
      layout: te ? !1 : "position",
      layoutDependency: r,
      transition: re.spring.morph,
      className: a.file,
      "data-state": e.status,
      children: [
        /* @__PURE__ */ t(Ze, { item: e }),
        /* @__PURE__ */ i("span", { className: a.copy, children: [
          /* @__PURE__ */ t("span", { className: a.name, children: e.name }),
          /* @__PURE__ */ i("span", { className: a.meta, children: [
            /* @__PURE__ */ t("span", { children: X(e.size) }),
            e.status && /* @__PURE__ */ i(Y, { children: [
              /* @__PURE__ */ t("span", { className: a.dot, "aria-hidden": !0, children: "·" }),
              /* @__PURE__ */ t(He, { item: e }, e.status)
            ] })
          ] }),
          e.status === "uploading" && /* @__PURE__ */ t(_e, { className: a.bar, "aria-label": "Uploading " + e.name, value: e.progress ?? null })
        ] }),
        /* @__PURE__ */ i("span", { className: a.actions, children: [
          e.status === "failed" && e.retryable !== !1 && y && /* @__PURE__ */ i(
            G,
            {
              variant: "secondary",
              size: "sm",
              className: a.retry,
              "aria-label": "Retry " + e.name,
              onClick: () => A(e),
              children: [
                /* @__PURE__ */ t(ie, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }),
                /* @__PURE__ */ t("span", { className: a.retryLabel, children: "Retry" })
              ]
            }
          ),
          /* @__PURE__ */ t(ge, { variant: "ghost", size: "sm", className: a.remove, "aria-label": "Remove " + e.name, onClick: () => {
            g.current.get(e.id)?.abort(), P(m.filter((o) => o.id !== e.id)), j(""), x("Removed " + e.name);
          }, children: /* @__PURE__ */ t(ce, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
        ] })
      ]
    },
    e.id
  )) }), $ = h ?? (s && "Accepted: " + s), B = m.length >= J && !N;
  return /* @__PURE__ */ i(
    "div",
    {
      ref: F,
      role: "group",
      "aria-label": n,
      "data-slot": "dropzone",
      "data-region": O || void 0,
      className: [a.root, b].filter(Boolean).join(" "),
      "data-dragging": I || void 0,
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
        R(!1), !(!e.dataTransfer.files.length || e.defaultPrevented) && (e.preventDefault(), L(Array.from(e.dataTransfer.files)));
      },
      children: [
        O ? f : /* @__PURE__ */ i("div", { ref: z, className: a.zone, "data-compact": B || void 0, "data-inside": D || void 0, children: [
          /* @__PURE__ */ t("span", { className: a.wash, "aria-hidden": !0 }),
          /* @__PURE__ */ t("svg", { className: a.edge, "aria-hidden": !0, children: /* @__PURE__ */ t("rect", { width: "100%", height: "100%" }) }),
          /* @__PURE__ */ t("span", { className: a.glow, "aria-hidden": !0 }),
          /* @__PURE__ */ i("button", { type: "button", className: a.trigger, onClick: () => M.current?.click(), children: [
            /* @__PURE__ */ t("span", { className: a.fold, "data-open": !B || I || void 0, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ i("span", { className: a.sheets, "aria-hidden": !0, children: [
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "back" }),
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "side" }),
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "front", children: /* @__PURE__ */ t(le, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)" }) })
            ] }) }) }),
            /* @__PURE__ */ t("strong", { className: a.label, children: I ? v ?? (c ? "Drop to add files" : "Drop to add the file") : n }),
            /* @__PURE__ */ t("span", { className: a.hint, children: d }),
            $ && /* @__PURE__ */ t("span", { className: a.fold, "data-open": !B || void 0, children: /* @__PURE__ */ t("small", { className: a.note, children: $ }) })
          ] }),
          /* @__PURE__ */ t(K, { picker: M, accept: s, multiple: c, onFiles: L }),
          D && w
        ] }),
        U && /* @__PURE__ */ i("div", { className: a.error, role: "alert", children: [
          /* @__PURE__ */ t(q, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }),
          U
        ] }),
        !D && w,
        /* @__PURE__ */ t("span", { className: a.srOnly, role: "status", children: ee })
      ]
    }
  );
}
export {
  ot as FileButton,
  it as FileDropzone,
  it as default,
  X as formatFileSize
};
