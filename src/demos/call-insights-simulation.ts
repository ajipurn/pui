// Gallery-only stand-in for an app's clip loading: the docs preview has no recordings, so a clip "loads" after a short wait.
import type { CallMoment } from "@/components/pui/blocks/call-insights/call-insights";

const LOAD_MS = 280;

/** Resolves after LOAD_MS, or rejects with the abort reason once the block aborts the load. */
export function loadClip(_moment: CallMoment, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, LOAD_MS);
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });
}
