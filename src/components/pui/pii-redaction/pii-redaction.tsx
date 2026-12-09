import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Button } from "./button";
import {
  AtSignIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  ClaudeMark,
  CreditCardIcon,
  PhoneIcon,
  RotateCcwIcon,
  ScanTextIcon,
  SendIcon,
  ShieldCheckIcon,
  SofiaAvatar,
  Spinner,
  SquareIcon,
  UserRoundIcon,
} from "./icons";
import { useReducedMotion } from "./motion";
import { PII_TYPES, detectPii, redactPii, restorePii, splitTokens, type PiiEntity, type PiiMatch, type PiiType } from "./pii";
import { piiSampleMessage, piiSampleNames, piiSampleReply } from "./sample";
import { Swap } from "./swap";
import { TextShimmer } from "./text-shimmer";
import styles from "./pii-redaction.module.css";

export { detectPii, redactPii, restorePii } from "./pii";
export type { PiiEntity, PiiMatch, PiiType } from "./pii";
export { piiSampleMessage } from "./sample";

export type PiiRedactionPhase = "idle" | "scanning" | "redacted" | "sending" | "thinking" | "streaming" | "restoring" | "done" | "error";

export interface PiiRedactionProps {
  defaultMessage?: string;
  editable?: boolean;
  names?: string[];
  detect?: (text: string, signal: AbortSignal) => PiiMatch[] | Promise<PiiMatch[]>;
  send?: (prompt: string, signal: AbortSignal) => Promise<string>;
  model?: { name: string; mark?: ReactNode };
  autoPlay?: boolean;
  showOriginal?: boolean;
  defaultShowOriginal?: boolean;
  onShowOriginalChange?: (show: boolean) => void;
  onRedact?: (result: { prompt: string; entities: PiiEntity[] }) => void;
  onReply?: (reply: { raw: string; restored: string }) => void;
  onPhaseChange?: (phase: PiiRedactionPhase) => void;
  className?: string;
}

const TYPE: Record<PiiType, { label: string; Icon: (p: { className?: string }) => ReactNode }> = {
  name: { label: "Name", Icon: UserRoundIcon },
  email: { label: "Email", Icon: AtSignIcon },
  phone: { label: "Phone", Icon: PhoneIcon },
  card: { label: "Card", Icon: CreditCardIcon },
};

/** Motion timings, fitted to the original. */
const T = {
  firstHit: 380,
  hitGap: 120,
  settle: 330,
  hop: 460,
  think: 700,
  chunk: 34,
  afterStream: 270,
  autoFirstScan: 1500,
  autoScan: 920,
  autoSend: 630,
  autoRestart: 2800,
};
const CHUNK_WORDS = [3, 4, 5, 6];
const BUSY: PiiRedactionPhase[] = ["scanning", "sending", "thinking", "streaming", "restoring"];

/** Waits, or rejects as soon as the signal aborts. */
const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    const id = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => (clearTimeout(id), reject(signal.reason)), { once: true });
  });

/** Splits a reply into chunks of three to six words, each keeping its trailing space. */
function chunk(text: string) {
  const words = text.match(/\S+\s*/g) ?? [];
  const out: string[] = [];
  for (let i = 0, k = 0; i < words.length; k++) {
    const n = CHUNK_WORDS[k % CHUNK_WORDS.length];
    out.push(words.slice(i, i + n).join(""));
    i += n;
  }
  return out;
}

/** The reply with its values put back, split so each restored value can carry a mark. */
function restoredParts(raw: string, entities: PiiEntity[]) {
  const values = new Map(entities.map((e) => [e.token, e]));
  return splitTokens(raw).map((p) => {
    const e = p.type ? values.get(p.text) : undefined;
    return e ? { text: e.value, type: e.type } : { text: p.text };
  });
}

const typeStyle = (type: PiiType) => ({ "--t": `var(--pr-${type})` }) as CSSProperties;

