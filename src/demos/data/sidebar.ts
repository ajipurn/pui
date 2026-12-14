// Sample data for the sidebar gallery entry: the people every variant draws from, then one section per variant.
import { createElement } from "react";
import {
  IconBook, IconCode, IconCreditCard, IconFileText, IconFlask, IconFolder, IconFrame, IconHome, IconInbox,
  IconLayoutGrid, IconLifebuoy, IconMap as MapIcon, IconMessage, IconMountain, IconPackages, IconRocket, IconRoute,
  IconSettings, IconWebhook, type TablerIcon,
} from "@tabler/icons-react";
import type { BadgeTone } from "@/components/pui/badge/badge";
import type { DocsGroup, DocsPage, DocsSidebarProps, InboxEmptyState, InboxLabel, InboxMessage, InboxViewId, SidebarPerson, SidebarRailItem, SidebarRailProps, SidebarRailSection, SidebarUser, Workspace } from "@/components/pui/blocks/sidebar/sidebar";
import avaMitchell from "../sidebar-avatars/ava-mitchell.svg";
import emmaCollins from "../sidebar-avatars/emma-collins.svg";
import jasmineBrooks from "../sidebar-avatars/jasmine-brooks.svg";
import marcusJohnson from "../sidebar-avatars/marcus-johnson.svg";
import sofiaRamirez from "../sidebar-avatars/sofia-ramirez.svg";

/** An icon at the sidebar's own size and stroke. */
export const icon = (Glyph: TablerIcon) => createElement(Glyph, { size: 16, strokeWidth: 1.75, "aria-hidden": true });

export const PEOPLE = {
  ava: { name: "Ava Mitchell", avatar: avaMitchell },
  emma: { name: "Emma Collins", avatar: emmaCollins },
  jasmine: { name: "Jasmine Brooks", avatar: jasmineBrooks },
  marcus: { name: "Marcus Johnson", avatar: marcusJohnson },
  sofia: { name: "Sofia Ramirez", avatar: sofiaRamirez },
} satisfies Record<string, SidebarPerson>;

// ---------- rail ----------

/** A page the demo shows beside the rail: a summary, three numbers, and a list. App content, not part of the block. */
export interface RailPage {
  summary: string;
  stats: [label: string, value: string][];
  listTitle: string;
  rows: { person: SidebarPerson; title: string; detail: string; status: string; tone: BadgeTone; when: string }[];
  /** People on the page beyond the ones in its rows, shown as "+N" in the topbar. */
  extra?: number;
}

export const RAIL_SECTIONS: SidebarRailSection[] = [
  { id: "main", entries: [{ id: "home", label: "Home", icon: icon(IconHome) }, { id: "inbox", label: "Inbox", icon: icon(IconInbox), count: 4 }] },
  {
    id: "workspace",
    heading: "Workspace",
    entries: [
      {
        id: "projects",
        label: "Projects",
        icon: icon(IconFolder),
        items: [
          { id: "checkout", label: "Checkout redesign" },
          { id: "onboarding", label: "Mobile onboarding" },
          { id: "system", label: "Design system 2.0" },
        ],
      },
      { id: "roadmap", label: "Roadmap", icon: icon(IconRoute) },
      { id: "research", label: "Research", icon: icon(IconFlask) },
    ],
  },
  {
    id: "pinned",
    heading: "Pinned",
    entries: [
      { id: "launch", label: "Q4 launch plan", icon: icon(IconFileText) },
      { id: "critique", label: "Critique notes", icon: icon(IconMessage) },
    ],
  },
];

export const RAIL_FOOTER: SidebarRailItem[] = [{ id: "settings", label: "Settings", icon: icon(IconSettings) }];

export const RAIL = {
  brand: { name: "Northline", description: "Product design" },
  user: { ...PEOPLE.emma, detail: "Product designer" },
  sections: RAIL_SECTIONS,
  footer: RAIL_FOOTER,
} satisfies Omit<SidebarRailProps, "children">;

