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
export declare const CRM_NAMES: Record<LeadCrmId, string>;
export declare const MODEL = "Claude Sonnet 5.5";
/** The explicit score, else the weighted breakdown, rounded to a whole point. */
export declare function leadScore(lead: Lead): number;
export declare const bandOf: (value: number) => Band;
export declare const FIT_WORDS: Record<Band, string>;
/** The docs preview's queue, newest first. */
export declare const leadScoringSamples: Lead[];