function Tokens({ text }: { text: string }) {
  return (
    <>
      {splitTokens(text).map((p, i) =>
        p.type ? (
          <span key={i} className={styles.token} data-type={p.type} style={typeStyle(p.type)}>
            {p.text}
          </span>
        ) : (
          p.text
        ),
      )}
    </>
  );
}

function Leg({ active, hop, reduced }: { active: boolean; hop: { dir: "fwd" | "back"; n: number } | null; reduced: boolean }) {
  const track = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  // One dot travels the connector per hop, 460ms on an ease in out curve, from the side the data leaves.
  useLayoutEffect(() => {
    if (!hop || reduced || !track.current || !dot.current) return;
    const ends = ["none", "translateX(100%)"];
    const frames = hop.dir === "fwd" ? ends : [...ends].reverse();
    const timing = { duration: T.hop, easing: "cubic-bezier(0.65, 0, 0.35, 1)" };
    const a = track.current.animate(frames.map((transform) => ({ transform })), timing);
    const b = dot.current.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], timing);
    return () => {
      a.cancel();
      b.cancel();
    };
  }, [hop, reduced]);
  return (
    <span className={styles.leg} data-active={active || undefined} aria-hidden="true">
      <span className={styles.legLine} />
      {hop ? (
        <span ref={track} className={styles.legTrack} style={{ transform: hop.dir === "fwd" ? "translateX(100%)" : "none" }}>
          <span ref={dot} className={styles.dot} style={{ opacity: 0 }} />
        </span>
      ) : null}
    </span>
  );
}

/**
 * A guardrail card where personal data is redacted before the prompt reaches the model: scan marks each entity,
 * swaps it for a placeholder, sends the safe prompt and puts the values back into the reply.
 */
