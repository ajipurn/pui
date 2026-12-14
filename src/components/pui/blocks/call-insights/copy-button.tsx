import { useEffect, useState } from "react";
import { IconButton } from "../../button/button";
import styles from "./copy-button.module.css";

interface CopyButtonProps {
  text: string;
  label: string;
}

const COPIED_MS = 2000;

/** An icon button that copies `text`, swaps to a drawn tick for two seconds and says so in its own status region. */
export function CopyButton({ text, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = () => {
    navigator.clipboard?.writeText(text).then(
      () => setCopied(true),
      () => {},
    );
  };

  const state = copied ? "copied" : "idle";
  return (
    <>
      <IconButton variant="ghost" size="sm" aria-label={label} data-copy-state={state} onClick={copy}>
        <span className={styles.glyph} data-state={state} aria-hidden="true">
          <span className={styles.glyphLayer} data-layer="copy">
            <svg width="var(--pui-icon-md)" height="var(--pui-icon-md)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="12" height="12" rx="2.5" />
              <path d="M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" />
            </svg>
          </span>
          <span className={styles.glyphLayer} data-layer="done">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path className={styles.tick} d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
            </svg>
          </span>
        </span>
      </IconButton>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {copied ? `${label}: Copied` : ""}
      </span>
    </>
  );
}
