// Sample data for the call-insights gallery entry: a 34 minute Ramp evaluation on Zoom.
import { createElement } from "react";
import type { CallDetails, CallMoment, CallNextStep, CallSpeaker } from "@/components/pui/blocks/call-insights/call-insights";
import andre from "../call-insights-avatars/andre-williams.svg";
import diane from "../call-insights-avatars/diane-foster.svg";
import hannah from "../call-insights-avatars/hannah-walsh.svg";
import ryan from "../call-insights-avatars/ryan-sullivan.svg";
import { ClaudeMark, RampLogo, ZoomMark } from "../call-insights-marks";

export const call: CallDetails = {
  title: "Data platform evaluation",
  company: "Ramp",
  logo: createElement(RampLogo),
  platform: "Zoom",
  platformMark: createElement(ZoomMark),
  date: "Oct 22, 2026",
  duration: 2052,
};

export const speakers: CallSpeaker[] = [
  { id: "ryan", name: "Ryan Sullivan", avatar: ryan, side: "internal", talk: 38 },
  { id: "hannah", name: "Hannah Walsh", avatar: hannah, side: "internal", talk: 14 },
  { id: "diane", name: "Diane Foster", title: "VP Finance", avatar: diane, side: "external", talk: 31 },
  { id: "andre", name: "Andre Williams", title: "Data engineering lead", avatar: andre, side: "external", talk: 17 },
];

/** Waveform peaks are traced from the sample recording. */
export const moments: CallMoment[] = [
  {
    id: "m1", type: "pricing", at: 401, speakerId: "diane", clip: 6, quote: "If we roll this out to all 400 seats in Q1, what does the per-seat price look like?",
    peaks: [22, 27.4, 41.5, 33.1, 45.5, 67.4, 53.7, 32.3, 40.4, 38.3, 41.3, 58.3, 90.9, 78, 45.4, 76.9, 63.2, 40.3, 51.7, 82.8, 80.1, 51.1, 97.7, 91.6, 50.5, 48.3, 48.3, 59.3, 46.3, 88.3, 90.9, 48.8, 57.1, 54, 32.5, 32.8, 55.1, 62.3, 35.3, 46.5, 51.5, 31.9, 22, 22, 27.5, 22, 31.2, 42, 30.6, 22, 25.1, 22],
  },
  {
    id: "m2", type: "competitor", at: 725, speakerId: "andre", clip: 7, quote: "We already run Fivetran for the warehouse sync, so you have to beat it on cost per connector.",
    peaks: [24.8, 35.1, 55.1, 46.4, 27.4, 39.9, 28.4, 34, 48.4, 78.2, 70.8, 41.7, 76.4, 67.2, 41.1, 43.9, 71.5, 74.4, 49.5, 98.2, 96.9, 53.7, 55.1, 41.5, 55.4, 47, 89.9, 97.3, 54.1, 66, 68.2, 42.4, 35.5, 57.1, 68.6, 41.7, 56.4, 66.7, 43.4, 26.4, 22.1, 30.7, 23.1, 31.6, 41.9, 31.7, 22, 28.4, 22, 22, 24.3, 36.6],
  },
  {
    id: "m3", type: "objection", at: 1050, speakerId: "andre", clip: 5, quote: "Security won't sign off without a SOC 2 Type II report and SSO through Okta.",
    peaks: [31.9, 28.9, 22, 29.3, 52, 55.9, 28.6, 65.4, 67.9, 42, 36.5, 47.2, 60.6, 38.6, 86.3, 98.6, 60.5, 59.5, 60.3, 42.8, 42.1, 79.9, 99.8, 65.2, 71.4, 89.6, 62, 39.2, 50.2, 70.5, 53.6, 63.9, 88.8, 66.3, 34.2, 42.4, 30.9, 33, 40.9, 59.2, 47.4, 23.6, 38, 28.9, 22, 22, 30.9, 31, 22, 38, 37, 22],
  },
  {
    id: "m4", type: "pricing", at: 1432, speakerId: "diane", clip: 5, quote: "If we commit to two years, can you hold the per-seat price flat?",
    peaks: [22, 38.3, 33.8, 23, 31.4, 53.3, 54.5, 36.1, 73, 72, 41.8, 41.5, 43.8, 56.3, 45.4, 91, 98.3, 55.4, 67.2, 66.6, 42, 44.6, 79.1, 94.3, 56.7, 78.2, 92.5, 61.3, 40.5, 45.2, 63, 45.5, 66.6, 86.5, 60.7, 37.2, 44.7, 27.9, 28.2, 39.4, 53.7, 40.4, 25.3, 36.9, 28.6, 22, 22, 29, 28.1, 22, 39.7, 36.8],
  },
  {
    id: "m5", type: "objection", at: 1754, speakerId: "diane", clip: 6, quote: "Migration is the real cost for us. We can't have broken dashboards during the close.",
    peaks: [22, 32.2, 28.5, 41.9, 64.3, 53.1, 32.4, 47.6, 34.7, 35.8, 51.9, 82.6, 74.1, 46.3, 83.5, 73.3, 43.5, 43, 69.5, 72.7, 51.9, 100, 98, 52.9, 57.7, 45.4, 50.8, 46.3, 85.6, 91.9, 49.9, 65, 67.2, 41.5, 32.3, 49.9, 59.9, 35.9, 51.3, 59.7, 38.1, 23.4, 22, 23.6, 22, 30.1, 41.6, 31.3, 22, 29.9, 22, 22],
  },
];

export const summary =
  "Diane wants one pipeline in place before the Q1 close and asked for 400 seats on a two-year term at a flat per-seat price. Fivetran is the incumbent, so the deal turns on cost per connector and a migration that keeps dashboards live. Security needs SOC 2 Type II and Okta SSO before procurement starts.";

export const summaryModel = "Claude Sonnet 5.5";
export const summaryIcon = createElement(ClaudeMark);

export const nextSteps: CallNextStep[] = [
  { id: "s1", label: "Send SOC 2 Type II report and Okta SSO guide", ownerId: "hannah", due: "Oct 23" },
  { id: "s2", label: "Draft a two-year, 400-seat proposal", ownerId: "ryan", due: "Oct 26" },
  { id: "s3", label: "Book a migration scoping session", ownerId: "andre", due: "Oct 28" },
];
