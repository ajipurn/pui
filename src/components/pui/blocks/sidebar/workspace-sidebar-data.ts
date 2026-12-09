import type { IconName } from "./icons";

export type Tone = "blue" | "green" | "violet" | "amber" | "coral" | "slate";

/** New projects take the next colour in this cycle. */
export const TONES: Tone[] = ["blue", "green", "violet", "amber", "coral", "slate"];

export interface Favorite {
  id: string;
  name: string;
  icon: IconName;
}

export interface Project {
  id: string;
  name: string;
  tone: Tone;
  unread?: boolean;
}

export interface Workspace {
  id: string;
  name: string;
  /** Plan name, shortened in the switcher ("Business") and spelled out in the menu ("Business plan"). */
  plan: string;
  members: string;
  logo: { kind: "wind"; color: string } | { kind: "leaf"; color: string } | { kind: "photo" };
  favorites: Favorite[];
  projects: Project[];
  storage: { used: number; total: number };
}

export const WORKSPACES: Workspace[] = [
  {
    id: "northwind",
    name: "Northwind",
    plan: "Business",
    members: "24 members",
    logo: { kind: "wind", color: "rgb(47, 91, 234)" },
    favorites: [
      { id: "checkout-flows", name: "Checkout flows", icon: "frame" },
      { id: "critique-notes", name: "Critique notes", icon: "file-text" },
      { id: "q4-roadmap", name: "Q4 roadmap", icon: "map" },
      { id: "component-audit", name: "Component audit", icon: "layout-grid" },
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
    logo: { kind: "leaf", color: "rgb(29, 127, 85)" },
    favorites: [
      { id: "interview-synthesis", name: "Interview synthesis", icon: "file-text" },
      { id: "patient-journey", name: "Patient journey", icon: "map" },
      { id: "booking-prototype", name: "Booking prototype", icon: "frame" },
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
    logo: { kind: "photo" },
    favorites: [
      { id: "case-study", name: "Case study draft", icon: "file-text" },
      { id: "type-explorations", name: "Type explorations", icon: "layout-grid" },
    ],
    projects: [
      { id: "portfolio", name: "Portfolio 2026", tone: "coral" },
      { id: "tide", name: "Tide weather app", tone: "blue", unread: true },
      { id: "icon-set", name: "Icon set", tone: "slate" },
    ],
    storage: { used: 4.6, total: 5 },
  },
];

/** Storage turns into a warning from this share up. */
export const STORAGE_WARNING = 0.9;
