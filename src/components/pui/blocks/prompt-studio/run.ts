import { useEffect, useRef, useState, type RefObject } from "react";
import { Ticker } from "./motion";
import { THINKING_MS, type Effort, type PromptModel, type PromptRunRequest } from "./prompt-data";
import { estimateTokens, formatCost, formatSeconds } from "./prompt-math";
import styles from "./prompt-studio.module.css";

export type RunFn = (
  request: PromptRunRequest,
  signal: AbortSignal,
) => Promise<string | AsyncIterable<string>> | AsyncIterable<string>;

export type RunStatus = "thinking" | "streaming" | "done" | "stopped" | "error";

/** One run as the output panel shows it. Idle is `null`. */
export interface RunView {
  id: number;
  status: RunStatus;
  caseLabel: string;
  model: PromptModel;
  effort: Effort;
  simulated: boolean;
  /** The reply as far as it was shown, kept for Copy. */
  text: string;
  error?: string;
  /** Latency, token count and cost of a finished reply. */
  stats?: { seconds: string; tokens: number; cost: string };
}

export interface RunJob {
  request: PromptRunRequest;
  caseLabel: string;
  model: PromptModel;
  effort: Effort;
  inputTokens: number;
  /** Runs the prompt for real; without it the run is simulated from `simulated`. */
  onRun?: RunFn;
  simulated: { text: string; fail: boolean };
}

const TICK = 0.04;
/** The simulated source writes ahead of the clock, so chunks stay three to six words. */
const SIM_WORDS_PER_SECOND = 160;
const BLANK_LINE = /\n[^\S\n]*\n/;

interface Step {
  text: string;
  /** The chunk opens a new paragraph. */
  fresh: boolean;
  end: number;
}

/** Text arriving from the source and how much of it is on screen. */
class Stream {
  text = "";
  ended = false;
  shown = 0;
  paragraph: HTMLParagraphElement | null = null;

  /** Up to `n` whole words after what is shown, stopping at a blank line. */
  next(n: number): Step | null {
    const t = this.text;
    const lead = /^\s*/.exec(t.slice(this.shown))![0];
    const fresh = this.shown > 0 && BLANK_LINE.test(lead);
    const begin = this.shown === 0 || fresh ? this.shown + lead.length : this.shown;
    const re = /(\S+)(\s*)/g;
    re.lastIndex = this.shown + lead.length;
    let end = -1;
    for (let words = 0; words < n; words++) {
      const m = re.exec(t);
      if (!m) break;
      const wordEnd = m.index + m[1].length;
      // At the end of an open stream the word, or the space after it, may still grow.
      const open = !this.ended && m.index + m[0].length === t.length;
      if (open && !m[2]) break;
      const stop = BLANK_LINE.test(m[2]) || (open && m[2].includes("\n"));
      end = stop ? wordEnd : m.index + m[0].length;
      if (stop) break;
    }
    return end < 0 ? null : { text: t.slice(begin, end), fresh, end };
  }

  backlog(): number {
    return this.text.slice(this.shown).match(/\S+/g)?.length ?? 0;
  }
}

/**
 * Runs prompts one at a time. The reply streams into `reply` on a 40ms requestAnimationFrame clock,
 * three to six whole words a tick, wider when a backlog builds; earlier chunks are never touched.
 */
