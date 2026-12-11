// Sample data for the lead-scoring gallery entry: the docs preview's inbound queue and its two CRMs.
import { createElement } from "react";
import type { Lead, LeadCrm, LeadFactor } from "@/components/pui/blocks/lead-scoring/lead-scoring";
import { ClaudeMark, HubSpotLogo, SalesforceLogo, companyMarks } from "../lead-scoring-marks";

export const crms: LeadCrm[] = [
  { id: "hubspot", name: "HubSpot", logo: createElement(HubSpotLogo) },
  { id: "salesforce", name: "Salesforce", logo: createElement(SalesforceLogo) },
];

/** The model that scores the queue, named in the card's description. */
export const model = "Claude Sonnet 5.5";
export const modelIcon = createElement(ClaudeMark);

const factors = (fit: number, intent: number, engagement: number, timing: number): LeadFactor[] => [
  { id: "fit", label: "Company fit", value: fit, weight: 0.35 },
  { id: "intent", label: "Buying intent", value: intent, weight: 0.3 },
  { id: "engagement", label: "Engagement", value: engagement, weight: 0.2 },
  { id: "timing", label: "Timing", value: timing, weight: 0.15 },
];

/** The docs preview's queue, newest first. */
export const leads: Lead[] = [
  {
    id: "alex-kim",
    name: "Alex Kim",
    title: "Product designer",
    company: "Figma",
    mark: companyMarks.figma,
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
    mark: companyMarks.retool,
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
    mark: companyMarks.linear,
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
    mark: companyMarks.ramp,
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
    mark: companyMarks.notion,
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
    mark: companyMarks.vercel,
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
