// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// Sample record for the CRM company screen: Acme, a developer-tools company that just signed with Arcwell, a CRM. Its people,
// its facts, everything logged against it (grouped from what's coming up, soonest first, back through the past, newest first),
// the workspaces and the sidebar's links. Every href is a hash, so the gallery stays on the page.
import type { ReactNode } from "react";
import {
  Activity,
  Bookmark,
  Building,
  CalendarDays,
  ChartColumn,
  CircleDollarSign,
  CircleQuestion,
  Gauge,
  Inbox,
  List,
  Mail,
  Settings,
  SquareCheck,
  Target,
  TrendingUp,
  Users,
} from "@keyline-icons/react";
import {
  CrmFace,
  type CrmActivityGroup,
  type CrmBreadcrumb,
  type CrmCompanyNav,
  type CrmCompanyRecord,
  type CrmPerson,
  type CrmWorkspace,
} from "@/components/pui/screens/crm-company/crm-company";

const hash = (...parts: string[]) => `#${parts.join("/").toLowerCase().replace(/[^\w/]+/g, "-")}`;
const glyph = { "aria-hidden": true, strokeWidth: 1.75 } as const;

/** The Acme mark: a peak with a notch. It draws in the current text colour, so it is ink on light and near-white on dark. */
const acme = (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path fill="currentColor" d="M12 2.5 22.5 21h-6.2L12 13.4 7.7 21H1.5z" />
  </svg>
);

/** The workspaces you can switch between; each is the Acme mark on its own tile. */
export const WORKSPACES: CrmWorkspace[] = [
  { id: "acme-hq", name: "Acme HQ", members: "12 members", logo: acme, tile: { background: "var(--pui-foreground)", color: "var(--pui-background)" } },
  { id: "acme-eu", name: "Acme EU", members: "5 members", logo: acme, tile: { background: "oklch(0.678 0.183 295.7)", color: "#fff" } /* a brand tile: one colour in both themes */ },
  { id: "sandbox", name: "Sandbox", members: "Just you", logo: acme, tile: { background: "oklch(0.55 0.01 260)", color: "#fff" } },
];

export const PEOPLE: Record<string, CrmPerson> = {
  livia: { name: "Livia Saris", role: "Account Executive", email: "livia@arcwell.io" },
  john: { name: "John Clarkson", role: "Solutions Engineer", email: "john@arcwell.io" },
  aspen: { name: "Aspen Lubin", role: "Customer Success", email: "aspen@arcwell.io" },
  ann: { name: "Ann Press", role: "Security Engineer", email: "ann@arcwell.io" },
  maria: { name: "Maria Lubin", role: "Co-founder & CEO", email: "maria@acme.com" },
  oskar: { name: "Oskar Brandt", role: "Head of Design Systems", email: "oskar@acme.com" },
  jaydon: { name: "Jaydon Aminoff", role: "VP Finance", email: "jaydon@acme.com" },
  kianna: { name: "Kianna Vaccaro", role: "Head of IT", email: "kianna@acme.com" },
  noor: { name: "Noor Haddad", role: "Engineering Manager", email: "noor@acme.com" },
  theo: { name: "Theo Lindqvist", role: "Developer Advocate", email: "theo@acme.com" },
};
export const ME = "livia";

export const COMPANY: CrmCompanyRecord = {
  name: "Acme",
  href: hash("companies", "acme"),
  logo: acme,
  domain: "acme.com",
  about:
    "Acme builds developer tools for product teams: a component library, full-page templates and a design system, all from one source. On the Enterprise plan since December.",
  categories: ["Developer tools", "B2B", "SaaS"],
  location: "Copenhagen, Denmark",
  employees: "201–500",
  arr: "$10M–$50M",
  founded: "2019",
  owner: "livia",
  strength: { level: "Very strong", with: "livia", basis: "52 emails and 7 meetings in the last 90 days" },
  lastEmail: { from: "maria", when: "2 days ago" },
  deal: { name: "Enterprise plan", href: hash("deals", "enterprise-plan"), seats: 180, value: 186000, stage: "Won", closed: "Dec 2" },
  lists: [
    { name: "Onboarding", href: hash("lists", "onboarding"), status: "Kickoff" },
    { name: "Enterprise customers", href: hash("lists", "enterprise-customers"), status: "Active" },
  ],
  team: [
    { id: "maria", strength: "Very strong" },
    { id: "oskar", strength: "Strong" },
    { id: "kianna", strength: "Strong" },
    { id: "jaydon", strength: "Good" },
    { id: "noor", strength: "Weak" },
    { id: "theo", strength: "Weak" },
  ],
};

