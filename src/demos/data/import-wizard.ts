import type { ImportTarget } from "@/components/pui/blocks/import-wizard/import-wizard";

/** The gallery's contact fields, the workspace's existing emails, and the September contacts file. */


const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s().-]+$/;
const digits = (v: string) => v.replace(/\D/g, "").length;
const isPhone = (v: string) => PHONE.test(v.trim()) && digits(v) >= 7 && digits(v) <= 15;

const COUNTRIES = [
  "Australia", "Brazil", "Canada", "France", "Germany", "India", "Ireland", "Italy", "Japan", "Mexico",
  "Netherlands", "Portugal", "Spain", "Sweden", "Switzerland", "United Kingdom", "United States",
];
const COUNTRY_ALIASES: Record<string, string> = {
  us: "United States",
  usa: "United States",
  "united states of america": "United States",
  uk: "United Kingdom",
  gb: "United Kingdom",
  "great britain": "United Kingdom",
  deutschland: "Germany",
  de: "Germany",
  espana: "Spain",
  españa: "Spain",
  italia: "Italy",
  nippon: "Japan",
};
const countryAlias = (v: string) => COUNTRY_ALIASES[v.trim().toLowerCase().replace(/\./g, "")] ?? null;

const PLANS = ["Free", "Pro", "Business"];
const planFix = (v: string) => PLANS.find((p) => p.toLowerCase() === v.trim().toLowerCase()) ?? null;

export const CONTACT_TARGETS: ImportTarget[] = [
  {
    key: "name",
    label: "Full name",
    required: true,
    exact: ["name", "full name"],
    synonyms: ["contact", "contact name", "person"],
    validate: (v) => (v.trim() ? null : "Name is missing"),
  },
  {
    key: "email",
    label: "Email",
    required: true,
    exact: ["email", "email address"],
    synonyms: ["mail", "work email", "contact email"],
    validate: (v) => {
      if (!v.trim()) return "Email is missing";
      if (v !== v.trim().toLowerCase() && EMAIL.test(v.trim().toLowerCase())) return "Has spaces or capitals";
      return EMAIL.test(v) ? null : "Not a valid email";
    },
    fix: (v) => (EMAIL.test(v.trim().toLowerCase()) ? v.trim().toLowerCase() : null),
    sniff: (v) => EMAIL.test(v.trim().toLowerCase()),
  },
  {
    key: "company",
    label: "Company",
    exact: ["company", "company name"],
    synonyms: ["org", "organization", "employer", "account"],
  },
  {
    key: "title",
    label: "Job title",
    exact: ["job title", "role"],
    synonyms: ["position", "job role"],
  },
  {
    key: "phone",
    label: "Phone",
    exact: ["phone", "phone number"],
    synonyms: ["mobile", "cell", "telephone"],
    validate: (v) => (!v.trim() || isPhone(v) ? null : "Not a phone number"),
    sniff: isPhone,
  },
  {
    key: "country",
    label: "Country",
    exact: ["country"],
    synonyms: ["country name"],
    validate: (v) => {
      if (!v.trim() || COUNTRIES.includes(v)) return null;
      return countryAlias(v) ? "Use the full country name" : "Unknown country";
    },
    fix: countryAlias,
    sniff: (v) => COUNTRIES.includes(v) || countryAlias(v) !== null,
  },
  {
    key: "plan",
    label: "Plan",
    exact: ["plan"],
    synonyms: ["tier", "plan tier", "subscription"],
    validate: (v) => {
      if (!v.trim() || PLANS.includes(v)) return null;
      return planFix(v) ? "Plan names are capitalized" : "Use Free, Pro, or Business";
    },
    fix: planFix,
  },
];

/** Emails that already exist in the sample workspace; the simulated server counts matching rows as updates. */
export const SAMPLE_EXISTING = new Set(["olivia@lumen.io", "d.kim@parcel.dev", "ava@brightline.co", "nathan@kestrel.ai"]);

export const SAMPLE_NAME = "contacts-september.csv";

