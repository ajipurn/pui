import { useState, type ReactNode } from "react";
import {
  IconAtom, IconBolt, IconBox, IconCategory, IconCircleDot, IconCloud, IconCompass, IconDiamond, IconFlower,
  IconHexagon, IconInfinity, IconLeaf, IconPlanet, IconPlus, IconRefresh, IconRipple, IconRocket, IconSparkles,
  IconStack2, IconSun, IconTrash, IconTriangle, IconWorld,
} from "@tabler/icons-react";
import { Badge, type BadgeColor, type BadgeProps } from "@/components/pui/badge/badge";
import {
  parseCsv,
  Table,
  TableEntity,
  TablePerson,
  TablePriority,
  type TableAction,
  type TableColumn,
  type TablePriorityLevel,
} from "@/components/pui/table/table";

// Badge's five tones cover four statuses; the two early stages take categorical colours.
const STATUSES = [
  { label: "Prospecting", badge: { color: "teal" } },
  { label: "Follow-Up Required", badge: { color: "violet" } },
  { label: "Under Review", badge: { tone: "info" } },
  { label: "In Negotiation", badge: { tone: "warning" } },
  { label: "Accepted", badge: { tone: "success" } },
  { label: "Rejected", badge: { tone: "danger" } },
] as const satisfies readonly { label: string; badge: Pick<BadgeProps, "tone" | "color"> }[];

type Status = (typeof STATUSES)[number]["label"];

const isStatus = (label: string): label is Status => STATUSES.some((status) => status.label === label);
const badgeOf = (status: Status) => STATUSES.find(({ label }) => label === status)!.badge;

/** Without a colour the tile is neutral. */
type Company = { name: string; icon: ReactNode; color?: BadgeColor };

type Deal = {
  id: string;
  priority: TablePriorityLevel;
  client: string;
  company: Company;
  price: number;
  address: string;
  status: Status;
  /** `YYYY-MM-DD`, so it sorts as text. */
  date: string;
  next: string;
  owner: string;
};

