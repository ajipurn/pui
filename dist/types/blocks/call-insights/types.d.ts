import type { ReactNode } from "react";
/** Which side of the deal a speaker is on: your team, or the customer. */
export type CallSide = "internal" | "external";
export type MomentType = "pricing" | "competitor" | "objection";
export type DealRisk = "low" | "medium" | "high";
export interface CallDetails {
    title: string;
    company: string;
    /** 20px mark drawn in currentColor. The company's first letter without one. */
    logo?: ReactNode;
    platform?: string;
    /** 14px platform mark. */
    platformMark?: ReactNode;
    /** Shown as given, for example "Oct 22, 2026". */
    date: string;
    /** Length of the call in seconds. */
    duration: number;
}
export interface CallSpeaker {
    id: string;
    name: string;
    title?: string;
    /** Image URL. Initials are drawn without one. */
    avatar?: string;
    side: CallSide;
    /** Talk time on any scale; shares are normalised to 100. */
    talk: number;
}
export interface CallMoment {
    id: string;
    type: MomentType;
    /** Seconds into the call. */
    at: number;
    speakerId: string;
    quote: string;
    /** Clip length in seconds. */
    clip: number;
    /** The clip's waveform: bar heights in percent, one bar each, drawn left to right. Flat bars without it. */
    peaks?: number[];
}
export interface CallNextStep {
    id: string;
    label: string;
    /** A speaker id. */
    ownerId: string;
    /** Shown as given, for example "Oct 23". */
    due: string;
    /** Whether the open step keeps the deal at risk. Defaults to true. */
    risk?: boolean;
}
