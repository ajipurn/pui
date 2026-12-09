import avaMitchell from "./avatars/ava-mitchell.svg";
import emmaCollins from "./avatars/emma-collins.svg";
import jasmineBrooks from "./avatars/jasmine-brooks.svg";
import marcusJohnson from "./avatars/marcus-johnson.svg";
import sofiaRamirez from "./avatars/sofia-ramirez.svg";

/** The sample people every sidebar variant draws from. */
export const PEOPLE = {
  "Ava Mitchell": avaMitchell,
  "Emma Collins": emmaCollins,
  "Jasmine Brooks": jasmineBrooks,
  "Marcus Johnson": marcusJohnson,
  "Sofia Ramirez": sofiaRamirez,
} as const;

export type Person = keyof typeof PEOPLE;
