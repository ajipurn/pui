import type { ReactNode } from "react";

export type LeadSort = "score" | "newest";
export type LeadSignalKind = "pricing" | "team" | "hiring" | "email" | "demo" | "stack" | "docs" | "repo" | "security";

export interface LeadSignal {
  /** Picks the chip's icon. */
  kind: LeadSignalKind;
  label: string;
}

/** One score factor, 0 to 100, with a weight; a lead's weights add up to 1. */
export interface LeadFactor {
  id: string;
  label: string;
  value: number;
  weight: number;
}

/** A CRM a lead can be pushed to. */
export interface LeadCrm {
  id: string;
  name: string;
  /** The CRM's logo, drawn at 14 to 16px. */
  logo?: ReactNode;
}

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  /** A 20px company mark. The company's first letter without one. */
  mark?: ReactNode;
  /** When the lead came in, shown as given, for example "2m ago". */
  received: string;
  /** One line on why the lead scored as it did. */
  reason: string;
  signals?: LeadSignal[];
  breakdown?: LeadFactor[];
  /** 0 to 100. Defaults to the weighted breakdown. */
  score?: number;
  /** The lead is being scored: the ring spins and the breakdown empties until it is cleared. */
  scoring?: boolean;
  /** Ids of the CRMs the lead is already in. */
  pushedTo?: string[];
}

export type Band = "strong" | "good" | "low";

/** The explicit score, else the weighted breakdown, rounded to a whole point. */
export function leadScore(lead: Lead): number {
  if (lead.score !== undefined) return Math.round(Math.min(100, Math.max(0, lead.score)));
  if (!lead.breakdown?.length) return 0;
  return Math.round(lead.breakdown.reduce((sum, f) => sum + f.value * f.weight, 0));
}

export const bandOf = (value: number): Band => (value >= 80 ? "strong" : value >= 60 ? "good" : "low");

export const FIT_WORDS: Record<Band, string> = { strong: "strong fit", good: "possible fit", low: "weak fit" };