export function PiiRedaction({
  defaultMessage = piiSampleMessage,
  editable = true,
  names = piiSampleNames,
  detect,
  send,
  model = { name: "Claude Sonnet 5.5" },
  autoPlay = true,
  showOriginal: showOriginalProp,
  defaultShowOriginal = false,
  onShowOriginalChange,
  onRedact,
  onReply,
  onPhaseChange,
  className,
}: PiiRedactionProps) {
  const uid = useId();
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const actionRef = useRef<HTMLButtonElement>(null);

  const [message, setMessage] = useState(defaultMessage);
  const [phase, setPhase] = useState<PiiRedactionPhase>("idle");
  const [result, setResult] = useState<{ prompt: string; entities: PiiEntity[] } | null>(null);
  const [hits, setHits] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reply, setReply] = useState<{ raw: string; chunks: string[]; shown: number } | null>(null);
  const [hops, setHops] = useState<{ leg: 0 | 1; dir: "fwd" | "back"; n: number } | null>(null);
  const [ownShowOriginal, setOwnShowOriginal] = useState(defaultShowOriginal);
  const [auto, setAuto] = useState(autoPlay);
  const [visible, setVisible] = useState(false);
  const autoRuns = useRef(0);

  const showOriginal = showOriginalProp ?? ownShowOriginal;
  const busy = BUSY.includes(phase);
  const simulated = !send;
  const entities = result?.entities ?? [];
  const modelMark = model.mark ?? <ClaudeMark />;
  const modelShort = model.name.split(" ")[0];

  const latest = useRef({ message, names, detect, send, onRedact, onReply, entities, prompt: result?.prompt ?? "" });
  latest.current = { message, names, detect, send, onRedact, onReply, entities, prompt: result?.prompt ?? "" };

  const ctrl = useRef<AbortController | null>(null);
  const begin = () => {
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    return c.signal;
  };
  useEffect(() => () => ctrl.current?.abort(), []);

  const hop = (leg: 0 | 1, dir: "fwd" | "back") => setHops((h) => ({ leg, dir, n: (h?.n ?? 0) + 1 }));

  const scan = async () => {
    const signal = begin();
    const { message: text, names: list, detect: custom, onRedact: done } = latest.current;
    setNote(null);
    setError(null);
    setReply(null);
    setHits(0);
    setPhase("scanning");
    hop(0, "fwd");
    try {
      const matches = custom ? await custom(text, signal) : detectPii(text, { names: list });
      const r = redactPii(text, matches);
      setResult(r);
      if (reduced) setHits(r.entities.length);
      else for (let i = 0; i < r.entities.length; i++) {
        await wait(i ? T.hitGap : T.firstHit, signal);
        setHits(i + 1);
      }
      await wait(r.entities.length && !reduced ? T.settle : T.firstHit + T.settle, signal);
      setHits(r.entities.length);
      setPhase("redacted");
      done?.(r);
    } catch {
      /* aborted */
    }
  };

  const sendPrompt = async () => {
    const signal = begin();
    const { send: model, prompt, entities: found, onReply: done } = latest.current;
    setNote(null);
    setError(null);
    setPhase("sending");
    hop(1, "fwd");
    try {
      await wait(T.hop, signal);
      setPhase("thinking");
      let raw: string;
      try {
        raw = model ? await model(prompt, signal) : (await wait(T.think, signal), piiSampleReply);
      } catch (e) {
        if (signal.aborted) return;
        setError(e instanceof Error ? e.message : String(e));
        setPhase("error");
        return;
      }
      const chunks = reduced ? [raw] : chunk(raw);
      setPhase("streaming");
      hop(1, "back");
      for (let i = 0; i < chunks.length; i++) {
        if (i) await wait(T.chunk, signal);
        setReply({ raw, chunks, shown: i + 1 });
      }
      await wait(T.afterStream, signal);
      setPhase("restoring");
      hop(0, "back");
      await wait(T.hop, signal);
      setPhase("done");
      done?.({ raw, restored: restorePii(raw, found) });
    } catch {
      /* aborted */
    }
  };

  const stop = () => {
    ctrl.current?.abort();
    setHops(null);
    if (phase === "scanning") {
      setResult(null);
      setHits(0);
      setPhase("idle");
      setNote("Scan stopped");
    } else {
      setPhase("redacted");
      setNote("Stopped. No reply was shown");
    }
  };

  const focusField = useRef(false);
  const reset = (byPerson: boolean) => {
    ctrl.current?.abort();
    setResult(null);
    setHits(0);
    setNote(null);
    setError(null);
    setHops(null);
    setPhase("idle");
    focusField.current = byPerson;
  };
  useEffect(() => {
    if (phase === "idle" && focusField.current) {
      focusField.current = false;
      fieldRef.current?.focus();
    }
  }, [phase]);

  const setShowOriginal = (show: boolean) => {
    if (showOriginalProp === undefined) setOwnShowOriginal(show);
    onShowOriginalChange?.(show);
  };

  // A person takes over: the loop stops for good.
  const person = <A extends unknown[]>(fn: (...a: A) => void) => (...a: A) => {
    setAuto(false);
    fn(...a);
  };

  // Phase changes reach onPhaseChange once each, after the first render.
  const lastPhase = useRef(phase);
  useEffect(() => {
    if (lastPhase.current === phase) return;
    lastPhase.current = phase;
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  // The loop plays while at least a quarter of the card is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || reduced || !visible) return;
    let id = 0;
    if (phase === "idle" && message.trim())
      id = window.setTimeout(() => {
        autoRuns.current++;
        void scan();
      }, autoRuns.current ? T.autoScan : T.autoFirstScan);
    else if (phase === "redacted") id = window.setTimeout(() => void sendPrompt(), T.autoSend);
    else if (phase === "done") id = window.setTimeout(() => reset(false), T.autoRestart);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, reduced, visible, phase]);

  const onFieldKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (!message.trim()) return;
      setAuto(false);
      actionRef.current?.focus();
      void scan();
    }
  };

  // Status line and announcement.
  const count = entities.length;
  const status =
    note ??
    {
      idle: message.trim() ? "Ready to scan" : "Add a message to scan",
      scanning: "Scanning for personal data",
      redacted: count ? `${count} ${count === 1 ? "item" : "items"} redacted` : "No personal data found",
      sending: "Sending the safe prompt",
      thinking: `Waiting for ${modelShort}`,
      streaming: "Receiving the reply",
      restoring: "Restoring your details",
      done: "Reply restored",
      error: error ?? "Something went wrong",
    }[phase];
  const tone = phase === "error" ? "danger" : (phase === "redacted" && !note) || phase === "done" ? "success" : undefined;
  const announce = `${status}.${simulated && ["streaming", "restoring", "done"].includes(phase) ? " Simulated, nothing was sent." : ""}`;
  const statusIcon = busy ? <Spinner className={styles.spinner} /> : phase === "error" ? <CircleAlertIcon /> : tone === "success" ? <CircleCheckIcon /> : <ShieldCheckIcon />;

  // Type cells.
  const scanned = phase !== "idle" && phase !== "scanning";
  const typeCell = (type: PiiType) => {
    if (phase === "idle") return { state: "idle", detail: "Not scanned" };
    const all = entities.filter((e) => e.type === type);
    const seen = phase === "scanning" ? entities.slice(0, hits).filter((e) => e.type === type) : all;
    if (seen.length) {
      const tokens = [...new Set(all.map((e) => e.token))];
      return { state: "found", detail: tokens[0], more: tokens.length - 1 };
    }
    return scanned ? { state: "none", detail: "None found" } : { state: "checking", detail: "Checking" };
  };

  const sectionLabel = phase === "idle" || phase === "scanning" || !result ? "Message" : showOriginal ? "Original message" : "Safe prompt";
  const reserve = useMemo(() => restoredParts(piiSampleReply, redactPii(piiSampleMessage, detectPii(piiSampleMessage, { names: piiSampleNames })).entities), []);
  // The last streamed reply stays mounted but hidden, like the sample reply below it: both hold the height.
  const replying = phase === "streaming" || phase === "restoring" || phase === "done";
  const restoredOn = !!reply && (phase === "restoring" || phase === "done");
  const restored = restoredOn ? restoredParts(reply.raw, entities) : reserve;
  const replyMeta = phase === "streaming" ? "placeholders" : phase === "restoring" || phase === "done" ? "restored" : "";
  const thinking = phase === "thinking";

  const action = (() => {
    if (busy) return { key: "stop", label: "Stop", icon: <SquareIcon />, variant: "secondary" as const, run: stop };
    if (phase === "redacted") return { key: "send", label: "Send", icon: <SendIcon />, variant: "primary" as const, run: () => void sendPrompt() };
    if (phase === "done") return { key: "again", label: "Run again", icon: <RotateCcwIcon />, variant: "secondary" as const, run: () => void scan() };
    if (phase === "error") return { key: "retry", label: "Retry", icon: <RotateCcwIcon />, variant: "secondary" as const, run: () => void sendPrompt() };
    return { key: "scan", label: "Scan", icon: <ScanTextIcon />, variant: "primary" as const, run: () => void scan() };
  })();
  const canReset = phase === "redacted" || phase === "done" || phase === "error";

  return (
    <div ref={rootRef} className={className ? `${styles.root} ${className}` : styles.root} data-phase={phase}>
      <section className={styles.section} aria-label={sectionLabel}>
        <div className={styles.head}>
          <Swap swapKey={sectionLabel} className={styles.label}>
            <span aria-hidden="true">{sectionLabel}</span>
          </Swap>
          <span className={styles.toggle}>
            <label htmlFor={`${uid}-original`} className={styles.toggleLabel} data-disabled={!result || phase === "scanning" || undefined}>
              Show original
            </label>
            <button
              type="button"
              role="switch"
              id={`${uid}-original`}
              className={styles.switch}
              aria-checked={showOriginal}
              data-state={showOriginal ? "checked" : "unchecked"}
              disabled={!result || phase === "scanning"}
              onClick={person(() => setShowOriginal(!showOriginal))}
            >
              <span className={styles.switchTrack}>
                <span className={styles.switchThumb} />
              </span>
            </button>
          </span>
        </div>

        <div className={styles.well}>
          <div className={styles.stack}>
            {phase === "idle" ? (
              editable ? (
                <>
                  <p className={styles.layer} data-on="" data-editing="" aria-hidden="true">
                    {message}
                    {"​"}
                  </p>
                  <textarea
                    ref={fieldRef}
                    className={styles.field}
                    spellCheck={false}
                    rows={1}
                    aria-label="Message to check for personal data"
                    placeholder="Paste a message with a name, email, phone number or card"
                    value={message}
                    onChange={person((e) => {
                      setMessage(e.target.value);
                      setNote(null);
                    })}
                    onKeyDown={onFieldKey}
                  />
                </>
              ) : (
                <p className={styles.layer} data-on="">
                  {message}
                </p>
              )
            ) : (
              <>
                <p className={styles.layer} data-on={phase === "scanning" || showOriginal || !result || undefined} aria-hidden={(phase !== "scanning" && !showOriginal && !!result) || undefined}>
                  {(() => {
                    const out: ReactNode[] = [];
                    let at = 0;
                    entities.forEach((e, i) => {
                      out.push(message.slice(at, e.start));
                      const hit = phase !== "scanning" || i < hits;
                      out.push(
                        <mark key={i} className={styles.mark} data-type={e.type} data-hit={hit || undefined} aria-label={`${TYPE[e.type].label}, redacted as ${e.token.slice(1, -1)}`} style={typeStyle(e.type)}>
                          {e.value}
                        </mark>,
                      );
                      at = e.end;
                    });
                    out.push(message.slice(at), "​");
                    return out;
                  })()}
                </p>
                {result && phase !== "scanning" ? (
                  <p className={styles.layer} data-on={!showOriginal || undefined} aria-hidden={showOriginal || undefined}>
                    <Tokens text={result.prompt} />
                  </p>
                ) : null}
              </>
            )}
          </div>
        </div>

        <ul className={styles.types} aria-label="Detected entities">
          {PII_TYPES.map((type) => {
            const cell = typeCell(type);
            const { Icon } = TYPE[type];
            return (
              <li key={type} className={styles.type} data-type={type} data-state={cell.state} style={typeStyle(type)}>
                <Icon className={styles.typeIcon} />
                <span className={styles.typeLabel}>{TYPE[type].label}</span>
                <Swap swapKey={`${cell.state}:${cell.detail}`} className={styles.typeDetail}>
                  {cell.state === "found" ? (
                    <span className={styles.typeToken}>
                      {cell.detail}
                      {cell.more ? <span className={styles.typeMore}> +{cell.more}</span> : null}
                    </span>
                  ) : cell.state === "checking" ? (
                    <TextShimmer>Checking</TextShimmer>
                  ) : (
                    <span>{cell.detail}</span>
                  )}
                </Swap>
              </li>
            );
          })}
        </ul>
      </section>

      <div className={styles.flow} aria-hidden="true">
        <span className={styles.node} data-active={phase === "done" || undefined}>
          <span className={styles.avatar} role="img" aria-label="Sofia Ramirez">
            <SofiaAvatar />
          </span>
          <span className={`${styles.nodeLabel} ${styles.you}`}>You</span>
        </span>
        <Leg active={phase === "scanning" || phase === "restoring"} hop={hops?.leg === 0 ? hops : null} reduced={reduced} />
        <span className={styles.node} data-active={phase === "scanning" || phase === "restoring" || undefined}>
          <ShieldCheckIcon className={styles.guardIcon} data-on={(result && phase !== "scanning") || undefined} />
          <TextShimmer active={phase === "scanning" || phase === "restoring"} className={styles.nodeLabel}>
            PII guard
          </TextShimmer>
        </span>
        <Leg active={phase === "sending" || phase === "streaming"} hop={hops?.leg === 1 ? hops : null} reduced={reduced} />
        <span className={styles.node} data-active={thinking || phase === "streaming" || undefined}>
          <span className={styles.nodeMark}>{modelMark}</span>
          <TextShimmer active={thinking || phase === "streaming"} truncate className={`${styles.nodeLabel} ${styles.modelName}`}>
            {model.name}
          </TextShimmer>
        </span>
      </div>

      <section className={styles.section} aria-labelledby={`${uid}-reply`}>
        <div className={styles.head}>
          <span className={styles.label}>
            <span className={styles.replyMark} aria-hidden="true">
              {modelMark}
            </span>
            <span id={`${uid}-reply`}>Reply from {model.name}</span>
          </span>
          <Swap swapKey={replyMeta} className={styles.replyMeta}>
            {replyMeta === "placeholders" ? (
              <span>With placeholders</span>
            ) : replyMeta === "restored" ? (
              <span className={styles.replyRestored}>
                <CircleCheckIcon width={14} height={14} />
                Restored
              </span>
            ) : (
              <span />
            )}
          </Swap>
        </div>
        <div className={styles.wellClip}>
          <div className={`${styles.well} ${styles.replyWell}`}>
            <div className={styles.stack}>
              <p className={`${styles.layer} ${styles.placeholder}`} data-on={!replying || undefined} aria-hidden={replying || undefined}>
                <Swap swapKey={thinking ? "thinking" : "placeholder"}>
                  {thinking ? <TextShimmer className={styles.thinking}>Thinking</TextShimmer> : <span>The reply shows here, with your details put back.</span>}
                </Swap>
              </p>
              {reply ? (
                <p className={styles.layer} data-on={phase === "streaming" || undefined} aria-hidden={phase !== "streaming" || undefined}>
                  {reply.chunks.slice(0, reply.shown).map((c, i) => (
                    <span key={i} className={styles.chunk}>
                      <Tokens text={c} />
                    </span>
                  ))}
                </p>
              ) : null}
              <p className={styles.layer} data-on={restoredOn || undefined} aria-hidden={!restoredOn || undefined}>
                {restored.map((p, i) =>
                  p.type ? (
                    <mark key={i} className={styles.mark} data-type={p.type} data-hit="" style={typeStyle(p.type)}>
                      {p.text}
                    </mark>
                  ) : (
                    p.text
                  ),
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.footer}>
        <span className={styles.status} data-tone={tone}>
          <Swap swapKey={status} className={styles.statusSwap}>
            <span className={styles.statusIcon} aria-hidden="true">
              {statusIcon}
            </span>
            <TextShimmer active={busy} truncate className={styles.statusLabel}>
              {status}
            </TextShimmer>
            {phase === "done" && simulated ? <span className={styles.simulated}>Simulated</span> : null}
          </Swap>
        </span>
        <span className={styles.srOnly} role="status" aria-live="polite">
          {announce}
        </span>
        <span className={styles.actions}>
          {canReset ? (
            <span className={styles.resetSlot}>
              <Button variant="ghost" className={styles.action} onClick={person(() => reset(true))}>
                Reset
              </Button>
            </span>
          ) : null}
          <Button
            ref={actionRef}
            variant={action.variant}
            labelKey={action.key}
            className={action.variant === "primary" ? `${styles.action} ${styles.accent}` : styles.action}
            disabled={phase === "idle" && !message.trim()}
            onClick={person(action.run)}
          >
            {action.icon}
            {action.label}
          </Button>
        </span>
      </div>
    </div>
  );
}
