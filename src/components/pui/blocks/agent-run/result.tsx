import { useEffect, useMemo, useRef } from "react";
import { Button } from "./button";
import { DiffCount } from "./change-review";
import { Brand, Icon } from "./icons";
import { useReducedMotion } from "./motion";
import type { PullRequest, RunResult } from "./types";
import styles from "./agent-run.module.css";

/** Words per chunk, in order, cycling. The closing message reveals one chunk every 34ms. */
const CHUNK_WORDS = [4, 6, 3, 5, 7, 4, 5, 4, 6, 3, 5, 7];
const CHUNK_MS = 34;
const STREAM_DELAY_MS = 120;
const BLOCKS = 5;

export function chunk(text: string) {
  const words = text.split(" ");
  const out: string[] = [];
  for (let i = 0, c = 0; i < words.length; c++) {
    const n = CHUNK_WORDS[c % CHUNK_WORDS.length];
    const part = words.slice(i, i + n).join(" ");
    i += n;
    out.push(i < words.length ? `${part} ` : part);
  }
  return out;
}

/** The closing message, laid out in full up front; chunks only flip their opacity, so nothing reflows. */
function StreamedText({ text }: { text: string }) {
  const chunks = useMemo(() => chunk(text), [text]);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const spans = ref.current ? [...ref.current.children] : [];
    if (reduced) {
      for (const s of spans) s.setAttribute("data-shown", "true");
      return;
    }
    let shown = 0;
    let timer = window.setTimeout(function tick() {
      spans[shown++]?.setAttribute("data-shown", "true");
      if (shown < spans.length) timer = window.setTimeout(tick, CHUNK_MS);
    }, STREAM_DELAY_MS);
    return () => clearTimeout(timer);
  }, [chunks, reduced]);

  return (
    <p ref={ref} className={styles.summary}>
      {chunks.map((c, i) => (
        <span key={i} className={styles.chunk} data-shown="false">
          {c}
        </span>
      ))}
    </p>
  );
}

function DiffBar({ additions, deletions }: { additions: number; deletions: number }) {
  const total = additions + deletions;
  const add = total ? Math.round((additions / total) * BLOCKS) : 0;
  const del = total ? Math.max(deletions ? 1 : 0, BLOCKS - add) : 0;
  const kinds = [...Array(add).fill("add"), ...Array(Math.min(del, BLOCKS - add)).fill("del")];
  while (kinds.length < BLOCKS) kinds.push("none");
  return (
    <span className={styles.diffBar} aria-hidden="true">
      {kinds.map((k, i) => (
        <span key={i} data-kind={k} />
      ))}
    </span>
  );
}

export type PrState = { status: "idle" } | { status: "opening" } | { status: "opened"; pr: PullRequest } | { status: "failed" };

/** The pull request button keeps every label in one cell, so the labels crossfade without changing width. */
function PrButton({ pr, onOpen }: { pr: PrState; onOpen: () => void }) {
  const number = pr.status === "opened" ? pr.pr.number : "";
  const labels = [
    { key: "idle", node: <><Brand name="github" className={styles.ghMark} />Open pull request</> },
    { key: "opening", node: <><Icon name="loader" className={styles.spin} />Opening</> },
    { key: "opened", node: <><Brand name="github" className={styles.ghMark} />PR #{number} opened</> },
  ];
  const on = pr.status === "failed" ? "idle" : pr.status;
  const busy = pr.status === "opening" || pr.status === "opened";
  return (
    <Button variant="primary" className={styles.prButton} data-pr={pr.status} aria-disabled={busy || undefined} onClick={() => !busy && onOpen()}>
      <span className={styles.labelStack}>
        {labels.map((l) => (
          <span key={l.key} data-on={l.key === on || undefined} aria-hidden={l.key === on ? undefined : true}>
            {l.node}
          </span>
        ))}
      </span>
    </Button>
  );
}

export function Result({ result, stopped, pr, onOpenPullRequest, onRunAgain }: { result: RunResult; stopped: boolean; pr: PrState; onOpenPullRequest: () => void; onRunAgain: () => void }) {
  if (stopped)
    return (
      <div className={styles.result}>
        <p className={styles.summary}>{result.summary}</p>
        <div className={styles.resultActions}>
          <Button variant="secondary" onClick={onRunAgain}>
            <Icon name="rotate" />
            Run again
          </Button>
        </div>
      </div>
    );
  const additions = result.files.reduce((n, f) => n + f.additions, 0);
  const deletions = result.files.reduce((n, f) => n + f.deletions, 0);
  const checks = [...(result.tests ? [`${result.tests.passed} of ${result.tests.total} tests passed`] : []), ...(result.checks ?? [])];
  return (
    <div className={styles.result}>
      <StreamedText text={result.summary} />
      {result.files.length > 0 && (
        <div className={styles.files}>
          <p className={styles.filesHead}>
            <span>
              {result.files.length} {result.files.length === 1 ? "file" : "files"} changed
            </span>
            <DiffCount additions={additions} deletions={deletions} />
          </p>
          <ul className={styles.fileList} aria-label="Files changed">
            {result.files.map((f) => (
              <li key={f.path} className={styles.fileRow}>
                <Icon name="fileCode" className={styles.fileIcon} />
                <span className={styles.filePath} title={f.path}>
                  {f.path}
                </span>
                <DiffCount additions={f.additions} deletions={f.deletions} />
                <DiffBar additions={f.additions} deletions={f.deletions} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {checks.length > 0 && (
        <ul className={styles.checks} aria-label="Checks">
          {checks.map((c) => (
            <li key={c}>
              <Icon name="circleCheck" />
              {c}
            </li>
          ))}
        </ul>
      )}
      <div className={styles.resultActions}>
        <PrButton pr={pr} onOpen={onOpenPullRequest} />
      </div>
    </div>
  );
}
