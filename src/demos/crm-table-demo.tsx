import { Atom, BoxIcon, CircleDot, Cloud, Compass, Flower2, Gem, Globe, Hexagon, InfinityIcon, Layers, Leaf, Orbit, Rocket, Shapes, Sparkles, Sun, Triangle, WavesHorizontal, Zap } from "lucide-react";
import { CrmTable, type CrmCollaborator, type CrmColumn, type CrmCompany, type CrmDate, type CrmPriority, type CrmStatus } from "@/components/pui/crm-table/crm-table";

type Deal = {
  id: string;
  unread: boolean;
  priority: CrmPriority;
  client: string;
  company: CrmCompany;
  price: number;
  address: string;
  status: CrmStatus;
  date: CrmDate;
  next: string;
  owner: string;
};

// The 25 deals on Panelo's Business Partner CRM preview, read from its rendered table.
const deals: Deal[] = [
  { id: "daniel-carter", unread: false, priority: 4, client: "Daniel Carter", company: { name: "Peregrin", icon: <Triangle />, tone: "teal" }, price: 15_900_000, address: "987 Tech Way, Seattle, WA", status: { label: "In Negotiation", tone: "warning" }, date: "2024-03-12", next: "Start implementation", owner: "Ava Moore" },
  { id: "sophia-bennett", unread: true, priority: 3, client: "Sophia Bennett", company: { name: "Pollinate", icon: <Sun />, tone: "amber" }, price: 8_500_000, address: "123 Tech Blvd, San Francisco, CA", status: { label: "Rejected", tone: "danger" }, date: "2024-02-02", next: "Reassess and re-approach", owner: "Leo Park" },
  { id: "rachel-whitman", unread: false, priority: "high", client: "Rachel Whitman", company: { name: "Eclipseful", icon: <CircleDot />, tone: "violet" }, price: 3_000_000, address: "456 Media St, New York, NY", status: { label: "Follow-Up Required", tone: "violet" }, date: "2024-01-21", next: "Set up initial meeting", owner: "Noah Ellis" },
  { id: "marcus-hale", unread: false, priority: 2, client: "Marcus Hale", company: { name: "Solaris Energy", icon: <Zap />, tone: "teal" }, price: 10_000_000, address: "789 Green Ave, Austin, TX", status: { label: "Prospecting", tone: "teal" }, date: "2024-04-22", next: "Discuss collaboration...", owner: "Mia Torres" },
  { id: "olivia-grant", unread: false, priority: 2, client: "Olivia Grant", company: { name: "Spherule", icon: <Globe />, tone: "violet" }, price: 9_850_000, address: "123 Green Rd, Miami, FL", status: { label: "Under Review", tone: "info" }, date: "2024-12-11", next: "Negotiate final terms", owner: "Ivy Chen" },
  { id: "ethan-brooks", unread: true, priority: 4, client: "Ethan Brooks", company: { name: "Sisyphus", icon: <Leaf />, tone: "teal" }, price: 10_700_000, address: "555 Horizon Way, New York, NY", status: { label: "Prospecting", tone: "teal" }, date: "2024-09-12", next: "Set follow-up meeting", owner: "Ava Moore" },
  { id: "alexander-reid", unread: true, priority: 2, client: "Alexander Reid", company: { name: "Railspeed", icon: <Rocket />, tone: "red" }, price: 4_270_000, address: "111 Infinity Dr, Chicago, IL", status: { label: "Accepted", tone: "success" }, date: "2024-05-23", next: "Kick-off project", owner: "Leo Park" },
  { id: "nadia-khan", unread: true, priority: 3, client: "Nadia Khan", company: { name: "Magnolia", icon: <Flower2 />, tone: "red" }, price: 12_200_000, address: "666 Nova Ave, San Francisco, CA", status: { label: "Accepted", tone: "success" }, date: "2024-06-12", next: "Finalize payment schedule", owner: "Noah Ellis" },
  { id: "maya-patel", unread: false, priority: 2, client: "Maya Patel", company: { name: "Leapyears", icon: <Compass />, tone: "amber" }, price: 51_800_000, address: "222 GreenTech Blvd, Denver, CO", status: { label: "Under Review", tone: "info" }, date: "2024-03-21", next: "Negotiate final terms", owner: "Mia Torres" },
  { id: "liam-foster", unread: true, priority: 3, client: "Liam Foster", company: { name: "Goodwell", icon: <Hexagon />, tone: "teal" }, price: 25_000_000, address: "333 TechSavvy Ln, Miami, FL", status: { label: "Rejected", tone: "danger" }, date: "2024-02-24", next: "Reassess and re-approach", owner: "Ivy Chen" },
  { id: "muriel-castro", unread: true, priority: 2, client: "Muriel Castro", company: { name: "Fourpoints", icon: <Shapes />, tone: "zinc-800" }, price: 30_500_000, address: "444 Horizon St, Seattle, WA", status: { label: "Follow-Up Required", tone: "violet" }, date: "2024-05-03", next: "Arrange demo presentation", owner: "Ava Moore" },
  { id: "gabriel-cruz", unread: true, priority: 3, client: "Gabriel Cruz", company: { name: "Flora&Fauna", icon: <Leaf />, tone: "amber" }, price: 22_800_000, address: "999 UrbanTech Rd, Austin, TX", status: { label: "In Negotiation", tone: "warning" }, date: "2024-09-04", next: "Send contract for review", owner: "Leo Park" },
  { id: "priya-nair", unread: true, priority: "high", client: "Priya Nair", company: { name: "Synergy", icon: <Orbit />, tone: "blue" }, price: 5_500_000, address: "222 Horizon Dr, Denver, CO", status: { label: "Under Review", tone: "info" }, date: "2024-06-09", next: "Send updated proposal", owner: "Noah Ellis" },
  { id: "aaron-cole", unread: false, priority: 2, client: "Aaron Cole", company: { name: "Dynamic", icon: <Atom />, tone: "zinc-800" }, price: 12_800_000, address: "789 Sky Blvd, Denver, CO", status: { label: "Accepted", tone: "success" }, date: "2024-10-06", next: "Finalize agreement", owner: "Mia Torres" },
  { id: "kenji-tanaka", unread: true, priority: 2, client: "Kenji Tanaka", company: { name: "Ascend", icon: <Sparkles />, tone: "blue" }, price: 5_000_000, address: "234 Tech St, San Francisco, CA", status: { label: "Follow-Up Required", tone: "violet" }, date: "2024-11-08", next: "Arrange intro meeting", owner: "Ivy Chen" },
  { id: "chelsea-morgan", unread: true, priority: 3, client: "Chelsea Morgan", company: { name: "Vertex", icon: <Triangle />, tone: "teal" }, price: 2_200_000, address: "567 Innovate Ln, Boston, MA", status: { label: "In Negotiation", tone: "warning" }, date: "2024-01-04", next: "Discuss contract terms", owner: "Ava Moore" },
  { id: "freya-lindqvist", unread: false, priority: "high", client: "Freya Lindqvist", company: { name: "Zenith", icon: <Gem />, tone: "teal" }, price: 12_000_000, address: "321 Quantum Ave, New York, NY", status: { label: "Accepted", tone: "success" }, date: "2024-12-03", next: "Begin project planning", owner: "Leo Park" },
  { id: "dean-walsh", unread: true, priority: 3, client: "Dean Walsh", company: { name: "Apex Dynamics", icon: <Layers />, tone: "zinc-800" }, price: 10_110_000, address: "432 Eco Blvd, Seattle, WA", status: { label: "Prospecting", tone: "teal" }, date: "2024-10-02", next: "Schedule Follow-Up", owner: "Noah Ellis" },
  { id: "patrick-donovan", unread: false, priority: 3, client: "Patrick Donovan", company: { name: "Vanguard", icon: <BoxIcon />, tone: "amber" }, price: 8_800_000, address: "654 Wave St, Chicago, IL", status: { label: "Under Review", tone: "info" }, date: "2024-08-01", next: "Send Proposal", owner: "Mia Torres" },
  { id: "ryan-sato", unread: true, priority: 2, client: "Ryan Sato", company: { name: "Horizon", icon: <WavesHorizontal />, tone: "zinc-800" }, price: 12_100_000, address: "987 Alpha Rd, Houston, TX", status: { label: "Prospecting", tone: "teal" }, date: "2024-07-20", next: "Schedule Call", owner: "Ivy Chen" },
  { id: "john-mercer", unread: false, priority: 3, client: "John Mercer", company: { name: "Echo Tech", icon: <Cloud />, tone: "blue" }, price: 1_000_000, address: "321 Beta Ave, Los Angeles, CA", status: { label: "In Negotiation", tone: "warning" }, date: "2024-09-24", next: "Negotiate Terms", owner: "Ava Moore" },
  { id: "keith-almeida", unread: false, priority: "high", client: "Keith Almeida", company: { name: "Orion", icon: <Hexagon />, tone: "zinc-900" }, price: 3_000_000, address: "654 Synergy St, Orlando, FL", status: { label: "Under Review", tone: "info" }, date: "2024-07-29", next: "Demo Preparation", owner: "Leo Park" },
  { id: "juan-herrera", unread: true, priority: 3, client: "Juan Herrera", company: { name: "Infinity Ventures", icon: <InfinityIcon />, tone: "violet" }, price: 7_700_000, address: "432 Nova Ave, Boston, MA", status: { label: "Accepted", tone: "success" }, date: "2024-10-12", next: "Prepare Contract", owner: "Noah Ellis" },
  { id: "adrian-novak", unread: false, priority: 2, client: "Adrian Novak", company: { name: "Aurora", icon: <Sun />, tone: "zinc-700" }, price: 5_000_000, address: "567 Titan Blvd, San Diego, CA", status: { label: "In Negotiation", tone: "warning" }, date: "2024-12-19", next: "Review Agreement", owner: "Mia Torres" },
  { id: "hannah-lowe", unread: false, priority: 2, client: "Hannah Lowe", company: { name: "Spectrum", icon: <Shapes />, tone: "zinc-500" }, price: 12_000_000, address: "234 Crest Ln, Phoenix, AZ", status: { label: "Accepted", tone: "success" }, date: "2024-02-23", next: "Final Approval", owner: "Ivy Chen" },
];

