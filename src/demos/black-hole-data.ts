import emmaCollins from "@/components/pui/black-hole/avatars/emma-collins.svg";
import jasmineBrooks from "@/components/pui/black-hole/avatars/jasmine-brooks.svg";
import marcusJohnson from "@/components/pui/black-hole/avatars/marcus-johnson.svg";
import oliviaBennett from "@/components/pui/black-hole/avatars/olivia-bennett.svg";
import sofiaRamirez from "@/components/pui/black-hole/avatars/sofia-ramirez.svg";

export interface Mail {
  id: string;
  name: string;
  subject: string;
  time: string;
  avatar: string;
}

/** The inbox the docs preview shows, in order. */
export const INBOX: Mail[] = [
  { id: "emma", name: "Emma Collins", subject: "Onboarding copy, second pass", time: "9:41", avatar: emmaCollins },
  { id: "marcus", name: "Marcus Johnson", subject: "Your weekly usage report", time: "9:12", avatar: marcusJohnson },
  { id: "jasmine", name: "Jasmine Brooks", subject: "Design review moved to Thursday", time: "8:30", avatar: jasmineBrooks },
  { id: "olivia", name: "Olivia Bennett", subject: "Invoice 2381 is ready", time: "Yesterday", avatar: oliviaBennett },
  { id: "sofia", name: "Sofia Ramirez", subject: "Quarterly planning notes", time: "Yesterday", avatar: sofiaRamirez },
];

/** Selected when the preview loads. */
export const PRESELECTED = ["marcus", "olivia"];
