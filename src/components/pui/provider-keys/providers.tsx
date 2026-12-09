import { useId, type ReactNode } from "react";

export type ProviderId = "anthropic" | "openai" | "google" | "mistral" | "xai";
export type KeyStatus = "connected" | "invalid" | "unset";
export type Moment = number | string | Date;

export interface ProviderKey {
  provider: ProviderId;
  status: KeyStatus;
  /** The full key. Enables reveal and copy. */
  value?: string;
  /** Last four characters, for servers that never return full keys. */
  last4?: string;
  lastUsedAt?: Moment;
  checkedAt?: Moment;
  /** Why the provider rejected the key. */
  error?: string;
}

export type KeyTestResult = { ok: true; detail?: string } | { ok: false; error: string };

/** What the format check says about a pasted key. `incomplete` stays quiet until the form is submitted. */
export type Format = "empty" | "ok" | "incomplete" | "bad";

interface Provider {
  name: string;
  /** "an Anthropic", "a Google AI": used in "Paste an Anthropic key first". */
  article: string;
  console: string;
  placeholder: string;
  /** Required start; a value that cannot grow into it is rejected as you type. */
  prefix: string;
  pattern: RegExp;
  maxLength?: number;
  /** Characters that can never appear; rejected as you type. */
  forbidden?: RegExp;
  rule: string;
  /** What the simulated test reports. */
  model: string;
  latency: number;
  displayPrefix: (value?: string) => string;
  sample: () => string;
  Mark: () => ReactNode;
}

const ALNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const random = (n: number, chars = ALNUM) => {
  const bytes = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
};
const URLSAFE = `${ALNUM}_-`;

export const PROVIDERS: Record<ProviderId, Provider> = {
  anthropic: {
    name: "Anthropic",
    article: "an",
    console: "console.anthropic.com",
    placeholder: "sk-ant-api03-…",
    prefix: "sk-ant-",
    pattern: /^sk-ant-[a-z]+\d{2}-[\w-]{40,}$/,
    rule: "Anthropic keys start with sk-ant-",
    model: "Claude Opus 5.5",
    latency: 444,
    displayPrefix: () => "sk-ant-",
    sample: () => `sk-ant-api03-${random(95, URLSAFE)}`,
    Mark: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="Anthropic" aria-hidden="true">
        <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
      </svg>
    ),
  },
  openai: {
    name: "OpenAI",
    article: "an",
    console: "platform.openai.com",
    placeholder: "sk-proj-…",
    prefix: "sk-",
    pattern: /^sk-[\w-]{40,}$/,
    rule: "OpenAI keys start with sk-",
    model: "GPT-6.1 Sol",
    latency: 379,
    displayPrefix: (value) => (value === undefined || value.startsWith("sk-proj-") ? "sk-proj-" : "sk-"),
    sample: () => `sk-proj-${random(128, URLSAFE)}`,
    Mark: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="OpenAI" aria-hidden="true">
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
      </svg>
    ),
  },
  google: {
    name: "Google AI",
    article: "a",
    console: "aistudio.google.com",
    placeholder: "AIza…",
    prefix: "AIza",
    pattern: /^AIza[\w-]{35}$/,
    maxLength: 39,
    rule: "Google AI keys start with AIza",
    model: "Gemini 4 Argon",
    latency: 392,
    displayPrefix: () => "AIza",
    sample: () => `AIzaSy${random(33, URLSAFE)}`,
    Mark: GeminiMark,
  },
  mistral: {
    name: "Mistral",
    article: "a",
    console: "console.mistral.ai",
    placeholder: "32 letters and numbers",
    prefix: "",
    pattern: /^[A-Za-z0-9]{32}$/,
    maxLength: 32,
    forbidden: /[^A-Za-z0-9]/,
    rule: "Mistral keys are 32 letters and numbers",
    model: "Mistral Large 4",
    latency: 379,
    displayPrefix: () => "",
    sample: () => random(32),
    Mark: () => (
      <svg viewBox="0 0 24 24" role="img" aria-label="Mistral AI" aria-hidden="true">
        <path d="M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z" fill="gold" />
        <path d="M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z" fill="#FFAF00" />
        <path d="M3.428 10.258h17.144v3.428H3.428v-3.428z" fill="#FF8205" />
        <path d="M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z" fill="#FA500F" />
        <path d="M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z" fill="#E10500" />
      </svg>
    ),
  },
  xai: {
    name: "xAI",
    article: "an",
    console: "console.x.ai",
    placeholder: "xai-…",
    prefix: "xai-",
    pattern: /^xai-[A-Za-z0-9]{40,}$/,
    rule: "xAI keys start with xai-",
    model: "Grok 4.7",
    latency: 392,
    displayPrefix: () => "xai-",
    sample: () => `xai-${random(80)}`,
    Mark: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" role="img" aria-label="xAI" aria-hidden="true">
        <path d="M6.469 8.776L16.512 23h-4.464L2.005 8.776H6.47zm-.004 7.9l2.233 3.164L6.467 23H2l4.465-6.324zM22 2.582V23h-3.659V7.764L22 2.582zM22 1l-9.952 14.095-2.233-3.163L17.533 1H22z" />
      </svg>
    ),
  },
};