const columns: CrmColumn<Deal>[] = [
  { id: "priority", header: "Priority", kind: "priority", width: 48, value: (deal) => deal.priority },
  { id: "client", header: "Client Name", kind: "text", width: 112, value: (deal) => deal.client },
  { id: "company", header: "Company", kind: "company", width: 144, value: (deal) => deal.company },
  { id: "price", header: "Listed Price", kind: "currency", width: 96, value: (deal) => deal.price },
  { id: "address", header: "Address", kind: "text", soft: true, width: 192, value: (deal) => deal.address },
  { id: "status", header: "Status", kind: "status", width: 144, value: (deal) => deal.status },
  { id: "date", header: "Date", kind: "date", width: 80, value: (deal) => deal.date },
  { id: "next", header: "Next Step", kind: "text", soft: true, width: 176, value: (deal) => deal.next },
  { id: "owner", header: "Deal Owner", kind: "person", minWidth: 140, value: (deal) => deal.owner },
];

const collaborators: CrmCollaborator[] = [
  { name: "Ava", tone: "violet", cells: [{ rowId: "sophia-bennett", columnId: "company" }, { rowId: "rachel-whitman", columnId: "company" }] },
  { name: "Noah", tone: "blue", cells: [{ rowId: "gabriel-cruz", columnId: "address" }] },
  { name: "Ivy", tone: "amber", cells: [{ rowId: "ryan-sato", columnId: "price" }] },
];

const defaultSelectedIds = ["sophia-bennett", "marcus-hale", "olivia-grant", "maya-patel"];

/** The table as Panelo's preview shows it at its 1440px desktop width, beside a 256px sidebar and under a 104px header. */
export function CrmTableDemo() {
  return (
    <div style={{ width: 1184, maxWidth: "100%", height: 896 }}>
      <CrmTable
        rows={deals}
        columns={columns}
        caption="Business Partner CRM — partner deals with priority, company, status and next step"
        defaultSelectedIds={defaultSelectedIds}
        unread={(deal) => deal.unread}
        collaborators={collaborators}
      />
    </div>
  );
}