export const RAIL_PAGES = {
  home: {
    summary: "Three reviews need you before Thursday's critique.",
    stats: [["Assigned to you", "12"], ["In review", "3"], ["Shipped this week", "5"]],
    listTitle: "Needs you",
    rows: [
      { person: PEOPLE.marcus, title: "Address step spacing", detail: "Checkout redesign", status: "In review", tone: "info", when: "Today" },
      { person: PEOPLE.sofia, title: "Onboarding empty states", detail: "Mobile onboarding", status: "In progress", tone: "neutral", when: "Wed" },
      { person: PEOPLE.ava, title: "Dark mode token audit", detail: "Design system 2.0", status: "Blocked", tone: "warning", when: "Fri" },
    ],
  },
  inbox: {
    summary: "Four unread, most of them about the checkout flow.",
    stats: [["Unread", "4"], ["Mentions", "2"], ["Review requests", "1"]],
    listTitle: "Unread",
    rows: [
      { person: PEOPLE.marcus, title: "Marcus commented on Address step", detail: "Can the postcode field move above the city?", status: "Comment", tone: "neutral", when: "9:42 AM" },
      { person: PEOPLE.jasmine, title: "Jasmine asked for your review", detail: "Payment sheet, second pass", status: "Review", tone: "info", when: "8:15 AM" },
      { person: PEOPLE.ava, title: "Ava mentioned you", detail: "Surface levels in the token audit", status: "Mention", tone: "neutral", when: "Yesterday" },
    ],
  },
  checkout: {
    summary: "Fewer steps from bag to confirmation. Beta opens October 14.",
    stats: [["Screens", "38"], ["Open issues", "7"], ["Days to beta", "22"]],
    listTitle: "Screens in flight",
    extra: 1,
    rows: [
      { person: PEOPLE.marcus, title: "Address step", detail: "Autocomplete and postcode order", status: "In review", tone: "info", when: "Today" },
      { person: PEOPLE.jasmine, title: "Payment sheet", detail: "Apple Pay and saved cards", status: "In progress", tone: "neutral", when: "Thu" },
      { person: PEOPLE.emma, title: "Confirmation", detail: "Receipt, tracking, and next steps", status: "Done", tone: "success", when: "Mon" },
    ],
  },
  onboarding: {
    summary: "A shorter first run that ends in a real first project.",
    stats: [["Screens", "24"], ["Open issues", "4"], ["Test sessions", "9"]],
    listTitle: "Screens in flight",
    rows: [
      { person: PEOPLE.sofia, title: "Welcome and sign in", detail: "Passkeys first, email as fallback", status: "Done", tone: "success", when: "Sep 12" },
      { person: PEOPLE.sofia, title: "Workspace setup", detail: "Invite step moved after first project", status: "In progress", tone: "neutral", when: "Wed" },
      { person: PEOPLE.emma, title: "Empty states", detail: "Starter templates for each role", status: "Not started", tone: "neutral", when: "Oct 2" },
    ],
  },
  system: {
    summary: "New tokens, fewer components, and a dark mode that holds up.",
    stats: [["Components", "64"], ["Tokens", "212"], ["Adoption", "71%"]],
    listTitle: "Workstreams",
    rows: [
      { person: PEOPLE.ava, title: "Surface levels", detail: "Waiting on the contrast review", status: "Blocked", tone: "warning", when: "Fri" },
      { person: PEOPLE.jasmine, title: "Button variants", detail: "Four sizes down to three", status: "In review", tone: "info", when: "Thu" },
      { person: PEOPLE.emma, title: "Motion tokens", detail: "Springs for panels and highlights", status: "Done", tone: "success", when: "Sep 18" },
    ],
  },
  roadmap: {
    summary: "Four bets this quarter. One needs a decision this week.",
    stats: [["Bets", "4"], ["On track", "2"], ["At risk", "1"]],
    listTitle: "Q4 bets",
    rows: [
      { person: PEOPLE.marcus, title: "Checkout redesign", detail: "Beta with 5% of traffic", status: "On track", tone: "success", when: "Oct 14" },
      { person: PEOPLE.sofia, title: "Mobile onboarding", detail: "Second usability round", status: "On track", tone: "success", when: "Nov 3" },
      { person: PEOPLE.jasmine, title: "Team workspaces", detail: "Needs a pricing decision", status: "At risk", tone: "warning", when: "Dec 1" },
    ],
  },
  research: {
    summary: "Twelve interviews so far. Checkout friction came up in nine.",
    stats: [["Interviews", "12"], ["Insights", "31"], ["Open questions", "6"]],
    listTitle: "Studies",
    rows: [
      { person: PEOPLE.ava, title: "Returning shoppers", detail: "Six sessions, synthesis ready", status: "Ready", tone: "success", when: "Sep 19" },
      { person: PEOPLE.sofia, title: "First run on mobile", detail: "Four sessions booked", status: "Scheduled", tone: "info", when: "Sep 29" },
      { person: PEOPLE.emma, title: "Checkout drop off", detail: "Survey with 412 responses", status: "Analyzing", tone: "neutral", when: "Oct 1" },
    ],
  },
  launch: {
    summary: "Dates, owners, and what has to be true before each launch.",
    stats: [["Milestones", "9"], ["Complete", "4"], ["Weeks left", "11"]],
    listTitle: "Next milestones",
    extra: 2,
    rows: [
      { person: PEOPLE.jasmine, title: "Beta invite list", detail: "1,200 customers from the waitlist", status: "Done", tone: "success", when: "Sep 20" },
      { person: PEOPLE.emma, title: "Launch review", detail: "Go or no go with support and sales", status: "Scheduled", tone: "info", when: "Oct 8" },
      { person: PEOPLE.sofia, title: "Support playbook", detail: "Macros for payment questions", status: "In progress", tone: "neutral", when: "Oct 10" },
    ],
  },
  critique: {
    summary: "Decisions from Thursday critiques, newest first.",
    stats: [["Sessions", "14"], ["Decisions", "38"], ["Follow ups", "5"]],
    listTitle: "Recent decisions",
    rows: [
      { person: PEOPLE.jasmine, title: "Payment sheet", detail: "Keep saved cards above the fold", status: "Decided", tone: "success", when: "Sep 18" },
      { person: PEOPLE.sofia, title: "Onboarding tour", detail: "Cut the tour to three steps", status: "Decided", tone: "success", when: "Sep 11" },
      { person: PEOPLE.ava, title: "Surface contrast", detail: "Revisit after the token audit", status: "Follow up", tone: "warning", when: "Sep 4" },
    ],
  },
  settings: {
    summary: "Northline workspace, 14 members on the team plan.",
    stats: [["Members", "14"], ["Guests", "3"], ["Integrations", "5"]],
    listTitle: "Connected tools",
    rows: [
      { person: PEOPLE.emma, title: "Figma sync", detail: "Libraries and comments", status: "Connected", tone: "success", when: "4 min ago" },
      { person: PEOPLE.marcus, title: "Slack digest", detail: "Posts to #design at 9:00 AM", status: "Daily", tone: "neutral", when: "Today" },
      { person: PEOPLE.emma, title: "Guest access", detail: "Three guests, comment only", status: "Limited", tone: "neutral", when: "Sep 2" },
    ],
  },
} satisfies Record<string, RailPage>;

/** The topbar shows everyone the page's rows mention, in order of appearance. */
export const peopleOn = (page: RailPage) => [...new Map(page.rows.map((row) => [row.person.name, row.person])).values()];

/** A second, smaller shell for the examples: a clinic's scheduling app, with one very long item name. */
export const RAIL_SMALL = {
  brand: { name: "Harbor Clinic", description: "Front desk" },
  user: { name: "Noor Haddad", detail: "Reception lead" },
  sections: [
    { id: "day", entries: [{ id: "today", label: "Today", icon: icon(IconHome), count: 12 }] },
    {
      id: "patients",
      heading: "Patients",
      entries: [
        {
          id: "waiting",
          label: "Waiting room",
          icon: icon(IconInbox),
          items: [
            { id: "walk-ins", label: "Walk-ins" },
            { id: "follow-ups", label: "Follow-up appointments for the cardiology and pulmonology departments" },
          ],
        },
      ],
    },
  ],
  footer: [],
} satisfies Omit<SidebarRailProps, "children">;

// ---------- workspace ----------

