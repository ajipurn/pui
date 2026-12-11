import type { ProviderId, ProviderKey } from "@/components/pui/provider-keys/provider-keys";

/** The preview's workspace: three connected keys and one the provider revoked. */
export function workspaceKeys(now = Date.now()): ProviderKey[] {
  return [
    { provider: "anthropic", status: "connected", value: "sk-ant-api03-eYgMU06SvpOdf6nN9lURze6EYWS6PaYPnhFlcwVc5QIzNVxM6F9ZRnone-6Mm6ELCeX1pVkPetNvRupr9rZhGrdkYoD4f2a", lastUsedAt: now - 2 * 60_000 },
    { provider: "openai", status: "connected", value: "sk-proj-joW0m5EsjYx3k1QDHt7DZMbnIcwi5p6te-gASRh5Q1gD-FqXdGUVQhJd2ddCcvdbE4fP1UnTjKMAOYECVqgvlnlvNASLBLkbo5QZUnvsKur3rwkKn0s2fxYlJ2Uj9c1e", lastUsedAt: now - 14 * 60_000 },
    { provider: "google", status: "connected", value: "AIzaSy9_ExVruZRmEvYh4_38g9EgwA-QxnLQk7w", lastUsedAt: now - 26 * 3_600_000 },
    { provider: "mistral", status: "invalid", value: "TmC9U9AIkxZnWP4R75wJ0Prr58qBh7Qd", checkedAt: now - 3 * 86_400_000, error: "401 Unauthorized, the key was revoked" },
  ];
}

/** A server that never returns full keys: only the last four characters, with ISO dates. */
export const TEAM_KEYS: ProviderKey[] = [
  { provider: "openai", status: "connected", last4: "Qx7z", lastUsedAt: "2026-12-10T08:30:00Z" },
  {
    provider: "xai",
    status: "invalid",
    last4: "9k2P",
    checkedAt: "2026-12-01T16:05:00Z",
    error: "403 Forbidden, this key belongs to an organization that was suspended for unpaid invoices on the enterprise plan",
  },
];

/** What each provider's simulated test reports. */
export const TEST_MODELS: Record<ProviderId, { model: string; latency: number }> = {
  anthropic: { model: "Claude Opus 5.5", latency: 444 },
  openai: { model: "GPT-6.1 Sol", latency: 379 },
  google: { model: "Gemini 4 Argon", latency: 392 },
  mistral: { model: "Mistral Large 4", latency: 379 },
  xai: { model: "Grok 4.7", latency: 392 },
};

const ALNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const URLSAFE = `${ALNUM}_-`;
const random = (n: number, chars = ALNUM) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => chars[b % chars.length]).join("");

/** A well-formed key for each provider, for the form's "Use sample key". */
export const sampleKey = (provider: ProviderId): string =>
  ({
    anthropic: () => `sk-ant-api03-${random(95, URLSAFE)}`,
    openai: () => `sk-proj-${random(128, URLSAFE)}`,
    google: () => `AIzaSy${random(33, URLSAFE)}`,
    mistral: () => random(32),
    xai: () => `xai-${random(80)}`,
  })[provider]();