export const SAMPLE_CSV = `Name,E-mail address,Org,Title,Mobile,Country,Plan tier,Notes
Emma Collins,emma@northwind.studio,Northwind Studio,Product designer,+49 30 1234 5678,Germany,Business,Renewal in March
Olivia Bennett,olivia@lumen.io,Lumen,Platform engineer,+1 415 555 0142,United States,Pro,
Priya Shah,priya.shah@@lumen.io,Lumen,Data lead,+1 415 555 0178,United States,Pro,Asked about SSO
Daniel Kim,d.kim@parcel.dev,Parcel,Backend engineer,+81 3 5550 0199,Japan,Free,
Sofia Ramirez,sofia@alto.es,Alto,Operations lead,+34 91 555 0101,Spain,Pro,
Ryan Sullivan,ryan@fieldwork.io,Fieldwork,Account executive,+1 646 555 0110,United States,Business,Champion
Marco Rossi," Marco.Rossi@Fieldwork.IT ",Fieldwork,Sales engineer,+39 02 555 0133,Italy,Pro,
Hannah Walsh,hannah@brightline.co,Brightline,Customer success,+44 20 5550 1234,United Kingdom,Pro,
,chloe@brightline.co,Brightline,Data analyst,+44 20 5550 9876,United Kingdom,Free,Name missing in CRM
Ava Mitchell,ava@brightline.co,Brightline,Marketing manager,+44 20 5550 4567,United Kingdom,Business,
Jordan Reyes,jordan@kestrel.ai,Kestrel,Support specialist,+1 512 555 0166,USA,Pro,
Mateo Alvarez,mateo@alto.es,Alto,Mobile engineer,+34 93 555 0122,Spain,Free,
Tyler Hayes,tyler@kestrel.ai,Kestrel,Sales lead,call me,United States,Pro,Prefers email
Andre Williams,andre@parcel.dev,Parcel,Finance partner,+1 312 555 0188,United States,"pro ",
Nathan Cole,nathan@kestrel.ai,Kestrel,Engineering manager,+1 512 555 0144,United States,Business,
Diane Foster,diane@lumen.io,Lumen,Chief operating officer,+1 415 555 0111,United States,Business,Exec sponsor
Hana Sato,hana.sato@kumo,Kumo,Designer,+81 3 5550 1212,Japan,Pro,
Lukas Weber,lukas@feld.de,Feld,Frontend engineer,+49 89 5550 2211,Germany,Free,
Chloe Martin,chloe@maison.fr,Maison,Product manager,+33 1 5550 3344,France,Pro,
Oliver Grant,oliver@harbor.co.uk,Harbor,Head of data,+44 161 555 0100,U.K.,Business,
Leo Park,LEO@NORTHWIND.STUDIO,Northwind Studio,Engineer,+49 30 1234 9999,Germany,Pro,
Isabel Costa,isabel@praia.pt,Praia,Founder,+351 21 555 0123,Portugal,Business,
`;

/* Examples: a product catalog, a different shape of record. */

const PRICE = /^\d+(\.\d{1,2})?$/;

export const PRODUCT_TARGETS: ImportTarget[] = [
  { key: "sku", label: "SKU", required: true, exact: ["sku"], synonyms: ["item code", "product code"], validate: (v) => (v.trim() ? null : "SKU is missing") },
  { key: "name", label: "Product name", required: true, exact: ["name", "product name"], synonyms: ["title", "product"] },
  {
    key: "price",
    label: "Price",
    exact: ["price"],
    synonyms: ["unit price", "cost"],
    validate: (v) => (!v.trim() || PRICE.test(v.trim()) ? null : "Not a price"),
    fix: (v) => {
      const cleaned = v.replace(/[$€£,\s]/g, "");
      return PRICE.test(cleaned) ? cleaned : null;
    },
    sniff: (v) => PRICE.test(v.replace(/[$€£,\s]/g, "")),
  },
];

export const PRODUCTS_NAME = "spring-catalog-final-final-v7-approved-by-merchandising.csv";

export const PRODUCTS_CSV = `Item code,Title,Unit price
TEA-001,Sencha,12.50
TEA-002,"Hand-rolled first-flush Darjeeling from the Castleton estate, single-origin, limited spring harvest tin",$48.00
TEA-003,Genmaicha,9
,Hojicha,11.00
`;
