// The gallery's stand-ins for PiiRedaction: a model that answers with a canned reply, and a tour that walks the card
// through scan, send and reset on a loop until a person takes over.
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { PiiRedactionHandle, PiiRedactionPhase } from "@/components/pui/pii-redaction/pii-redaction";

/** The card starts the request with the send and spends the first 460ms of it on the hop to the model. */
const THINK_MS = 1160;
const TOUR = { firstScan: 1500, scan: 920, send: 630, restart: 2800 };

/** An onSend that resolves with `reply` after a short think, or rejects as soon as the card aborts it. */
export function simulatedSend(reply: string) {
  return (_prompt: string, signal: AbortSignal) =>
    new Promise<string>((resolve, reject) => {
      if (signal.aborted) return reject(signal.reason);
      const id = setTimeout(() => resolve(reply), THINK_MS);
      signal.addEventListener("abort", () => (clearTimeout(id), reject(signal.reason)), { once: true });
    });
}

/** An onSend that fails after a short think, to show the error state. */
export function failingSend(message: string) {
  return (_prompt: string, signal: AbortSignal) =>
    new Promise<string>((_, reject) => {
      const id = setTimeout(() => reject(new Error(message)), THINK_MS);
      signal.addEventListener("abort", () => (clearTimeout(id), reject(signal.reason)), { once: true });
    });
}

/**
 * Presses Scan, Send and Reset on a loop while at least a quarter of the frame is on screen. It never starts under
 * reduced motion and stops for good once `stop` runs, which the demo calls on the first pointer or key press.
 */
export function usePiiTour(card: RefObject<PiiRedactionHandle | null>, frame: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState<PiiRedactionPhase>("idle");
  const [visible, setVisible] = useState(false);
  const [on, setOn] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const runs = useRef(0);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [frame]);

  useEffect(() => {
    if (!on || !visible) return;
    const step =
      phase === "idle"
        ? { ms: runs.current ? TOUR.scan : TOUR.firstScan, run: () => (runs.current++, card.current?.scan()) }
        : phase === "redacted"
          ? { ms: TOUR.send, run: () => card.current?.send() }
          : phase === "done"
            ? { ms: TOUR.restart, run: () => card.current?.reset() }
            : null;
    if (!step) return;
    const id = setTimeout(step.run, step.ms);
    return () => clearTimeout(id);
  }, [card, on, visible, phase]);

  const stop = useCallback(() => setOn(false), []);
  return { onPhaseChange: setPhase, stop };
}