// The 25 deals on Panelo's Business Partner CRM preview, read from its rendered table.
const DEALS: Deal[] = [
  { id: "daniel-carter", priority: 4, client: "Daniel Carter", company: { name: "Peregrin", icon: <IconTriangle aria-hidden="true" />, color: "teal" }, price: 15_900_000, address: "987 Tech Way, Seattle, WA", status: "In Negotiation", date: "2024-03-12", next: "Start implementation", owner: "Ava Moore" },
  { id: "sophia-bennett", priority: 3, client: "Sophia Bennett", company: { name: "Pollinate", icon: <IconSun aria-hidden="true" />, color: "amber" }, price: 8_500_000, address: "123 Tech Blvd, San Francisco, CA", status: "Rejected", date: "2024-02-02", next: "Reassess and re-approach", owner: "Leo Park" },
  { id: "rachel-whitman", priority: "high", client: "Rachel Whitman", company: { name: "Eclipseful", icon: <IconCircleDot aria-hidden="true" />, color: "violet" }, price: 3_000_000, address: "456 Media St, New York, NY", status: "Follow-Up Required", date: "2024-01-21", next: "Set up initial meeting", owner: "Noah Ellis" },
  { id: "marcus-hale", priority: 2, client: "Marcus Hale", company: { name: "Solaris Energy", icon: <IconBolt aria-hidden="true" />, color: "teal" }, price: 10_000_000, address: "789 Green Ave, Austin, TX", status: "Prospecting", date: "2024-04-22", next: "Discuss collaboration...", owner: "Mia Torres" },
  { id: "olivia-grant", priority: 2, client: "Olivia Grant", company: { name: "Spherule", icon: <IconWorld aria-hidden="true" />, color: "violet" }, price: 9_850_000, address: "123 Green Rd, Miami, FL", status: "Under Review", date: "2024-12-11", next: "Negotiate final terms", owner: "Ivy Chen" },
  { id: "ethan-brooks", priority: 4, client: "Ethan Brooks", company: { name: "Sisyphus", icon: <IconLeaf aria-hidden="true" />, color: "teal" }, price: 10_700_000, address: "555 Horizon Way, New York, NY", status: "Prospecting", date: "2024-09-12", next: "Set follow-up meeting", owner: "Ava Moore" },
  { id: "alexander-reid", priority: 2, client: "Alexander Reid", company: { name: "Railspeed", icon: <IconRocket aria-hidden="true" />, color: "rose" }, price: 4_270_000, address: "111 Infinity Dr, Chicago, IL", status: "Accepted", date: "2024-05-23", next: "Kick-off project", owner: "Leo Park" },
  { id: "nadia-khan", priority: 3, client: "Nadia Khan", company: { name: "Magnolia", icon: <IconFlower aria-hidden="true" />, color: "rose" }, price: 12_200_000, address: "666 Nova Ave, San Francisco, CA", status: "Accepted", date: "2024-06-12", next: "Finalize payment schedule", owner: "Noah Ellis" },
  { id: "maya-patel", priority: 2, client: "Maya Patel", company: { name: "Leapyears", icon: <IconCompass aria-hidden="true" />, color: "amber" }, price: 51_800_000, address: "222 GreenTech Blvd, Denver, CO", status: "Under Review", date: "2024-03-21", next: "Negotiate final terms", owner: "Mia Torres" },
  { id: "liam-foster", priority: 3, client: "Liam Foster", company: { name: "Goodwell", icon: <IconHexagon aria-hidden="true" />, color: "teal" }, price: 25_000_000, address: "333 TechSavvy Ln, Miami, FL", status: "Rejected", date: "2024-02-24", next: "Reassess and re-approach", owner: "Ivy Chen" },
  { id: "muriel-castro", priority: 2, client: "Muriel Castro", company: { name: "Fourpoints", icon: <IconCategory aria-hidden="true" /> }, price: 30_500_000, address: "444 Horizon St, Seattle, WA", status: "Follow-Up Required", date: "2024-05-03", next: "Arrange demo presentation", owner: "Ava Moore" },
  { id: "gabriel-cruz", priority: 3, client: "Gabriel Cruz", company: { name: "Flora&Fauna", icon: <IconLeaf aria-hidden="true" />, color: "amber" }, price: 22_800_000, address: "999 UrbanTech Rd, Austin, TX", status: "In Negotiation", date: "2024-09-04", next: "Send contract for review", owner: "Leo Park" },
  { id: "priya-nair", priority: "high", client: "Priya Nair", company: { name: "Synergy", icon: <IconPlanet aria-hidden="true" />, color: "sky" }, price: 5_500_000, address: "222 Horizon Dr, Denver, CO", status: "Under Review", date: "2024-06-09", next: "Send updated proposal", owner: "Noah Ellis" },
  { id: "aaron-cole", priority: 2, client: "Aaron Cole", company: { name: "Dynamic", icon: <IconAtom aria-hidden="true" /> }, price: 12_800_000, address: "789 Sky Blvd, Denver, CO", status: "Accepted", date: "2024-10-06", next: "Finalize agreement", owner: "Mia Torres" },
  { id: "kenji-tanaka", priority: 2, client: "Kenji Tanaka", company: { name: "Ascend", icon: <IconSparkles aria-hidden="true" />, color: "sky" }, price: 5_000_000, address: "234 Tech St, San Francisco, CA", status: "Follow-Up Required", date: "2024-11-08", next: "Arrange intro meeting", owner: "Ivy Chen" },
  { id: "chelsea-morgan", priority: 3, client: "Chelsea Morgan", company: { name: "Vertex", icon: <IconTriangle aria-hidden="true" />, color: "teal" }, price: 2_200_000, address: "567 Innovate Ln, Boston, MA", status: "In Negotiation", date: "2024-01-04", next: "Discuss contract terms", owner: "Ava Moore" },
  { id: "freya-lindqvist", priority: "high", client: "Freya Lindqvist", company: { name: "Zenith", icon: <IconDiamond aria-hidden="true" />, color: "teal" }, price: 12_000_000, address: "321 Quantum Ave, New York, NY", status: "Accepted", date: "2024-12-03", next: "Begin project planning", owner: "Leo Park" },
  { id: "dean-walsh", priority: 3, client: "Dean Walsh", company: { name: "Apex Dynamics", icon: <IconStack2 aria-hidden="true" /> }, price: 10_110_000, address: "432 Eco Blvd, Seattle, WA", status: "Prospecting", date: "2024-10-02", next: "Schedule Follow-Up", owner: "Noah Ellis" },
  { id: "patrick-donovan", priority: 3, client: "Patrick Donovan", company: { name: "Vanguard", icon: <IconBox aria-hidden="true" />, color: "amber" }, price: 8_800_000, address: "654 Wave St, Chicago, IL", status: "Under Review", date: "2024-08-01", next: "Send Proposal", owner: "Mia Torres" },
  { id: "ryan-sato", priority: 2, client: "Ryan Sato", company: { name: "Horizon", icon: <IconRipple aria-hidden="true" /> }, price: 12_100_000, address: "987 Alpha Rd, Houston, TX", status: "Prospecting", date: "2024-07-20", next: "Schedule Call", owner: "Ivy Chen" },
  { id: "john-mercer", priority: 3, client: "John Mercer", company: { name: "Echo Tech", icon: <IconCloud aria-hidden="true" />, color: "sky" }, price: 1_000_000, address: "321 Beta Ave, Los Angeles, CA", status: "In Negotiation", date: "2024-09-24", next: "Negotiate Terms", owner: "Ava Moore" },
  { id: "keith-almeida", priority: "high", client: "Keith Almeida", company: { name: "Orion", icon: <IconHexagon aria-hidden="true" /> }, price: 3_000_000, address: "654 Synergy St, Orlando, FL", status: "Under Review", date: "2024-07-29", next: "Demo Preparation", owner: "Leo Park" },
  { id: "juan-herrera", priority: 3, client: "Juan Herrera", company: { name: "Infinity Ventures", icon: <IconInfinity aria-hidden="true" />, color: "violet" }, price: 7_700_000, address: "432 Nova Ave, Boston, MA", status: "Accepted", date: "2024-10-12", next: "Prepare Contract", owner: "Noah Ellis" },
  { id: "adrian-novak", priority: 2, client: "Adrian Novak", company: { name: "Aurora", icon: <IconSun aria-hidden="true" /> }, price: 5_000_000, address: "567 Titan Blvd, San Diego, CA", status: "In Negotiation", date: "2024-12-19", next: "Review Agreement", owner: "Mia Torres" },
  { id: "hannah-lowe", priority: 2, client: "Hannah Lowe", company: { name: "Spectrum", icon: <IconCategory aria-hidden="true" /> }, price: 12_000_000, address: "234 Crest Ln, Phoenix, AZ", status: "Accepted", date: "2024-02-23", next: "Final Approval", owner: "Ivy Chen" },
];