const GEMINI = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";

function GeminiMark() {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Gemini" aria-hidden="true">
      <path d={GEMINI} fill="#3186FF" />
      <path d={GEMINI} fill={`url(#${id}0)`} />
      <path d={GEMINI} fill={`url(#${id}1)`} />
      <path d={GEMINI} fill={`url(#${id}2)`} />
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id={`${id}0`} x1="7" x2="11" y1="15.5" y2="12">
          <stop stopColor="#08B962" />
          <stop offset="1" stopColor="#08B962" stopOpacity="0" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id={`${id}1`} x1="8" x2="11.5" y1="5.5" y2="11">
          <stop stopColor="#F94543" />
          <stop offset="1" stopColor="#F94543" stopOpacity="0" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id={`${id}2`} x1="3.5" x2="17.5" y1="13.5" y2="12">
          <stop stopColor="#FABC12" />
          <stop offset=".46" stopColor="#FABC12" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const DEFAULT_PROVIDERS: ProviderId[] = ["anthropic", "openai", "google", "mistral", "xai"];

/** Classifies a pasted key. A value that can still grow into a valid key is `incomplete`, never `bad`. */
export function checkFormat(provider: ProviderId, raw: string): Format {
  const p = PROVIDERS[provider];
  const value = raw.trim();
  if (!value) return "empty";
  if (p.pattern.test(value)) return "ok";
  if (p.prefix && !value.startsWith(p.prefix) && !p.prefix.startsWith(value)) return "bad";
  if (p.maxLength !== undefined && value.length > p.maxLength) return "bad";
  if (p.forbidden?.test(value)) return "bad";
  return "incomplete";
}

export function lastFour(key: ProviderKey) {
  return key.value ? key.value.slice(-4) : (key.last4 ?? "");
}

export function maskedKey(key: ProviderKey) {
  return `${PROVIDERS[key.provider].displayPrefix(key.value)}••••${lastFour(key)}`;
}

const toMs = (m: Moment) => (m instanceof Date ? m.getTime() : typeof m === "string" ? Date.parse(m) : m);

export function relativeTime(m: Moment, now: number) {
  const diff = Math.max(0, now - toMs(m));
  const min = Math.floor(diff / 60_000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} min ago`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}

/** The sample workspace shown with no props. */
export function sampleWorkspace(now = Date.now()): ProviderKey[] {
  return [
    { provider: "anthropic", status: "connected", value: "sk-ant-api03-eYgMU06SvpOdf6nN9lURze6EYWS6PaYPnhFlcwVc5QIzNVxM6F9ZRnone-6Mm6ELCeX1pVkPetNvRupr9rZhGrdkYoD4f2a", lastUsedAt: now - 2 * 60_000 },
    { provider: "openai", status: "connected", value: "sk-proj-joW0m5EsjYx3k1QDHt7DZMbnIcwi5p6te-gASRh5Q1gD-FqXdGUVQhJd2ddCcvdbE4fP1UnTjKMAOYECVqgvlnlvNASLBLkbo5QZUnvsKur3rwkKn0s2fxYlJ2Uj9c1e", lastUsedAt: now - 14 * 60_000 },
    { provider: "google", status: "connected", value: "AIzaSy9_ExVruZRmEvYh4_38g9EgwA-QxnLQk7w", lastUsedAt: now - 26 * 3_600_000 },
    { provider: "mistral", status: "invalid", value: "TmC9U9AIkxZnWP4R75wJ0Prr58qBh7Qd", checkedAt: now - 3 * 86_400_000, error: "401 Unauthorized, the key was revoked" },
  ];
}
