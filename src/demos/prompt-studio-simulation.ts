// The gallery's stand-in for a model API and a draft store. Runs think for a moment, stream the sample reply word by
// word and report stats estimated from text length and the sample prices; the past-window case fails once with a
// 529 so the retry path shows. Draft edits "autosave" after a short pause.
import { useEffect, useRef, useState } from "react";
import type { PromptRunHandler, PromptRunStats, PromptSaveState, PromptTestCase } from "@/components/pui/blocks/prompt-studio/prompt-studio";
import { FLAKY_CASE, THINKING_MS, sampleReply, type Effort, type SampleModel } from "./data/prompt-studio";

/** A rough token count: about 4.2 characters a token, plus half a character per word and a sixteenth per line break. */
export function estimateTokens(text: string): number {
  if (!text) return 0;
  const words = text.match(/\S+/g)?.length ?? 0;
  const breaks = text.match(/\n/g)?.length ?? 0;
  return Math.max(1, Math.round((text.length + words / 2 + breaks / 16) / 4.2));
}

const WORDS_PER_SECOND = 160;

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(new DOMException("Stopped", "AbortError"));
    });
  });

/**
 * Returns an `onRun` that answers with the sample reply for the case in the request. The system prompt counts as
 * cached from its second run on, like a provider's prompt cache.
 */
export function createSimulatedRun(model: () => SampleModel, effort: () => Effort, testCases: PromptTestCase[]): PromptRunHandler {
  const failed = new Set<string>();
  const cached = new Set<string>();
  return async (request, signal) => {
    const t0 = performance.now();
    const m = model();
    await wait(THINKING_MS[effort()], signal);
    if (request.testCaseId === FLAKY_CASE && !failed.has(request.testCaseId)) {
      failed.add(request.testCaseId);
      throw new Error(`${m.name} is overloaded right now (529). Nothing was billed, so it is safe to retry.`);
    }
    const reply = sampleReply(
      testCases.find((c) => c.id === request.testCaseId),
      request.values,
    );
    const words = reply.match(/\S+\s*/g) ?? [];
    let finished: (stats: PromptRunStats) => void = () => {};
    const stats = new Promise<PromptRunStats>((resolve) => (finished = resolve));
    const statsFor = (): PromptRunStats => {
      const systemTokens = estimateTokens(request.rendered.system);
      const inputTokens = systemTokens + estimateTokens(request.rendered.user);
      const outputTokens = estimateTokens(reply);
      const cachedTokens = cached.has(request.rendered.system) ? systemTokens : 0;
      cached.add(request.rendered.system);
      const costUsd = m.unpriced ? null : ((inputTokens - cachedTokens) * m.input + cachedTokens * (m.cached ?? m.input) + outputTokens * m.output) / 1e6;
      return { latencyMs: performance.now() - t0, inputTokens, outputTokens, cachedTokens, costUsd };
    };
    async function* text() {
      const start = performance.now();
      let sent = 0;
      while (sent < words.length) {
        await wait(40, signal);
        const due = Math.min(words.length, Math.floor(((performance.now() - start) / 1000) * WORDS_PER_SECOND) + 1);
        if (due > sent) yield words.slice(sent, due).join("");
        sent = due;
      }
      finished(statsFor());
    }
    return { text: text(), stats };
  };
}

/** Pretends to autosave the draft: unsaved while typing, saving after a pause, then saved. */
export function useSimulatedAutosave(): [PromptSaveState, () => void] {
  const [state, setState] = useState<PromptSaveState>("saved");
  const timers = useRef<number[]>([]);
  const clear = () => {
    for (const t of timers.current) clearTimeout(t);
    timers.current = [];
  };
  useEffect(() => clear, []);
  const touch = () => {
    clear();
    setState("unsaved");
    timers.current = [window.setTimeout(() => setState("saving"), 700), window.setTimeout(() => setState("saved"), 1300)];
  };
  return [state, touch];
}