const PRIORITIES: readonly TablePriorityLevel[] = [1, 2, 3, 4, "high"];
const priorityText = (level: TablePriorityLevel) => (level === "high" ? "High" : `${level} of 4`);
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const formatDate = (date: string) => date.split("-").reverse().join("/");

const columns: TableColumn<Deal>[] = [
  {
    id: "priority",
    header: "Priority",
    width: 48,
    filterable: true,
    value: (deal) => PRIORITIES.indexOf(deal.priority),
    format: (rank) => priorityText(PRIORITIES[Number(rank)]!),
    cell: (deal) => <TablePriority level={deal.priority} />,
  },
  { id: "client", header: "Client Name", width: 112, value: (deal) => deal.client },
  { id: "company", header: "Company", width: 144, value: (deal) => deal.company.name, cell: (deal) => <TableEntity {...deal.company} /> },
  { id: "price", header: "Listed Price", width: 96, align: "end", value: (deal) => deal.price, format: (price) => usd.format(Number(price)) },
  { id: "address", header: "Address", width: 192, emphasis: "soft", value: (deal) => deal.address },
  {
    id: "status",
    header: "Status",
    width: 144,
    filterable: true,
    value: (deal) => deal.status,
    cell: (deal) => <Badge {...badgeOf(deal.status)}>{deal.status}</Badge>,
  },
  { id: "date", header: "Date", width: 80, emphasis: "muted", value: (deal) => deal.date, format: (date) => formatDate(String(date)) },
  { id: "next", header: "Next Step", width: 176, emphasis: "soft", value: (deal) => deal.next },
  { id: "owner", header: "Deal Owner", minWidth: 140, filterable: true, value: (deal) => deal.owner, cell: (deal) => <TablePerson name={deal.owner} /> },
];

