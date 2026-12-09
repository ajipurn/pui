import danielKim from "@/components/pui/undo-toast/avatars/daniel-kim.svg";
import emmaCollins from "@/components/pui/undo-toast/avatars/emma-collins.svg";
import marcusJohnson from "@/components/pui/undo-toast/avatars/marcus-johnson.svg";
import nathanCole from "@/components/pui/undo-toast/avatars/nathan-cole.svg";
import oliviaBennett from "@/components/pui/undo-toast/avatars/olivia-bennett.svg";
import sofiaRamirez from "@/components/pui/undo-toast/avatars/sofia-ramirez.svg";

export interface Thread {
  id: string;
  from: string;
  subject: string;
  preview: string;
  time: string;
  avatar: string;
  unread?: boolean;
}

/** The docs preview's inbox, as its rows read. */
export const THREADS: readonly Thread[] = [
  { id: "c1", from: "Emma Collins", subject: "Brand review moved to Thursday", preview: "I pushed it to 2 pm so Daniel can join from Lisbon.", time: "9:41", avatar: emmaCollins, unread: true },
  { id: "c2", from: "Daniel Kim", subject: "Invoice 2041 for September", preview: "Updated with the corrected VAT number, same total.", time: "9:12", avatar: danielKim, unread: true },
  { id: "c3", from: "Sofia Ramirez", subject: "Offsite rooms are confirmed", preview: "All twelve rooms are held until Friday at noon.", time: "8:30", avatar: sofiaRamirez },
  { id: "c4", from: "Marcus Johnson", subject: "Notes from the checkout crit", preview: "Three small fixes and one bigger question about tax.", time: "Mon", avatar: marcusJohnson },
  { id: "c5", from: "Olivia Bennett", subject: "Signed agreement attached", preview: "Countersigned and filed. Welcome aboard.", time: "Sun", avatar: oliviaBennett },
  { id: "c6", from: "Nathan Cole", subject: "Access to the design repo", preview: "Approved for read access, ping me for write.", time: "Sat", avatar: nathanCole },
];