export const ACTIVITY: CrmActivityGroup[] = [
  {
    id: "upcoming",
    label: "Upcoming",
    upcoming: true,
    items: [
      {
        id: "e1",
        kind: "event",
        at: "2026-12-04T15:00",
        when: "Tomorrow",
        title: "Acme × Arcwell: rollout planning",
        time: "3:00 PM – 3:45 PM",
        status: "Scheduled",
        guests: [
          { id: "maria", rsvp: "yes" },
          { id: "oskar", rsvp: "yes" },
          { id: "livia", rsvp: "yes" },
          { id: "aspen", rsvp: "yes" },
          { id: "john", rsvp: "maybe" },
          { id: "kianna", rsvp: "pending" },
          { id: "jaydon", rsvp: "pending" },
        ],
      },
      { id: "t1", kind: "task", at: "2026-12-07T12:00", when: "Due Mon", actor: "ann", title: "Send the SSO setup guide to Kianna", done: false },
      {
        id: "e2",
        kind: "event",
        at: "2026-12-10T10:00",
        when: "Dec 10",
        title: "Admin training: SSO and roles",
        time: "10:00 AM – 11:00 AM",
        status: "Scheduled",
        guests: [
          { id: "aspen", rsvp: "yes" },
          { id: "kianna", rsvp: "yes" },
          { id: "oskar", rsvp: "maybe" },
          { id: "ann", rsvp: "pending" },
        ],
      },
      { id: "t2", kind: "task", at: "2027-01-06T12:00", when: "Due Jan 6", actor: "aspen", title: "Run the 30-day health check", done: false },
    ],
  },
  {
    id: "this-week",
    label: "This week",
    year: 2026,
    items: [
      { id: "f1", kind: "file", at: "2026-12-03T12:04", when: "2 hours ago", actor: "aspen", file: "acme-msa-countersigned.pdf", href: "#files/acme-msa-countersigned.pdf" },
      { id: "l1", kind: "list", at: "2026-12-03T11:40", when: "2 hours ago", actor: "aspen", list: "Onboarding", href: hash("lists", "onboarding") },
      { id: "c1", kind: "comment", at: "2026-12-02T17:20", when: "1 day ago", actor: "john", text: "Contract is countersigned. Aspen owns onboarding from here: SSO goes live first, then the design team joins in week two." },
      { id: "s1", kind: "stage", at: "2026-12-02T16:55", when: "1 day ago", actor: "livia", deal: "Enterprise plan", from: "Negotiation", to: "Won" },
      { id: "m1", kind: "email", at: "2026-12-01T09:12", when: "2 days ago", actor: "maria", subject: "Re: Countersigned MSA", snippet: "Signed copy attached. The team is keen to start. Could admin training land before our holiday freeze on the 18th?", replies: 4 },
    ],
  },
  {
    id: "last-week",
    label: "Last week",
    year: 2026,
    items: [
      { id: "m2", kind: "email", at: "2026-11-26T15:30", when: "Nov 26", actor: "livia", subject: "Proposal: Enterprise plan for 180 seats", snippet: "Pricing for 180 seats with the SSO add-on, a 12-month term and today’s price locked through Q3." },
      { id: "n1", kind: "note", at: "2026-11-25T11:05", when: "Nov 25", actor: "ann", title: "Security review", text: "Kianna needs SAML SSO and audit-log export on day one. SCIM can follow in Q1; our SOC 2 Type II report covers the rest." },
      {
        id: "e3",
        kind: "event",
        at: "2026-11-24T14:00",
        when: "Nov 24",
        title: "Pricing walkthrough",
        time: "2:00 PM – 2:45 PM",
        status: "Completed",
        guests: [
          { id: "livia", rsvp: "yes" },
          { id: "maria", rsvp: "yes" },
          { id: "jaydon", rsvp: "yes" },
        ],
      },
    ],
  },
  {
    id: "november",
    label: "Earlier in November",
    year: 2026,
    items: [
      { id: "t3", kind: "task", at: "2026-11-12T10:00", when: "Nov 12", actor: "livia", title: "Send the security questionnaire", done: true },
      { id: "m3", kind: "email", at: "2026-11-04T08:45", when: "Nov 4", actor: "maria", subject: "Intro: who owns the rollout", snippet: "Looping in Jaydon for budget and Kianna for IT. Oskar will lead the migration of our component library." },
    ],
  },
  {
    id: "december-2025",
    label: "December",
    year: 2025,
    items: [{ id: "l2", kind: "list", at: "2025-12-10T09:30", when: "Dec 10, 2025", actor: "livia", list: "Prospects", href: hash("lists", "prospects") }],
  },
];