const COMPANIES = new Map(DEALS.map((deal) => [deal.company.name, deal.company]));

const SAMPLES: Omit<Deal, "id" | "date">[] = [
  { priority: 2, client: "Elena Ruiz", company: { name: "Northwind", icon: <IconCompass aria-hidden="true" />, color: "sky" }, price: 6_400_000, address: "88 Harbor St, Portland, OR", status: "Prospecting", next: "Schedule intro call", owner: "Ava Moore" },
  { priority: 3, client: "Tomás Silva", company: { name: "Lumen", icon: <IconSparkles aria-hidden="true" />, color: "amber" }, price: 9_200_000, address: "17 Market Sq, Boston, MA", status: "Prospecting", next: "Send capabilities deck", owner: "Leo Park" },
  { priority: 1, client: "Grace Okafor", company: { name: "Tidewater", icon: <IconRipple aria-hidden="true" />, color: "teal" }, price: 2_750_000, address: "402 Bay Rd, San Diego, CA", status: "Prospecting", next: "Qualify budget", owner: "Ivy Chen" },
];

// `en-CA` writes the local date as YYYY-MM-DD.
const today = () => new Date().toLocaleDateString("en-CA");

/** Rows from a CSV the table exported: columns are matched by header, labels mapped back to values, missing ones filled in. */
function dealsFromCsv(text: string): Deal[] {
  const [header = [], ...lines] = parseCsv(text);
  return lines.map((line) => {
    const field = (id: string) => line[header.indexOf(columns.find((column) => column.id === id)!.header)] ?? "";
    const company = field("company");
    const status = field("status");
    const [day, month, year] = field("date").split("/");
    return {
      id: crypto.randomUUID(),
      priority: PRIORITIES.find((level) => priorityText(level) === field("priority")) ?? 1,
      client: field("client") || "Unnamed client",
      company: COMPANIES.get(company) ?? { name: company || "Unknown", icon: <IconBox aria-hidden="true" /> },
      price: Number(field("price").replace(/[^\d.-]/g, "")) || 0,
      address: field("address"),
      status: isStatus(status) ? status : "Prospecting",
      date: year && month && day ? `${year}-${month}-${day}` : today(),
      next: field("next"),
      owner: field("owner") || "Unassigned",
    };
  });
}

/** Every control works on the demo's own state: bulk status changes and deletes, Add new, and a CSV import that reads the table's export. */
export function TableDemo() {
  const [deals, setDeals] = useState(DEALS);
  const [selectedIds, setSelectedIds] = useState<readonly string[]>(["sophia-bennett", "marcus-hale", "olivia-grant", "maya-patel"]);

  function updateSelected(change: (deals: Deal[], ids: ReadonlySet<string>) => Deal[]) {
    return (selected: Deal[]) => {
      setDeals((current) => change(current, new Set(selected.map((deal) => deal.id))));
      setSelectedIds([]);
    };
  }

  const bulkActions: TableAction<Deal>[] = [
    {
      label: "Update",
      icon: <IconRefresh aria-hidden="true" />,
      items: STATUSES.map(({ label }) => ({
        label,
        onClick: updateSelected((current, ids) => current.map((deal) => (ids.has(deal.id) ? { ...deal, status: label } : deal))),
      })),
    },
    {
      label: "Delete",
      icon: <IconTrash aria-hidden="true" />,
      destructive: true,
      onClick: updateSelected((current, ids) => current.filter((deal) => !ids.has(deal.id))),
    },
  ];

  const actions: TableAction<Deal>[] = [
    {
      label: "Add new",
      icon: <IconPlus aria-hidden="true" />,
      primary: true,
      onClick: () => setDeals((current) => [{ ...SAMPLES[current.length % SAMPLES.length]!, id: crypto.randomUUID(), date: today() }, ...current]),
    },
  ];

  return (
    <div style={{ width: "100%", height: 560 }}>
      <Table
        rows={deals}
        columns={columns}
        caption="Partner deals with priority, company, status and next step"
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        bulkActions={bulkActions}
        actions={actions}
        exportName="deals"
        onImport={async (file) => {
          const imported = dealsFromCsv(await file.text());
          setDeals((current) => [...current, ...imported]);
        }}
      />
    </div>
  );
}
