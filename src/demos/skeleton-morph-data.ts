import chloeNguyen from "@/components/pui/skeleton-morph/avatars/chloe-nguyen.svg";
import danielKim from "@/components/pui/skeleton-morph/avatars/daniel-kim.svg";
import jasmineBrooks from "@/components/pui/skeleton-morph/avatars/jasmine-brooks.svg";
import marcusJohnson from "@/components/pui/skeleton-morph/avatars/marcus-johnson.svg";

/** The docs preview's simulated request takes this long. */
export const LOAD_MS = 1500;

export const PROFILE = {
  name: "Jasmine Brooks",
  role: "Design lead at Northwind",
  bio: "Designs calm tools for busy teams. Currently rebuilding the Northwind scheduling flow.",
  avatar: jasmineBrooks,
  followers: "2.4k",
  posts: "184",
};

export interface Payout {
  name: string;
  note: string;
  scheduled?: boolean;
  amount: string;
  avatar: string;
}

export const PAYOUTS: readonly Payout[] = [
  { name: "Marcus Johnson", note: "Paid today", amount: "$1,240", avatar: marcusJohnson },
  { name: "Chloe Nguyen", note: "Paid Sep 22", amount: "$860", avatar: chloeNguyen },
  { name: "Daniel Kim", note: "Scheduled Sep 30", scheduled: true, amount: "$2,115", avatar: danielKim },
];
