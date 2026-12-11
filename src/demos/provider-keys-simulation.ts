import type { KeyTestRequest, KeyTestResult, ProviderKey } from "@/components/pui/provider-keys/provider-keys";
import { TEST_MODELS } from "./data/provider-keys";

/** A new key from the form takes a little longer to test than a stored one. */
const NEW_KEY_MS = 950;
const STORED_KEY_MS = 750;

/**
 * A fake provider check for the gallery: a stored key the workspace marks invalid fails again, everything else
 * connects with its model's latency. Nothing leaves the page.
 */
export function simulateTest({ provider, key, signal }: KeyTestRequest, stored: ProviderKey | undefined): Promise<KeyTestResult> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (key === undefined && stored?.status === "invalid") resolve({ ok: false, error: stored.error ?? "The provider rejected the key" });
      else resolve({ ok: true, detail: `${TEST_MODELS[provider].model} answered in ${TEST_MODELS[provider].latency} ms` });
    }, key === undefined ? STORED_KEY_MS : NEW_KEY_MS);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}
