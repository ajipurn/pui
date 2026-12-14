import { memo, useEffect, useState } from "react";
import { IconAlertTriangle, IconCheck, IconCopy, IconFileCode2 } from "@tabler/icons-react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { SCROLLBARS } from "./scrollbars";

// The Clipboard API is unavailable on an HTTP development server accessed over LAN.
async function copyText(text: string) {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  try {
    area.select();
    if (!document.execCommand("copy")) throw new Error("Copy failed");
  } finally {
    area.remove();
  }
}

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const id = setTimeout(() => setStatus(""), 1600);
    return () => clearTimeout(id);
  }, [status]);
  const Icon = !status ? IconCopy : status === "Copied" ? IconCheck : IconAlertTriangle;
  return (
    <button
      type="button"
      className={label ? "btn" : "icon-btn"}
      aria-label={status || label || "Copy code"}
      aria-live="polite"
      title={status || label || "Copy code"}
      onClick={() => copyText(text).then(() => setStatus("Copied"), () => setStatus("Copy failed"))}
    >
      <Icon size={16} aria-hidden />
      {label && (status || label)}
    </button>
  );
}

// Highlight common TSX tokens as React text nodes. The clipboard always gets the original source.
const tokens = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*|\b(?:import|from|export|function|return|const|let|type|interface|if|else|true|false|null)\b|\b[A-Z]\w*\b)/g;

function highlight(line: string) {
  return line.split(tokens).map((part, i) => {
    if (i % 2 === 0) return part;
    const kind = part.startsWith("//") ? "comment" : /^["']/.test(part) ? "string" : /^[A-Z]/.test(part) ? "tag" : "keyword";
    return <span key={i} className={`code-${kind}`}>{part}</span>;
  });
}

export const CodeBlock = memo(function CodeBlock({ title, code, tall }: { title: string; code: string; tall?: boolean }) {
  return (
    <figure className="code" data-tall={tall || undefined}>
      <figcaption>
        <span><IconFileCode2 size={16} aria-hidden /> {title}</span>
        <CopyButton key={code} text={code} />
      </figcaption>
      <OverlayScrollbarsComponent element="pre" options={SCROLLBARS} defer>
        <code>
          {code.replace(/\n$/, "").split("\n").map((line, i) => (
            <span key={i} className="code-line">{line ? highlight(line) : " "}</span>
          ))}
        </code>
      </OverlayScrollbarsComponent>
    </figure>
  );
});