// Sample data for the sidebar gallery's workspace variant.

/** Northwind's mark: three gusts of wind. */
const wind = createElement(
  "svg",
  { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" },
  createElement("path", { d: "M4 9h9.5a2.75 2.75 0 1 0-2.6-3.6" }),
  createElement("path", { d: "M4 12.5h13a2.75 2.75 0 1 1-2.6 3.6" }),
  createElement("path", { d: "M4 16h5" }),
);

/** Fieldwork Labs' mark: a leaf. */
const leaf = createElement(
  "svg",
  { viewBox: "0 0 24 24", fill: "currentColor" },
  createElement("path", {
    d: "M19.5 4.5C10.5 4.5 5 9 5 15.2c0 1.3.25 2.5.7 3.6 1.3-5 4.8-8.3 9.3-10.3-3.8 2.4-6.6 5.8-7.9 11 1.1.3 2.2.5 3.4.5 5.4 0 9-4.6 9-15.5z",
  }),
);

export const WORKSPACE_USER: SidebarPerson = PEOPLE.emma;

export const WORKSPACES: Workspace[] = [
  {
    id: "northwind",
    name: "Northwind",
    plan: "Business",
    members: "24 members",
    logo: { icon: wind, color: "rgb(47, 91, 234)" },
    favorites: [
      { id: "checkout-flows", name: "Checkout flows", icon: icon(IconFrame) },
      { id: "critique-notes", name: "Critique notes", icon: icon(IconFileText) },
      { id: "q4-roadmap", name: "Q4 roadmap", icon: icon(MapIcon) },
      { id: "component-audit", name: "Component audit", icon: icon(IconLayoutGrid) },
    ],
    projects: [
      { id: "checkout-redesign", name: "Checkout redesign", tone: "blue" },
      { id: "mobile-app", name: "Mobile app 4.0", tone: "green", unread: true },
      { id: "design-system", name: "Design system", tone: "violet" },
      { id: "onboarding", name: "Onboarding", tone: "amber", unread: true },
      { id: "help-center", name: "Help center", tone: "coral" },
      { id: "admin-console", name: "Admin console", tone: "slate" },
    ],
    storage: { used: 38.4, total: 100 },
  },
  {
    id: "fieldwork",
    name: "Fieldwork Labs",
    plan: "Team",
    members: "8 members",
    logo: { icon: leaf, color: "rgb(29, 127, 85)" },
    favorites: [
      { id: "interview-synthesis", name: "Interview synthesis", icon: icon(IconFileText) },
      { id: "patient-journey", name: "Patient journey", icon: icon(MapIcon) },
      { id: "booking-prototype", name: "Booking prototype", icon: icon(IconFrame) },
    ],
    projects: [
      { id: "clinic-scheduling", name: "Clinic scheduling", tone: "green" },
      { id: "patient-intake", name: "Patient intake", tone: "blue", unread: true },
      { id: "research-ops", name: "Research ops", tone: "amber" },
      { id: "accessibility-audit", name: "Accessibility audit", tone: "violet", unread: true },
    ],
    storage: { used: 58.1, total: 80 },
  },
  {
    id: "personal",
    name: "Personal",
    plan: "Free",
    members: "Just you",
    logo: { image: PEOPLE.emma.avatar },
    favorites: [
      { id: "case-study", name: "Case study draft", icon: icon(IconFileText) },
      { id: "type-explorations", name: "Type explorations", icon: icon(IconLayoutGrid) },
    ],
    projects: [
      { id: "portfolio", name: "Portfolio 2026", tone: "coral" },
      { id: "tide", name: "Tide weather app", tone: "blue", unread: true },
      { id: "icon-set", name: "Icon set", tone: "slate" },
    ],
    storage: { used: 4.6, total: 5 },
  },
];

/** The examples' second data set: no photo for the user, a very long workspace and project name, and an empty workspace with no storage meter. */
export const WORKSPACE_EXAMPLE_USER: SidebarPerson = { name: "Kenji Watanabe-Oyelaran" };

export const WORKSPACE_EXAMPLES: Workspace[] = [
  {
    id: "summit",
    name: "Summit Outdoor Cooperative Regional Operations",
    plan: "Enterprise",
    members: "1,240 members",
    logo: { icon: icon(IconMountain), color: "rgb(180, 83, 9)" },
    favorites: [{ id: "trail-permits", name: "Trail permits and seasonal access agreements for 2027", icon: icon(IconFileText) }],
    projects: [
      { id: "gear-rental", name: "Gear rental", tone: "amber", unread: true },
      { id: "member-portal", name: "Member portal redesign across web, iOS and Android", tone: "slate" },
    ],
    storage: { used: 940, total: 1000 },
  },
  {
    id: "sandbox",
    name: "Sandbox",
    plan: "Free",
    members: "Just you",
    logo: { icon: icon(IconLayoutGrid), color: "rgb(82, 82, 91)" },
    favorites: [],
    projects: [],
  },
];

// ---------- inbox ----------

// Sample data for the inbox variant of the sidebar gallery entry.

export const INBOX_LABELS: InboxLabel[] = [
  { id: "design", name: "Design review", tone: "violet" },
  { id: "launch", name: "Launch", tone: "green" },
  { id: "research", name: "Research", tone: "blue" },
  { id: "hiring", name: "Hiring", tone: "amber" },
];

export const INBOX_USER: SidebarUser = { ...PEOPLE.sofia, detail: "sofia@fieldnote.studio" };

export const INBOX_EMPTY_STATES: Partial<Record<InboxViewId, InboxEmptyState>> = {
  trash: { title: "Trash is empty", body: "Deleted messages are kept here for 30 days." },
};

const { ava, emma, jasmine, marcus } = PEOPLE;

export const INBOX_MESSAGES: InboxMessage[] = [
  { id: "m1", from: emma, folder: "inbox", labelId: "design", time: "9:42 AM", subject: "Onboarding prototype, round two", preview: "I tightened the handoff between steps two and three and left notes on the empty states.", unread: true },
  { id: "m2", from: ava, folder: "inbox", labelId: "launch", time: "9:10 AM", subject: "Launch checklist: four items left", preview: "Pricing copy and the status page are the last blockers before Tuesday.", unread: true, starred: true },
  { id: "m3", from: marcus, folder: "inbox", labelId: "design", time: "8:18 AM", subject: "Menu and table states for Thursday", preview: "Two interaction questions before the review, plus what already feels right.", unread: true },
  { id: "m4", from: jasmine, folder: "inbox", labelId: "launch", time: "Yesterday", subject: "Preview build 412 is live", preview: "Keyboard fixes and the reduced motion pass are in. The link is in the thread." },
  { id: "m5", from: emma, folder: "inbox", labelId: "research", time: "Yesterday", subject: "Interview notes from the Lisbon sessions", preview: "Six sessions, three strong patterns. The export flow came up in every one." },
  { id: "m6", from: marcus, folder: "inbox", labelId: "hiring", time: "Sun", subject: "Portfolio review for the senior role", preview: "Two candidates stood out. Could you take the second review on Friday?", unread: true },
  { id: "m7", from: ava, folder: "inbox", labelId: "launch", time: "Sat", subject: "Status page copy, final pass", preview: "I shortened the incident states and matched the tone of the docs." },
  { id: "m8", from: jasmine, folder: "snoozed", labelId: "research", time: "Until Thu", subject: "Quarterly research readout", preview: "Back on Thursday, once the survey numbers are in." },
  { id: "m9", from: emma, folder: "snoozed", time: "Until Fri", subject: "Icon set licensing", preview: "The vendor replied. We can pick this up when legal has the terms." },
  { id: "m10", from: marcus, folder: "sent", labelId: "design", time: "8:31 AM", subject: "Re: Menu and table states", preview: "Thursday at two works. I will bring the focus order notes." },
  { id: "m11", from: ava, folder: "sent", labelId: "launch", time: "Yesterday", subject: "Pricing page review", preview: "Left comments on the plan table and the order of the questions." },
  { id: "m12", from: jasmine, folder: "archive", labelId: "design", time: "Sep 15", subject: "Radius scale merged", preview: "The new radius tokens are live on main. Nothing to migrate.", starred: true },
  { id: "m13", from: ava, folder: "archive", time: "Sep 14", subject: "Offsite agenda", preview: "The room is booked for the 30th. The draft agenda is attached." },
  { id: "m14", from: jasmine, folder: "drafts", time: "Yesterday", subject: "Re: Preview build 412", preview: "Two small things on the settings page before we share it wider." },
  { id: "m15", from: { name: "Design Awards Guild" }, folder: "spam", time: "Sun", subject: "Your studio has been shortlisted", preview: "Confirm your entry fee today to secure a jury review.", unread: true },
];

/** A second, smaller mailbox: a support desk with two labels, no photos, and one very long sender and subject. */
export const INBOX_EXAMPLE_LABELS: InboxLabel[] = [
  { id: "billing", name: "Billing", tone: "coral" },
  { id: "escalated", name: "Escalated to the platform reliability team", tone: "slate" },
];

export const INBOX_EXAMPLE_USER: SidebarUser = { name: "Kenji Watanabe", detail: "kenji.watanabe@support.harborline-logistics.example" };

export const INBOX_EXAMPLE_MESSAGES: InboxMessage[] = [
  { id: "t1", from: { name: "Maximiliana Wolfeschlegelsteinhausen-Bergerdorff" }, folder: "inbox", labelId: "escalated", time: "11:05 AM", subject: "Shipment HL-20931 has been held at customs in Rotterdam for the third business day in a row", preview: "The broker says the commercial invoice is missing a tariff code. Can someone on your side confirm which one applies?", unread: true },
  { id: "t2", from: { name: "Priya Raman" }, folder: "inbox", labelId: "billing", time: "10:12 AM", subject: "Invoice 4471 charged twice", preview: "Both charges show on the card statement from Monday." },
  { id: "t3", from: { name: "Tomás Ortega" }, folder: "archive", time: "Mon", subject: "Thanks, the tracking link works now", preview: "All good on our end." },
];

// ---------- docs ----------

// Sample data for the sidebar gallery's docs variant: Halden's API docs, then a small second set for the examples.

// The page content was generated from the rendered original by /tmp/scripts/sidebar-docs-gen.py and moved here by /tmp/scripts/sidebar-docs-move.mjs.

const PAGES: Record<string, Omit<DocsPage, "id" | "isNew">> = {
  "introduction": {
    title: "Introduction",
    lede: "Halden is a commerce API for catalogs, orders, and payments. Every object is a REST resource with a predictable URL and a JSON response.",
    author: PEOPLE.emma,
    updated: "Aug 4, 2026",
    sections: [
      {
        id: "base-url",
        title: "Base URL",
        blocks: [
          { kind: "p", text: ["All requests go to ", { code: "https://api.halden.example/v4" }, " over HTTPS. Calls over plain HTTP are refused rather than redirected, so a leaked key never travels unencrypted."] },
        ],
      },
      {
        id: "modes",
        title: "Test and live mode",
        blocks: [
          { kind: "p", text: ["Every account has a sandbox. Keys that start with ", { code: "sk_test_" }, " only touch test data, so you can build and demo a full checkout without moving money."] },
        ],
      },
    ],
  },
  "quickstart": {
    title: "Quickstart",
    lede: "Make your first request in about five minutes: create a key, install the SDK, and list your products.",
    author: PEOPLE.marcus,
    updated: "Sep 9, 2026",
    sections: [
      {
        id: "create-key",
        title: "Create an API key",
        blocks: [
          { kind: "p", text: ["Open Developers → API keys and choose Create secret key. Copy it right away, because Halden shows a secret key only once."] },
        ],
      },
      {
        id: "install",
        title: "Install the SDK",
        blocks: [
          { kind: "p", text: ["The Node SDK supports Node 18 and later. The Python and Go clients use the same method names."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "npm"], [null, " "], [null, "install"], [null, " @"], [null, "halden"], ["punctuation", "/"], [null, "node"]] },
        ],
      },
      {
        id: "first-request",
        title: "Make your first request",
        blocks: [
          { kind: "p", text: ["Lists come back newest first, with a cursor you pass as ", { code: "starting_after" }, " to fetch the next page."] },
          { kind: "code", title: "list-products.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "Halden"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", "\"@halden/node\""], ["punctuation", ";"], [null, "\n\n"], ["keyword", "const"], [null, " "], [null, "halden"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "new"], [null, " "], ["function", "Halden"], ["punctuation", "("], [null, "process"], ["punctuation", "."], [null, "env"], ["punctuation", "."], [null, "HALDEN_SECRET_KEY"], ["punctuation", "!"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["keyword", "const"], [null, " "], [null, "products"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "await"], [null, " "], [null, "halden"], ["punctuation", "."], [null, "products"], ["punctuation", "."], ["function", "list"], ["punctuation", "("], ["punctuation", "{"], [null, " "], [null, "limit"], ["punctuation", ":"], [null, " "], ["number", "3"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n\n"], [null, "console"], ["punctuation", "."], ["function", "log"], ["punctuation", "("], [null, "products"], ["punctuation", "."], [null, "data"], ["punctuation", "."], ["function", "map"], ["punctuation", "("], ["punctuation", "("], [null, "product"], ["punctuation", ")"], [null, " "], ["punctuation", "="], ["punctuation", ">"], [null, " "], [null, "product"], ["punctuation", "."], [null, "name"], ["punctuation", ")"], ["punctuation", ")"], ["punctuation", ";"]] },
        ],
      },
      {
        id: "go-live",
        title: "Go live",
        blocks: [
          { kind: "p", text: ["Swap your ", { code: "sk_test_" }, " key for an ", { code: "sk_live_" }, " key and register a production webhook endpoint. Nothing else in your code changes."] },
        ],
      },
    ],
  },
  "authentication": {
    title: "Authentication",
    lede: "Authenticate every request with a secret key in the Authorization header.",
    author: PEOPLE.jasmine,
    updated: "Aug 26, 2026",
    sections: [
      {
        id: "key-types",
        title: "Secret and publishable keys",
        blocks: [
          { kind: "p", text: ["Secret keys can read and write everything in your account and must stay on your server. Publishable keys start with ", { code: "pk_" }, " and can only create checkout sessions from the browser."] },
        ],
      },
      {
        id: "send",
        title: "Send the key",
        blocks: [
          { kind: "p", text: ["Pass the key as a bearer token. Requests without a valid key return 401 with the code ", { code: "invalid_api_key" }, "."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "curl"], [null, " "], [null, "https"], ["punctuation", ":"], ["comment", "//api.halden.example/v4/orders \\"], [null, "\n  "], ["punctuation", "-"], [null, "H"], [null, " "], ["string", "\"Authorization: Bearer sk_test_51Hq2Lx8vYc\""]] },
        ],
      },
      {
        id: "restricted",
        title: "Restricted keys",
        blocks: [
          { kind: "p", text: ["Give each service only what it needs. A restricted key for your warehouse can read orders and update inventory, and nothing else."] },
        ],
      },
      {
        id: "rotate",
        title: "Rotate a key",
        blocks: [
          { kind: "p", text: ["Rolling a key issues a new one and keeps the old key valid for up to 7 days, so you can deploy the change without downtime."] },
        ],
      },
    ],
  },
  "rate-limits": {
    title: "Rate limits",
    lede: "Each live key can make 100 read and 50 write requests per second.",
    author: PEOPLE.jasmine,
    updated: "Jul 30, 2026",
    sections: [
      {
        id: "429",
        title: "Handle 429 responses",
        blocks: [
          { kind: "p", text: ["Over the limit, the API answers with 429 and a ", { code: "Retry-After" }, " header in seconds. Wait that long, then retry with the same idempotency key."] },
        ],
      },
      {
        id: "headroom",
        title: "Watch your headroom",
        blocks: [
          { kind: "p", text: ["Every response carries ", { code: "RateLimit-Remaining" }, " and ", { code: "RateLimit-Reset" }, ", so a busy import can slow down before it reaches the limit."] },
        ],
      },
    ],
  },
  "products": {
    title: "Products",
    lede: "A product is something you sell, with a variant for each size, color, or material.",
    author: PEOPLE.sofia,
    updated: "Sep 2, 2026",
    sections: [
      {
        id: "variants",
        title: "Variants and prices",
        blocks: [
          { kind: "p", text: ["Each variant has its own SKU, stock count, and a price in every currency you sell in."] },
        ],
      },
      {
        id: "archive",
        title: "Archive instead of delete",
        blocks: [
          { kind: "p", text: ["Products that appear on past orders can't be deleted. Archive them to hide them from your storefront and keep order history intact."] },
        ],
      },
    ],
  },
  "orders": {
    title: "Orders",
    lede: "An order records what a customer bought, what they paid, and where it ships.",
    author: PEOPLE.marcus,
    updated: "Aug 21, 2026",
    sections: [
      {
        id: "lifecycle",
        title: "Order lifecycle",
        blocks: [
          { kind: "p", text: ["Orders move from ", { code: "pending" }, " to ", { code: "paid" }, ", ", { code: "fulfilled" }, ", and ", { code: "delivered" }, ". A refund can happen at any point after payment."] },
        ],
      },
      {
        id: "expand",
        title: "Expand related objects",
        blocks: [
          { kind: "p", text: ["Pass ", { code: "expand[]=customer" }, " to receive the full customer in the same response instead of an ID."] },
        ],
      },
    ],
  },
  "customers": {
    title: "Customers",
    lede: "Customers keep contact details, saved addresses, and payment methods for returning buyers.",
    author: PEOPLE.sofia,
    updated: "Jul 14, 2026",
    sections: [
      {
        id: "find",
        title: "Find a customer",
        blocks: [
          { kind: "p", text: ["Search by email with ", { code: "GET /v4/customers?email=" }, ". Matching is exact and ignores case."] },
        ],
      },
      {
        id: "erase",
        title: "Erase personal data",
        blocks: [
          { kind: "p", text: ["Erasing a customer removes their personal data within 30 days. Their past orders keep only the country and totals."] },
        ],
      },
    ],
  },
  "payment-intents": {
    title: "Payment intents",
    lede: "A payment intent tracks one attempt to collect money, from authorization to capture.",
    author: PEOPLE.emma,
    updated: "Sep 11, 2026",
    sections: [
      {
        id: "confirm",
        title: "Confirm on the client",
        blocks: [
          { kind: "p", text: ["Create the intent on your server, then confirm it in the browser with its client secret. If the bank asks for authentication, it happens in between."] },
        ],
      },
      {
        id: "capture",
        title: "Capture later",
        blocks: [
          { kind: "p", text: ["Set ", { code: "capture_method" }, " to ", { code: "manual" }, " to hold funds and capture when the order ships. Uncaptured authorizations expire after 7 days."] },
        ],
      },
    ],
  },
  "refunds": {
    title: "Refunds",
    lede: "Refund all or part of a payment. Money returns to the original payment method in 5 to 10 business days.",
    author: PEOPLE.ava,
    updated: "Aug 18, 2026",
    sections: [
      {
        id: "partial",
        title: "Partial refunds",
        blocks: [
          { kind: "p", text: ["Pass an ", { code: "amount" }, " in the smallest currency unit. You can issue several partial refunds until the payment is fully refunded."] },
        ],
      },
      {
        id: "reasons",
        title: "Refund reasons",
        blocks: [
          { kind: "p", text: ["Set ", { code: "reason" }, " to ", { code: "duplicate" }, ", ", { code: "fraudulent" }, ", or ", { code: "requested_by_customer" }, ". Fraudulent refunds also block the card for future payments."] },
        ],
      },
    ],
  },
  "disputes": {
    title: "Disputes",
    lede: "When a customer disputes a payment with their bank, Halden opens a dispute and holds the amount.",
    author: PEOPLE.ava,
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "evidence",
        title: "Submit evidence",
        blocks: [
          { kind: "p", text: ["Upload receipts, shipping confirmation, and customer messages before the due date. You can submit once, so send everything together."] },
        ],
      },
      {
        id: "outcomes",
        title: "Dispute outcomes",
        blocks: [
          { kind: "p", text: ["Banks usually decide within 60 to 75 days. A won dispute returns the held amount and the dispute fee."] },
        ],
      },
    ],
  },
  "webhooks-overview": {
    title: "Overview",
    lede: "Webhooks tell your server when something happens in your account, such as a paid order or a new refund.",
    author: PEOPLE.marcus,
    updated: "Sep 2, 2026",
    sections: [
      {
        id: "register",
        title: "Register an endpoint",
        blocks: [
          { kind: "p", text: ["Add an HTTPS URL under Developers → Webhooks and choose the events it should receive. Each endpoint gets its own signing secret."] },
        ],
      },
      {
        id: "respond",
        title: "Respond quickly",
        blocks: [
          { kind: "p", text: ["Return a 2xx status within 10 seconds, then do slow work in a background job. Slow responses count as failures and are retried."] },
        ],
      },
    ],
  },
  "verify-signatures": {
    title: "Verify signatures",
    lede: "Every webhook request is signed, so you can confirm it came from Halden and wasn't changed on the way.",
    author: PEOPLE.ava,
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "how",
        title: "How signing works",
        blocks: [
          { kind: "p", text: ["Each request carries a ", { code: "Halden-Signature" }, " header with a timestamp and an HMAC-SHA256 signature. The signature covers the timestamp and the raw request body, computed with your endpoint's signing secret."] },
          { kind: "code", title: "Request header", lang: "http", tokens: [[null, "Halden-Signature"], ["punctuation", ":"], [null, " "], [null, "t"], ["punctuation", "="], ["number", "1758451200"], ["punctuation", ","], [null, "v1"], ["punctuation", "="], [null, "5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd"]] },
        ],
      },
      {
        id: "secret",
        title: "Find your signing secret",
        blocks: [
          { kind: "p", text: ["Each endpoint has its own secret that starts with ", { code: "whsec_" }, ". You'll find it under Developers → Webhooks, in the endpoint's details."] },
          { kind: "p", text: ["Rolling a secret keeps the previous one valid for 24 hours, so events sent during a deploy still verify."] },
        ],
      },
      {
        id: "sdk",
        title: "Verify with the SDK",
        blocks: [
          { kind: "p", text: ["Pass the raw body, not parsed JSON. Parsing and serializing again changes the whitespace, and the signature no longer matches."] },
          { kind: "code", title: "app/webhooks/route.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "verifyWebhook"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", "\"@halden/node\""], ["punctuation", ";"], [null, "\n\n"], ["keyword", "const"], [null, " "], [null, "secret"], [null, " "], ["punctuation", "="], [null, " "], [null, "process"], ["punctuation", "."], [null, "env"], ["punctuation", "."], [null, "HALDEN_WEBHOOK_SECRET"], ["punctuation", "!"], ["punctuation", ";"], [null, "\n\n"], ["keyword", "export"], [null, " "], ["keyword", "async"], [null, " "], ["keyword", "function"], [null, " "], ["function", "POST"], ["punctuation", "("], [null, "request"], ["punctuation", ":"], [null, " "], [null, "Request"], ["punctuation", ")"], [null, " "], ["punctuation", "{"], [null, "\n  "], ["keyword", "const"], [null, " "], [null, "body"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "await"], [null, " "], [null, "request"], ["punctuation", "."], ["function", "text"], ["punctuation", "("], ["punctuation", ")"], ["punctuation", ";"], [null, "\n  "], ["keyword", "const"], [null, " "], [null, "event"], [null, " "], ["punctuation", "="], [null, " "], ["function", "verifyWebhook"], ["punctuation", "("], [null, "body"], ["punctuation", ","], [null, " "], [null, "request"], ["punctuation", "."], [null, "headers"], ["punctuation", ","], [null, " "], [null, "secret"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n\n  "], ["keyword", "if"], [null, " "], ["punctuation", "("], [null, "event"], ["punctuation", "."], ["keyword", "type"], [null, " "], ["punctuation", "="], ["punctuation", "="], ["punctuation", "="], [null, " "], ["string", "\"order.paid\""], ["punctuation", ")"], [null, " "], ["keyword", "await"], [null, " "], ["function", "fulfil"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "data"], ["punctuation", "."], [null, "order"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n  "], ["keyword", "return"], [null, " "], ["keyword", "new"], [null, " "], ["function", "Response"], ["punctuation", "("], ["keyword", "null"], ["punctuation", ","], [null, " "], ["punctuation", "{"], [null, " "], [null, "status"], ["punctuation", ":"], [null, " "], ["number", "204"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["punctuation", "}"]] },
          { kind: "note", text: ["Test locally with ", { code: "halden listen --forward-to localhost:3000/webhooks" }, ". The CLI signs each event with a temporary secret it prints on start."] },
        ],
      },
      {
        id: "manual",
        title: "Verify without the SDK",
        blocks: [
          { kind: "p", text: ["If there's no SDK for your language, verification takes four steps."] },
          { kind: "steps", items: [["Split the header on commas and read ", { code: "t" }, " and ", { code: "v1" }, "."], ["Join ", { code: "t" }, ", a period, and the raw body into one string."], ["Compute an HMAC-SHA256 of that string with your signing secret."], ["Compare the result with ", { code: "v1" }, "."]] },
        ],
      },
      {
        id: "constant-time",
        title: "Compare signatures in constant time",
        blocks: [
          { kind: "p", text: ["Use ", { code: "timingSafeEqual" }, " or your language's equivalent. A plain string comparison stops at the first byte that differs, which can reveal how much of a forged signature was right."] },
          { kind: "code", title: "verify.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "createHmac"], ["punctuation", ","], [null, " "], [null, "timingSafeEqual"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", "\"node:crypto\""], ["punctuation", ";"], [null, "\n\n"], ["keyword", "const"], [null, " "], [null, "expected"], [null, " "], ["punctuation", "="], [null, " "], ["function", "createHmac"], ["punctuation", "("], ["string", "\"sha256\""], ["punctuation", ","], [null, " "], [null, "secret"], ["punctuation", ")"], ["punctuation", "."], ["function", "update"], ["punctuation", "("], ["string", "`${t}.${body}`"], ["punctuation", ")"], ["punctuation", "."], ["function", "digest"], ["punctuation", "("], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["keyword", "const"], [null, " "], [null, "valid"], [null, " "], ["punctuation", "="], [null, " "], ["function", "timingSafeEqual"], ["punctuation", "("], [null, "expected"], ["punctuation", ","], [null, " "], [null, "Buffer"], ["punctuation", "."], ["keyword", "from"], ["punctuation", "("], [null, "v1"], ["punctuation", ","], [null, " "], ["string", "\"hex\""], ["punctuation", ")"], ["punctuation", ")"], ["punctuation", ";"]] },
        ],
      },
      {
        id: "replay",
        title: "Reject old events",
        blocks: [
          { kind: "p", text: ["Refuse requests whose timestamp is more than 5 minutes old, so a captured request can't be replayed later. The SDKs use a 300 second tolerance; pass ", { code: "tolerance" }, " to change it."] },
        ],
      },
    ],
  },
  "retries": {
    title: "Retries and backoff",
    lede: "If your endpoint doesn't answer with a 2xx status, Halden retries with growing delays for up to 72 hours.",
    author: PEOPLE.marcus,
    updated: "Sep 4, 2026",
    sections: [
      {
        id: "schedule",
        title: "Retry schedule",
        blocks: [
          { kind: "p", text: ["Each attempt carries the same event ID and a fresh signature timestamp."] },
          { kind: "steps", items: [["After 1 minute"], ["After 5 minutes"], ["After 30 minutes"], ["After 2 hours"], ["Then every 8 hours until 72 hours have passed"]] },
        ],
      },
      {
        id: "idempotent",
        title: "Make handlers idempotent",
        blocks: [
          { kind: "p", text: ["Store each event ID once you've handled it and skip duplicates. Retries and network timeouts can deliver the same event twice."] },
          { kind: "code", title: "handle-event.ts", lang: "ts", tokens: [["keyword", "if"], [null, " "], ["punctuation", "("], ["keyword", "await"], [null, " "], [null, "db"], ["punctuation", "."], [null, "events"], ["punctuation", "."], ["function", "has"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "id"], ["punctuation", ")"], ["punctuation", ")"], [null, " "], ["keyword", "return"], [null, " "], ["keyword", "new"], [null, " "], ["function", "Response"], ["punctuation", "("], ["keyword", "null"], ["punctuation", ","], [null, " "], ["punctuation", "{"], [null, " "], [null, "status"], ["punctuation", ":"], [null, " "], ["number", "200"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n\n"], ["keyword", "await"], [null, " "], ["function", "handle"], ["punctuation", "("], [null, "event"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["keyword", "await"], [null, " "], [null, "db"], ["punctuation", "."], [null, "events"], ["punctuation", "."], ["function", "add"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "id"], ["punctuation", ")"], ["punctuation", ";"]] },
        ],
      },
      {
        id: "disabled",
        title: "Disabled endpoints",
        blocks: [
          { kind: "p", text: ["An endpoint that fails every attempt for 3 days is turned off, and the account owner gets an email. Fix the endpoint, then turn it back on."] },
        ],
      },
      {
        id: "replay-missed",
        title: "Replay missed events",
        blocks: [
          { kind: "p", text: ["Open the endpoint in the dashboard, filter by failed, and choose Resend. Replays are signed with the current secret."] },
        ],
      },
    ],
  },
  "event-types": {
    title: "Event types",
    lede: "Every event has a type in the form resource.action, like order.paid or refund.created.",
    author: PEOPLE.sofia,
    updated: "Aug 12, 2026",
    sections: [
      {
        id: "order-events",
        title: "Order events",
        blocks: [
          { kind: "p", text: [{ code: "order.created" }, ", ", { code: "order.paid" }, ", ", { code: "order.fulfilled" }, ", and ", { code: "order.cancelled" }, " cover the full order lifecycle."] },
        ],
      },
      {
        id: "wildcards",
        title: "Subscribe with wildcards",
        blocks: [
          { kind: "p", text: ["Use ", { code: "order.*" }, " to receive every order event, including ones added in later versions."] },
        ],
      },
    ],
  },
  "node": {
    title: "Node.js",
    lede: "The official Node client is written in TypeScript, with full types for every resource.",
    author: PEOPLE.jasmine,
    updated: "Sep 16, 2026",
    sections: [
      {
        id: "node-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Supports Node 18 and later, Bun, and Deno."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "npm"], [null, " "], [null, "install"], [null, " @"], [null, "halden"], ["punctuation", "/"], [null, "node"]] },
        ],
      },
      {
        id: "node-retries",
        title: "Network retries",
        blocks: [
          { kind: "p", text: ["The client retries failed network calls twice with backoff. Set ", { code: "maxNetworkRetries" }, " to change it."] },
        ],
      },
    ],
  },
  "python": {
    title: "Python",
    lede: "A typed client for Python 3.9 and later, with sync and async interfaces.",
    author: PEOPLE.emma,
    updated: "Aug 29, 2026",
    sections: [
      {
        id: "python-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Wheels are published for every supported Python version."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "pip"], [null, " "], [null, "install"], [null, " "], [null, "halden"]] },
        ],
      },
      {
        id: "python-async",
        title: "Async client",
        blocks: [
          { kind: "p", text: ["Import ", { code: "AsyncHalden" }, " to call the same methods with ", { code: "await" }, " inside asyncio applications."] },
        ],
      },
    ],
  },
  "go": {
    title: "Go",
    lede: "A Go module with context support on every call and typed errors you can match with errors.As.",
    author: PEOPLE.marcus,
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "go-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Requires Go 1.22 or later."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "go"], [null, " "], ["keyword", "get"], [null, " "], [null, "github"], ["punctuation", "."], [null, "com"], ["punctuation", "/"], [null, "halden"], ["punctuation", "/"], [null, "halden-go"], ["punctuation", "/"], [null, "v4"]] },
        ],
      },
      {
        id: "go-errors",
        title: "Handle errors",
        blocks: [
          { kind: "p", text: ["API errors return ", { code: "*halden.Error" }, " with the HTTP status, a code like ", { code: "card_declined" }, ", and the request ID for support."] },
        ],
      },
    ],
  },
};

