import { useEffect, useRef, useState } from "react";
import { Button } from "../../button/button";
import { CheckIcon, AlertIcon, CopyIcon } from "./icons";
import styles from "./agent-orchestrator.module.css";

type CopyState = "idle" | "copied" | "failed";

const WORDS: Record<CopyState, string> = { idle: "Copy summary", copied: "Copied", failed: "Failed" };

/** Copies the summary as plain text and says so; returns to idle after a moment. */
export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 1600);
  };

  return (
    <>
      <Button type="button" variant="ghost" size="sm" className={styles.copy} aria-label="Copy summary" data-copy-state={state} onClick={copy}>
        {state === "copied" ? <CheckIcon /> : state === "failed" ? <AlertIcon /> : <CopyIcon />}
        {WORDS[state]}
      </Button>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {state === "copied" ? "Summary copied" : state === "failed" ? "Copy failed" : ""}
      </span>
    </>
  );
}
