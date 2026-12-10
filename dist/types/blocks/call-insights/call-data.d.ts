import type { CallDetails, CallMoment, CallNextStep, CallSpeaker } from "./types";
/** The 34 minute Ramp evaluation the block renders with no props. */
export declare const SAMPLE_CALL: CallDetails;
export declare const SAMPLE_SPEAKERS: CallSpeaker[];
export declare const SAMPLE_MOMENTS: CallMoment[];
export declare const SAMPLE_SUMMARY = "Diane wants one pipeline in place before the Q1 close and asked for 400 seats on a two-year term at a flat per-seat price. Fivetran is the incumbent, so the deal turns on cost per connector and a migration that keeps dashboards live. Security needs SOC 2 Type II and Okta SSO before procurement starts.";
export declare const SAMPLE_STEPS: CallNextStep[];
/** Waveform peaks (percent of the bar height) traced from the sample recording, keyed by the sample moments themselves. */
export declare const SAMPLE_PEAKS: WeakMap<CallMoment, number[]>;