/** A nav entry: the page's content under its id, marked New when only the latest version has it. */
const page = (id: string, isNew?: boolean): DocsPage => ({ id, ...PAGES[id], ...(isNew && { isNew }) });

export const DOCS_GROUPS: DocsGroup[] = [
  { id: "start", title: "Getting started", icon: icon(IconRocket), defaultOpen: true, pages: [page("introduction"), page("quickstart"), page("authentication"), page("rate-limits")] },
  { id: "resources", title: "Resources", icon: icon(IconPackages), pages: [page("products"), page("orders"), page("customers")] },
  { id: "payments", title: "Payments", icon: icon(IconCreditCard), pages: [page("payment-intents"), page("refunds"), page("disputes", true)] },
  { id: "webhooks", title: "Webhooks", icon: icon(IconWebhook), pages: [page("webhooks-overview"), page("verify-signatures"), page("retries"), page("event-types")] },
  { id: "sdks", title: "SDKs", icon: icon(IconCode), pages: [page("node"), page("python"), page("go", true)] },
];

/** Halden's docs as the gallery preview shows them, opened on Verify signatures. */
export const DOCS = {
  brand: { name: "Halden", suffix: "docs" },
  label: "Halden API documentation",
  groups: DOCS_GROUPS,
  versions: ["v4.12", "v4.11", "v4.10"],
  latestNote: "Version 4.12 adds disputes and the Go SDK.",
  defaultActiveId: "verify-signatures",
  searchHint: "Check the spelling, or try a broader word like orders or refunds.",
  pageUrl: (p: DocsPage) => `https://docs.halden.dev/${p.id}`,
} satisfies DocsSidebarProps;

