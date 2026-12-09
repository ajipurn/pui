import type { BadgeTone } from "./badge";
import type { IconName } from "./icons";
import type { Person } from "./people";

export interface RailRow {
  person: Person;
  title: string;
  detail: string;
  status: string;
  tone: BadgeTone;
  when: string;
}

/** One destination: the nav entry's page, with the breadcrumb parent it sits under. */
export interface RailPage {
  title: string;
  /** The middle breadcrumb, or null when the page sits right under the workspace. */
  parent: "Projects" | "Pinned" | null;
  summary: string;
  stats: [label: string, value: string][];
  listTitle: string;
  rows: RailRow[];
  /** People on the page beyond the ones in its rows, shown as "+N" in the topbar. */
  extra?: number;
}

export interface RailItem {
  id: PageId;
  icon?: IconName;
  count?: number;
}

export interface RailGroup {
  id: "projects";
  label: string;
  icon: IconName;
  children: PageId[];
}

export interface RailSection {
  id: string;
  heading?: string;
  entries: (RailItem | RailGroup)[];
}

export const PAGES = {
  home: {
    title: "Home",
    parent: null,
    summary: "Three reviews need you before Thursday's critique.",
    stats: [["Assigned to you", "12"], ["In review", "3"], ["Shipped this week", "5"]],
    listTitle: "Needs you",
    rows: [
      { person: "Marcus Johnson", title: "Address step spacing", detail: "Checkout redesign", status: "In review", tone: "info", when: "Today" },
      { person: "Sofia Ramirez", title: "Onboarding empty states", detail: "Mobile onboarding", status: "In progress", tone: "neutral", when: "Wed" },
      { person: "Ava Mitchell", title: "Dark mode token audit", detail: "Design system 2.0", status: "Blocked", tone: "warning", when: "Fri" },
    ],
  },
  inbox: {
    title: "Inbox",
    parent: null,
    summary: "Four unread, most of them about the checkout flow.",
    stats: [["Unread", "4"], ["Mentions", "2"], ["Review requests", "1"]],
    listTitle: "Unread",
    rows: [
      { person: "Marcus Johnson", title: "Marcus commented on Address step", detail: "Can the postcode field move above the city?", status: "Comment", tone: "neutral", when: "9:42 AM" },
      { person: "Jasmine Brooks", title: "Jasmine asked for your review", detail: "Payment sheet, second pass", status: "Review", tone: "info", when: "8:15 AM" },
      { person: "Ava Mitchell", title: "Ava mentioned you", detail: "Surface levels in the token audit", status: "Mention", tone: "neutral", when: "Yesterday" },
    ],
  },
  checkout: {
    title: "Checkout redesign",
    parent: "Projects",
    summary: "Fewer steps from bag to confirmation. Beta opens October 14.",
    stats: [["Screens", "38"], ["Open issues", "7"], ["Days to beta", "22"]],
    listTitle: "Screens in flight",
    extra: 1,
    rows: [
      { person: "Marcus Johnson", title: "Address step", detail: "Autocomplete and postcode order", status: "In review", tone: "info", when: "Today" },
      { person: "Jasmine Brooks", title: "Payment sheet", detail: "Apple Pay and saved cards", status: "In progress", tone: "neutral", when: "Thu" },
      { person: "Emma Collins", title: "Confirmation", detail: "Receipt, tracking, and next steps", status: "Done", tone: "success", when: "Mon" },
    ],
  },
  onboarding: {
    title: "Mobile onboarding",
    parent: "Projects",
    summary: "A shorter first run that ends in a real first project.",
    stats: [["Screens", "24"], ["Open issues", "4"], ["Test sessions", "9"]],
    listTitle: "Screens in flight",
    rows: [
      { person: "Sofia Ramirez", title: "Welcome and sign in", detail: "Passkeys first, email as fallback", status: "Done", tone: "success", when: "Sep 12" },
      { person: "Sofia Ramirez", title: "Workspace setup", detail: "Invite step moved after first project", status: "In progress", tone: "neutral", when: "Wed" },
      { person: "Emma Collins", title: "Empty states", detail: "Starter templates for each role", status: "Not started", tone: "neutral", when: "Oct 2" },
    ],
  },
  system: {
    title: "Design system 2.0",
    parent: "Projects",
    summary: "New tokens, fewer components, and a dark mode that holds up.",
    stats: [["Components", "64"], ["Tokens", "212"], ["Adoption", "71%"]],
    listTitle: "Workstreams",
    rows: [
      { person: "Ava Mitchell", title: "Surface levels", detail: "Waiting on the contrast review", status: "Blocked", tone: "warning", when: "Fri" },
      { person: "Jasmine Brooks", title: "Button variants", detail: "Four sizes down to three", status: "In review", tone: "info", when: "Thu" },
      { person: "Emma Collins", title: "Motion tokens", detail: "Springs for panels and highlights", status: "Done", tone: "success", when: "Sep 18" },
    ],
  },
  roadmap: {
    title: "Roadmap",
    parent: null,
    summary: "Four bets this quarter. One needs a decision this week.",
    stats: [["Bets", "4"], ["On track", "2"], ["At risk", "1"]],
    listTitle: "Q4 bets",
    rows: [
      { person: "Marcus Johnson", title: "Checkout redesign", detail: "Beta with 5% of traffic", status: "On track", tone: "success", when: "Oct 14" },
      { person: "Sofia Ramirez", title: "Mobile onboarding", detail: "Second usability round", status: "On track", tone: "success", when: "Nov 3" },
      { person: "Jasmine Brooks", title: "Team workspaces", detail: "Needs a pricing decision", status: "At risk", tone: "warning", when: "Dec 1" },
    ],
  },
  research: {
    title: "Research",
    parent: null,
    summary: "Twelve interviews so far. Checkout friction came up in nine.",
    stats: [["Interviews", "12"], ["Insights", "31"], ["Open questions", "6"]],
    listTitle: "Studies",
    rows: [
      { person: "Ava Mitchell", title: "Returning shoppers", detail: "Six sessions, synthesis ready", status: "Ready", tone: "success", when: "Sep 19" },
      { person: "Sofia Ramirez", title: "First run on mobile", detail: "Four sessions booked", status: "Scheduled", tone: "info", when: "Sep 29" },
      { person: "Emma Collins", title: "Checkout drop off", detail: "Survey with 412 responses", status: "Analyzing", tone: "neutral", when: "Oct 1" },
    ],
  },
  launch: {
    title: "Q4 launch plan",
    parent: "Pinned",
    summary: "Dates, owners, and what has to be true before each launch.",
    stats: [["Milestones", "9"], ["Complete", "4"], ["Weeks left", "11"]],
    listTitle: "Next milestones",
    extra: 2,
    rows: [
      { person: "Jasmine Brooks", title: "Beta invite list", detail: "1,200 customers from the waitlist", status: "Done", tone: "success", when: "Sep 20" },
      { person: "Emma Collins", title: "Launch review", detail: "Go or no go with support and sales", status: "Scheduled", tone: "info", when: "Oct 8" },
      { person: "Sofia Ramirez", title: "Support playbook", detail: "Macros for payment questions", status: "In progress", tone: "neutral", when: "Oct 10" },
    ],
  },
  critique: {
    title: "Critique notes",
    parent: "Pinned",
    summary: "Decisions from Thursday critiques, newest first.",
    stats: [["Sessions", "14"], ["Decisions", "38"], ["Follow ups", "5"]],
    listTitle: "Recent decisions",
    rows: [
      { person: "Jasmine Brooks", title: "Payment sheet", detail: "Keep saved cards above the fold", status: "Decided", tone: "success", when: "Sep 18" },
      { person: "Sofia Ramirez", title: "Onboarding tour", detail: "Cut the tour to three steps", status: "Decided", tone: "success", when: "Sep 11" },
      { person: "Ava Mitchell", title: "Surface contrast", detail: "Revisit after the token audit", status: "Follow up", tone: "warning", when: "Sep 4" },
    ],
  },
  settings: {
    title: "Settings",
    parent: null,
    summary: "Northline workspace, 14 members on the team plan.",
    stats: [["Members", "14"], ["Guests", "3"], ["Integrations", "5"]],
    listTitle: "Connected tools",
    rows: [
      { person: "Emma Collins", title: "Figma sync", detail: "Libraries and comments", status: "Connected", tone: "success", when: "4 min ago" },
      { person: "Marcus Johnson", title: "Slack digest", detail: "Posts to #design at 9:00 AM", status: "Daily", tone: "neutral", when: "Today" },
      { person: "Emma Collins", title: "Guest access", detail: "Three guests, comment only", status: "Limited", tone: "neutral", when: "Sep 2" },
    ],
  },
} satisfies Record<string, RailPage>;

export type PageId = keyof typeof PAGES;

export const SECTIONS: RailSection[] = [
  { id: "main", entries: [{ id: "home", icon: "house" }, { id: "inbox", icon: "inbox", count: 4 }] },
  {
    id: "workspace",
    heading: "Workspace",
    entries: [
      { id: "projects", label: "Projects", icon: "folder", children: ["checkout", "onboarding", "system"] },
      { id: "roadmap", icon: "route" },
      { id: "research", icon: "flask-conical" },
    ],
  },
  { id: "pinned", heading: "Pinned", entries: [{ id: "launch", icon: "file-text" }, { id: "critique", icon: "message-square-text" }] },
];

export const FOOTER: RailItem = { id: "settings", icon: "settings" };

/** The topbar shows everyone the page's rows mention, in order of appearance. */
export const peopleOn = (page: RailPage): Person[] => [...new Set(page.rows.map((row) => row.person))];
