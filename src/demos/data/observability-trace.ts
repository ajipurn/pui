import type { TraceService, TraceSpan } from "@/components/pui/observability-trace/observability-trace";

/** The checkout trace from the docs preview. */
export const checkoutSpans: TraceSpan[] = [
  { id: "root", name: "GET /checkout", service: "gateway", start: 0, duration: 842 },
  { id: "auth", name: "auth.verify", service: "auth", parent: "root", start: 14, duration: 46 },
  { id: "order", name: "checkout.create", service: "checkout", parent: "root", start: 68, duration: 762 },
  { id: "stock", name: "inventory.reserve", service: "inventory", parent: "order", start: 82, duration: 108 },
  { id: "query", name: "SELECT stock", service: "postgres", parent: "stock", start: 96, duration: 64 },
  { id: "charge", name: "payments.charge", service: "payments", parent: "order", start: 202, duration: 520 },
  { id: "email", name: "email.send", service: "email", parent: "order", start: 736, duration: 78, error: "503" },
];

/** The Stripe mark as an image, so it keeps its own colour. */
const STRIPE = "data:image/svg+xml,%3Csvg role='img' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23635BFF' d='M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z'/%3E%3C/svg%3E";

export const checkoutServices: TraceService[] = [
  { id: "gateway", label: "Gateway", detail: "Edge gateway, receives the request" },
  { id: "auth", label: "Auth" },
  { id: "checkout", label: "Checkout" },
  { id: "inventory", label: "Inventory" },
  { id: "postgres", label: "Postgres" },
  { id: "payments", label: "Payments", icon: STRIPE, detail: "Charges the card with Stripe" },
  { id: "email", label: "Email", detail: "Receipt email, fails with 503" },
];

/** A second trace for the examples: a retrieval-augmented answer, with one very long span name. */
export const ragSpans: TraceSpan[] = [
  { id: "ask", name: "POST /v1/answers", service: "api", start: 0, duration: 2380 },
  { id: "embed", name: "embeddings.create", service: "embedder", parent: "ask", start: 22, duration: 140 },
  { id: "search", name: "vector.search top_k=8 namespace=customer-support-articles-2026-q4-production", service: "vectors", parent: "ask", start: 170, duration: 310 },
  { id: "rerank", name: "rerank", service: "reranker", parent: "ask", start: 490, duration: 260 },
  { id: "llm", name: "chat.completions", service: "llm", parent: "ask", start: 760, duration: 1580, slow: true },
];

export const ragServices: TraceService[] = [
  { id: "api", label: "API" },
  { id: "embedder", label: "Embedder" },
  { id: "vectors", label: "Vector store" },
  { id: "reranker", label: "Reranker" },
  { id: "llm", label: "LLM", detail: "Streams the answer" },
];