export function useRunner(reply: RefObject<HTMLDivElement | null>, announce: (message: string) => void) {
  const [run, setRun] = useState<RunView | null>(null);
  const seq = useRef(0);
  const current = useRef<{ abort: AbortController; ticker: Ticker; timer: number; stream: Stream } | null>(null);
  const view = useRef<RunView | null>(null);
  const update = (next: RunView) => {
    view.current = next;
    setRun(next);
  };

  const halt = () => {
    const c = current.current;
    if (!c) return;
    c.abort.abort();
    c.ticker.stop();
    clearTimeout(c.timer);
    current.current = null;
  };

  useEffect(() => halt, []);

  const start = (job: RunJob) => {
    halt();
    const id = ++seq.current;
    const simulated = !job.onRun;
    const t0 = performance.now();
    const abort = new AbortController();
    const stream = new Stream();
    reply.current?.replaceChildren();
    const base: RunView = { id, status: "thinking", caseLabel: job.caseLabel, model: job.model, effort: job.effort, simulated, text: "" };
    update(base);
    announce(`Running ${job.caseLabel} on ${job.model.name}${simulated ? ", simulated" : ""}`);

    const fail = (message: string) => {
      halt();
      update({ ...base, status: "error", error: message });
      announce(`Run failed. ${message}`);
    };

    const finish = () => {
      halt();
      const text = stream.text.trim();
      const out = estimateTokens(text);
      const tokens = job.inputTokens + out;
      const stats = {
        seconds: formatSeconds(performance.now() - t0),
        tokens,
        cost: formatCost((job.inputTokens * job.model.input + out * job.model.output) / 1e6),
      };
      update({ ...base, status: "done", text, stats });
      announce(`Reply ready, ${simulated ? "simulated, " : ""}${stats.seconds}, ${tokens} tokens, ${stats.cost}`);
    };

    let clock = 0;
    let simStart = 0;
    let simWords: string[] | null = null;
    let fed = 0;
    const tick = (dt: number) => {
      if (simWords) {
        const due = Math.floor(((performance.now() - simStart) / 1000) * SIM_WORDS_PER_SECOND) + 1;
        while (fed < Math.min(due, simWords.length)) stream.text += simWords[fed++];
        stream.ended = fed === simWords.length;
      }
      clock += dt;
      if (clock < TICK) return true;
      clock %= TICK;
      const backlog = stream.backlog();
      const width = 3 + Math.floor(Math.random() * 4) + Math.max(0, Math.floor((backlog - 12) / 4));
      const step = stream.next(width);
      if (!step) {
        if (stream.ended) {
          finish();
          return false;
        }
        return true;
      }
      const root = reply.current;
      if (root && step.text) {
        if (!stream.paragraph || step.fresh) {
          stream.paragraph = document.createElement("p");
          stream.paragraph.className = styles.replyParagraph;
          root.append(stream.paragraph);
        }
        const span = document.createElement("span");
        span.className = styles.chunk;
        span.textContent = step.text;
        stream.paragraph.append(span);
      }
      stream.shown = step.end;
      if (view.current?.id === id && view.current.status === "thinking") update({ ...base, status: "streaming" });
      return true;
    };
    const ticker = new Ticker(tick);
    const entry = { abort, ticker, timer: 0, stream };
    current.current = entry;

    if (simulated) {
      entry.timer = window.setTimeout(() => {
        if (job.simulated.fail) return fail(`${job.model.name} is overloaded right now (529). Nothing was billed, so it is safe to retry.`);
        simWords = job.simulated.text.match(/\S+\s*/g) ?? [];
        simStart = performance.now();
        ticker.kick();
      }, THINKING_MS[job.effort]);
      return;
    }

    ticker.kick();
    (async () => {
      try {
        const result = await job.onRun!(job.request, abort.signal);
        if (typeof result === "string") stream.text = result;
        else for await (const delta of result) {
          if (abort.signal.aborted) return;
          stream.text += delta;
        }
        stream.ended = true;
      } catch (err) {
        if (abort.signal.aborted) return;
        fail(err instanceof Error ? err.message : String(err));
      }
    })();
  };

  const stop = () => {
    const c = current.current;
    const v = view.current;
    if (!c || !v || (v.status !== "thinking" && v.status !== "streaming")) return;
    const text = c.stream.text.slice(0, c.stream.shown).trim();
    halt();
    update({ ...v, status: "stopped", text });
    announce("Run stopped");
  };

  return { run, start, stop };
}