/** A small handbook with one version, no copy link, and one very long page title. */
export const DOCS_SMALL_GROUPS: DocsGroup[] = [
  {
    id: "handbook",
    title: "Handbook",
    icon: icon(IconBook),
    defaultOpen: true,
    pages: [
      {
        id: "welcome",
        title: "Welcome",
        lede: "What Fennel Studio makes, who works here, and where to find things in your first week.",
        author: { name: "Priya Raman" },
        updated: "Nov 2, 2026",
        sections: [
          { id: "first-week", title: "Your first week", blocks: [{ kind: "steps", items: [["Set up your laptop with ", { code: "fennel setup" }, "."], ["Meet your onboarding buddy."], ["Ship one small change."]] }] },
          { id: "tools", title: "Tools we use", blocks: [{ kind: "p", text: ["Design lives in Figma, code on GitHub, and decisions in the weekly notes."] }] },
        ],
      },
      {
        id: "expenses",
        title: "Claiming travel, equipment, and home office expenses across every country we employ people in",
        lede: "Keep the receipt, file it within 30 days, and finance pays it with the next salary run.",
        author: { name: "Tomás Okonkwo-Lindqvist" },
        updated: "Oct 14, 2026",
        sections: [
          { id: "file", title: "File a claim", blocks: [{ kind: "p", text: ["Photograph the receipt and send it to ", { code: "expenses@fennel.studio" }, "."] }] },
          { id: "limits", title: "Limits", blocks: [{ kind: "note", text: ["Anything over 500 EUR needs your lead's approval first."] }] },
        ],
      },
    ],
  },
  {
    id: "support",
    title: "Support",
    icon: icon(IconLifebuoy),
    pages: [
      {
        id: "on-call",
        title: "On call",
        isNew: true,
        lede: "Who answers the pager this week, and how to hand over.",
        author: { name: "Priya Raman" },
        updated: "Dec 1, 2026",
        sections: [{ id: "handover", title: "Handover", blocks: [{ kind: "code", title: "handover.sh", lang: "bash", tokens: [[null, "fennel"], [null, " "], [null, "pager"], [null, " "], [null, "handover"], [null, " "], ["string", "--to"], [null, " "], [null, "priya"]] }] }],
      },
    ],
  },
];

export const DOCS_SMALL = {
  brand: { name: "Fennel", suffix: "handbook" },
  label: "Fennel Studio handbook",
  groups: DOCS_SMALL_GROUPS,
} satisfies DocsSidebarProps;
