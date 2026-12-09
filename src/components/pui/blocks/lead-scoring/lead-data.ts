import type { ReactNode } from "react";

export type LeadSort = "score" | "newest";
export type LeadCrmId = "hubspot" | "salesforce";
export type LeadCompanyMarkId = "vercel" | "ramp" | "linear" | "notion" | "retool" | "figma";
export type LeadSignalKind = "pricing" | "team" | "hiring" | "email" | "demo" | "stack" | "docs" | "repo" | "security";

export interface LeadSignal {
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

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  mark?: LeadCompanyMarkId | ReactNode;
  received: string;
  reason: string;
  signals?: LeadSignal[];
  breakdown?: LeadFactor[];
  score?: number;
  scoring?: boolean;
  pushedTo?: LeadCrmId[];
}

export type Band = "strong" | "good" | "low";

export const CRM_NAMES: Record<LeadCrmId, string> = { hubspot: "HubSpot", salesforce: "Salesforce" };

export const MODEL = "Claude Sonnet 5.5";

/** The explicit score, else the weighted breakdown, rounded to a whole point. */
export function leadScore(lead: Lead): number {
  if (lead.score !== undefined) return Math.round(Math.min(100, Math.max(0, lead.score)));
  if (!lead.breakdown?.length) return 0;
  return Math.round(lead.breakdown.reduce((sum, f) => sum + f.value * f.weight, 0));
}

export const bandOf = (value: number): Band => (value >= 80 ? "strong" : value >= 60 ? "good" : "low");

export const FIT_WORDS: Record<Band, string> = { strong: "strong fit", good: "possible fit", low: "weak fit" };

const factors = (fit: number, intent: number, engagement: number, timing: number): LeadFactor[] => [
  { id: "fit", label: "Company fit", value: fit, weight: 0.35 },
  { id: "intent", label: "Buying intent", value: intent, weight: 0.3 },
  { id: "engagement", label: "Engagement", value: engagement, weight: 0.2 },
  { id: "timing", label: "Timing", value: timing, weight: 0.15 },
];

/** The docs preview's queue, newest first. */
export const leadScoringSamples: Lead[] = [
  {
    id: "alex-kim",
    name: "Alex Kim",
    title: "Product designer",
    company: "Figma",
    mark: "figma",
    received: "2m ago",
    reason: "Single seat, downloaded the free kit only",
    signals: [
      { kind: "docs", label: "Read 2 docs pages" },
      { kind: "team", label: "1 seat" },
    ],
    breakdown: factors(54, 40, 52, 38),
  },
  {
    id: "sofia-lindqvist",
    name: "Sofia Lindqvist",
    title: "Engineering manager",
    company: "Retool",
    mark: "retool",
    received: "6m ago",
    reason: "Series C, 40 engineers, visited pricing 3x",
    signals: [
      { kind: "pricing", label: "Pricing page 3x" },
      { kind: "hiring", label: "Hiring 4 frontend roles" },
      { kind: "stack", label: "React, TypeScript" },
    ],
    breakdown: factors(92, 90, 84, 80),
  },
  {
    id: "tomas-herrera",
    name: "Tomás Herrera",
    title: "Design engineer",
    company: "Linear",
    mark: "linear",
    received: "14m ago",
    reason: "Starred the repo, opened 2 of 3 emails",
    signals: [
      { kind: "repo", label: "Starred on GitHub" },
      { kind: "email", label: "Opened 2 emails" },
    ],
    breakdown: factors(72, 60, 64, 48),
  },
  {
    id: "maya-chen",
    name: "Maya Chen",
    title: "VP of Engineering",
    company: "Ramp",
    mark: "ramp",
    received: "21m ago",
    reason: "Booked a demo, 120 engineers, contract ends Dec",
    signals: [
      { kind: "demo", label: "Demo booked Oct 29" },
      { kind: "pricing", label: "Compared plans" },
      { kind: "team", label: "12 trial seats" },
      { kind: "security", label: "Asked about SSO" },
    ],
    breakdown: factors(96, 95, 92, 90),
  },
  {
    id: "daniel-okafor",
    name: "Daniel Okafor",
    title: "Staff engineer",
    company: "Notion",
    mark: "notion",
    received: "38m ago",
    reason: "Read 6 docs pages, asked about SAML",
    signals: [
      { kind: "docs", label: "Read 6 docs pages" },
      { kind: "security", label: "Asked about SAML" },
    ],
    breakdown: factors(84, 70, 62, 60),
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    title: "Director of platform",
    company: "Vercel",
    mark: "vercel",
    received: "1h ago",
    reason: "Enterprise page twice, 3 teammates signed up",
    signals: [
      { kind: "pricing", label: "Enterprise page 2x" },
      { kind: "team", label: "3 teammates joined" },
      { kind: "email", label: "Replied to intro" },
    ],
    breakdown: factors(90, 80, 78, 74),
  },
];
