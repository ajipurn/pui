import type { IconName } from "./icons";
import type { Person } from "./people";

export type LabelId = "design" | "launch" | "research" | "hiring";
export type FolderId = "inbox" | "snoozed" | "sent" | "drafts" | "archive" | "spam" | "trash";
/** A mailbox view: a real folder, a computed view (starred, all mail), or a label. */
export type ViewId = FolderId | "starred" | "all" | LabelId;

export interface Message {
  id: string;
  from: Person | "Design Awards Guild";
  folder: FolderId;
  label?: LabelId;
  time: string;
  subject: string;
  preview: string;
  unread?: boolean;
  starred?: boolean;
}

export const LABELS: { id: LabelId; name: string }[] = [
  { id: "design", name: "Design review" },
  { id: "launch", name: "Launch" },
  { id: "research", name: "Research" },
  { id: "hiring", name: "Hiring" },
];

/** How each folder row counts: unread messages, every message, or nothing. */
export const FOLDERS: { id: FolderId | "starred"; name: string; icon: IconName; count: "unread" | "all" | null }[] = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: "unread" },
  { id: "starred", name: "Starred", icon: "star", count: "all" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3", count: "all" },
  { id: "sent", name: "Sent", icon: "send", count: null },
  { id: "drafts", name: "Drafts", icon: "file-text", count: "all" },
  { id: "archive", name: "Archive", icon: "archive", count: null },
];

export const MORE: { id: "all" | "spam" | "trash"; name: string; icon: IconName; count: "unread" | null }[] = [
  { id: "all", name: "All mail", icon: "mail", count: null },
  { id: "spam", name: "Spam", icon: "shield-alert", count: "unread" },
  { id: "trash", name: "Trash", icon: "trash", count: null },
];

export const EMPTY: Partial<Record<ViewId, [title: string, body: string]>> = {
  trash: ["Trash is empty", "Deleted messages are kept here for 30 days."],
};

export const MESSAGES: Message[] = [
  { id: "m1", from: "Emma Collins", folder: "inbox", label: "design", time: "9:42 AM", subject: "Onboarding prototype, round two", preview: "I tightened the handoff between steps two and three and left notes on the empty states.", unread: true },
  { id: "m2", from: "Ava Mitchell", folder: "inbox", label: "launch", time: "9:10 AM", subject: "Launch checklist: four items left", preview: "Pricing copy and the status page are the last blockers before Tuesday.", unread: true, starred: true },
  { id: "m3", from: "Marcus Johnson", folder: "inbox", label: "design", time: "8:18 AM", subject: "Menu and table states for Thursday", preview: "Two interaction questions before the review, plus what already feels right.", unread: true },
  { id: "m4", from: "Jasmine Brooks", folder: "inbox", label: "launch", time: "Yesterday", subject: "Preview build 412 is live", preview: "Keyboard fixes and the reduced motion pass are in. The link is in the thread." },
  { id: "m5", from: "Emma Collins", folder: "inbox", label: "research", time: "Yesterday", subject: "Interview notes from the Lisbon sessions", preview: "Six sessions, three strong patterns. The export flow came up in every one." },
  { id: "m6", from: "Marcus Johnson", folder: "inbox", label: "hiring", time: "Sun", subject: "Portfolio review for the senior role", preview: "Two candidates stood out. Could you take the second review on Friday?", unread: true },
  { id: "m7", from: "Ava Mitchell", folder: "inbox", label: "launch", time: "Sat", subject: "Status page copy, final pass", preview: "I shortened the incident states and matched the tone of the docs." },
  { id: "m8", from: "Jasmine Brooks", folder: "snoozed", label: "research", time: "Until Thu", subject: "Quarterly research readout", preview: "Back on Thursday, once the survey numbers are in." },
  { id: "m9", from: "Emma Collins", folder: "snoozed", time: "Until Fri", subject: "Icon set licensing", preview: "The vendor replied. We can pick this up when legal has the terms." },
  { id: "m10", from: "Marcus Johnson", folder: "sent", label: "design", time: "8:31 AM", subject: "Re: Menu and table states", preview: "Thursday at two works. I will bring the focus order notes." },
  { id: "m11", from: "Ava Mitchell", folder: "sent", label: "launch", time: "Yesterday", subject: "Pricing page review", preview: "Left comments on the plan table and the order of the questions." },
  { id: "m12", from: "Jasmine Brooks", folder: "archive", label: "design", time: "Sep 15", subject: "Radius scale merged", preview: "The new radius tokens are live on main. Nothing to migrate.", starred: true },
  { id: "m13", from: "Ava Mitchell", folder: "archive", time: "Sep 14", subject: "Offsite agenda", preview: "The room is booked for the 30th. The draft agenda is attached." },
  { id: "m14", from: "Jasmine Brooks", folder: "drafts", time: "Yesterday", subject: "Re: Preview build 412", preview: "Two small things on the settings page before we share it wider." },
  { id: "m15", from: "Design Awards Guild", folder: "spam", time: "Sun", subject: "Your studio has been shortlisted", preview: "Confirm your entry fee today to secure a jury review.", unread: true },
];

/** Which messages a view lists. Starred, labels and All mail look across the mailbox but never into drafts, spam or trash. */
export function inView(view: ViewId, m: Message) {
  const kept = m.folder !== "drafts" && m.folder !== "spam" && m.folder !== "trash";
  if (view === "starred") return kept && !!m.starred;
  if (view === "all") return kept;
  if (LABELS.some((l) => l.id === view)) return kept && m.label === view;
  return m.folder === view;
}

export const viewName = (view: ViewId) =>
  FOLDERS.find((f) => f.id === view)?.name ?? MORE.find((f) => f.id === view)?.name ?? LABELS.find((l) => l.id === view)!.name;