export const BREADCRUMBS: CrmBreadcrumb[] = [
  { label: "Companies", href: hash("companies", "all-companies"), icon: <Building aria-hidden strokeWidth={1.5} /> },
  { label: "Customers", href: hash("companies", "customers") },
];

/** A record type's views hang off its row; each link's href is the type and the view. */
const records = (label: string, icon: ReactNode, children: { label: string; badge: number }[], defaultOpen?: boolean) => ({
  label,
  icon,
  defaultOpen,
  children: children.map((c) => ({ ...c, href: hash(label, c.label) })),
});

export const NAV: CrmCompanyNav = {
  current: hash("Companies", "Customers"),
  views: [
    {
      id: "workspace",
      label: "Workspace",
      groups: [
        {
          items: [
            { label: "Inbox", href: hash("Inbox"), icon: <Inbox {...glyph} />, badge: 4, unread: true },
            { label: "My tasks", href: hash("My tasks"), icon: <SquareCheck {...glyph} />, badge: 3 },
            { label: "Meetings", href: hash("Meetings"), icon: <CalendarDays {...glyph} /> },
            { label: "Emails", href: hash("Emails"), icon: <Mail {...glyph} /> },
          ],
        },
        {
          title: "Records",
          items: [
            records(
              "Companies",
              <Building {...glyph} />,
              [
                { label: "All companies", badge: 128 },
                { label: "Customers", badge: 42 },
                { label: "Prospects", badge: 71 },
                { label: "Partners", badge: 15 },
              ],
              true,
            ),
            records("People", <Users {...glyph} />, [
              { label: "All people", badge: 412 },
              { label: "Champions", badge: 38 },
              { label: "Decision makers", badge: 56 },
            ]),
            records("Deals", <CircleDollarSign {...glyph} />, [
              { label: "Open pipeline", badge: 24 },
              { label: "Closing this month", badge: 7 },
              { label: "Won", badge: 9 },
            ]),
          ],
        },
        {
          title: "Lists",
          items: [
            { label: "Onboarding", badge: 6 },
            { label: "Enterprise customers", badge: 24 },
            { label: "Renewals Q1", badge: 14 },
          ].map((l) => ({ ...l, icon: <List {...glyph} />, href: hash("lists", l.label) })),
        },
        {
          title: "Recent",
          items: [
            { label: "Maria Lubin", icon: <CrmFace name="Maria Lubin" size={16} />, unread: true, href: hash("people", "maria-lubin") },
            { label: "Enterprise plan", icon: <CircleDollarSign {...glyph} />, href: hash("deals", "enterprise-plan") },
            { label: "Kianna Vaccaro", icon: <CrmFace name="Kianna Vaccaro" size={16} />, href: hash("people", "kianna-vaccaro") },
          ],
        },
      ],
    },
    {
      id: "reports",
      label: "Reports",
      groups: [
        {
          items: [
            { label: "Pipeline", icon: <ChartColumn {...glyph} /> },
            { label: "Forecast", icon: <TrendingUp {...glyph} /> },
            { label: "Win rate", icon: <Target {...glyph} /> },
            { label: "Activity", icon: <Activity {...glyph} /> },
            { label: "Team performance", icon: <Gauge {...glyph} /> },
          ].map((l) => ({ ...l, href: hash("reports", l.label) })),
        },
        {
          title: "Saved",
          items: ["Q4 board pack", "Renewals at risk", "Enterprise wins"].map((label) => ({ label, icon: <Bookmark {...glyph} />, href: hash("reports", label) })),
        },
      ],
    },
  ],
  secondary: [
    { label: "Settings", icon: <Settings {...glyph} />, href: hash("settings") },
    { label: "Help & support", icon: <CircleQuestion {...glyph} />, href: hash("help") },
  ],
};
